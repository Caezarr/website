# WonkaChat kit

The WonkaChat kit is how wonka.chat components look and behave. When you build a new WonkaChat feature, start here.

- Code: `packages/product-ui/src/kit/` (`@wonka/product-ui/kit` and `@wonka/product-ui/kit.css`)
- Storybook: the **Kit** section of the WonkaChat lab Storybook (`bun run --cwd apps/wonkachat-lab storybook`): Foundations, Controls, Feedback, Patterns
- Rules: `rule.product-*` in `design-system/rules/catalog.json` (`bun run ds:query -- search product-`)

## Where the values come from

The token values are copied verbatim from WonkaChat production: the `:root` block of `client/src/wonka-design-system.css`, plus a few values from `client/src/style.css`. They land in `kit/tokens.generated.css`, scoped to `.wk`, and the file header records the WonkaChat commit.

```sh
bun run ds:sync-wonkachat -- /path/to/WonkaChat            # refresh
bun run ds:sync-wonkachat -- --check /path/to/WonkaChat    # fail if production drifted
```

`kit.css` composes those tokens into roles (`--wk-shell`, `--wk-text-secondary`, `--wk-radius-card`, and so on), and the components read only those roles. WonkaChat is light-only, so the kit has no dark theme.

## One canonical version per component

Some components are built several ways in production. For each of those, the kit keeps one version, usually the one from the Agents library and Settings pages, which were redesigned most recently. When you work in WonkaChat, use the kit version and do not copy the others.

| Component | Kit (canonical) | Do not copy (legacy in production) |
|---|---|---|
| Primary button | Signal gradient, **8px** radius, 36px (44px page CTA), one per view | 4px `.wonka-signal-button` radius next to 8px siblings; `.wonka-primary-button` as a second primary; `OGDialogTemplate` dark `bg-gray-800` action; `AlertDialogAction` `bg-gray-900`; legacy `.btn-primary` |
| Everyday button | `secondary` (outline, white, `--wk-border`) | Ad-hoc `rounded-md` buttons, raw `<button>` with one-off classes |
| Destructive | `danger-outline` entry point → confirm dialog → solid `danger` button | Red menu items or buttons that delete without confirmation; `text-red-600` vs `#b91c1c` mix |
| Field | 40px, 8px radius, `--wk-border`, blue-400 border + 3px halo on focus, red border + message on error | The 48px auth field, the 12px-radius builder field, grey `SecretInput`/`InputNumber`, border-only focus, `Select` trigger with no focus style |
| Menu / dropdown / select popup | One surface: 12px radius, 4px padding, float shadow, 32px items (44px touch), 8px item radius, ink hover | Radix `DropdownMenu` hard-coded `bg-white` / `gray-100` at 6px radius; `.popover-ui` 16px; `.wonka-floating-menu` 8px; `bg-black/[0.075]` hover |
| Tabs | Scope tabs (soft pill) for filtering a list; underline tabs (blue-600) for stages | Underline in brand-500 vs blue-600; `AnimatedTabs` |
| Dialog | 16px radius, 20px padding, 400 / 560 / 720px, no close X, footer Cancel + action | `OGDialogContent` 12px / 24px with 80% black overlay; legacy `Dialog.tsx` 8px; `AlertDialog` greys |
| Toast | White card, only the icon coloured, ink actions, one toast per action | Toast close/actions still using white-on-colour classes (invisible on the white card) |
| Tooltip | Dark ink chip, 12px, 6px radius | Two `.tooltip` definitions (12px vs 16px) |
| Skeleton | Sheen (`.wonka-skeleton` look), same box as the content | `animate-pulse` `Skeleton` |
| Library card | Agents card (12px, hairline, 2px lift, corner actions on hover); title button stretched over the card | Projects card (`shadow-md`, 16px semibold title), Templates card (gradient cover); `role=button` cards with buttons inside |
| Section label | 13px medium secondary + hairline rule, sentence case | 11px uppercase eyebrows inside menus and Projects |
| Secondary text | `--wk-text-secondary` = production `--text-secondary` (`#636359`, 4.5:1 or more everywhere) | Production used `#76766b` (under 4.5:1 on canvas, sidebar and hover fills) until AB#7495 |

## Rules for new features

The rules below are the short version. Each one is in the rule catalog with a checklist.

1. **Use the kit first** (`rule.product-kit-first`). If the kit does not have the component you need, add it to the kit before using it in the product.
2. **Shell, canvas, white** (`rule.product-surfaces`). Pages sit on canvas, cards and controls are white, hover is translucent ink, and the current item is ink-active. Selection in navigation is never blue.
3. **Radius ladder 4 / 8 / 12 / 16 / 24, concentric** (`rule.product-nested-radius`).
4. **One primary action per view** (`rule.product-one-primary`).
5. **Every state** (`rule.product-interaction-states`): hover, a visible focus, pressed, disabled, loading and selected.
6. **44px on touch** (`rule.product-touch-targets`).
7. **4.5:1 text contrast** (`rule.product-text-contrast`). Status colours are for icons; words use the `*-text` roles.
8. **Short motion** (`rule.product-motion`): 100 / 150 / 200 / 220ms, only transform and opacity, and respect reduced motion. Quick-pick menus have no animation.
9. **One menu surface** (`rule.product-menus`). The destructive item goes last, after a separator. Hide items the user has no permission for rather than disabling them.
10. **Destructive flow** (`rule.product-destructive-flow`):
    - The dialog names the object, and the confirm button repeats the verb.
    - Focus starts on Cancel.
    - After confirming, remove the row optimistically and show one toast that goes from pending to the result.
11. **Loading, empty and error states for every list** (`rule.product-data-states`).
12. **One column per page type** (`rule.product-page-layout`): Settings 768px, libraries 1024px, chat 768px or 896px at xl, auth 440px. Below 768px the sidebar becomes a drawer.
13. **Settings rows** (`rule.product-settings-rows`): toggles and selects apply immediately, typed values open a form dialog, and destructive rows use `danger-outline`.
14. **Tokens stay in sync** (`rule.product-token-sync`).

## Product patterns run on the kit

`packages/product-ui` (the **WonkaChat/Product** stories: builder, connectors, settings, templates, workspace) renders inside the kit root (`.wk.wp`). Its styles read the kit roles (`--wk-*`), so colours, borders, radius, shadows and focus are the production values. Its actions render the kit `Button`. It no longer loads the website brand tokens.

## Follow-ups for WonkaChat production

The audit found these production issues. Items 1 to 7 and the stale `DESIGN.md` were filed in Azure DevOps (AB numbers below). Items 1 to 5 and 7 are merged into `dev`; 6 and the `DESIGN.md` refresh are approved and waiting to merge. Items 8 to 10 are still open.

1. Change `--text-secondary` / `--text-tertiary` (`#76766b`) to an AA-safe value. Done: `#636359`, synced into the kit. (AB#7495)
2. Fix the primary button radius: `.wonka-signal-button` is 4px while every sibling is 8px. Remove `.wonka-primary-button` as a second primary. (AB#7498)
3. Move Radix `DropdownMenu` onto tokens (it uses hard-coded `bg-white`, `gray-100` and `text-gray-700`) and align all menus on one surface and item height. (AB#7497)
4. Fix the toast close and secondary action, which use white-on-colour classes on a white card. (AB#7496)
5. Give the `Select` trigger a focus style (it has `focus:outline-none` and nothing replaces it). `Textarea` uses `:focus` instead of `:focus-visible`. (AB#7499)
6. Stop the Agents card from nesting buttons: it is `role=button` with the pin and ⋯ buttons inside it (axe `nested-interactive`). Use a stretched title button instead. (AB#7500)
7. Replace `OGDialogTemplate`'s dark `selection` button and `AlertDialogAction`'s `bg-gray-900` with `Button variant="submit|destructive"`. (AB#7501)
8. Bring the Projects and Templates cards, skeletons and section labels to the Agents look.
9. Remove the duplicate `.tooltip` rule (12px vs 16px).
10. Delete the unused `ToolsDropdown.tsx` / `MCPSubMenu.tsx`. (The stale root `DESIGN.md` is refreshed in AB#7494.)

## What the kit does not do

- The overlays (`Menu`, `Dialog`) are reference implementations. They use native elements so that Storybook can test their behaviour. In WonkaChat, build them on the shared Radix/Ariakit primitives in `@librechat/client`, and match the look and the behaviour shown in the kit.
- It does not cover the composer, message rendering, the model picker or the agent builder. The existing lab components and the **Product/** stories document those.
