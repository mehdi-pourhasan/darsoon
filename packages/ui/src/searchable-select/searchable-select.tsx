"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { FIELD_CONTROL_CLASS } from "../constants/classes";
import type { SearchableSelectProps } from "../models/searchable-select";

export function SearchableSelect({
  name,
  label,
  options,
  value,
  disabled,
  searchPlaceholder,
  emptyLabel,
  onChange,
}: SearchableSelectProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const selected = options.find((option) => option.value === value);
  const selectedLabel = selected === undefined ? "" : selected.label;
  const inputValue = editing ? query : selectedLabel;

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!editing || needle.length === 0 || query === selectedLabel) return options;
    return options.filter((option) => {
      return (
        option.label.toLowerCase().includes(needle) || option.value.toLowerCase().includes(needle)
      );
    });
  }, [editing, options, query, selectedLabel]);

  useEffect(() => {
    function closeOnOutside(event: PointerEvent) {
      const root = rootRef.current;
      if (root === null) return;
      if (event.target instanceof Node && !root.contains(event.target)) {
        setOpen(false);
        setEditing(false);
        setQuery("");
      }
    }

    document.addEventListener("pointerdown", closeOnOutside);
    return () => document.removeEventListener("pointerdown", closeOnOutside);
  }, []);

  function choose(nextValue: string) {
    onChange(nextValue);
    setQuery("");
    setEditing(false);
    setOpen(false);
  }

  function closeList() {
    setOpen(false);
    setEditing(false);
    setQuery("");
  }

  return (
    <div ref={rootRef} className="relative flex flex-col gap-1 text-sm">
      <label htmlFor={`${listId}-input`}>{label}</label>
      <input type="hidden" name={name} value={value} />
      <input
        ref={inputRef}
        id={`${listId}-input`}
        role="combobox"
        aria-autocomplete="list"
        aria-controls={listId}
        aria-expanded={open}
        disabled={disabled}
        placeholder={searchPlaceholder}
        value={inputValue}
        className={FIELD_CONTROL_CLASS}
        onFocus={() => {
          if (disabled) return;
          setOpen(true);
          setEditing(true);
          setQuery(selectedLabel);
          setActiveIndex(0);
          const input = inputRef.current;
          if (input !== null) input.select();
        }}
        onChange={(event) => {
          setQuery(event.currentTarget.value);
          setEditing(true);
          setOpen(true);
          setActiveIndex(0);
        }}
        onKeyDown={(event) => {
          if (disabled) return;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            setActiveIndex((current) => Math.min(current + 1, Math.max(filtered.length - 1, 0)));
            return;
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((current) => Math.max(current - 1, 0));
            return;
          }
          if (event.key === "Enter" && open) {
            event.preventDefault();
            const option = filtered[activeIndex];
            if (option !== undefined) choose(option.value);
            return;
          }
          if (event.key === "Escape") {
            closeList();
          }
        }}
      />
      {open && !disabled ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute top-full z-20 mt-1 max-h-56 w-full overflow-auto rounded-lg border border-stone-200 bg-white shadow-lg"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-2 text-stone-500">{emptyLabel}</li>
          ) : (
            filtered.map((option, index) => (
              <li key={option.value} role="option" aria-selected={option.value === value}>
                <button
                  type="button"
                  className={`block w-full px-3 py-2 text-start ${index === activeIndex ? "bg-teal-50" : ""}`}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => choose(option.value)}
                >
                  {option.label}
                </button>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
