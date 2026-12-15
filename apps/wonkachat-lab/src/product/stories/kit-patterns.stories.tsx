import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import {
  AccountButton,
  AppShell,
  Avatar,
  Badge,
  Button,
  ConfirmDialog,
  CountBadge,
  EmptyState,
  IconButton,
  KitIcon,
  LibraryCard,
  LibraryPage,
  Menu,
  NavGroup,
  NavRow,
  ScopeTabs,
  SearchInput,
  Select,
  SettingRow,
  SettingsEditRow,
  SettingsHubCard,
  SettingsPage,
  SectionLabel,
  Sidebar,
  Switch,
  Toolbar,
} from "../../../../../packages/product-ui/src/kit";
import type { MenuEntry } from "../../../../../packages/product-ui/src/kit";
import { kitDecorator } from "./kit-story-layout";

const meta = {
  title: "WonkaChat/Kit/Patterns",
  decorators: [kitDecorator],
  parameters: { layout: "fullscreen" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const rowActions: MenuEntry[] = [
  { id: "rename", label: "Rename", icon: "Pencil" },
  { id: "share", label: "Share", icon: "Share" },
  { kind: "separator", id: "s" },
  { id: "delete", label: "Delete", icon: "Trash", tone: "danger" },
];

function MoreMenu({ label, entries = rowActions, onSelect = () => {} }: { label: string; entries?: MenuEntry[]; onSelect?: (id: string) => void }) {
  return (
    <Menu
      label={label}
      align="end"
      entries={entries}
      onSelect={onSelect}
      trigger={(props) => (
        <button {...props} type="button" className="wk-icon-button" aria-label={label}>
          <KitIcon name="MoreHorizontal" size={14} />
        </button>
      )}
    />
  );
}

function AppSidebar({ current = "agents" }: { current?: string }) {
  return (
    <Sidebar footer={<AccountButton name="Camille Martin" />}>
      <NavRow icon="SquarePen" label="New chat" current={current === "chat"} />
      <NavRow icon="Bot" label="Agents" current={current === "agents"} />
      <NavRow icon="Folder" label="Projects" current={current === "projects"} />
      <NavGroup label="Today">
        <NavRow label="Q4 pipeline review" actions={<MoreMenu label="Chat actions: Q4 pipeline review" />} />
        <NavRow label="Draft the onboarding email for Northstar" actions={<MoreMenu label="Chat actions: onboarding email" />} />
      </NavGroup>
      <NavGroup label="Previous 7 days">
        <NavRow label="Invoice anomalies" actions={<MoreMenu label="Chat actions: Invoice anomalies" />} />
        <NavRow label="Competitor scan" actions={<MoreMenu label="Chat actions: Competitor scan" />} />
      </NavGroup>
    </Sidebar>
  );
}

export const SidebarNav: Story = {
  render: () => (
    <div style={{ height: 560, display: "flex", gap: 24, background: "var(--wk-shell)" }}>
      <AppSidebar />
      <Sidebar collapsed label="Main, collapsed">
        <NavRow icon="SquarePen" label="New chat" collapsed />
        <NavRow icon="Bot" label="Agents" collapsed current />
        <NavRow icon="Folder" label="Projects" collapsed />
      </Sidebar>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const current = canvas.getAllByRole("link", { name: "Agents" })[0];
    await expect(current).toHaveAttribute("aria-current", "page");
  },
};

const agents = [
  { name: "Sales brief", description: "Turns a CRM account into a one-page brief before every call.", author: "Camille Martin", updated: "2d ago", pinned: true },
  { name: "Invoice checker", description: "Flags invoices that do not match the purchase order.", author: "Jordy Callens", updated: "5d ago" },
  { name: "Onboarding", description: "Answers new joiners with the handbook and the HR policies.", author: "Antoine Percy", updated: "1w ago" },
  { name: "Competitor scan", author: "Camille Martin", updated: "3w ago" },
];

function AgentsLibrary({ empty = false }: { empty?: boolean }) {
  const [scope, setScope] = useState("all");
  const [query, setQuery] = useState(empty ? "invoice 2019" : "");
  const [view, setView] = useState("grid");
  const [pending, setPending] = useState<string>();
  const items = empty ? [] : agents;
  return (
    <LibraryPage
      title="Agents"
      subtitle="Assistants your team built, ready to use in any chat."
      actions={
        <>
          <Button variant="ghost">Browse templates</Button>
          <Button variant="primary" size="lg" icon="Plus">
            Create agent
          </Button>
        </>
      }
    >
      <Toolbar
        start={
          <ScopeTabs
            label="Agents scope"
            value={scope}
            onChange={setScope}
            options={[
              { value: "all", label: "All" },
              { value: "mine", label: "Mine" },
              { value: "shared", label: "Shared" },
            ]}
          />
        }
        end={
          <>
            <Button icon="Filter" className="wk-filter-trigger" data-active>
              Filters <CountBadge count={2} label="2 filters active" />
            </Button>
            <SearchInput value={query} onChange={setQuery} label="Search agents" placeholder="Search agents" />
            <Menu
              label="View options"
              align="end"
              selection="single"
              onSelect={setView}
              entries={[
                { kind: "label", id: "l1", label: "View" },
                { id: "grid", label: "Grid", icon: "LayoutGrid", checked: view === "grid", keepOpen: true },
                { id: "list", label: "List", icon: "List", checked: view === "list", keepOpen: true },
              ]}
              trigger={(props) => <Button {...props} iconOnly icon="MoreHorizontal" aria-label="View options" />}
            />
          </>
        }
      />
      {items.length === 0 ? (
        <EmptyState
          title={`No agents match “${query}”`}
          hint="Try another word or search all agents."
          action={
            <Button size="sm" onClick={() => setQuery("")}>
              Search all agents
            </Button>
          }
        />
      ) : view === "grid" ? (
        <>
          <SectionLabel>All agents</SectionLabel>
          <div className="wk-grid" role="list">
            {items.map((agent) => (
              <div role="listitem" key={agent.name} style={{ display: "flex" }}>
                <div style={{ width: "100%" }}>
                  <LibraryCard
                    {...agent}
                    onOpen={() => {}}
                    corner={
                      <>
                        <IconButton icon="Pin" label={agent.pinned ? `Unpin ${agent.name}` : `Pin ${agent.name}`} pressed={agent.pinned} />
                        <MoreMenu label={`Actions for ${agent.name}`} onSelect={(id) => id === "delete" && setPending(agent.name)} />
                      </>
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="wk-table-wrap">
          <table className="wk-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Owner</th>
                <th>Status</th>
                <th>Last used</th>
                <th>
                  <span className="wk-sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((agent) => (
                <tr key={agent.name}>
                  <td>
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Avatar name={agent.name} size="sm" />
                      <span style={{ fontWeight: 500 }}>{agent.name}</span>
                    </span>
                  </td>
                  <td className="wk-cell-meta">{agent.author}</td>
                  <td>{agent.pinned ? <Badge tone="accent">Pinned</Badge> : <Badge>Private</Badge>}</td>
                  <td className="wk-cell-meta wk-num">{agent.updated}</td>
                  <td style={{ textAlign: "right" }}>
                    <span className="wk-reveal">
                      <MoreMenu label={`Actions for ${agent.name}`} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ConfirmDialog
        open={Boolean(pending)}
        onClose={() => setPending(undefined)}
        onConfirm={() => setPending(undefined)}
        destructive
        title={`Delete “${pending}”?`}
        description="Its conversations stay, but nobody can use the agent again."
        confirmLabel="Delete"
      />
    </LibraryPage>
  );
}

export const LibraryPageGrid: Story = {
  name: "Library page (Agents)",
  render: () => (
    <div style={{ height: 820 }}>
      <AppShell sidebar={<AppSidebar />}>
        <AgentsLibrary />
      </AppShell>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Sales brief" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Actions for Invoice checker" }));
    await userEvent.click(canvas.getByRole("menuitem", { name: "Delete" }));
    const dialog = await canvas.findByRole("dialog", { name: "Delete “Invoice checker”?" });
    await expect(within(dialog).getByRole("button", { name: "Cancel" })).toHaveFocus();
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
  },
};

export const LibraryPageEmpty: Story = {
  name: "Library page — filtered empty",
  render: () => (
    <div style={{ height: 560 }}>
      <AppShell sidebar={<AppSidebar />}>
        <AgentsLibrary empty />
      </AppShell>
    </div>
  ),
};

function SettingsSidebar() {
  return (
    <Sidebar label="Settings" footer={<NavRow icon="LogOut" label="Log out" tone="danger" />}>
      <NavRow icon="ArrowLeft" label="Back to app" />
      <NavGroup label="You">
        <NavRow icon="User" label="Account" />
        <NavRow icon="Sliders" label="Preferences" current />
        <NavRow icon="Bell" label="Notifications" />
        <NavRow icon="Database" label="Data controls" />
      </NavGroup>
      <NavGroup label="Organization">
        <NavRow icon="Settings" label="General" />
        <NavRow icon="Users" label="Members" />
        <NavRow icon="Shield" label="Security" />
      </NavGroup>
    </Sidebar>
  );
}

function PreferencesPage() {
  const [language, setLanguage] = useState("fr");
  const [enter, setEnter] = useState(true);
  const [sources, setSources] = useState(false);
  const [clear, setClear] = useState(false);
  return (
    <SettingsPage title="Preferences" description="How WonkaChat looks and behaves for you." onBack={() => {}}>
      <SettingRow label="Language" controlId="pref-language">
        <Select
          id="pref-language"
          label="Language"
          value={language}
          onChange={setLanguage}
          options={[
            { value: "en", label: "English" },
            { value: "fr", label: "Français" },
            { value: "nl", label: "Nederlands" },
          ]}
        />
      </SettingRow>
      <SettingRow label="Send with Enter" description="Shift + Enter adds a new line." controlId="pref-enter">
        <Switch id="pref-enter" checked={enter} onChange={setEnter} />
      </SettingRow>
      <SettingRow label="Show sources under answers" controlId="pref-sources">
        <Switch id="pref-sources" checked={sources} onChange={setSources} />
      </SettingRow>
      <SettingsEditRow label="Custom instructions" value="Answer in French, keep it short, cite the CRM." onEdit={() => {}} />
      <SettingsEditRow label="Signature" onEdit={() => {}} />
      <SettingRow label="Delete all chats" description="Projects and agents are kept.">
        <Button size="sm" variant="danger-outline" onClick={() => setClear(true)}>
          Delete all
        </Button>
      </SettingRow>
      <ConfirmDialog
        open={clear}
        onClose={() => setClear(false)}
        onConfirm={() => setClear(false)}
        destructive
        title="Delete all chats?"
        description="All 128 conversations are removed for good."
        confirmLabel="Delete"
      />
    </SettingsPage>
  );
}

export const SettingsPagePattern: Story = {
  name: "Settings page",
  render: () => (
    <div style={{ height: 720 }}>
      <AppShell sidebar={<SettingsSidebar />}>
        <PreferencesPage />
      </AppShell>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("switch", { name: "Send with Enter" });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-checked", "false");
    await expect(canvas.getByText("Not set")).toBeVisible();
  },
};

export const SettingsHome: Story = {
  render: () => (
    <div style={{ height: 640 }}>
      <AppShell sidebar={<SettingsSidebar />}>
        <div className="wk-page">
          <div className="wk-column" data-width="settings" style={{ gap: 32 }}>
            <h1 className="wk-page-title" data-size="settings">
              Settings
            </h1>
            <section style={{ display: "grid", gap: 8 }}>
              <SectionLabel>You</SectionLabel>
              <div className="wk-hub-grid">
                <SettingsHubCard icon="User" title="Account" description="Name, email, password and two-step login." status={<Badge tone="success">2FA on</Badge>} />
                <SettingsHubCard icon="Sliders" title="Preferences" description="Language, sending and display." />
                <SettingsHubCard icon="Bell" title="Notifications" description="What reaches you and where." />
              </div>
            </section>
            <section style={{ display: "grid", gap: 8 }}>
              <SectionLabel>Organization</SectionLabel>
              <div className="wk-hub-grid">
                <SettingsHubCard icon="Users" title="Members" description="Invite people and manage roles." status={<Badge>12</Badge>} />
                <SettingsHubCard icon="Shield" title="Security" description="SSO, domains and sessions." />
                <SettingsHubCard icon="Info" title="Help center" description="Guides and answers." external />
              </div>
            </section>
          </div>
        </div>
      </AppShell>
    </div>
  ),
};
