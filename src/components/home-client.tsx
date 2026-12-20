"use client";
/** Interactive parts of the home page (redesign v7). */
import Link from "next/link";
import { useActionState, useState, useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";
import { submitInquiry, type InquiryState } from "@/server/inquiry-actions";

export function Arrow({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const TZ = siteConfig.timeZone;
const noSubscribe = () => () => {};
const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-PH", { timeZone: TZ, ...o });
const PARTS = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
] as const;

/** Pick one of the next 3 days + morning/afternoon, then name and number. Saves to the owner inbox. */
export function ViewingPicker({ houses }: { houses: { slug: string; name: string }[] }) {
  const [state, action, pending] = useActionState(submitInquiry, { ok: false, message: "" } as InquiryState);
  // Dates come from the visitor's clock (empty on the server), so a cached page never shows a stale day.
  const today = useSyncExternalStore(noSubscribe, () => new Date().toDateString(), () => "");
  const days = today ? [1, 2, 3].map((i) => new Date(Date.parse(today) + i * 864e5 + 432e5)) : [];
  const [day, setDay] = useState(-1);
  const [part, setPart] = useState<(typeof PARTS)[number]["value"]>("morning");

  if (state.ok) return <p className="msg ok" role="status">{state.message}</p>;
  const err = state.errors ?? {};
  const v = state.values ?? {};
  const picked = days[day];

  return (
    <form action={action} noValidate>
      <div className="days" role="group" aria-label="Viewing day">
        {days.map((d, i) => (
          <button key={i} type="button" className="day" aria-pressed={i === day} onClick={() => setDay(i)}>
            <small>{fmt(d, { weekday: "short" })}</small>
            <b>{fmt(d, { day: "numeric" })}</b>
            <small>{fmt(d, { month: "short" })}</small>
          </button>
        ))}
      </div>
      <div className="seg" role="group" aria-label="Time of day">
        {PARTS.map((p) => (
          <button key={p.value} type="button" aria-pressed={p.value === part} onClick={() => setPart(p.value)}>
            {p.label}
          </button>
        ))}
      </div>
      <input type="hidden" name="preferredDate" value={picked ? picked.toLocaleDateString("en-CA", { timeZone: TZ }) : ""} />
      <input type="hidden" name="preferredTime" value={part} />
      <label className="hp" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="who">
        <label>
          Your name
          <input name="name" defaultValue={v.name} autoComplete="name" required aria-invalid={!!err.name} />
          {err.name && <span className="err">{err.name}</span>}
        </label>
        <label>
          Mobile number
          <input name="phone" defaultValue={v.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="09XX XXX XXXX" required aria-invalid={!!err.phone} />
          {err.phone && <span className="err">{err.phone}</span>}
        </label>
        {houses.length > 1 && (
          <label className="full">
            Which house
            <select name="slug" defaultValue="">
              <option value="">Any open house</option>
              {houses.map((h) => (
                <option key={h.slug} value={h.slug}>
                  {h.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {houses.length === 1 && <input type="hidden" name="slug" value={houses[0].slug} />}
        {houses.length === 0 && <input type="hidden" name="slug" value="" />}
      </div>
      {state.message && (
        <p className="msg" role="alert">
          {err.preferredDate ?? state.message}
        </p>
      )}
      <div className="vgo">
        <p>
          {picked ? fmt(picked, { weekday: "long", month: "long", day: "numeric" }) : "Pick a day"}
          <span>{picked ? `${PARTS.find((p) => p.value === part)?.label}, about 1 hour` : siteConfig.contact.replyTime}</span>
        </p>
        <button className="cta gold" type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send request"}
          <i>
            <Arrow />
          </i>
        </button>
      </div>
    </form>
  );
}

export type RowHouse = { slug: string; name: string; no: number; status: "vacant" | "occupied" | "under_repair"; price: string; details: string; photo: string };
const tagLabel = { vacant: "For rent", under_repair: "Ready soon", occupied: "" } as const;

function Moto() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="8" cy="22" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="22" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 22l6-9h6l4 9M14 13l-2-4H8m12 4 3-5h3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** The row as it stands: house fronts on top, photo tiles below, parking in its real place. */
export function HouseRow({ left, right }: { left: RowHouse[]; right: RowHouse[] | null }) {
  const [on, setOn] = useState(0);
  const col = (k: number, side: "l" | "r") => (side === "l" ? k + 1 : left.length + 2 + k);
  const both = [...left.map((h, k) => ({ h, c: col(k, "l") })), ...(right ?? []).map((h, k) => ({ h, c: col(k, "r") }))];

  const tile = ({ h, c }: { h: RowHouse; c: number }) => (
    <Link key={`t${h.slug}`} href={`/houses/${h.slug}`} className={`htile ${h.status}${on === h.no ? " on" : ""}`} style={{ gridColumn: c }} onPointerEnter={() => setOn(h.no)}>
      <img src={h.photo} alt="" loading="lazy" />
      {tagLabel[h.status] && <span className={`tag ${h.status}`}>{tagLabel[h.status]}</span>}
      <span className="no">{h.no}</span>
      <span className="in">
        <h3>{h.name}</h3>
        <span className="pr">{h.status === "occupied" ? "Occupied" : `${h.price} a month`}</span>
        <span className="xtra">
          <span>{h.details}</span>
        </span>
      </span>
    </Link>
  );

  return (
    <div className={`hrow${right ? "" : " noparking"}`} style={{ "--left": left.length, "--right": right?.length ?? 0 } as React.CSSProperties} onPointerLeave={() => setOn(0)}>
      {both.map(({ h, c }) => (
        <svg key={`e${h.slug}`} className={`elev ${h.status}${on === h.no ? " on" : ""}`} style={{ gridColumn: c }} viewBox="0 0 120 92" aria-hidden="true" onPointerEnter={() => setOn(h.no)}>
          <path d="M6 40 60 6l54 34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M16 34v56h88V34" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="50" y="56" width="20" height="34" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect className="win" x="24" y="50" width="18" height="16" stroke="currentColor" strokeWidth="2" />
          <rect className="win" x="78" y="50" width="18" height="16" stroke="currentColor" strokeWidth="2" />
          <text x="60" y="38" textAnchor="middle" fontFamily="var(--serif)" fontStyle="italic" fontSize="20" fill="currentColor">
            {h.no}
          </text>
        </svg>
      ))}
      {right && (
        <div className="pk" style={{ gridColumn: left.length + 1 }}>
          <Moto />
          Motorcycle parking
        </div>
      )}
      {both.slice(0, left.length).map(tile)}
      {right && (
        <div className="pkm">
          <Moto />
          Motorcycle parking, with the gate in front
        </div>
      )}
      {both.slice(left.length).map(tile)}
      <div className="walkway">
        <span>Walkway</span>
        <span>Wall</span>
      </div>
      {right && (
        <div className="hgate" style={{ gridColumn: left.length + 1 }}>
          Gate
        </div>
      )}
    </div>
  );
}

/** Search + topic filter + one answer panel. */
export function Questions({ faq }: { faq: readonly { t: string; q: string; a: string }[] }) {
  const [term, setTerm] = useState("");
  const [topic, setTopic] = useState("All");
  const [open, setOpen] = useState(0);
  const topics = ["All", ...new Set(faq.map((f) => f.t))];
  const list = faq
    .map((f, i) => ({ ...f, i }))
    .filter((f) => (topic === "All" || f.t === topic) && (f.q + f.a).toLowerCase().includes(term.toLowerCase()));

  return (
    <div className="qa-grid">
      <div>
        <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search, e.g. deposit" aria-label="Search questions" />
        <div className="topics">
          {topics.map((t) => (
            <button key={t} type="button" className="topic" aria-pressed={t === topic} onClick={() => setTopic(t)}>
              {t}
            </button>
          ))}
        </div>
        {list.length ? (
          list.map((f) => (
            <button key={f.q} type="button" className="q" aria-expanded={f.i === open} onClick={() => setOpen(f.i)}>
              {f.q}
              <Arrow size={20} />
            </button>
          ))
        ) : (
          <p>No match. Message us and the family answers.</p>
        )}
      </div>
      <div className="answer" aria-live="polite">
        <p>{faq[open]?.a}</p>
        <a className="cta gold" href="#visit">
          Book a free viewing
          <i>
            <Arrow />
          </i>
        </a>
      </div>
    </div>
  );
}
