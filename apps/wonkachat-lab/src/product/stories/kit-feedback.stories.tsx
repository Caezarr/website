import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import {
  Avatar,
  Badge,
  Button,
  ConfirmDialog,
  CountBadge,
  EmptyState,
  ErrorState,
  Field,
  FormDialog,
  Input,
  Notice,
  Skeleton,
  Tag,
  Toast,
  ToastStack,
} from "../../../../../packages/product-ui/src/kit";
import type { ToastTone } from "../../../../../packages/product-ui/src/kit";
import { kitDecorator, Sheet, Specimen } from "./kit-story-layout";

const meta = {
  title: "WonkaChat/Kit/Feedback",
  parameters: { layout: "fullscreen" },
  decorators: [kitDecorator],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const BadgesTagsAvatars: Story = {
  render: () => (
    <Sheet>
      <Specimen title="Badges — status words; colour never carries meaning alone">
        <Badge>Draft</Badge>
        <Badge tone="accent">New</Badge>
        <Badge tone="success" dot>
          Connected
        </Badge>
        <Badge tone="warning" dot>
          Expires soon
        </Badge>
        <Badge tone="danger" dot>
          Failed
        </Badge>
        <Badge tone="outline">SSO</Badge>
        <CountBadge count={3} label="3 filters active" />
      </Specimen>
      <Specimen title="Tags — user labels; removable in filters">
        <Tag>Sales</Tag>
        <Tag onRemove={() => {}}>Finance</Tag>
      </Specimen>
      <Specimen title="Avatars — square for agents/projects/apps, round for people">
        <Avatar name="Sales brief" />
        <Avatar name="Invoice checker" />
        <Avatar name="Camille Martin" round />
        <Avatar name="Jordy Callens" round size="sm" />
        <Avatar name="Onboarding" size="lg" />
      </Specimen>
    </Sheet>
  ),
};

export const Notices: Story = {
  render: () => (
    <Sheet>
      <div style={{ display: "grid", gap: 12, maxWidth: 640 }}>
        <Notice>Changes apply to new conversations only.</Notice>
        <Notice tone="info" action={<Button size="sm" variant="ghost">Switch</Button>}>
          A faster model is available for this agent.
        </Notice>
        <Notice tone="warning" title="Seats almost full">
          8 of 10 seats are used. Invite fewer people or upgrade the plan.
        </Notice>
        <Notice tone="danger" title="Connector disconnected">
          Microsoft 365 needs to be reconnected before this agent can run.
        </Notice>
      </div>
    </Sheet>
  ),
};

function ToastDemo() {
  const [tone, setTone] = useState<ToastTone>("pending");
  return (
    <Sheet>
      <Specimen title="One toast per action: pending turns into the result">
        <Button size="sm" onClick={() => setTone("pending")}>
          Pending
        </Button>
        <Button size="sm" onClick={() => setTone("success")}>
          Success
        </Button>
        <Button size="sm" onClick={() => setTone("error")}>
          Error
        </Button>
      </Specimen>
      <ToastStack>
        <Toast
          tone={tone}
          message={
            tone === "pending"
              ? "Deleting “Sales brief”…"
              : tone === "success"
                ? "“Sales brief” deleted"
                : "Could not delete “Sales brief”."
          }
          action={tone === "error" ? { label: "Retry", onClick: () => setTone("pending") } : undefined}
          onDismiss={tone === "pending" ? undefined : () => {}}
        />
        <Toast tone="info" message="Link copied" onDismiss={() => {}} />
        <Toast tone="warning" message="You are offline. Changes will sync when you reconnect." />
      </ToastStack>
    </Sheet>
  );
}

export const Toasts: Story = {
  render: () => <ToastDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Error" }));
    await expect(canvas.getByRole("alert")).toHaveTextContent("Could not delete");
    await expect(canvas.getByRole("button", { name: "Retry" })).toBeInTheDocument();
  },
};

export const LoadingEmptyError: Story = {
  render: () => (
    <Sheet>
      <Specimen title="Loading — a skeleton with the same box as the content (no layout shift)">
        <div
          className="wk-card"
          role="status"
          aria-busy="true"
          aria-label="Loading agents"
          style={{ width: 304, cursor: "default" }}
        >
          <Skeleton width={32} height={32} shape="block" />
          <div style={{ display: "grid", gap: 8 }}>
            <Skeleton width="40%" height={14} />
            <Skeleton height={12} />
            <Skeleton width="70%" height={12} />
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: "auto" }}>
            <Skeleton width={20} height={20} shape="circle" />
            <Skeleton width={64} height={12} />
          </div>
        </div>
      </Specimen>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        <EmptyState
          title="No agents match “invoice”"
          hint="Try another word or clear the filters."
          action={<Button size="sm">Clear filters</Button>}
        />
        <EmptyState
          framed
          icon="Folder"
          title="No projects yet"
          hint="Projects group chats, files and instructions."
          action={
            <Button size="sm" icon="Plus">
              New project
            </Button>
          }
        />
        <ErrorState
          title="Agents could not load"
          message="The server did not answer in time."
          onRetry={() => {}}
        />
      </div>
    </Sheet>
  ),
};

function DialogsDemo() {
  const [confirm, setConfirm] = useState(false);
  const [form, setForm] = useState(false);
  const [deleteAccount, setDeleteAccount] = useState(false);
  const [typed, setTyped] = useState("");
  const [name, setName] = useState("Northstar");
  return (
    <Sheet>
      <Specimen title="Confirm (sm 400) · Form (md 560) · Typed gate for irreversible account actions">
        <Button variant="danger-outline" onClick={() => setConfirm(true)}>
          Delete agent
        </Button>
        <Button onClick={() => setForm(true)}>Rename organization</Button>
        <Button variant="danger-outline" onClick={() => setDeleteAccount(true)}>
          Delete account
        </Button>
      </Specimen>
      <ConfirmDialog
        open={confirm}
        onClose={() => setConfirm(false)}
        onConfirm={() => setConfirm(false)}
        destructive
        title="Delete “Sales brief”?"
        description="Its conversations stay, but nobody can use the agent again."
        confirmLabel="Delete"
      />
      <FormDialog
        open={form}
        onClose={() => setForm(false)}
        title="Organization name"
        description="Shown to members and on invitations."
        submitLabel="Save"
        submitDisabled={!name.trim()}
        onSubmit={() => (name.trim().length < 3 ? "Use at least 3 characters." : undefined)}
      >
        <Field label="Name">
          {(props) => <Input {...props} value={name} onChange={(event) => setName(event.target.value)} />}
        </Field>
      </FormDialog>
      <FormDialog
        open={deleteAccount}
        onClose={() => {
          setDeleteAccount(false);
          setTyped("");
        }}
        destructive
        size="sm"
        title="Delete your account?"
        description="This removes your chats, agents and files. It cannot be undone."
        submitLabel="Delete account"
        submitDisabled={typed !== "camille@northstar.io"}
        onSubmit={() => undefined}
      >
        <Field label="Type your email to confirm" hint="camille@northstar.io">
          {(props) => <Input {...props} value={typed} onChange={(event) => setTyped(event.target.value)} />}
        </Field>
      </FormDialog>
    </Sheet>
  );
}

export const Dialogs: Story = {
  render: () => <DialogsDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const opener = canvas.getByRole("button", { name: "Delete agent" });
    await userEvent.click(opener);
    const dialog = await canvas.findByRole("dialog", { name: "Delete “Sales brief”?" });
    // Destructive confirms start on Cancel so Enter never destroys by accident.
    await expect(within(dialog).getByRole("button", { name: "Cancel" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(opener).toHaveFocus());

    await userEvent.click(canvas.getByRole("button", { name: "Delete account" }));
    const gate = await canvas.findByRole("dialog", { name: "Delete your account?" });
    await expect(within(gate).getByRole("button", { name: "Delete account" })).toBeDisabled();
    await userEvent.type(within(gate).getByRole("textbox"), "camille@northstar.io");
    await expect(within(gate).getByRole("button", { name: "Delete account" })).toBeEnabled();
    await userEvent.click(within(gate).getByRole("button", { name: "Cancel" }));
  },
};
