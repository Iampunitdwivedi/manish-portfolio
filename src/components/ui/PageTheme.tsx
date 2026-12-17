"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const PAGES = ["journey", "built", "approach", "praise", "hello"];

/** Sets the page's colour theme on <html data-page="…">; the background and main colour fade between pages. */
export function PageTheme() {
  const path = usePathname();
  useEffect(() => {
    const seg = path.split("/")[1] ?? "";
    document.documentElement.dataset.page = PAGES.includes(seg) ? seg : seg === "" ? "home" : "other";
  }, [path]);
  return null;
}
