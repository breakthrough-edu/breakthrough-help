# breakthrough-help

**Stuck in the middle of something with Claude Code or Codex? Type `/breakthrough-help`.**

A skill for the moment when you are working with an AI agent and you cannot tell what is going on: it went quiet, red text scrolled past, it made something you did not ask for, or you just do not know whether it worked. It tells you which kind of stuck this is, shows you why it thinks so, and walks you out one step at a time. If it cannot be fixed on the spot, it writes a one-page help sheet you can show to a person.

## Install

```bash
npx skills add -g breakthrough-edu/breakthrough-help -a claude-code codex -y
```

Then open a **new** session. A skill installed during a session only appears in the next one.

## How to use it

**In the session where you got stuck**, type:

> /breakthrough-help

You can add what you see, in your own words: `/breakthrough-help 它停了, 我不知道是不是坏了`. It also listens for plain sentences such as "I'm stuck", "nothing is happening", 「卡住了」, 「有红字」, 「不知道做对没有」. In Codex, choose it from the skills list or mention it by name.

**If the stuck session is still running and you do not dare touch it, or it shows nothing at all**, do not interrupt it. Open a second session in the same folder and type `/breakthrough-help` there. It will look at the other session from the outside and tell you one of three things: it is still working (wait), it is waiting for you (go and answer it), or it has stopped.

## What it tells you

It checks the simple things first and stops at the first one that fits:

| It says | What that means |
|---|---|
| It is waiting for you | The agent asked a question or is showing a button. It repeats the question in plain words and tells you what each answer does |
| Wrong place | The session is in the wrong folder, or a skill was installed and needs a new session |
| It actually worked | The thing you asked for exists. It shows you where, and explains the red text |
| It misunderstood you | It puts your sentence beside what was made, asks one or two questions, and rewrites the request for you to approve |
| It needs your hands | One step that only you can do. It tells you which keys to press, the one line to paste, what you will see, and what to send back |
| It is really broken | The same thing failed twice, or the cause is out of reach. It writes a help sheet |

Every answer comes with something you can check yourself. If it could not verify something, it says so.

## What it will never do

- Change anything on your computer without telling you in one sentence and waiting for your yes.
- Reinstall, delete, or move your folders.
- Tell you to interrupt something that is still running.
- Give you two things to do at once.
- Ask you to paste a password or a token into the conversation.
- Send anything to anyone. The help sheet stays on your computer until you share it.

## The help sheet

One page, saved as a file (in `00_Inbox` if you have a 2nd Brain, otherwise in the folder you are working in) and shown on screen: what you were trying to do, the prompts you typed, where it went wrong, the exact error, what was tried, and your computer and app version.

Before you see it, passwords, tokens, and other people's names, phone numbers and emails are hidden. That hiding can miss things, so you read the page first and say which lines to remove. Nothing is copied or opened until you say yes.

If your class or your helper gave you a form link, paste the link into the conversation after you have approved the page. The skill copies the page to your clipboard and opens the form. You paste it and press send yourself.

## What it cannot help with

- Claude Code or Codex is not installed, or will not open. Use the install guide you followed.
- Your usage limit is reached. The agent stops answering entirely, so nothing can run, this skill included. Wait for the reset or ask a person.
- There is no network.
- This skill is not installed.

It is also not a business advisor and not a health check of your setup. For "how should I do this", use `breakthrough-ask` or ask your instructor. For "is my 2nd Brain set up correctly", say "diagnose my setup" to `my-second-brain`.

## Good to know

- **Windows: not yet verified on your kind of computer.** The Windows steps are written but have not been checked on a Windows machine. If a step does not match what is on your screen, tell the skill what you see instead of forcing it.
- Looking at another session relies on files the agent apps keep for themselves, in a format that can change. When the skill cannot read them it says so and asks you what your screen shows. It needs Node.js, which you already have if you installed the skill with the command above.
- It answers in the language you write in.

## License

MIT. Built and maintained by [Breakthrough EDU](https://github.com/breakthrough-edu).

This skill directs an AI agent running on your machine to read the conversation you are in, to look at files and session records on your computer, and to write one file into your folder. Review what it proposes before approving it, read the help sheet before you share it, and note that everything here is provided as is, without warranty of any kind (see LICENSE).
