/* One layout for both Grapevine guides, matching the Veedu Stays guides:
 * header, hero, House Essentials card, then the area sections. */
import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight, CalendarDays, Car, Clock, Compass, Download, ExternalLink, Flame, Home as HomeIcon, Info, Key, MapPin, MessageCircle,
  Map as MapIcon, Mountain, Navigation, Route, Share, ShoppingBag, Sparkles, Star, Thermometer, Ticket, Trash2, Utensils, Waves, Wifi, Wine, X,
} from "lucide-react";
import {
  CardLink, HOST_PHONE, HOST_SMS, SearchButton, SearchOverlay, canSaveToHomeScreen, copyText, isIOS, slugify,
  useAppManifest, useHashJump, useRetractingHeader, useSearchShortcut,
} from "@/components/GuestTools";
import * as C from "./content";
import DriveMap from "./DriveMap";

const HOWTO_ICONS: Record<C.HowTo["icon"], ReactNode> = {
  trash: <Trash2 />,
  flame: <Flame />,
  tub: <Waves />,
  thermo: <Thermometer />,
};

const NAV: [string, string][] = [
  ["wine", "Wine Country"],
  ["daytrips", "Day Trips"],
  ["things", "Things to Do"],
  ["drives", "Scenic Drives"],
  ["outdoors", "Outdoors"],
  ["hikes", "Hikes"],
  ["antiques", "Antiques"],
  ["dining", "Dining"],
  ["tips", "Guest Tips"],
];

/* ─── Small building blocks ──────────────────────────────────────────────── */

function Photo({ src, label, style }: { src: string; label: string; style?: React.CSSProperties }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="ph" style={style}>
      <div className="ph-fallback">
        <MapPin />
        <div>{label}</div>
      </div>
      <img src={src} alt={label} loading="lazy" className={failed ? "failed" : undefined} onError={() => setFailed(true)} />
    </div>
  );
}

function SectionHead({ icon, kicker, title, accent, lede, id }: { icon: ReactNode; kicker?: string; title: string; accent: string; lede?: ReactNode; id?: string }) {
  return (
    <div className="section-head" id={id}>
      {kicker && (
        <div className="section-kicker">
          {icon}
          {kicker}
        </div>
      )}
      <h2>
        {title} <span className="italic-accent">{accent}</span>
      </h2>
      {lede && <p>{lede}</p>}
      <div className="divider" />
    </div>
  );
}

function TipBox({ title = "Insider Tip", children, id }: { title?: string; children: ReactNode; id?: string }) {
  return (
    <div className="tip-box" id={id} data-search-title={id ? title : undefined} data-search-cat={id ? "Tips" : undefined}>
      <div className="star">
        <Star />
      </div>
      <div>
        <h4>{title}</h4>
        <div style={{ color: "var(--muted)", fontSize: ".95rem" }}>{children}</div>
      </div>
    </div>
  );
}

function AttractionCard({ a, prefix, cat }: { a: C.Attraction; prefix: string; cat: string }) {
  const id = `${prefix}-${slugify(a.title)}`;
  return (
    <div className="card" id={id} data-search-title={a.title} data-search-cat={cat} style={{ position: "relative" }}>
      <div style={{ position: "relative" }}>
        <Photo src={a.img} label={a.title} />
        <div className="badge">
          <MapPin />
          <span>{a.distance}</span>
        </div>
      </div>
      <div className="card-body">
        <h3>{a.title}</h3>
        <p>{a.description}</p>
        {a.facts && (
          <div style={{ marginBottom: 14 }}>
            {a.facts.map(([k, v]) => (
              <p className="meta" key={k} style={{ flex: "none" }}>
                <b>{k}:</b> {v}
              </p>
            ))}
          </div>
        )}
        <div className="tags">
          {a.tags.map(t => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        {a.link && (
          <a className="learn" href={a.link} target="_blank" rel="noopener noreferrer">
            Learn more <ExternalLink />
          </a>
        )}
      </div>
    </div>
  );
}

function ListCard({ id, cat, title, kicker, children }: { id: string; cat: string; title: string; kicker?: string; children: ReactNode }) {
  return (
    <div className="rule-card" id={id} data-search-title={title} data-search-cat={cat}>
      <CardLink id={id} />
      {kicker && <span className="kicker">{kicker}</span>}
      <h4>{title}</h4>
      {children}
    </div>
  );
}

const mapsUrl = (q: string) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
/** "609 W Fir St, Cottonwood · ~7 min drive" -> "609 W Fir St, Cottonwood" */
const plainAddr = (a: string) => a.split(" · ")[0];

function MapLink({ q, children = "Map" }: { q: string; children?: ReactNode }) {
  return (
    <a href={mapsUrl(q)} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function HikeCard({ h, cat, prefix }: { h: C.Hike; cat: string; prefix: string }) {
  return (
    <ListCard id={prefix + slugify(h.name)} cat={cat} title={h.name} kicker={h.kicker}>
      <p>{h.note}</p>
      <p className="meta">
        <MapPin />
        <span>{h.where}</span>
      </p>
      {h.season && (
        <p className="meta">
          <CalendarDays />
          <span>{h.season}</span>
        </p>
      )}
      {h.status && (
        <p className="meta">
          <Info />
          <span>{h.status}</span>
        </p>
      )}
      <p className="note">{h.pass}</p>
    </ListCard>
  );
}

function ThingCard({ t }: { t: C.Thing }) {
  const kicker = [t.seasonal ? "Seasonal" : "", t.mins !== undefined ? `~${t.mins} min drive` : "", t.price].filter(Boolean).join(" · ");
  return (
    <ListCard id={"thing-" + slugify(t.name)} cat="Things to Do" title={t.name} kicker={kicker}>
      <p>{t.note}</p>
      <p className="meta">
        <Clock />
        <span>{t.hours}</span>
      </p>
      <p className="meta">
        <Ticket />
        <span>Booking: {t.booking}</span>
      </p>
      <p className="meta">
        <MapPin />
        <span>
          {t.address} · <MapLink q={t.address} />
        </span>
      </p>
    </ListCard>
  );
}

function DriveCard({ d }: { d: C.ScenicDrive }) {
  return (
    <ListCard id={"drive-" + slugify(d.name)} cat="Scenic Drives" title={d.name} kicker={`About ${d.miles} mi`}>
      <p>{d.highlights}</p>
      <p className="meta">
        <Route />
        <span>{d.route}</span>
      </p>
      <p className="meta">
        <Clock />
        <span>{d.time}</span>
      </p>
      <p className="meta">
        <Car />
        <span>{d.road}</span>
      </p>
      <p className="meta">
        <Info />
        <span>
          <b>Now:</b> {d.status}
        </span>
      </p>
      <p className="note">Best: {d.season}</p>
    </ListCard>
  );
}

/* ─── House Essentials card ──────────────────────────────────────────────── */

function QuickCard() {
  const [copied, setCopied] = useState(false);
  const [save, setSave] = useState(false);
  const [help, setHelp] = useState(false);
  useEffect(() => {
    setSave(canSaveToHomeScreen() && localStorage.getItem("gv-save-hidden") !== "1");
  }, []);
  const copy = () =>
    copyText(C.WIFI_PASSWORD).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }, () => undefined);
  const actions: [string, ReactNode, string, boolean][] = [
    [C.MAPS_URL, <Navigation key="d" />, "Directions", true],
    ["#entry", <Key key="e" />, "Entry", false],
    ["#parking", <Car key="p" />, "Parking", false],
    ["#drive-map", <MapIcon key="m" />, "Map", false],
    ["#howto", <Flame key="h" />, "How-Tos", false],
    [HOST_SMS, <MessageCircle key="t" />, "Text Host", false],
  ];
  return (
    <section className="quick" id="essentials" aria-label="House essentials">
      <div className="wrap">
        <div className="quick-card">
          <div className="qc-title">
            <HomeIcon />
            House Essentials
          </div>
          <div className="qc-times">
            <div>
              <div className="qc-label">Check-in from</div>
              <div className="qc-value">{C.CHECKIN}</div>
            </div>
            <div className="qc-sep" />
            <div>
              <div className="qc-label">Check-out by</div>
              <div className="qc-value">{C.CHECKOUT}</div>
            </div>
          </div>
          <div className="qc-wifi">
            <div className="ico">
              <Wifi />
            </div>
            <div className="qc-wifi-text">
              <div className="qc-label">WiFi · {C.WIFI_NETWORK}</div>
              <code>{C.WIFI_PASSWORD}</code>
            </div>
            <button className={`qc-copy${copied ? " done" : ""}`} type="button" onClick={copy}>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <div className="qc-actions">
            {actions.map(([href, icon, label, ext]) => (
              <a key={label} href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="ico">{icon}</span>
                {label}
              </a>
            ))}
          </div>
          {save && (
            <div className="qc-save">
              <button className="qc-save-btn" type="button" onClick={() => setHelp(h => !h)}>
                <Download />
                Save this guide to your home screen
              </button>
              <button
                className="qc-save-close"
                type="button"
                aria-label="Hide this tip"
                onClick={() => {
                  localStorage.setItem("gv-save-hidden", "1");
                  setSave(false);
                }}
              >
                <X size={18} />
              </button>
              {help && (
                <div className="qc-save-help">
                  {isIOS() ? (
                    <p>
                      Tap <b>Share</b> <Share className="inline" /> in your browser, then <b>Add to Home Screen</b>.
                    </p>
                  ) : (
                    <p>
                      Open your browser menu <b>&#8942;</b>, then tap <b>Add to Home screen</b> or <b>Install app</b>.
                    </p>
                  )}
                  <p>The guide then opens like an app and works without a signal.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function GuidePage({ home }: { home: C.Home }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const headerHidden = useRetractingHeader();
  useSearchShortcut(openSearch);
  useHashJump();
  useAppManifest(home.key);
  useEffect(() => {
    document.title = home.docTitle;
  }, [home.docTitle]);

  return (
    <div className="guide">
      <header className={`nav${headerHidden ? " nav-hidden" : ""}`}>
        <div className="wrap">
          <a className="brand" href="#stay">
            <img className="brand-logo" src={C.LOGO} alt="" />
            {home.name}
          </a>
          <SearchButton onClick={openSearch} />
          <nav className="navlinks">
            <a className="home-link active" href="#stay">
              Your Stay
            </a>
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="hero" style={{ ["--hero-img" as string]: `url("${C.HERO_IMG}")` }}>
        <div className="hero-inner">
          <div className="hero-badge">{C.ADDRESS}</div>
          <h1>
            Your Verde Valley <span className="italic-accent">Basecamp</span>
          </h1>
          <p className="lede">Wine country, red rocks, ghost towns, and the Verde River — all within reach from your doorstep.</p>
          <a className="btn" href="#stay">
            <ArrowRight />
            Explore Your Guide
          </a>
        </div>
      </section>

      <QuickCard />

      {/* ── Your stay ── */}
      <section id="stay" className="section">
        <div className="wrap">
          <SectionHead icon={<HomeIcon />} kicker="Your Home" title="About" accent={home.name} lede={home.tagline} />
          <div className="photo-grid">
            {home.photos.map(([src, label]) => (
              <Photo key={src} src={src} label={label} />
            ))}
          </div>
          <p style={{ maxWidth: 760, margin: "0 auto 32px", color: "var(--ink)" }}>{home.overview}</p>
          <div className="stat-grid">
            {home.stats.map(([l, v]) => (
              <div className="stat-box" key={l}>
                <div className="label">{l}</div>
                <div className="value">{v}</div>
              </div>
            ))}
          </div>
          <div className="info-card" id="entry" data-search-title="WiFi, Check-in, Entry & Lockbox" data-search-cat="Your Stay" data-search-boost="3">
            <div className="row">
              <b>WiFi Network:</b> <code>{C.WIFI_NETWORK}</code>
            </div>
            <div className="row">
              <b>WiFi Password:</b> <code>{C.WIFI_PASSWORD}</code>
            </div>
            <div className="row">
              <b>Check-in:</b> {C.CHECKIN} &nbsp;·&nbsp; <b>Check-out:</b> {C.CHECKOUT}
            </div>
            <div className="row">
              <b>Entry:</b> {C.ENTRY}
            </div>
            <div className="row">
              <b>Lockbox:</b> {home.lockbox}
            </div>
            {home.bookAgain && (
              <div className="row">
                <b>Book again:</b>{" "}
                <a href={home.bookAgain} target="_blank" rel="noopener noreferrer">
                  View on Airbnb
                </a>
              </div>
            )}
          </div>
          <div className="amenities-box" id="amenities" style={{ marginBottom: 24 }} data-search-title="Amenities" data-search-cat="Your Stay">
            <h4>Amenities Highlights</h4>
            <ul className="amenities-list">
              {home.amenities.map(a => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="parking-box" id="parking" style={{ marginBottom: 40 }} data-search-title="Parking" data-search-cat="Your Stay" data-search-boost="2">
            <div className="parking-spot">P</div>
            <p>
              <b>Parking:</b> Two dedicated parking spots are on the property. Please use the white-outlined spaces at the top of
              the driveway, as shown in the diagram.{home.parkingNote && <> {home.parkingNote}</>}
            </p>
            <div className="parking-img">
              <img src={C.PARKING_IMG} alt="Parking diagram for 609 W Fir St: two spots at the top of the driveway" loading="lazy" />
            </div>
          </div>

          <DriveMap />

          <div className="section-head" id="howto" style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: "1.3rem" }}>Around the House</h3>
            <p>Quick how-tos for the things guests ask about most.</p>
          </div>
          <div className="howto-grid">
            {C.howTos(home).map(h => {
              const id = "howto-" + slugify(h.title);
              return (
                <div className={`howto-card${h.wide ? " wide" : ""}`} id={id} key={id} data-search-title={h.title} data-search-cat="Around the House" data-search-boost="2">
                  <CardLink id={id} />
                  <h4>
                    <span className="ico">{HOWTO_ICONS[h.icon]}</span>
                    {h.title}
                  </h4>
                  {h.intro && <p>{h.intro}</p>}
                  {h.steps && (
                    <ol className="steps">
                      {h.steps.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                  )}
                  {h.alert && <div className="howto-alert">{h.alert}</div>}
                  {h.note && <p>{h.note}</p>}
                </div>
              );
            })}
          </div>

          <div className="section-head" id="rules" style={{ margin: "48px auto 24px" }}>
            <h3 style={{ fontSize: "1.3rem" }}>House Rules &amp; Good to Know</h3>
            <p>The essentials for a smooth stay, from check-in to check-out.</p>
          </div>
          <div className="rules-grid">
            {C.houseRules(home).map(r => (
              <ListCard key={r.title} id={"rule-" + slugify(r.title)} cat="House Rules" title={r.title}>
                {r.body && <p>{r.body}</p>}
                {r.steps && (
                  <ol className="steps">
                    {r.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                )}
              </ListCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Wine country ── */}
      <section id="wine" className="section alt">
        <div className="wrap">
          <SectionHead icon={<Wine />} kicker="Sip & Savor" title="Verde Valley" accent="Wine Country" lede="A dozen tasting rooms a short walk apart in Old Town, with more in Jerome, Clarkdale, Page Springs and Camp Verde." />
          <p style={{ maxWidth: 760, margin: "0 auto 28px", color: "var(--muted)", textAlign: "center" }}>{C.WINE_INTRO}</p>
          <TipBox>
            {C.WINE_TIP}
            <div className="tip-links">
              {C.WINE_LINKS.map(([label, href]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                  {label} <ExternalLink />
                </a>
              ))}
            </div>
          </TipBox>
          {C.WINE_GROUPS.map(g => (
            <div className="list-group" key={g.title} id={"wine-group-" + slugify(g.title)}>
              <h3>{g.title}</h3>
              <p>{g.sub}</p>
              <div className="rules-grid">
                {g.items.map(w => (
                  <ListCard key={w.name} id={"wine-" + slugify(w.name)} cat="Wine Country" title={w.name}>
                    <p className="meta">
                      <MapPin />
                      <span>
                        {w.address}
                        {w.mins !== undefined && <> · ~{w.mins} min drive</>} · <MapLink q={`${w.name}, ${w.address}`} />
                      </span>
                    </p>
                    <p className="meta">
                      <Clock />
                      <span>{w.hours}</span>
                    </p>
                    {w.note && <p className="note">{w.note}</p>}
                  </ListCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Day trips ── */}
      <section id="daytrips" className="section">
        <div className="wrap">
          <SectionHead icon={<MapPin />} kicker="Worth The Drive" title="Day" accent="Trips" lede="Sedona, Jerome, and beyond — world-class destinations, most within 40 minutes of your front door." />
          <TipBox title="Sedona Insider Tips" id="sedona-tips">
            {C.DAYTRIPS_TIP}
          </TipBox>
          <div className="card-grid">
            {C.DAYTRIPS.map(a => (
              <AttractionCard key={a.title} a={a} prefix="trip" cat="Day Trips" />
            ))}
          </div>
        </div>
      </section>

      {/* ── Things to do ── */}
      <section id="things" className="section alt">
        <div className="wrap">
          <SectionHead icon={<Compass />} kicker="Get Out & Explore" title="Things" accent="To Do" lede={C.THINGS_LEDE} />
          {C.THING_GROUPS.map(g => (
            <div className="list-group" key={g.title} id={"things-" + slugify(g.title)}>
              <h3>{g.title}</h3>
              <p>{g.sub}</p>
              <div className="rules-grid">
                {g.items.map(t => (
                  <ThingCard key={t.name} t={t} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Scenic drives ── */}
      <section id="drives" className="section">
        <div className="wrap">
          <SectionHead icon={<Route />} kicker="Hit The Road" title="Scenic" accent="Drives" lede={C.DRIVES_LEDE} />
          <div className="rules-grid">
            {C.DRIVES.map(d => (
              <DriveCard key={d.name} d={d} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Outdoors ── */}
      <section id="outdoors" className="section alt">
        <div className="wrap">
          <SectionHead icon={<Mountain />} kicker="Get Outside" title="Verde Valley" accent="Outdoors" lede={C.OUTDOORS_INTRO} />
          <div className="card-grid" style={{ marginBottom: 24 }}>
            <AttractionCard a={C.DEAD_HORSE} prefix="outdoors" cat="Outdoors" />
            {C.OUTDOOR_TIPS.slice(0, 2).map(t => (
              <ListCard key={t.title} id={"outdoors-" + slugify(t.title)} cat="Outdoors" title={t.title}>
                <p>{t.body}</p>
              </ListCard>
            ))}
          </div>
          <div className="rules-grid">
            {C.OUTDOOR_TIPS.slice(2).map(t => (
              <ListCard key={t.title} id={"outdoors-" + slugify(t.title)} cat="Outdoors" title={t.title}>
                <p>{t.body}</p>
              </ListCard>
            ))}
          </div>

          <div id="hikes" data-search-title="Hiking Guide" data-search-cat="Outdoors" data-search-boost="2" style={{ marginTop: 40 }}>
            <TipBox title="Before You Hike">{C.HIKE_TIP}</TipBox>
            {C.HIKE_GROUPS.map(hg => (
              <div className="list-group" key={hg.title} id={"hikes-" + slugify(hg.title)}>
                <h3>{hg.title}</h3>
                <p>{hg.sub}</p>
                <div className="rules-grid">
                  {hg.items.map(h => (
                    <HikeCard key={h.name} h={h} cat="Hikes" prefix="hike-" />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div id="swimming" data-search-title="Swimming Holes" data-search-cat="Outdoors" data-search-boost="2" style={{ marginTop: 40 }}>
            <TipBox title="Before You Swim">{C.SWIM_TIP}</TipBox>
            {C.SWIM_GROUPS.map(sg => (
              <div className="list-group" key={sg.title}>
                <h3>Swimming Holes: {sg.title}</h3>
                <p>{sg.sub}</p>
                <div className="rules-grid">
                  {sg.items.map(h => (
                    <HikeCard key={h.name} h={h} cat="Swimming" prefix="swim-" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Antiques ── */}
      <section id="antiques" className="section">
        <div className="wrap">
          <SectionHead icon={<ShoppingBag />} kicker="Browse & Buy" title="Antiques &" accent="Shopping" lede="Old Town Cottonwood is a treasure hunter's paradise — rare finds, vintage gems, and local artisan goods." />
          <p style={{ maxWidth: 760, margin: "0 auto 28px", color: "var(--muted)", textAlign: "center" }}>{C.ANTIQUES_INTRO}</p>
          <div className="rules-grid">
            {C.ANTIQUES.map(a => (
              <ListCard key={a.name} id={"antiques-" + slugify(a.name)} cat="Antiques & Shopping" title={a.name}>
                <p>{a.desc}</p>
                <p className="meta">
                  <MapPin />
                  {a.addr}
                </p>
              </ListCard>
            ))}
          </div>
          <div className="more-link">
            <a className="btn" href={C.ANTIQUES_LINK} target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              Full antiques directory
            </a>
          </div>
        </div>
      </section>

      {/* ── Dining ── */}
      <section id="dining" className="section alt">
        <div className="wrap">
          <SectionHead icon={<Utensils />} kicker="Eat & Drink" title="Local" accent="Dining" lede="From farm-to-table bistros to beloved local diners — Old Town's food scene punches well above its size." />
          {C.DINING_GROUPS.map(g => (
            <div className="list-group" key={g.title}>
              <h3>{g.title}</h3>
              <p>{g.sub}</p>
              <div className="rules-grid">
                {g.items.map(d => (
                  <ListCard key={d.name} id={"dining-" + slugify(d.name)} cat="Dining" title={d.name} kicker={[d.type, d.price].filter(Boolean).join(" · ")}>
                    <p>{d.note}</p>
                    {d.addr && (
                      <p className="meta">
                        <MapPin />
                        <span>
                          {d.addr} · <MapLink q={`${d.name}, ${plainAddr(d.addr)}`} />
                        </span>
                      </p>
                    )}
                  </ListCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Guest tips ── */}
      <section id="tips" className="section">
        <div className="wrap">
          <SectionHead icon={<Sparkles />} kicker="Before You Go" title="Guest" accent="Tips" lede="Everything else worth knowing to make the most of your stay in the Verde Valley." />
          <div className="rules-grid">
            {C.GUEST_TIPS.map(t => (
              <ListCard key={t.title} id={"tip-" + slugify(t.title)} cat="Guest Tips" title={t.title}>
                <p>{t.body}</p>
              </ListCard>
            ))}
          </div>
          <div className="section-head" id="distances" style={{ margin: "48px auto 0" }} data-search-title="Distance Reference" data-search-cat="Guest Tips">
            <h3 style={{ fontSize: "1.3rem" }}>Drive Times from the House</h3>
          </div>
          <div className="distance-grid" style={{ marginTop: 16 }}>
            {C.DISTANCES.map(([place, t]) => (
              <div className="stat-box" key={place}>
                <div className="label">{place}</div>
                <div className="value">{t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="brand">
            <img className="brand-logo" src={C.LOGO} alt="" />
            {home.name}
          </div>
          <p>{C.ADDRESS}</p>
          <p>
            Questions about your stay? Text us at <a href={HOST_SMS}>{HOST_PHONE}</a> — it's the quickest way to reach us.
          </p>
          <p>Enjoy your stay! — {C.SIGN_OFF}</p>
          <p className="legal">
            An independently published guest guide for {home.name}, Cottonwood, Arizona. Hours, prices, and details for local
            businesses are approximate and may change — please confirm directly before visiting.
          </p>
          <p className="legal">Some local photos courtesy of Wikimedia Commons contributors, used under their respective free licenses.</p>
        </div>
      </footer>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

