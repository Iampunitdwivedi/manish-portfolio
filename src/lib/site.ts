import { closing, site } from "@/content";

export const mailto = `mailto:${closing.email}`;
export const siteUrl = site.url;

export const linkFor = (id: string) => closing.links.find((l) => l.id === id)?.href ?? mailto;

/** Theme: a class on <html>, "dark" or "light". Stored choice first, then the system. */
export const THEME_KEY = "theme";
export function currentTheme(): "dark" | "light" {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}
export function setTheme(t: "dark" | "light") {
  const el = document.documentElement;
  el.classList.remove("dark", "light");
  el.classList.add(t);
  try {
    localStorage.setItem(THEME_KEY, t);
  } catch {
    /* storage can be blocked; the choice still applies for this visit */
  }
  window.dispatchEvent(new CustomEvent("themechange", { detail: t }));
}

/** Runs before first paint, so there is never a flash of the wrong theme. Light first: a stored choice wins, otherwise light. */
export const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');var t=null;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}if(t!=='light'&&t!=='dark'){t='light'}d.classList.add(t);var p=(location.pathname.split('/')[1]||'');d.dataset.page=['journey','built','approach','praise','hello'].indexOf(p)>-1?p:(p===''?'home':'other')})()`;
