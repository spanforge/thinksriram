"use client";
import { SiteLink } from "./site-link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { shows, hub } from "../edition/model";
export function Navigation() {
  const [open, set] = useState(false),
    button = useRef<HTMLButtonElement>(null),
    path = usePathname();
  const tamil = path.startsWith("/tamil");
  return (
    <nav
      aria-label="Primary"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <SiteLink className="quickSearch" href={tamil ? "/search?lang=ta" : "/search"}>{tamil ? "தேடல்" : "Search"}</SiteLink>
      <button
        ref={button}
        className="menu"
        aria-expanded={open}
        aria-controls="links"
        onClick={() => set(!open)}
      >
        {tamil ? (open ? "மூடு ×" : "பட்டி ☰") : (open ? "Close ×" : "Menu ☰")}
      </button>
      <div id="links" className={open ? "open" : ""}>
        {Object.entries({

          "/english": "English",
          "/tamil": "தமிழ்",
          [hub]: "Beyond the Visible",
          "/topics": tamil ? "தலைப்புகள்" : "Topics",
          "/about": tamil ? "அறிமுகம்" : "About",
          "/search": "Search",
          "/subscribe": tamil ? "சந்தா" : "Subscribe",
        }).map(([url, title]) => (
          <SiteLink
            key={url}
            href={tamil && url === "/search" ? "/search?lang=ta" : url}
            aria-current={path === url ? "page" : undefined}
            lang={url === "/tamil" || (tamil && ["/topics", "/about", "/subscribe"].includes(url)) ? "ta" : "en"}
            className={url === "/subscribe" ? "button" : ""}
          >
            {title === "Search" ? (
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                role="img"
                aria-label={tamil ? "தேடல்" : "Search"}
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
              >
                <circle cx="10" cy="10" r="7" />
                <path d="m15 15 6 6" />
              </svg>
            ) : (
              title
            )}
          </SiteLink>
        ))}
      </div>
    </nav>
  );
}
export function Preference() {
  const [choice, setChoice] = useState("");
  useEffect(() => {
    try {
      setChoice(localStorage.getItem("edition") || "");
    } catch {}
  }, []);
  const [params, setParams] = useState("");
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    query.delete("lang");
    setParams(query.toString());
  }, []);
  return choice === "/tamil" ? (
    <SiteLink lang="ta" href={"?lang=ta&" + params}>
      தமிழில் மட்டும் →
    </SiteLink>
  ) : choice === "/english" ? (
    <SiteLink href={"?lang=en&" + params}>English only →</SiteLink>
  ) : null;
}
export function Metrics() {
  useEffect(() => {
    const path = location.pathname;
    const enabled =
      process.env.NEXT_PUBLIC_PUBLICATION_ANALYTICS === "true" &&
      navigator.doNotTrack !== "1";
    function send(event: string, channel = "") {
      if (!enabled || !document.querySelector("[data-page]")) return;
      navigator.sendBeacon(
        "/api/publication-events",
        JSON.stringify({
          event,
          path,
          channel,
          campaign:
            ["english", "tamil", "beyond_the_visible"].find(
              (x) =>
                x === new URLSearchParams(location.search).get("utm_campaign"),
            ) || "",
        }),
      );
    }
    function click(e: MouseEvent) {
      const a = (e.target as Element).closest("a,button") as HTMLElement | null;
      if (!a) return;
      const href = a.getAttribute("href");
      if (href === "/english" || href === "/tamil")
        try {
          localStorage.setItem("edition", href);
        } catch {}
      if (a.dataset.event) send(a.dataset.event, a.dataset.channel);
    }
    document.addEventListener("click", click);
    const start = setTimeout(() => {
      try {
        const pref = localStorage.getItem("edition");
        if (pref === "/english" || pref === "/tamil")
          document.body.dataset.edition = pref.slice(1);
        if (enabled) {
          if (!sessionStorage.getItem("session")) send("session_start");
          if (
            localStorage.getItem("visited") &&
            !sessionStorage.getItem("session")
          )
            send("return_visit");
          localStorage.setItem("visited", "1");
          sessionStorage.setItem("session", "1");
        }
      } catch {}
      send("page_view");
      if (shows.some((x) => x.path === path)) send("show_view");
      if (document.querySelector("[data-content]")) send("content_open");
    }, 0);
    const timer = setTimeout(() => {
      if (!document.hidden) {
        send("engaged_view");
        try {
          if (enabled && !sessionStorage.getItem("engaged")) {
            sessionStorage.setItem("engaged", "1");
            send("engaged_session");
          }
        } catch {}
      }
    }, 30000);
    return () => {
      clearTimeout(start);
      clearTimeout(timer);
      document.removeEventListener("click", click);
    };
  }, []);
  return null;
}
export function Player({ id, title }: { id: string; title: string }) {
  const [active, set] = useState(false),
    [loading, finish] = useState(true);
  return active ? (
    <>
      {loading && <span role="status">Loading YouTube...</span>}
      <iframe
        onLoad={() => finish(false)}
        title={title}
        src={"https://www.youtube-nocookie.com/embed/" + id}
        loading="lazy"
        allowFullScreen
      />
    </>
  ) : (
    <button
      className="button"
      data-event="video_embed_load"
      onClick={() => set(true)}
    >
      ▷ Load YouTube player
    </button>
  );
}
export function Artwork({ src, alt }: { src: string; alt: string }) {
  const [error, set] = useState(false);
  return error ? (
    <span>Artwork unavailable</span>
  ) : (
    <img loading="lazy" src={src} alt={alt} onError={() => set(true)} />
  );
}
