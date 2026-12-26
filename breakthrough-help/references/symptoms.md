# Common situations

A reference for ruling things out, not a procedure. Each row is something people commonly see, what it usually is, and what usually gets them moving. Check the row against what actually happened in this conversation before you say it; a row that looks right and has no evidence is still a guess.

## While working

| What they see | What it usually is | What usually helps |
|---|---|---|
| "It stopped and has been quiet for a long time" | The agent asked a question, or is showing a button, and is waiting for an answer | Scroll up to the question, answer it. Tell them what each answer leads to |
| The agent seems not to know them, asks very basic questions | The session was opened in the wrong folder (the Desktop, Downloads, a cloud drive copy) and not in their own working folder | Open a new session and choose the right folder. Name the folder |
| They type a slash and the skill is not in the list | The skill was installed after this session started, or it has a different name | Open a new session; or list the installed skills and read them the exact name |
| Red text scrolled past | Usually one step complained and the agent carried on, or a warning that changes nothing | Look at whether the thing it was making exists. Explain the red line in one sentence |
| It made something different from what they wanted | The request was one short line and the agent filled the gaps its own way | Put their sentence beside what was made, ask one or two questions, rewrite the request |
| It keeps asking questions and never produces anything | It is trying to get a complete picture first | Tell it to make a first version now and improve it after |
| Everything stopped answering, in every session | The usage limit of their plan was reached | Nothing to fix. It comes back when the limit resets; the app says when |
| "Session expired", "not logged in", or a sign-in page | The login ran out | They sign in again themselves, in the app or the browser. This needs their hands |
| A handoff or a big task refuses to start | A lower model is selected than the task needs | Choose the higher model and try again |
| A file they just made "is not in Documents" | The computer has two user accounts, or the folder is inside a cloud drive | Find where it actually is and show them the full path |

## Right after installing a 2nd Brain

| What they see | What it usually is | What usually helps |
|---|---|---|
| The installer has been sitting there for minutes | It asked them something and is waiting | Scroll up and answer |
| The folders do not look like the ones in the course | The agent built a generic structure of its own, not the product's | Do not delete anything. Say what you see, and write a help sheet so a human decides |
| It was installed before and now behaves oddly | It was installed a second time on top of the first | The route is an update, not a reinstall. Do not reinstall; write a help sheet |
| The 2nd Brain folder cannot be found | It was renamed, created on the Desktop, or opened from a cloud drive | Find it and tell them where it is. Moving it is their decision, with a human helper |
| The two install prompts got mixed up | They were pasted in the wrong order | Go back to the install guide and compare from the first prompt |
| It started asking about their business rooms when they only wanted to install | The session went into moving a room in, not setup | Say so, and tell them the sentence that returns to setup ("continue setup") |

## Windows

| What they see | What it usually is | What usually helps |
|---|---|---|
| `running scripts is disabled on this system` | PowerShell's script permission has not been opened yet | The step in their install guide that opens it. Follow that written step; do not invent another way |
| `UnauthorizedAccess` or "access is denied" | The command was run somewhere that is not PowerShell, or needs administrator | Open PowerShell and run it again; administrator only if the step says so |
| Python was installed and it still says there is none | "Add Python to PATH" was not ticked, or the computer has not been restarted | Restart first. If still missing, a human helper reinstalls with the box ticked |
| Git or Node was installed and nothing changed | The app was not reopened, or the computer not restarted | Close the app completely and open it again; then restart the computer |

## Connecting other tools

| What they see | What it usually is | What usually helps |
|---|---|---|
| A chat tool will not connect | Several accounts are signed in, or the authorization ran out | Confirm which account, then authorize again. This needs their hands |
| A bot does not answer | They have not pressed Start in the bot's chat | Press Start, then say hello again |
| A bot name is refused | The name is already taken | Choose another name |
| A token "was not saved" | The safe way of entering it was not finished | Walk the safe entry again. The token is never pasted into the conversation |

## The room

| What they see | What usually helps |
|---|---|
| The network is slow or keeps dropping | Use a phone hotspot for now and tell whoever runs the room |
| Power cut | Save, carry on with the battery, tell whoever runs the room |
