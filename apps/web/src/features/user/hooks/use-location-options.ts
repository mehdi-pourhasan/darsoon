"use client";

import { useEffect, useState } from "react";
import { mapLocationList } from "@darsikhoon/frontend-shared/models/location";
import type { LocationOption } from "@darsikhoon/frontend-shared/models/location";
import { parseJsonText } from "@darsikhoon/frontend-shared/utils/parse-json-text";

type LoadedLocationOptions = {
  path: string;
  options: LocationOption[];
};

export function useLocationOptions(path: string | null): LocationOption[] {
  const [loaded, setLoaded] = useState<LoadedLocationOptions | null>(null);

  useEffect(() => {
    if (path === null) return;

    let cancelled = false;
    void fetch(path)
      .then((response) => response.text())
      .then((text) => {
        if (cancelled) return;
        const mapped = mapLocationList(parseJsonText(text));
        setLoaded({ path, options: mapped === null ? [] : mapped });
      });

    return () => {
      cancelled = true;
    };
  }, [path]);

  if (path === null || loaded === null || loaded.path !== path) return [];
  return loaded.options;
}
