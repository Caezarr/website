import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import {
  Button,
  Checkbox,
  Field,
  IconButton,
  Input,
  Kbd,
  Menu,
  ScopeTabs,
  SearchInput,
  Segmented,
  Select,
  Switch,
  Textarea,
  Tooltip,
  UnderlineTabs,
} from "../../../../../packages/product-ui/src/kit";
import { kitDecorator, Sheet, Specimen } from "./kit-story-layout";

const meta = {
  title: "WonkaChat/Kit/Controls",
  parameters: { layout: "fullscreen" },
  decorators: [kitDecorator],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Buttons: Story = {
  render: () => (
    <Sheet>
      <Specimen title="Variants — one primary per view; secondary is the everyday button">
        <Button variant="primary">Create agent</Button>
        <Button>Edit</Button>
        <Button variant="soft">Open</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="danger-outline">Delete account</Button>
        <Button variant="danger">Delete</Button>
        <Button variant="link">Learn more</Button>
      </Specimen>
      <Specimen title="Sizes — sm 32 (rows, toasts), md 36 (default: dialogs, toolbars), lg 44 (page CTA)">
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg" variant="primary">
          Large
        </Button>
        <Button icon="Plus">With icon</Button>
        <Button trailingIcon="ChevronDown">Menu</Button>
        <Button iconOnly icon="Settings" aria-label="Settings" variant="ghost" />
      </Specimen>
      <Specimen title="States — loading keeps width, sets aria-busy and blocks clicks">
        <Button variant="primary" loading>
          Saving
        </Button>
        <Button disabled>Disabled</Button>
        <Button variant="primary" disabled>
          Disabled
        </Button>
      </Specimen>
      <Specimen title="Icon buttons — 28px in dense rows/cards (44px hit area), 32px in headers">
        <IconButton icon="Pin" label="Pin" />
        <IconButton icon="Pin" label="Unpin" pressed />
        <IconButton icon="MoreHorizontal" label="More actions" size="md" />
        <Tooltip content="Copy link">
          <IconButton icon="Copy" label="Copy link" size="md" />
        </Tooltip>
      </Specimen>
    </Sheet>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const saving = canvas.getByRole("button", { name: "Saving" });
    await expect(saving).toHaveAttribute("aria-busy", "true");
    await expect(saving).toBeDisabled();
  },
};

function FormsDemo() {
  const [name, setName] = useState("Sales brief");
  const [email, setEmail] = useState("camille@");
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("fr");
  const [notify, setNotify] = useState(true);
  const [terms, setTerms] = useState(false);
  const [view, setView] = useState("grid");
  return (
    <Sheet>
      <div style={{ display: "grid", gap: 20, maxWidth: 420 }}>
        <Field label="Agent name" hint="Shown to everyone in your organization." required>
          {(props) => <Input {...props} value={name} onChange={(event) => setName(event.target.value)} />}
        </Field>
        <Field label="Email" error="Enter a full email address, like name@company.com.">
          {(props) => <Input {...props} type="email" value={email} onChange={(event) => setEmail(event.target.value)} />}
        </Field>
        <Field label="Instructions">
          {(props) => <Textarea {...props} placeholder="What should the agent do?" />}
        </Field>
        <Field label="Workspace ID">
          {(props) => <Input {...props} readOnly value="org_6f2a91" />}
        </Field>
        <Field label="Disabled">
          {(props) => <Input {...props} disabled placeholder="Not available on your plan" />}
        </Field>
      </div>
      <Specimen title="Select — short lists; the popup is the shared menu surface">
        <div style={{ width: 192 }}>
          <Select
            label="Language"
            value={language}
            onChange={setLanguage}
            options={[
              { value: "en", label: "English" },
              { value: "fr", label: "Français" },
              { value: "nl", label: "Nederlands" },
            ]}
          />
        </div>
      </Specimen>
      <Specimen title="Search — / focuses it on the page, Esc clears">
        <div style={{ width: 256 }}>
          <SearchInput value={query} onChange={setQuery} label="Search agents" placeholder="Search agents" />
        </div>
        <Kbd>/</Kbd>
      </Specimen>
      <Specimen title="Choice">
        <Switch checked={notify} onChange={setNotify} label="Email notifications" />
        <Checkbox label="I understand" checked={terms} onChange={setTerms} />
        <Checkbox label="Some selected" checked={false} indeterminate onChange={() => {}} />
        <Segmented
          label="View"
          value={view}
          onChange={setView}
          options={[
            { value: "grid", label: "Grid", icon: "LayoutGrid" },
            { value: "list", label: "List", icon: "List" },
          ]}
        />
      </Specimen>
    </Sheet>
  );
}

export const Forms: Story = {
  render: () => <FormsDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
    await expect(canvas.getByRole("alert")).toHaveTextContent("full email address");
    await userEvent.click(canvas.getByRole("button", { name: /Language/ }));
    await userEvent.click(canvas.getByRole("menuitemradio", { name: "English" }));
    await expect(canvas.getByRole("button", { name: /Language: English/ })).toHaveFocus();
    const toggle = canvas.getByRole("switch", { name: "Email notifications" });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-checked", "false");
  },
};

function TabsDemo() {
  const [scope, setScope] = useState("all");
  const [stage, setStage] = useState("build");
  return (
    <Sheet>
      <Specimen title="Scope tabs — filter one list (All / Mine / Shared)">
        <ScopeTabs
          label="Agents"
          value={scope}
          onChange={setScope}
          options={[
            { value: "all", label: "All", count: 24 },
            { value: "mine", label: "Mine", count: 6 },
            { value: "shared", label: "Shared with me", count: 18 },
          ]}
        />
      </Specimen>
      <Specimen title="Underline tabs — stages or views of one object">
        <UnderlineTabs
          label="Agent stages"
          value={stage}
          onChange={setStage}
          options={[
            { value: "build", label: "Build" },
            { value: "eval", label: "Eval" },
            { value: "share", label: "Share" },
          ]}
        />
      </Specimen>
    </Sheet>
  );
}

export const Tabs: Story = {
  render: () => <TabsDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const all = canvas.getByRole("tab", { name: /All/ });
    all.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: /Mine/ })).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tab", { name: /Mine/ })).toHaveFocus();
  },
};

export const OverflowMenu: Story = {
  render: () => (
    <Sheet>
      <Specimen title="Overflow (⋯) menu — grouped by intent, destructive last and separated, opens a confirm">
        <div style={{ minHeight: 320 }}>
          <Menu
            label="Agent actions"
            onSelect={() => {}}
            trigger={(props) => (
              <button {...props} type="button" className="wk-icon-button" data-size="md" aria-label="More actions">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="5" cy="12" r="1.6" />
                  <circle cx="12" cy="12" r="1.6" />
                  <circle cx="19" cy="12" r="1.6" />
                </svg>
              </button>
            )}
            entries={[
              { id: "edit", label: "Edit", icon: "Pencil" },
              { id: "pin", label: "Pin", icon: "Pin" },
              { kind: "separator", id: "s1" },
              { id: "copy", label: "Copy link", icon: "Copy" },
              { id: "share", label: "Share", icon: "Share", trail: "⌘S" },
              { kind: "separator", id: "s2" },
              { id: "archive", label: "Archive", icon: "Archive" },
              { id: "delete", label: "Delete", icon: "Trash", tone: "danger" },
            ]}
          />
        </div>
      </Specimen>
    </Sheet>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "More actions" });
    await userEvent.click(trigger);
    const menu = canvas.getByRole("menu", { name: "Agent actions" });
    await expect(within(menu).getAllByRole("menuitem").at(-1)).toHaveTextContent("Delete");
    await expect(within(menu).getByRole("menuitem", { name: "Edit" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveFocus();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};
