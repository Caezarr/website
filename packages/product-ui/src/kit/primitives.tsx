"use client";
import { useId, useRef } from "react";
import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  KeyboardEvent,
  ReactElement,
  ReactNode,
  TextareaHTMLAttributes,
} from "react";
import { KitIcon } from "./icons";
import type { IconName } from "./icons";

/** Scope root. Everything in the kit renders inside one. Light only, like WonkaChat. */
export function KitTheme({
  children,
  surface = "canvas",
  className = "",
}: {
  children: ReactNode;
  surface?: "canvas" | "shell" | "white";
  className?: string;
}) {
  return (
    <div className={`wk ${className}`} data-theme="light" data-surface={surface}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Buttons                                                                     */
/* -------------------------------------------------------------------------- */

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "soft"
  | "ghost"
  | "danger-outline"
  | "danger"
  | "link";

export type KitButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  icon?: IconName;
  trailingIcon?: IconName;
  /** Shows a spinner, keeps the width, sets aria-busy and disables the button. */
  loading?: boolean;
  /** Icon-only button. `aria-label` becomes required. */
  iconOnly?: boolean;
};

export function Button({
  variant = "secondary",
  size = "md",
  icon,
  trailingIcon,
  loading = false,
  iconOnly = false,
  children,
  disabled,
  type = "button",
  ...props
}: KitButtonProps) {
  if (iconOnly && !props["aria-label"]) {
    throw new Error("Icon-only Button needs an aria-label.");
  }
  return (
    <button
      {...props}
      type={type}
      className={`wk-button ${props.className ?? ""}`}
      data-variant={variant}
      data-size={size === "md" ? undefined : size}
      data-icon-only={iconOnly || undefined}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading ? <Spinner /> : icon ? <KitIcon name={icon} /> : null}
      {iconOnly ? null : children}
      {trailingIcon && !loading ? <KitIcon name={trailingIcon} /> : null}
    </button>
  );
}

export function IconButton({
  icon,
  label,
  size = "sm",
  pressed,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  icon: IconName;
  label: string;
  size?: "sm" | "md";
  pressed?: boolean;
}) {
  return (
    <button
      {...props}
      type="button"
      className={`wk-icon-button ${props.className ?? ""}`}
      data-size={size === "md" ? "md" : undefined}
      aria-label={label}
      aria-pressed={pressed}
    >
      <KitIcon name={icon} size={size === "md" ? 16 : 14} />
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Loading                                                                     */
/* -------------------------------------------------------------------------- */

export function Spinner({ size = 16, label }: { size?: 14 | 16 | 20 | 24; label?: string }) {
  return (
    <svg
      className="wk-spinner"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <circle cx="20" cy="20" r="14.5" fill="none" stroke="currentColor" strokeWidth="5" opacity="0.1" />
      <circle
        cx="20"
        cy="20"
        r="14.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="25 75"
        pathLength={100}
      />
    </svg>
  );
}

export function Skeleton({
  width = "100%",
  height = 14,
  shape = "line",
}: {
  width?: number | string;
  height?: number | string;
  shape?: "line" | "circle" | "block";
}) {
  return (
    <span
      className="wk-skeleton"
      data-shape={shape === "circle" ? "circle" : undefined}
      style={{ width, height, borderRadius: shape === "block" ? 8 : undefined }}
      aria-hidden="true"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Fields                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Label above the control, hint or error below. One error at a time, in words
 * that say how to fix it. The control gets aria-invalid and aria-describedby.
 */
export function Field({
  label,
  hint,
  error,
  required,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: (props: {
    id: string;
    "aria-describedby"?: string;
    "aria-invalid"?: true;
    required?: boolean;
  }) => ReactElement;
}) {
  const id = useId();
  const noteId = `${id}-note`;
  return (
    <div className="wk-field">
      <label className="wk-label" htmlFor={id}>
        {label}
        {required ? (
          <span data-required aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children({
        id,
        "aria-describedby": error || hint ? noteId : undefined,
        "aria-invalid": error ? true : undefined,
        required,
      })}
      {error ? (
        <p id={noteId} className="wk-error" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={noteId} className="wk-hint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`wk-input ${props.className ?? ""}`} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`wk-textarea ${props.className ?? ""}`} />;
}

/** Page/list search. `/` focuses it (wire at page level), Esc clears. */
export function SearchInput({
  value,
  onChange,
  label = "Search",
  placeholder = "Search",
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <label className="wk-search">
      <span className="wk-sr-only">{label}</span>
      <KitIcon name="Search" />
      <input
        ref={ref}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            onChange("");
            ref.current?.blur();
          }
        }}
      />
      {value ? (
        <IconButton
          className="wk-search-clear"
          icon="X"
          label="Clear search"
          onClick={() => {
            onChange("");
            ref.current?.focus();
          }}
        />
      ) : null}
    </label>
  );
}

export function Checkbox({
  label,
  checked,
  indeterminate = false,
  onChange,
  disabled,
}: {
  label: ReactNode;
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label className="wk-check">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        ref={(node) => {
          if (node) node.indeterminate = indeterminate;
        }}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}

/** Acts immediately. Use for on/off settings; never inside a menu row. */
export function Switch({
  checked,
  onChange,
  label,
  disabled,
  id,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Accessible name when no visible <label htmlFor> points at it. */
  label?: string;
  disabled?: boolean;
  id?: string;
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      className="wk-switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );
}

function rovingKeys(
  event: KeyboardEvent<HTMLElement>,
  values: string[],
  current: string,
  select: (value: string) => void,
) {
  const index = values.indexOf(current);
  const next =
    event.key === "ArrowRight" || event.key === "ArrowDown"
      ? values[(index + 1) % values.length]
      : event.key === "ArrowLeft" || event.key === "ArrowUp"
        ? values[(index - 1 + values.length) % values.length]
        : event.key === "Home"
          ? values[0]
          : event.key === "End"
            ? values[values.length - 1]
            : undefined;
  if (!next) return;
  event.preventDefault();
  select(next);
  const target = event.currentTarget.querySelector<HTMLElement>(`[data-value="${next}"]`);
  target?.focus();
}

type Option = { value: string; label: string; icon?: IconName; count?: number };

/** 2 to 4 mutually exclusive options that change a view (Grid / List). */
export function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div
      className="wk-segmented"
      role="radiogroup"
      aria-label={label}
      onKeyDown={(event) =>
        rovingKeys(event, options.map((option) => option.value), value, onChange)
      }
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          data-value={option.value}
          aria-checked={option.value === value}
          tabIndex={option.value === value ? 0 : -1}
          onClick={() => onChange(option.value)}
        >
          {option.icon ? <KitIcon name={option.icon} /> : null}
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Soft pill tabs that scope one list (All / Mine / Shared). */
export function ScopeTabs({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div
      className="wk-tabs"
      role="tablist"
      aria-label={label}
      onKeyDown={(event) =>
        rovingKeys(event, options.map((option) => option.value), value, onChange)
      }
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          className="wk-tab"
          data-value={option.value}
          aria-selected={option.value === value}
          tabIndex={option.value === value ? 0 : -1}
          onClick={() => onChange(option.value)}
        >
          {option.label}
          {option.count !== undefined ? (
            <span className="wk-count wk-num">{option.count}</span>
          ) : null}
        </button>
      ))}
    </div>
  );
}

/** Underline tabs: stages or views of one object (Build / Eval / Share). */
export function UnderlineTabs({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div
      className="wk-underline-tabs"
      role="tablist"
      aria-label={label}
      onKeyDown={(event) =>
        rovingKeys(event, options.map((option) => option.value), value, onChange)
      }
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          data-value={option.value}
          aria-selected={option.value === value}
          tabIndex={option.value === value ? 0 : -1}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Badges, tags, avatar                                                        */
/* -------------------------------------------------------------------------- */

export function Badge({
  children,
  tone = "neutral",
  dot = false,
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "success" | "warning" | "danger" | "outline";
  dot?: boolean;
}) {
  return (
    <span className="wk-badge" data-tone={tone === "neutral" ? undefined : tone}>
      {dot ? <span className="wk-dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

/** Number of active filters on a trigger, unread count. */
export function CountBadge({ count, label }: { count: number; label: string }) {
  return (
    <span className="wk-count-badge" aria-label={label}>
      {count}
    </span>
  );
}

export function Tag({ children, onRemove }: { children: string; onRemove?: () => void }) {
  return (
    <span className="wk-tag">
      {children}
      {onRemove ? (
        <button type="button" aria-label={`Remove ${children}`} onClick={onRemove}>
          <KitIcon name="X" size={14} />
        </button>
      ) : null}
    </span>
  );
}

const tints = ["blue", "green", "amber", "rose", "violet", "teal", "stone"] as const;
function tintFor(name: string) {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return tints[hash % tints.length];
}

/** Square (8px) for agents, projects, apps. Round for people. */
export function Avatar({
  name,
  src,
  size = "md",
  round = false,
}: {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  round?: boolean;
}) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, round ? 2 : 1)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  return (
    <span
      className="wk-avatar"
      data-size={size === "md" ? undefined : size}
      data-round={round || undefined}
      data-tint={src ? undefined : tintFor(name)}
      aria-hidden="true"
    >
      {src ? <img src={src} alt="" /> : initials}
    </span>
  );
}

export function Kbd({ children }: { children: string }) {
  return <kbd className="wk-kbd">{children}</kbd>;
}

/** Hover/focus label for icon-only controls. Never the only place information lives. */
export function Tooltip({
  content,
  side = "top",
  children,
}: {
  content: string;
  side?: "top" | "right";
  children: ReactElement;
}) {
  return (
    <span className="wk-tooltip-anchor">
      {children}
      <span className="wk-tooltip" data-side={side === "top" ? undefined : side} role="tooltip">
        {content}
      </span>
    </span>
  );
}

export function SectionLabel({ children, as: Tag = "h2" }: { children: ReactNode; as?: "h2" | "h3" | "p" }) {
  return <Tag className="wk-section-label">{children}</Tag>;
}

/* -------------------------------------------------------------------------- */
/* Feedback                                                                    */
/* -------------------------------------------------------------------------- */

const noticeIcon: Record<string, IconName> = {
  neutral: "Info",
  info: "Info",
  warning: "AlertTriangle",
  danger: "AlertOctagon",
};

/** Inline, persistent message about this page or section. Not for transient results (use a toast). */
export function Notice({
  tone = "neutral",
  title,
  children,
  action,
}: {
  tone?: "neutral" | "info" | "warning" | "danger";
  title?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div
      className="wk-notice"
      data-tone={tone === "neutral" ? undefined : tone}
      role={tone === "danger" ? "alert" : "status"}
    >
      <KitIcon name={noticeIcon[tone]} />
      <div>
        {title ? <p style={{ fontWeight: 500 }}>{title}</p> : null}
        <div>{children}</div>
      </div>
      {action}
    </div>
  );
}

/** Icon bubble + one sentence + at most one action. Filtered-empty offers a way out. */
export function EmptyState({
  icon = "SearchX",
  title,
  hint,
  action,
  framed = false,
}: {
  icon?: IconName;
  title: string;
  hint?: string;
  action?: ReactNode;
  framed?: boolean;
}) {
  return (
    <div className="wk-state" data-framed={framed || undefined}>
      <span className="wk-state-icon">
        <KitIcon name={icon} size={20} />
      </span>
      <p className="wk-state-title">{title}</p>
      {hint ? <p className="wk-state-hint">{hint}</p> : null}
      {action}
    </div>
  );
}

/** Says what failed and offers Retry. */
export function ErrorState({
  title,
  message,
  onRetry,
}: {
  title: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="wk-state" data-tone="error" role="alert">
      <span className="wk-state-icon">
        <KitIcon name="AlertOctagon" size={20} />
      </span>
      <p className="wk-state-title">{title}</p>
      <p className="wk-state-hint">{message}</p>
      {onRetry ? (
        <Button size="sm" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  );
}
