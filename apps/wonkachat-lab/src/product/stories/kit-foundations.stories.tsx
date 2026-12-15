import type { Meta, StoryObj } from "@storybook/react-vite";
import { KitIcon, kitIconNames } from "../../../../../packages/product-ui/src/kit";
import { kitDecorator, Sheet, Specimen } from "./kit-story-layout";

const meta = {
  title: "WonkaChat/Kit/Foundations",
  decorators: [kitDecorator],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "WonkaChat production tokens (synced from the WonkaChat repo with `bun run ds:sync-wonkachat`) and the kit roles built on them. Components read the `--wk-*` roles, never raw values.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Swatch({ token, name, use }: { token: string; name: string; use: string }) {
  return (
    <figure style={{ width: 168, display: "flex", flexDirection: "column", gap: 6 }}>
      <span
        style={{
          height: 56,
          borderRadius: "var(--wk-radius-card)",
          background: `var(${token})`,
          boxShadow: "inset 0 0 0 1px var(--wk-hairline)",
        }}
      />
      <figcaption>
        <strong style={{ fontWeight: 500 }}>{name}</strong>
        <code className="wk-caption" style={{ display: "block" }}>
          {token}
        </code>
        <span className="wk-caption">{use}</span>
      </figcaption>
    </figure>
  );
}

export const Colors: Story = {
  render: () => (
    <Sheet>
      <Specimen title="Surfaces — shell around, canvas for pages, white only for what you touch">
        <Swatch token="--wk-shell" name="Shell" use="Window, sidebar" />
        <Swatch token="--wk-canvas" name="Canvas" use="Page background" />
        <Swatch token="--wk-surface" name="Surface" use="Cards, inputs, menus, dialogs" />
        <Swatch token="--wk-surface-muted" name="Muted" use="Soft buttons, read-only fields" />
        <Swatch token="--wk-surface-sunken" name="Sunken" use="Segmented track, pills, skeleton" />
        <Swatch token="--wk-hover" name="Hover" use="Translucent ink on any surface" />
        <Swatch token="--wk-active" name="Active" use="Current row, selected tab" />
      </Specimen>
      <Specimen title="Text and lines">
        <Swatch token="--wk-text" name="Text" use="Body, titles" />
        <Swatch token="--wk-text-secondary" name="Secondary" use="Descriptions, meta, resting nav rows" />
        <Swatch token="--wk-hairline" name="Hairline" use="Dividers, card edges" />
        <Swatch token="--wk-border" name="Border" use="Inputs, menus, toolbar buttons" />
        <Swatch token="--wk-border-strong" name="Border strong" use="Card hover, switch off" />
      </Specimen>
      <Specimen title="Accent and status — colours for fills and icons; *-text roles for words">
        <Swatch token="--wk-accent" name="Accent" use="Primary button, focus, checked" />
        <Swatch token="--wk-accent-soft" name="Accent soft" use="Selected, info pill" />
        <Swatch token="--wk-success" name="Success" use="Icons only (text: --wk-success-text)" />
        <Swatch token="--wk-warning" name="Warning" use="Icons only (text: --wk-warning-text)" />
        <Swatch token="--wk-danger" name="Danger" use="Confirm-delete button, errors" />
      </Specimen>
    </Sheet>
  ),
};

export const RadiusAndElevation: Story = {
  render: () => (
    <Sheet>
      <Specimen title="Radius ladder — nested corners are concentric: outer = inner + gap">
        {[
          ["--wk-radius-inner", "4px", "Checkbox, chips inside controls"],
          ["--wk-radius-control", "8px", "Buttons, inputs, rows, tabs, menu items"],
          ["--wk-radius-card", "12px", "Cards, menus (8 + 4 padding), toasts"],
          ["--wk-radius-dialog", "16px", "Dialogs, content frame"],
          ["--wk-radius-composer", "24px", "Composer only"],
        ].map(([token, value, use]) => (
          <figure key={token} style={{ width: 168 }}>
            <span
              style={{
                display: "block",
                height: 64,
                borderRadius: `var(${token})`,
                border: "1px solid var(--wk-border)",
                background: "var(--wk-surface)",
              }}
            />
            <figcaption className="wk-caption" style={{ marginTop: 6 }}>
              <strong style={{ color: "var(--wk-text)", fontWeight: 500 }}>{value}</strong> {use}
            </figcaption>
          </figure>
        ))}
      </Specimen>
      <Specimen title="Elevation">
        {[
          ["--wk-shadow-control", "Controls and resting cards"],
          ["--wk-shadow-card-hover", "Card hover (with a 1-2px lift)"],
          ["--wk-shadow-float", "Menus, popovers, toasts"],
          ["--wk-shadow-overlay", "Large floating panels"],
        ].map(([token, use]) => (
          <figure key={token} style={{ width: 168 }}>
            <span
              style={{
                display: "block",
                height: 64,
                borderRadius: "var(--wk-radius-card)",
                background: "var(--wk-surface)",
                boxShadow: `var(${token})`,
              }}
            />
            <figcaption className="wk-caption" style={{ marginTop: 10 }}>
              {use}
            </figcaption>
          </figure>
        ))}
      </Specimen>
    </Sheet>
  ),
};

export const Typography: Story = {
  render: () => (
    <Sheet>
      <Specimen title="Roles">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <p className="wk-page-title">Page title — GT Sectra 28/32px</p>
          <p className="wk-page-title" data-size="settings">
            Settings title — GT Sectra 25.6px
          </p>
          <p className="wk-title">Dialog and card title — 16px semibold</p>
          <p className="wk-subtitle">Section heading — 15px semibold</p>
          <p>Body and controls — Inter Display 14/20 regular</p>
          <p className="wk-caption">Caption, meta, descriptions — 12/16 secondary</p>
          <p className="wk-section-label">Section label — 13px medium + hairline</p>
        </div>
      </Specimen>
      <Specimen title="Rules">
        <ul className="wk-caption" style={{ display: "grid", gap: 4, listStyle: "disc", paddingLeft: 16 }}>
          <li>Serif only for page titles and editorial moments (chat greeting, markdown headings).</li>
          <li>Nothing under 12px. Inputs are 16px on phones.</li>
          <li>Weights 400, 500, 600 only. Emphasis with weight, never with colour.</li>
          <li>Numbers, counts and dates use tabular figures.</li>
          <li>Section labels are sentence case, not uppercase.</li>
        </ul>
      </Specimen>
    </Sheet>
  ),
};

export const Icons: Story = {
  render: () => (
    <Sheet>
      <Specimen title="Lucide, 16px in rows/menus/buttons, 14px in dense actions, 20px for primary controls">
        {kitIconNames.map((name) => (
          <span
            key={name}
            title={name}
            style={{ display: "grid", placeItems: "center", width: 40, height: 40, color: "var(--wk-text-secondary)" }}
          >
            <KitIcon name={name} />
          </span>
        ))}
      </Specimen>
    </Sheet>
  ),
};

export const Motion: Story = {
  render: () => (
    <Sheet>
      <Specimen title="Durations and easing">
        <table className="wk-table" style={{ maxWidth: 720 }}>
          <thead>
            <tr>
              <th>Token</th>
              <th>Value</th>
              <th>Use</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["hover colour", "100ms ease-out", "Row and button colour changes"],
              ["--ds-motion-duration-fast", "150ms", "Small state changes, popover enter"],
              ["--ds-motion-duration-normal", "200ms", "Dialogs, switches, page enter"],
              ["card lift", "220ms standard", "Card hover lift (1-2px)"],
              ["--ds-motion-duration-expressive", "450ms", "Rare moments only (landing entrance)"],
              ["--ds-motion-easing-standard", "cubic-bezier(.22,1,.36,1)", "Default easing"],
              ["--ds-motion-easing-out", "cubic-bezier(.165,.84,.44,1)", "Pops and entrances"],
            ].map(([token, value, use]) => (
              <tr key={token}>
                <td>
                  <code>{token}</code>
                </td>
                <td className="wk-num">{value}</td>
                <td className="wk-cell-meta">{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Specimen>
      <p className="wk-caption">
        Animate only transform and opacity. Only what changes moves. Quick-pick menus (composer) have no animation.
        Everything collapses to an instant change under prefers-reduced-motion.
      </p>
    </Sheet>
  ),
};
