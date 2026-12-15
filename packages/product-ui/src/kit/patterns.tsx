"use client";
import type { ReactNode } from "react";
import { KitIcon } from "./icons";
import type { IconName } from "./icons";
import { Avatar, Button, IconButton, Tooltip } from "./primitives";

/* -------------------------------------------------------------------------- */
/* App shell and sidebar                                                       */
/* -------------------------------------------------------------------------- */

/** Shell colour around, canvas frame inside with a 16px radius and an 8px gap. */
export function AppShell({ sidebar, children }: { sidebar: ReactNode; children: ReactNode }) {
  return (
    <div className="wk-shell">
      {sidebar}
      <main className="wk-frame">{children}</main>
    </div>
  );
}

export function Sidebar({
  children,
  footer,
  collapsed = false,
  label = "Main",
}: {
  children: ReactNode;
  footer?: ReactNode;
  collapsed?: boolean;
  label?: string;
}) {
  return (
    <nav className="wk-sidebar" aria-label={label} data-collapsed={collapsed || undefined}>
      {children}
      {footer ? <div className="wk-nav-footer">{footer}</div> : null}
    </nav>
  );
}

/**
 * The sidebar row: 32px, quiet secondary text, ink hover, ink-active when
 * current. Never bold, never blue. Secondary actions reveal on hover/focus
 * and stay visible on touch and on the current row.
 */
export function NavRow({
  label,
  icon,
  href = "#",
  current = false,
  actions,
  collapsed = false,
  tone,
  onClick,
}: {
  label: string;
  icon?: IconName;
  href?: string;
  current?: boolean;
  actions?: ReactNode;
  collapsed?: boolean;
  tone?: "danger";
  onClick?: () => void;
}) {
  const row = (
    <div className="wk-nav-row" data-current={current || undefined} data-tone={tone}>
      {icon ? <KitIcon name={icon} /> : null}
      <a
        className="wk-nav-label"
        href={href}
        aria-label={collapsed ? label : undefined}
        aria-current={current ? "page" : undefined}
        onClick={(event) => {
          if (onClick) {
            event.preventDefault();
            onClick();
          }
        }}
      >
        {collapsed ? null : label}
      </a>
      {actions && !collapsed ? <span className="wk-reveal">{actions}</span> : null}
    </div>
  );
  return collapsed ? (
    <Tooltip content={label} side="right">
      {row}
    </Tooltip>
  ) : (
    row
  );
}

export function NavGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="wk-nav-group" role="group" aria-label={label}>
      <p className="wk-nav-group-label">{label}</p>
      {children}
    </div>
  );
}

export function AccountButton({ name, onClick }: { name: string; onClick?: () => void }) {
  return (
    <button type="button" className="wk-nav-row" onClick={onClick} style={{ height: 36, color: "var(--wk-text)", fontWeight: 500 }}>
      <Avatar name={name} size="sm" round />
      <span className="wk-nav-label">{name}</span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Page frames                                                                 */
/* -------------------------------------------------------------------------- */

/** Library pages (Agents, Projects, Skills…): 1024px column, serif title, actions right. */
export function LibraryPage({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="wk-page">
      <div className="wk-column" data-width="library">
        <header className="wk-page-header">
          <div>
            <h1 className="wk-page-title">{title}</h1>
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          {actions ? <div className="wk-page-actions">{actions}</div> : null}
        </header>
        {children}
      </div>
    </div>
  );
}

/** One row: scope tabs left; filters, search and view menu right. */
export function Toolbar({ start, end }: { start: ReactNode; end: ReactNode }) {
  return (
    <div className="wk-toolbar">
      {start}
      <div className="wk-toolbar-end">{end}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Settings                                                                    */
/* -------------------------------------------------------------------------- */

/** Settings pages: 768px column, back arrow + serif title, description, hairline. */
export function SettingsPage({
  title,
  description,
  onBack,
  children,
}: {
  title: string;
  description?: string;
  onBack?: () => void;
  children: ReactNode;
}) {
  return (
    <div className="wk-page">
      <div className="wk-column" data-width="settings">
        <header className="wk-settings-header">
          <div>
            {onBack ? <IconButton icon="ArrowLeft" label="Back to settings" size="md" onClick={onBack} /> : null}
            <h1 className="wk-page-title" data-size="settings">
              {title}
            </h1>
          </div>
          {description ? <p>{description}</p> : null}
        </header>
        <div className="wk-settings-rows">{children}</div>
      </div>
    </div>
  );
}

/**
 * Flat row on the canvas, hairline between rows, at least 64px. Label (and
 * optional description) left, control right. Toggles and selects act at
 * once; typed values use SettingsEditRow; destructive entries use a
 * danger-outline button that opens a confirm dialog.
 */
export function SettingRow({
  label,
  description,
  controlId,
  children,
}: {
  label: string;
  description?: string;
  /** id of the control so the label names it. */
  controlId?: string;
  children: ReactNode;
}) {
  return (
    <div className="wk-setting-row" data-setting-row>
      <div>
        {controlId ? <label htmlFor={controlId}>{label}</label> : <p>{label}</p>}
        {description ? <span className="wk-setting-description">{description}</span> : null}
      </div>
      <div>{children}</div>
    </div>
  );
}

/** A typed value shown read-only with an Edit button that opens a FormDialog. */
export function SettingsEditRow({
  label,
  value,
  emptyLabel = "Not set",
  onEdit,
  editLabel = "Edit",
}: {
  label: string;
  value?: string;
  emptyLabel?: string;
  onEdit: () => void;
  editLabel?: string;
}) {
  return (
    <div className="wk-setting-row" data-setting-row>
      <div>
        <p>{label}</p>
        <span className="wk-setting-value" data-empty={value ? undefined : true}>
          {value || emptyLabel}
        </span>
      </div>
      <div>
        <Button size="sm" onClick={onEdit} aria-label={`${editLabel} ${label}`}>
          {editLabel}
        </Button>
      </div>
    </div>
  );
}

/** Settings home: one card per destination. */
export function SettingsHubCard({
  title,
  description,
  icon,
  status,
  href = "#",
  external = false,
}: {
  title: string;
  description: string;
  icon: IconName;
  status?: ReactNode;
  href?: string;
  external?: boolean;
}) {
  return (
    <a
      className="wk-hub-card"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      <span className="wk-hub-tile">
        <KitIcon name={icon} />
      </span>
      <div>
        <span className="wk-hub-title">
          {title}
          {status}
        </span>
        <span className="wk-hub-description">{description}</span>
      </div>
      <KitIcon name={external ? "ArrowUpRight" : "ArrowRight"} size={14} />
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Library card                                                                */
/* -------------------------------------------------------------------------- */

/**
 * The library card (Agents is the reference). The title button is stretched
 * over the card so the whole card opens the item without nesting controls;
 * corner controls sit above it and reveal on hover, always on touch.
 */
export function LibraryCard({
  name,
  description,
  author,
  updated,
  pinned = false,
  onOpen,
  corner,
  logo,
}: {
  name: string;
  description?: string;
  author: string;
  updated: string;
  pinned?: boolean;
  onOpen: () => void;
  corner?: ReactNode;
  logo?: ReactNode;
}) {
  return (
    <article className="wk-card" data-pinned={pinned || undefined}>
      <div className="wk-card-head">
        {logo ?? <Avatar name={name} />}
        {corner ? <div className={`wk-card-corner ${pinned ? "" : "wk-reveal"}`}>{corner}</div> : null}
      </div>
      <div>
        <h3 className="wk-card-title">
          {/* Stretched over the whole card: one click target, no nested controls. */}
          <button type="button" className="wk-card-link" onClick={onOpen}>
            {name}
          </button>
        </h3>
        {description ? <p className="wk-card-description">{description}</p> : null}
      </div>
      <p className="wk-card-meta">
        <Avatar name={author} size="sm" round />
        <span>{author}</span>
        <span aria-hidden="true">·</span>
        <span className="wk-num">{updated}</span>
      </p>
    </article>
  );
}
