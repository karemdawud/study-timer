# Study timer

A pomodoro timer built with plain HTML, CSS and JavaScript. It counts 25 minutes
of focus, then a 5 minute break, and keeps a count of the focus rounds you
finish. Useful for revision when you want to work in short blocks.

Live page: https://karemdawud.github.io/study-timer/

## How to run it

There is nothing to install and nothing to build.

- Open the live page above, or
- download the three files, keep them in one folder, and double-click `index.html`.

## The files

| File | What it does |
| --- | --- |
| `index.html` | The structure: the label, the big time, the bar and the two buttons. |
| `style.css` | The colours and the size of the numbers. |
| `script.js` | The countdown itself. |

## How to make it your own

**Change the length of the timer.** Open `script.js`. The first two lines of
settings are:

```js
const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;
```

`25 * 60` means 25 minutes times 60 seconds. Change `25` to `50` for a 50 minute
session, or `5` to `10` for a longer break.

**Change the colours.** Open `style.css`. `--accent` is the blue used while you
are focusing, and `--break` is the green used during a break.

**Change the wording.** In `index.html`, edit the `<h1>` and the line inside
`<p class="hint">`.

**Turn the sound off.** In `script.js`, delete the line that says
`playBeep();` inside `switchMode()`.

**Reset the round count.** Open the page, then in the browser's developer tools
delete the `study-timer-rounds` entry under Application, Local Storage.

## How it works, in short

1. `remaining` holds the seconds left. `mode` says whether it is focus or break.
2. `start()` runs `setInterval(tick, 1000)`, which calls `tick` once a second.
3. `tick()` takes one second away. When it reaches zero, `switchMode()` swaps
   focus and break, and the count of finished rounds goes up.
4. `render()` is the only function that touches the page, so the screen always
   matches the numbers in the code.
