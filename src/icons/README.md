# Icons

Everything about the icons of the design system lives in this folder.

| File | What it is | Edited by hand? |
|---|---|---|
| `svg/` | One SVG file per icon. The source of truth. Lucide 1.94.0, license in `LICENSE-lucide.txt`. | Only to add our own icons |
| `usage.json` | What an icon means in Forge. Lists only the icons with a decided meaning. | Yes |
| `createIcon.tsx`, `index.ts` | The code that turns an icon into a component. | Rarely |
| `icons.generated.ts` | Built by `npm run icons`. Not committed. | Never |

After any change run `npm run icons`. It checks the SVG files and `usage.json` and stops with the file and the reason when something does not match.

## Change what an icon means

Edit its line in `usage.json`:

- `use` says where the icon belongs. Start with `Reserved for …` when `purpose` is `single` and with `Known uses: …` when it is `multi`.
- `notFor` says where it must not be used, for example `a single person` or `labels and generic tags`. Leave it empty (`""`) when there is nothing to say.
- `group` moves the icon to another group.
- `purpose` is `single` (reserved for one meaning) or `multi` (allowed in several places).

`npm run icons` copies `use` and `notFor` into the code as a comment above the icon, so the meaning is visible wherever the icon is imported. An icon with no line gets the comment "Not in the Forge set yet".

## Give a meaning to one more icon

Add a line to `icons` in `usage.json`. The key is the SVG file name without `.svg`:

```json
"trash": { "group": "controls", "purpose": "single", "use": "Reserved for deleting an item.", "notFor": "closing or dismissing" }
```

The order of the lines is the order on the Storybook page `Foundations / Icons / Usage`.

## Add a group

Add it to `groups` in `usage.json` with a `title` and a `description`, then use its key in `group`.

## Add our own icon

1. Put the SVG into `svg/`. It must follow the same contract as the Lucide icons: `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, round caps and joins, only flat shapes inside.
2. Add a line to `usage.json` if its meaning in Forge is decided.
3. Run `npm run icons`.
