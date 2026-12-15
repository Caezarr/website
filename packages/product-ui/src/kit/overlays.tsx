"use client";
import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent, ReactNode } from "react";
import { KitIcon } from "./icons";
import type { IconName } from "./icons";
import { Button, Spinner } from "./primitives";

/*
 * Behaviour reference implementations. In WonkaChat, build these on the
 * shared Radix/Ariakit primitives from @librechat/client; the kit defines the
 * look (kit.css) and the behaviour contract these components demonstrate.
 */

/* -------------------------------------------------------------------------- */
/* Menu                                                                        */
/* -------------------------------------------------------------------------- */

export type MenuEntry =
  | {
      kind?: "item";
      id: string;
      label: string;
      icon?: IconName;
      /** Shortcut or short trailing hint. */
      trail?: string;
      /** Single-select menus: the chosen item shows a check. */
      checked?: boolean;
      tone?: "danger";
      disabled?: boolean;
      /** Keep the menu open after selecting (multi-select, toggles). */
      keepOpen?: boolean;
    }
  | { kind: "label"; id: string; label: string }
  | { kind: "separator"; id: string };

function focusItem(menu: HTMLElement | null, direction: 1 | -1 | "first" | "last") {
  if (!menu) return;
  const items = Array.from(menu.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])'));
  if (!items.length) return;
  const current = items.indexOf(document.activeElement as HTMLElement);
  const index =
    direction === "first"
      ? 0
      : direction === "last"
        ? items.length - 1
        : (current + direction + items.length) % items.length;
  items[index]?.focus();
}

/** The one menu surface: overflow (⋯) menus, view/sort menus, select popups. */
export function MenuList({
  entries,
  onSelect,
  label,
  onClose,
  instant = false,
  id,
  selection = "none",
}: {
  entries: MenuEntry[];
  onSelect: (id: string) => void;
  label: string;
  onClose?: () => void;
  instant?: boolean;
  id?: string;
  selection?: "none" | "single";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (onClose) focusItem(ref.current, "first");
  }, [onClose]);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, 1 | -1 | "first" | "last"> = {
      ArrowDown: 1,
      ArrowUp: -1,
      Home: "first",
      End: "last",
    };
    if (keys[event.key] !== undefined) {
      event.preventDefault();
      focusItem(ref.current, keys[event.key]);
    } else if (event.key === "Escape" || event.key === "Tab") {
      onClose?.();
    }
  };
  return (
    <div
      ref={ref}
      id={id}
      className="wk-menu"
      role="menu"
      aria-label={label}
      data-instant={instant || undefined}
      onKeyDown={onKeyDown}
    >
      {entries.map((entry) => {
        if (entry.kind === "separator") {
          return <div key={entry.id} className="wk-menu-separator" role="separator" />;
        }
        if (entry.kind === "label") {
          return (
            <div key={entry.id} className="wk-menu-label" role="presentation">
              {entry.label}
            </div>
          );
        }
        return (
          <button
            key={entry.id}
            type="button"
            className="wk-menu-item"
            role={selection === "single" ? "menuitemradio" : "menuitem"}
            aria-checked={selection === "single" ? Boolean(entry.checked) : undefined}
            tabIndex={-1}
            data-tone={entry.tone}
            aria-disabled={entry.disabled || undefined}
            onClick={() => {
              if (entry.disabled) return;
              onSelect(entry.id);
              if (!entry.keepOpen) onClose?.();
            }}
          >
            {entry.icon ? <KitIcon name={entry.icon} /> : null}
            <span className="wk-menu-item-label">{entry.label}</span>
            {entry.checked ? (
              <span className="wk-menu-check">
                <KitIcon name="Check" />
              </span>
            ) : entry.trail ? (
              <span className="wk-menu-item-trail">{entry.trail}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * A trigger plus its menu. Opens on click/Enter/Space/ArrowDown, closes on
 * Escape, outside click or selection, and returns focus to the trigger.
 */
export function Menu({
  trigger,
  entries,
  onSelect,
  label,
  align = "start",
  defaultOpen = false,
  selection,
}: {
  trigger: (props: {
    "aria-haspopup": "menu";
    "aria-expanded": boolean;
    "aria-controls"?: string;
    onClick: () => void;
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  }) => ReactNode;
  entries: MenuEntry[];
  onSelect: (id: string) => void;
  label: string;
  align?: "start" | "end";
  defaultOpen?: boolean;
  selection?: "none" | "single";
}) {
  const [open, setOpen] = useState(defaultOpen);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const menuId = useId();
  const close = () => {
    setOpen(false);
    anchorRef.current?.querySelector<HTMLElement>('[aria-haspopup="menu"]')?.focus();
  };
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!anchorRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);
  return (
    <span ref={anchorRef} className="wk-popover-anchor" data-align={align === "end" ? "end" : undefined}>
      {trigger({
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": open ? menuId : undefined,
        onClick: () => setOpen((value) => !value),
        onKeyDown: (event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
          }
        },
      })}
      {open ? (
        <MenuList
          id={menuId}
          entries={entries}
          label={label}
          onSelect={onSelect}
          onClose={close}
          selection={selection}
        />
      ) : null}
    </span>
  );
}

/** Pick one value from a short list. Trigger looks like an input; popup is the menu surface. */
export function Select({
  label,
  options,
  value,
  onChange,
  id,
}: {
  label: string;
  options: { value: string; label: string; icon?: IconName }[];
  value: string;
  onChange: (value: string) => void;
  id?: string;
}) {
  const current = options.find((option) => option.value === value);
  return (
    <Menu
      label={label}
      selection="single"
      onSelect={onChange}
      entries={options.map((option) => ({
        id: option.value,
        label: option.label,
        icon: option.icon,
        checked: option.value === value,
      }))}
      trigger={(props) => (
        <button {...props} id={id} type="button" className="wk-select-trigger" aria-label={`${label}: ${current?.label ?? ""}`}>
          <span>{current?.label}</span>
          <KitIcon name="ChevronsUpDown" />
        </button>
      )}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Dialog                                                                      */
/* -------------------------------------------------------------------------- */

export type DialogSize = "sm" | "md" | "lg";

/**
 * Centered modal on the native <dialog>: focus trap, Esc, inert page.
 * sm 400px confirms, md 560px forms, lg 720px editors. No close X: the
 * footer always offers Cancel.
 */
export function Dialog({
  open,
  onClose,
  size = "md",
  title,
  description,
  children,
  footer,
  dismissible = true,
  initialFocus,
}: {
  open: boolean;
  onClose: () => void;
  size?: DialogSize;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  footer: ReactNode;
  /** False while a request is in flight: Esc and backdrop do nothing. */
  dismissible?: boolean;
  /** CSS selector inside the dialog to focus first. */
  initialFocus?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      openerRef.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
      if (initialFocus) dialog.querySelector<HTMLElement>(initialFocus)?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
      // Focus goes back to whatever opened the dialog.
      openerRef.current?.focus();
      openerRef.current = null;
    }
  }, [open, initialFocus]);
  return (
    <dialog
      ref={ref}
      className="wk-dialog"
      data-size={size === "md" ? undefined : size}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        event.preventDefault();
        if (dismissible) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        if (dismissible) onClose();
      }}
      onClick={(event) => {
        if (dismissible && event.target === ref.current) onClose();
      }}
    >
      {open ? (
        <div className="wk-dialog-panel">
          <h2 id={titleId} className="wk-dialog-title">
            {title}
          </h2>
          {description ? (
            <p id={descriptionId} className="wk-dialog-description">
              {description}
            </p>
          ) : null}
          {children}
          <div className="wk-dialog-footer">{footer}</div>
        </div>
      ) : null}
    </dialog>
  );
}

/**
 * Confirm one action. Name the object in the title ("Delete “Sales brief”?"),
 * repeat the verb on the button. Destructive: focus starts on Cancel, the
 * confirm button is the only solid red in the product.
 */
export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  destructive = false,
  loading = false,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="sm"
      title={title}
      description={description}
      dismissible={!loading}
      initialFocus={destructive ? "[data-role=cancel]" : "[data-role=confirm]"}
      footer={
        <>
          <Button variant="ghost" data-role="cancel" disabled={loading} onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "danger" : "primary"}
            data-role="confirm"
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    />
  );
}

/**
 * Edit typed values. Submit by button or Enter; errors render inline above
 * the footer; success closes the dialog and the caller shows one toast.
 */
export function FormDialog({
  open,
  onClose,
  onSubmit,
  title,
  description,
  submitLabel,
  submitDisabled = false,
  destructive = false,
  size = "md",
  children,
}: {
  open: boolean;
  onClose: () => void;
  /** Resolve to an error string to keep the dialog open, or nothing to close. */
  onSubmit: () => Promise<string | void> | string | void;
  title: string;
  description?: ReactNode;
  submitLabel: string;
  submitDisabled?: boolean;
  destructive?: boolean;
  size?: DialogSize;
  children: ReactNode;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const formId = useId();
  // Clear a stale error each time the dialog opens (state adjusted during render, no effect).
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setError(undefined);
  }
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitDisabled || busy) return;
    setBusy(true);
    const result = await onSubmit();
    setBusy(false);
    if (typeof result === "string") setError(result);
    else onClose();
  };
  return (
    <Dialog
      open={open}
      onClose={onClose}
      size={size}
      title={title}
      description={description}
      dismissible={!busy}
      footer={
        <>
          <Button variant="ghost" disabled={busy} onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form={formId}
            variant={destructive ? "danger" : "primary"}
            disabled={submitDisabled}
            loading={busy}
          >
            {submitLabel}
          </Button>
        </>
      }
    >
      <form id={formId} className="wk-dialog-body" onSubmit={submit} noValidate>
        {children}
      </form>
      {error ? (
        <p className="wk-dialog-error" role="alert">
          {error}
        </p>
      ) : null}
    </Dialog>
  );
}

/* -------------------------------------------------------------------------- */
/* Toast                                                                       */
/* -------------------------------------------------------------------------- */

export type ToastTone = "info" | "success" | "warning" | "error" | "pending";

const toastIcon: Record<Exclude<ToastTone, "pending">, IconName> = {
  info: "Info",
  success: "CheckCircle",
  warning: "AlertTriangle",
  error: "AlertOctagon",
};

/**
 * Result of something the user did. Neutral white card; only the icon is
 * coloured. One toast per action: pending turns into success or error + Retry.
 */
export function Toast({
  tone = "info",
  message,
  action,
  onDismiss,
}: {
  tone?: ToastTone;
  message: string;
  action?: { label: string; onClick: () => void };
  onDismiss?: () => void;
}) {
  return (
    <div
      className="wk-toast"
      data-tone={tone}
      role={tone === "error" ? "alert" : "status"}
      aria-live={tone === "error" ? "assertive" : "polite"}
    >
      {tone === "pending" ? <Spinner /> : <KitIcon name={toastIcon[tone]} />}
      <p>{message}</p>
      {action ? (
        <Button variant="ghost" onClick={action.onClick}>
          {action.label}
        </Button>
      ) : null}
      {onDismiss ? (
        <button type="button" className="wk-icon-button" aria-label="Dismiss" onClick={onDismiss}>
          <KitIcon name="X" size={14} />
        </button>
      ) : null}
    </div>
  );
}

export function ToastStack({ children }: { children: ReactNode }) {
  return (
    <section className="wk-toast-stack" aria-label="Notifications">
      {children}
    </section>
  );
}
