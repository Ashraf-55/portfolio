"use client";
import { useEffect } from "react";

const KEY = "keep-place";
const places = () => [...document.querySelectorAll<HTMLElement>("main section[id], main article[id]")];

/** Arabic / English toggle that keeps the reader at the same spot in the other language. */
export function LangSwitch({ lang, label }: { lang: "ar" | "en"; label: string }) {
  useEffect(() => {
    const saved = sessionStorage.getItem(KEY);
    if (!saved) return;
    sessionStorage.removeItem(KEY);
    const [id, ratio] = saved.split(":");
    const el = document.getElementById(id);
    if (!el) return;
    const go = () => window.scrollTo({ top: el.offsetTop + el.offsetHeight * Number(ratio), behavior: "instant" });
    go();
    document.fonts.ready.then(go);
  }, []);

  const remember = () => {
    const here = places().filter((el) => el.getBoundingClientRect().top <= 1).at(-1);
    if (!here) return;
    const box = here.getBoundingClientRect();
    sessionStorage.setItem(KEY, `${here.id}:${-box.top / box.height}`);
  };

  const option = (code: "ar" | "en", href: string, text: string) =>
    code === lang ? (
      <span aria-current="true" lang={code}>{text}</span>
    ) : (
      <a href={href} lang={code} hrefLang={code} onClick={remember}>{text}</a>
    );

  return (
    <div className="langs" role="group" aria-label={label}>
      {option("ar", "/", "عربي")}
      {option("en", "/en/", "EN")}
    </div>
  );
}
