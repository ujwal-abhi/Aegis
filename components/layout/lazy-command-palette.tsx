"use client";

import dynamic from "next/dynamic";

const CommandPaletteImpl = dynamic(
  () => import("./command-palette").then((m) => m.CommandPalette),
  { ssr: false }
);

export function LazyCommandPalette() {
  return <CommandPaletteImpl />;
}
