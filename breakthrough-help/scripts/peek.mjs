#!/usr/bin/env node
// peek.mjs: look at other agent sessions that worked in a folder, read-only.
//
//   node peek.mjs --cwd <folder> [--exclude <session id>]      list recent sessions in that folder
//   node peek.mjs --file <session file>                        facts about one session
//
// It prints facts (first prompt, time of last activity, the last few events) as JSON.
// It never writes, never changes a session, and never decides anything: the reader decides.
// Session files are an internal format of the agent apps and can change without notice.
// When this script cannot make sense of a file it says so ("readable": false) instead of guessing.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const HOME = os.homedir();
const now = Date.now();
const CLIP = 220;
const clip = (s, n = CLIP) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n) + " …" : s; };
const tail = (s, n = 320) => { s = String(s || "").trim(); return s.length > n ? "… " + s.slice(-n) : s; };
const norm = (p) => { try { p = fs.realpathSync(p); } catch {} return path.resolve(p).replace(/[\\/]+$/, "").toLowerCase(); };

function claudeRoots() {
  const roots = [];
  if (process.env.CLAUDE_CONFIG_DIR) roots.push(path.join(process.env.CLAUDE_CONFIG_DIR, "projects"));
  roots.push(path.join(HOME, ".claude", "projects"));
  return roots.filter((r) => fs.existsSync(r));
}
function codexRoots() {
  const roots = [];
  if (process.env.CODEX_HOME) roots.push(path.join(process.env.CODEX_HOME, "sessions"));
  roots.push(path.join(HOME, ".codex", "sessions"));
  return roots.filter((r) => fs.existsSync(r));
}
function walk(dir, depth, out) {
  let ents = [];
  try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of ents) {
    const p = path.join(dir, e.name);
    if (e.isDirectory() && depth > 0) walk(p, depth - 1, out);
    else if (e.isFile() && e.name.endsWith(".jsonl")) out.push(p);
  }
  return out;
}

// One pass over a session file. Works for both agents; fields that are missing stay null.
async function facts(file) {
  const st = fs.statSync(file);
  const f = {
    file, agent: null, session_id: null, cwd: null, readable: false,
    first_prompt: null, prompts: 0,
    last_write: new Date(st.mtimeMs).toISOString(), seconds_since_last_write: Math.round((now - st.mtimeMs) / 1000),
    last_event_time: null, last_events: [], open_tool_call: null, last_assistant_text: null,
    last_assistant_ends_with_question: null, turn_finished: null, note: null,
  };
  const open = new Map();
  const push = (ev) => { f.last_events.push(ev); if (f.last_events.length > 8) f.last_events.shift(); };
  const sawPrompt = (text) => {
    const t = String(text || "").trim();
    if (!t) return;
    const m = t.match(/<command-name>([^<]*)<\/command-name>(?:[\s\S]*?<command-args>([^<]*)<\/command-args>)?/);
    const shown = m ? (m[1] + " " + (m[2] || "")).trim() : t;
    if (/^<(environment_context|skills_instructions|multi_agent|system-reminder|local-command)/.test(shown)) return;
    f.prompts += 1;
    if (!f.first_prompt) f.first_prompt = clip(shown);
    push({ who: "person", text: clip(shown, 120) });
    f.turn_finished = false;
  };
  const rl = readline.createInterface({ input: fs.createReadStream(file, { encoding: "utf8" }), crlfDelay: Infinity });
  let lines = 0, parsed = 0;
  for await (const line of rl) {
    lines += 1;
    if (!line || line[0] !== "{") continue;
    // Skip the bulky bookkeeping lines without parsing them.
    if (line.startsWith('{"type":"api-request') || line.startsWith('{"type":"data-flow') || line.startsWith('{"type":"file-history')) continue;
    let o; try { o = JSON.parse(line); } catch { continue; }
    parsed += 1;
    const ts = o.timestamp || (o.payload && o.payload.timestamp) || null;
    // ---- Claude Code ----
    if (o.type === "user" || o.type === "assistant") {
      f.agent = f.agent || "claude-code";
      if (o.sessionId) f.session_id = o.sessionId;
      if (o.cwd && !f.cwd) f.cwd = o.cwd;
      if (ts) f.last_event_time = ts;
      const c = o.message && o.message.content;
      if (o.type === "user") {
        if (typeof c === "string") { if (!o.isMeta) sawPrompt(c); }
        else if (Array.isArray(c)) for (const b of c) {
          if (b.type === "tool_result") { open.delete(b.tool_use_id); push({ who: "tool", result: b.is_error ? "error" : "ok", text: clip(typeof b.content === "string" ? b.content : JSON.stringify(b.content), 120) }); }
          else if (b.type === "text" && !o.isMeta) sawPrompt(b.text);
        }
      } else if (Array.isArray(c)) for (const b of c) {
        if (b.type === "text" && b.text && b.text.trim()) { f.last_assistant_text = b.text; push({ who: "agent", text: clip(b.text, 120) }); }
        else if (b.type === "tool_use") { const d = { name: b.name, input: clip(JSON.stringify(b.input || {}), 160), started: ts }; open.set(b.id, d); push({ who: "agent", tool: b.name, input: d.input }); }
        if (o.message.stop_reason === "end_turn") f.turn_finished = true;
      }
      continue;
    }
    if (o.cwd && !f.cwd && typeof o.cwd === "string") f.cwd = o.cwd;
    // ---- Codex ----
    const p = o.payload;
    if (o.type === "session_meta" && p) { f.agent = "codex"; f.session_id = p.session_id || p.id || null; f.cwd = p.cwd || f.cwd; continue; }
    if (o.type === "response_item" && p) {
      f.agent = f.agent || "codex";
      if (ts) f.last_event_time = ts;
      if (p.type === "message") {
        const text = (p.content || []).map((b) => b.text || "").join(" ");
        if (p.role === "user") sawPrompt(text);
        else if (p.role === "assistant" && text.trim()) { f.last_assistant_text = text; push({ who: "agent", text: clip(text, 120) }); }
      } else if (/_call$/.test(p.type || "")) { const d = { name: p.name || p.type, input: clip(p.arguments || p.input || "", 160), started: ts }; open.set(p.call_id, d); push({ who: "agent", tool: d.name, input: d.input }); }
      else if (/_call_output$/.test(p.type || "")) { open.delete(p.call_id); push({ who: "tool", result: "returned" }); }
      continue;
    }
    if (o.type === "event_msg" && p) {
      if (ts) f.last_event_time = ts;
      if (p.type === "task_started") f.turn_finished = false;
      if (p.type === "task_complete" || p.type === "turn_aborted") f.turn_finished = true;
    }
  }
  f.readable = Boolean(f.agent && (f.prompts > 0 || f.last_events.length > 0));
  if (!f.readable) { f.note = "Could not make sense of this file (" + lines + " lines, " + parsed + " parsed). Do not guess from it; ask the person what their screen shows."; return f; }
  const pending = [...open.values()].pop() || null;
  f.open_tool_call = pending;
  if (f.last_assistant_text) {
    const t = f.last_assistant_text.trim();
    f.last_assistant_ends_with_question = /[?？]\s*[)）"'”』」*_`]*\s*$/.test(t);
    f.last_assistant_text = tail(t);
  }
  if (f.last_event_time) {
    f.seconds_since_last_event = Math.round((now - Date.parse(f.last_event_time)) / 1000);
    f.last_event_local = new Date(f.last_event_time).toLocaleString();
  }
  if (pending && pending.started) pending.started_local = new Date(pending.started).toLocaleString();
  return f;
}

async function headCwd(file) {
  // Cheap: read the first 256 KB and look for a cwd field.
  const fd = fs.openSync(file, "r"); const buf = Buffer.alloc(262144);
  const n = fs.readSync(fd, buf, 0, buf.length, 0); fs.closeSync(fd);
  const m = buf.toString("utf8", 0, n).match(/"cwd"\s*:\s*"((?:[^"\\]|\\.)*)"/);
  if (!m) return null;
  try { return JSON.parse('"' + m[1] + '"'); } catch { return m[1]; }
}

async function list(cwd, exclude) {
  const want = norm(cwd);
  const cands = [];
  for (const root of claudeRoots()) {
    const slug = path.resolve(cwd).replace(/[^a-zA-Z0-9]/g, "-");
    const direct = path.join(root, slug);
    if (fs.existsSync(direct)) cands.push(...walk(direct, 0, []));
    else cands.push(...walk(root, 1, []));
  }
  for (const root of codexRoots()) cands.push(...walk(root, 4, []));
  const recent = cands.map((p) => { try { return { p, m: fs.statSync(p).mtimeMs }; } catch { return null; } })
    .filter(Boolean).filter((x) => now - x.m < 14 * 86400e3).sort((a, b) => b.m - a.m).slice(0, 400);
  const out = [];
  for (const { p } of recent) {
    if (exclude && p.includes(exclude)) continue;
    let c = null; try { c = await headCwd(p); } catch {}
    if (!c || norm(c) !== want) continue;
    const f = await facts(p);
    if (exclude && f.session_id === exclude) continue;
    out.push(f);
    if (out.length >= 5) break;
  }
  return out;
}

const file = opt("--file");
try {
  if (file) console.log(JSON.stringify(await facts(file), null, 2));
  else {
    const cwd = opt("--cwd") || process.cwd();
    const sessions = await list(cwd, opt("--exclude"));
    console.log(JSON.stringify({
      folder: path.resolve(cwd), looked_in: [...claudeRoots(), ...codexRoots()], found: sessions.length, sessions,
      note: sessions.length ? null : "No other session found for this folder. The stuck session may be in a different folder, or its record is somewhere this script does not know. Ask the person; do not guess.",
    }, null, 2));
  }
} catch (e) {
  console.log(JSON.stringify({ readable: false, error: String(e && e.message || e), note: "The session record could not be read. Say so, and ask the person what their screen shows." }, null, 2));
}
