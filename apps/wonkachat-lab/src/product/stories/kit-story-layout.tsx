import type { Decorator } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { KitTheme } from "../../../../../packages/product-ui/src/kit";
import "../../../../../packages/product-ui/src/kit/kit.css";

/** WonkaChat is light-only, so kit stories ignore the toolbar theme. */
export const kitDecorator: Decorator = (Story) => (
  <KitTheme>
    <Story />
  </KitTheme>
);

export function Specimen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 style={{ marginBottom: 12 }}>{title}</h2>
      <div className="wk-specimen-row">{children}</div>
    </section>
  );
}

export function Sheet({ children }: { children: ReactNode }) {
  return <div className="wk-specimen">{children}</div>;
}
