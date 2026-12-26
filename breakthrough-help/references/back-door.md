# Back door: the stuck session is a different one

The person opened this fresh session because another session either will not stop running and they are afraid to interrupt it, or shows nothing at all. You cannot see that conversation, so you read its record on disk.

You answer exactly one question: is that session **alive**, **waiting for the person**, or **stopped**. You do not diagnose what went wrong inside it; that is the front door's job, done inside that session once it is safe.

## 1. Find it

Run the reader that ships with this skill, from this skill's own folder, against the current working folder:

```bash
node "<this skill's folder>/scripts/peek.mjs" --cwd "<the current working folder>" --exclude "<this session's id, if you have one>"
```

It is read-only. It lists the most recent other sessions that worked in this folder, for Claude Code and for Codex, newest first, with facts about each.

If it finds nothing, the stuck session was probably opened in a different folder. Ask the person which folder they opened it in, and run it again with that folder. Do not hunt across the whole computer.

## 2. Confirm it is the right one

Read the candidate's `first_prompt` to the person and ask: "Is this the conversation you mean? It started with: ..." Continue only on a yes. If there are several candidates, offer the newest first.

## 3. Read the facts, not the whole thing

The reader already pulled out what matters: when the record was last written, the last few events, whether a tool call is still open, and how the agent's last message ended. Do not load the whole session file into this conversation; it is large and it is the person's private work.

## 4. Decide

| What the facts show | Verdict | What to tell them |
|---|---|---|
| The record was written seconds or a few minutes ago, or a tool call is open and it is a slow kind of job (installing, downloading, transcribing, building) | **Alive** | It is still working. Say what it is doing and when it last moved. Go back to that window and let it run. Do not stop it |
| The agent's last message ends in a question, or the turn is finished and its last words ask for something | **Waiting for you** | Read them the question in plain words, say what each answer leads to, and send them back to answer it there |
| A tool call is open, nothing has been written for a while, and it is not a slow kind of job | **Probably waiting for a button** | Ask them to look at that window: is there an Allow or approve button, or a choice to pick? If yes, that is what it is waiting for. Pressing it is their decision; read them what it is asking to do |
| Nothing written for a long time, no open question, no button on their screen | **Stopped** | Say so, with how long ago it last did anything. In the same message give the one step for now, how to stop it in that window (the stop button, or Esc in a terminal), and say what comes after it: once that window accepts typing again, they type `/breakthrough-help` there, so it can be looked at from the inside. Naming what comes next is not a second step; they still do one thing and report back |

"A long time" starts at about ten minutes for ordinary work. Slow jobs are different: an install or a download can sit for many minutes with nothing written and still be healthy, so for those look at whether the tool call is open and ask what their screen shows before calling it stopped.

Say times the way the person's clock shows them: "forty minutes ago", or the local time the reader gives (`last_event_local`). The raw timestamps in the record are not local time.

Every verdict carries its evidence in one line: "it last wrote something 20 seconds ago, it is in the middle of installing X", or "nothing since 14:02, forty minutes ago, and its last line was not a question".

## 5. If the record cannot be read

Session records are an internal format of the agent apps. It changes between versions, and on some systems it may be kept somewhere this reader does not know. When the reader says `"readable": false`, finds nothing, or what it prints makes no sense:

- Say plainly that you could not read that session's record.
- Do not guess a verdict from a file you could not read.
- Ask what their screen shows: is something still moving (a spinner, text appearing), is there a button, is there red text, or is nothing moving at all. Work from their answer, and say that you are working from their description.

## Lines

- Never tell them to interrupt a session that is alive.
- Never stop, close, or change the other session yourself. No process is ended from here.
- Never read out more of that session than the first prompt and the last few lines; never paste its contents into a help sheet.
- If Node is not available, do not install it. Go to step 5.
