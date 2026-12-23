# Dear Things: notes for Claude

## About me
I'm learning to build apps, and this is a practice project. I work in QA (ISTQB certified, I know Playwright) and I have a design background, but I'm new to writing code.
Explain what you change and why, in plain words. If I couldn't explain a change in one sentence, slow down and teach me.

## The project
- **SPEC.md** is the source of truth: goal, key decisions, user stories with acceptance criteria, and what is out of scope.
- **design/** holds screenshots of every screen, in light and dark.
- Stack: React + Vite, plain JavaScript. Later: installable as a web app (PWA).
- Data stays on the device (localStorage). Keep all saving and loading in one small storage module, so it can be swapped for a database later.
- English and French from day one: every piece of UI text lives in `en.json` and `fr.json`. No text written directly in components.
- Dark mode follows the phone's setting.

## Look and feel
- Fonts (Google Fonts): **Fraunces** with `font-variation-settings: 'SOFT' 100`, weight 600, for headings, big numbers and main buttons. **Figtree** for everything else.
- Shapes: pill buttons and pill rows, organic blob shapes for item tags, no drop shadows (depth comes from layered tones).
- Words: celebrate, never scold. No money language in the big moments.

### Colors
| Token | Light | Dark |
| --- | --- | --- |
| background | #F3E8EE | #1F1420 |
| surface | #FFFAFC | #2C1F2B |
| surface-2 | #EADCE4 | #3A2A38 |
| line | #E6D6DF | #44323F |
| text | #2B1E27 | #F6ECF2 |
| text-muted | #6E5A68 | #C2AEBC |
| primary | #8E2C5A | #F29BBF |
| on-primary | #FFF5F9 | #2A1020 |
| night (nav, toasts) | #3A2433 | #3A2A38 |
| pink accent | #F2B8CB | #F2B8CB |
| moss (treasured progress) | #4F8A5B | #8FD19E |
| honey (points) | #E0A63A | #F2B84B |
| honey-soft | #FBE6BC | #3E301A |
| tag clothes | #F5C9D7 | #55293D |
| tag beauty | #D9CCF2 | #3B3060 |
| tag tech | #CDE6CF | #27412F |
| velvet (celebration) | #6B2050 | #6B2050 |

## How to work with me
1. Work on **one user story at a time**, in the order of SPEC.md.
2. **Before writing code, show me a short plan** and wait for my OK.
3. Work in small steps. After each step, tell me how to check it by hand against the story's acceptance criteria.
4. Don't add anything that isn't in the spec. If something seems missing or unclear, ask me.
5. Ask before installing any new package, and tell me what it's for.
6. When a story is done, suggest a short commit message.
