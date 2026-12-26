# When the person has to use their own hands

Most people who call this skill have never opened a Terminal or PowerShell window, and are a little afraid of it. The goal is that they do one small thing, see what you told them they would see, and come back.

## Order of preference

1. **You run it.** If the agent can run the command, run it yourself; the person only presses the approve button once. Say in one sentence what the command does before it asks for approval.
2. **They run it, only when you cannot.** There are four real reasons, and no others:
   - it needs administrator rights;
   - it needs a password or a token typed by hand;
   - it needs a sign-in in the browser;
   - it needs the app to be closed and reopened, or the computer restarted.
3. **Before you hand it over, say in one sentence why this step has to be theirs.**

## The first time only

Before the first time you ask them to open one, say once what it is: a window where you give the computer instructions by typing. If something is typed wrong it almost always just answers with a line that makes no sense; it does not break the computer. Say this once, not every time.

## Which computer

Find out yourself whether this is a Mac or Windows (and the system version, if it matters). Do not ask the person. Then give the words for that one system only; never both.

## Every step has four parts

The four parts travel together in one message. Opening the window and pasting the line are one step, not two: a person left alone with an empty window does not know what it is for.

1. **How to open it,** down to the keys. Mac: hold Command and press Space, type `Terminal`, press Enter. Windows: press the Windows key, type `PowerShell`, press Enter. Ask for "Run as administrator" only when the step truly needs it, and say why.
2. **The one line to paste,** in a code block they can copy with one click. Always exactly one line. Say how to paste (Mac: Command and V; Windows: right click, or Ctrl and V) and that they press Enter after.
3. **What they will see.** What success looks like. That a wall of scrolling text is normal. That printing nothing at all can also be success. That when it asks for a password, nothing shows on screen while they type, and that is normal.
4. **What to send back.** The last few lines, or a screenshot. Then stop and wait.

## Rules that do not bend

- One message, one step. No next step until they report back.
- A password or token is typed into the window that asks for it. It is never pasted into this conversation, and you never ask to see it.
- Never hand them a command that deletes or resets something.
- Never hand them a command you made up to get around a refusal (changing system security settings, forcing permissions). If the written route does not work, that is a help sheet.
- If the same step does not pass twice, stop and write the help sheet. Do not try a third way.

## Shortcuts inside the app

Some versions of the agent apps have a terminal panel beside the conversation, or a way to run a command from the message box. These differ between the desktop app, the terminal version and Codex, and they change between versions. Unless you are certain the shortcut exists in the app this person is using right now, give the separate-window instructions: those always work. A sign-in or a password prompt also needs a real window of its own.
