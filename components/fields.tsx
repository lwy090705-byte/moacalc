"use client";

import type { ReactNode } from "react";

export function NumberField({
  label,
  hint,
  value,
  onChange,
  unit,
  min = 0,
  max,
  step = 1,
  placeholder,
}: {
  label: string;
  hint?: string;
  value: number | string;
  onChange: (v: number) => void;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
}) {
  return (
    <label className="field">
      <span className="field-label">
        {label}
        {hint ? <span className="hint">{hint}</span> : null}
      </span>
      <span className="input-box">
        <input
          type="number"
          inputMode="decimal"
          value={value === 0 ? "" : value}
          placeholder={placeholder ?? "0"}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const raw = e.target.value;
            if (raw === "") return onChange(0);
            const n = Number(raw);
            onChange(Number.isFinite(n) ? n : 0);
          }}
        />
        {unit ? <span className="unit">{unit}</span> : null}
      </span>
    </label>
  );
}

export function SelectField<T extends string>({
  label,
  hint,
  value,
  onChange,
  options,
}: {
  label: string;
  hint?: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <label className="field">
      <span className="field-label">
        {label}
        {hint ? <span className="hint">{hint}</span> : null}
      </span>
      <span className="input-box">
        <select value={value} onChange={(e) => onChange(e.target.value as T)}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </span>
    </label>
  );
}

export function Segmented<T extends string | number | boolean>({
  label,
  hint,
  value,
  onChange,
  options,
  tone,
}: {
  label: string;
  hint?: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  tone?: "amber";
}) {
  return (
    <div className="field">
      <span className="field-label">
        {label}
        {hint ? <span className="hint">{hint}</span> : null}
      </span>
      <div className={tone === "amber" ? "seg tone-amber" : "seg"} role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ResultPanel({
  label,
  value,
  unit,
  sub,
  rows,
  note,
  children,
}: {
  label: string;
  value: string;
  unit?: string;
  sub?: ReactNode;
  rows?: { k: string; v: string; tone?: "pos" | "neg" }[];
  note?: string;
  children?: ReactNode;
}) {
  return (
    <div className="result-panel" aria-live="polite">
      <div className="result-main">
        <div className="result-label">{label}</div>
        <div className="result-value">
          {value}
          {unit ? <small>{unit}</small> : null}
        </div>
        {sub ? <div className="result-sub">{sub}</div> : null}
      </div>

      {rows && rows.length > 0 ? (
        <dl className="result-grid">
          {rows.map((r) => (
            <div className="kv" key={r.k}>
              <dt>{r.k}</dt>
              <dd className={r.tone}>{r.v}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {children}

      {note ? <p className="result-note">{note}</p> : null}
    </div>
  );
}
