import Link from "next/link";
import { Arrow, HouseRow, Questions, ViewingPicker, type RowHouse } from "@/components/home-client";
import { messengerUrl, siteConfig, standInPhoto } from "@/config/site";
import { formatMoney } from "@/lib/money";
import { layoutRow } from "@/lib/row";
import { getPublicHouses } from "@/server/public-data";
import "./site.css";

const { photos, location } = siteConfig;
const utilities = { own: "Own meter", shared: "Shared utilities" } as const;

export default async function Home() {
  const houses = await getPublicHouses();
  const slots = layoutRow(houses, siteConfig.row);
  const rent = houses.map((h) => h.monthlyRent);
  const lowest = rent.length ? formatMoney(Math.min(...rent)) : null;
  const beds = new Set(houses.map((h) => h.bedrooms));
  const featured = [...houses.filter((h) => h.status === "vacant"), ...houses.filter((h) => h.status === "under_repair")].slice(0, 2);
  const open = houses.filter((h) => h.status !== "occupied");
  const fallback = standInPhoto(photos.hero, 700);

  const toRow = (h: (typeof houses)[number], no: number): RowHouse => ({
    slug: h.slug,
    name: h.name.replace(/ House$/, ""),
    no,
    status: h.status,
    price: formatMoney(h.monthlyRent),
    details: `${h.bedrooms} bed · ${utilities[h.utilities]}`,
    photo: h.coverUrl ?? fallback,
  });
  const parkAt = slots.findIndex((s) => s.kind === "parking");
  const rowOf = (part: typeof slots) => part.flatMap((s) => (s.kind === "house" ? [toRow(s.house, s.no)] : []));
  const left = rowOf(parkAt < 0 ? slots : slots.slice(0, parkAt));
  const right = parkAt < 0 ? null : rowOf(slots.slice(parkAt + 1));

  const cta = (label: string, href = "#visit", tone = "gold") => (
    <a className={`cta ${tone}`} href={href}>
      {label}
      <i>
        <Arrow />
      </i>
    </a>
  );

  return (
    <div className="v7">
      <section className="top">
        <div className="frame">
          <img src={standInPhoto(photos.hero, 2000)} alt="" fetchPriority="high" />
          <header className="hdr">
            <Link className="brand7" href="/">
              {siteConfig.businessName}
            </Link>
            <nav aria-label="Main">
              <a className="lnk" href="#houses">Houses</a>
              <a className="lnk" href="#questions">Questions</a>
              {cta("Message us", messengerUrl(), "")}
            </nav>
          </header>
          <h1 className="word">
            5A <em>Rentals</em>
          </h1>
          <div className="top-b">
            <div>
              <p>{siteConfig.hero.title}</p>
              {cta("Book a free viewing")}
            </div>
            {featured.length > 0 && (
              <div className="feat">
                {featured.map((h) => (
                  <Link key={h.slug} className={`fcard glass${h.status === "under_repair" ? " soon" : ""}`} href={`/houses/${h.slug}`}>
                    <img src={h.coverUrl ?? fallback} alt="" />
                    <span>
                      <small>{h.status === "vacant" ? "For rent now" : "Ready soon"}</small>
                      <b>{h.name.replace(/ House$/, "")}</b>
                      <span>{h.status === "vacant" ? `${formatMoney(h.monthlyRent)} a month` : `${h.bedrooms} bedroom${h.bedrooms > 1 ? "s" : ""}`}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <main>
        <section className="visit pad" id="visit">
          <div className="w">
            <div className="vphoto">
              <img src={standInPhoto(photos.visit, 1400)} alt="" loading="lazy" />
              <span className="tag glass">Free, no deposit to look</span>
            </div>
            <div className="vcard">
              <h2 className="t">
                See the house <em>first</em>
              </h2>
              <p className="lead">Pick a day and a time. We confirm on Messenger.</p>
              <ViewingPicker houses={open.map((h) => ({ slug: h.slug, name: h.name }))} />
            </div>
          </div>
        </section>

        <section className="room pad">
          <div className="w">
            <div>
              <h2 className="t">
                Room to <em>live</em> in
              </h2>
              <ul className="facts">
                {[
                  { b: beds.size > 1 ? `${Math.min(...beds)} or ${Math.max(...beds)} bedrooms` : `${[...beds][0] ?? 1} bedroom`, s: "Small houses for one family" },
                  { b: "Own meter", s: "Most houses: pay only the power you use" },
                  { b: lowest ? `From ${lowest}` : "Ask for rent", s: "A month, GCash or cash" },
                ].map((f) => (
                  <li key={f.b}>
                    <b>{f.b}</b>
                    <span>{f.s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mosaic">
              {[photos.room, ...photos.roomThumbs.slice(0, 2)].map((id, i) => (
                <div key={id}>
                  <img src={standInPhoto(id, i ? 800 : 1400)} alt="" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pad" id="houses">
          <div className="w">
            <div className="rhead">
              <h2 className="t">
                {houses.length} houses, <em>one</em> walkway
              </h2>
              <p className="lead">Side by side{right ? ", with motorcycle parking and the gate in the middle" : ""}. Tap a house.</p>
            </div>
            {houses.length ? (
              <HouseRow left={left} right={right} />
            ) : (
              <p className="lead">No houses listed right now. Message us to ask about the next opening.</p>
            )}
          </div>
        </section>

        <section className="strip">
          <ul className="w">
            <li><b>{houses.length}</b><span>houses in one row</span></li>
            {lowest && <li><b>{lowest}</b><span>lowest monthly rent</span></li>}
            <li><b>1</b><span>family runs it, close by</span></li>
            <li><b>₱0</b><span>to view a house</span></li>
          </ul>
        </section>

        <section className="near pad">
          <div className="w">
            <div className="near-h">
              <h2 className="t">
                Close to <em>school</em>, one ride to the rest
              </h2>
              <p className="lead">Walk to school. Everything else is one jeep ride.</p>
            </div>
            <ol>
              {[{ name: location.nearLandmarkShort, how: "Walking distance" }, ...location.oneRideTo.map((p) => ({ name: p.name, how: `One jeep ride · ${p.note}` }))].map((p, i) => (
                <li key={p.name}>
                  <i>{i ? i : "★"}</i>
                  <span>
                    <b>{p.name}</b>
                    <small>{p.how}</small>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="qa pad" id="questions">
          <div className="w">
            <h2 className="t">
              Questions, <em>answered</em>
            </h2>
            <Questions faq={siteConfig.faq} />
          </div>
        </section>

        <section className="closer">
          <div className="cframe">
            <img src={standInPhoto(photos.close, 2000)} alt="" loading="lazy" />
            <div className="cin">
              <div>
                <h2 className="t">
                  Your next home is <em>one viewing</em> away
                </h2>
                <div className="cbtns">
                  {cta("Book a free viewing")}
                  <a className="cta line" href={messengerUrl()} target="_blank" rel="noopener noreferrer">
                    Message us
                    <i>
                      <Arrow />
                    </i>
                  </a>
                </div>
              </div>
              <ol className="steps glass">
                {[
                  { b: "Pick a day", s: "Morning or afternoon, in the form above" },
                  { b: "We confirm on Messenger", s: siteConfig.contact.replyTime },
                  { b: "Walk through the house", s: "Free, no deposit to look" },
                ].map((step, i) => (
                  <li key={step.b}>
                    <i>{i + 1}</i>
                    <span>
                      <b>{step.b}</b>
                      <small>{step.s}</small>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot7">
        <div className="w fcols">
          <div>
            <p className="fl">{siteConfig.hero.title}</p>
            {cta("Message us", messengerUrl(), "")}
          </div>
          <nav aria-label="Footer">
            <h3>Visit</h3>
            <a className="lnk" href="#houses">The houses</a>
            <a className="lnk" href="#visit">Book a viewing</a>
            <a className="lnk" href="#questions">Questions</a>
          </nav>
          <div>
            <h3>Where</h3>
            <p>
              Near {location.nearLandmark}
              <br />
              {location.city}, {location.province}
            </p>
            <p>{siteConfig.aboutLine}</p>
          </div>
        </div>
        <div className="fword" aria-hidden="true">
          5A <em>Rentals</em>
        </div>
        <div className="fbase">
          <div className="w">
            <span>Stand-in photos: {photos.credit}</span>
            <Link className="lnk" href="/login">
              Owner login
            </Link>
          </div>
        </div>
      </footer>

      <div className="bar7">
        <a className="cta line" href={messengerUrl()} target="_blank" rel="noopener noreferrer">
          Message
          <i>
            <Arrow />
          </i>
        </a>
        {cta("Book a viewing")}
      </div>
    </div>
  );
}
