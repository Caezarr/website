import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import catalog from "../../../../../design-system/rules/catalog.json";
import { Badge } from "../../../../../packages/product-ui/src/kit";
import { kitDecorator } from "./kit-story-layout";

type Rule = (typeof catalog.rules)[number] & { validator: { checklist?: string[]; pattern?: string } };

const productRules = (catalog.rules as Rule[]).filter((rule) => rule.id.startsWith("rule.product-"));

const meta = {
  title: "WonkaChat/Kit/Rules",
  decorators: [kitDecorator],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The rules every new WonkaChat feature follows, rendered from design-system/rules/catalog.json. Canonical choices and legacy patterns to avoid: design-system/product/WONKACHAT-KIT.md.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Rulebook: Story = {
  render: () => (
    <div className="wk-page">
      <div className="wk-column" data-width="settings" style={{ gap: 24 }}>
        <header>
          <h1 className="wk-page-title" data-size="settings">
            WonkaChat rules
          </h1>
          <p className="wk-muted" style={{ marginTop: 4 }}>
            {productRules.length} rules · design system {catalog.version}
          </p>
        </header>
        {productRules.map((rule, index) => (
          <section key={rule.id} style={{ display: "grid", gap: 8, paddingTop: 16, borderTop: "1px solid var(--wk-hairline)" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <h2 className="wk-subtitle">
                {index + 1}. {rule.name}
              </h2>
              <Badge tone="outline">{rule.id}</Badge>
              {rule.validator.kind !== "manual" ? <Badge tone="accent">checked by ds:check</Badge> : null}
            </div>
            <p>{rule.description}</p>
            {rule.validator.checklist ? (
              <ul style={{ display: "grid", gap: 4, listStyle: "disc", paddingLeft: 18 }} className="wk-muted">
                {rule.validator.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            <p className="wk-caption">Why: {rule.rationale}</p>
          </section>
        ))}
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole("heading", { level: 2 }).length).toBe(productRules.length);
  },
};
