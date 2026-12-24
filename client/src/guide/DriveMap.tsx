/* Driving map: an OpenStreetMap (Leaflet) map of the places in driveMap.ts, with category
 * filter chips and a list sorted by drive time. Same look and behaviour as the Veedu walking map.
 * Leaflet loads only when the map is about to scroll into view. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Car } from "lucide-react";
import type * as Leaflet from "leaflet";
import { DRIVE_COLORS, DRIVE_HOME, DRIVE_PLACES, type DrivePlace } from "./driveMap";

const CATS = Object.keys(DRIVE_COLORS).filter(c => DRIVE_PLACES.some(p => p.cat === c));
const colorOf = (cat: string) => DRIVE_COLORS[cat] || "#475569";

function directionsUrl(p: DrivePlace) {
  return (
    "https://www.google.com/maps/dir/?api=1&travelmode=driving" +
    "&origin=" + encodeURIComponent(DRIVE_HOME.address) +
    "&destination=" + encodeURIComponent(`${p.name}, ${p.address}`)
  );
}

function popupNode(p: DrivePlace) {
  const box = document.createElement("div");
  box.className = "wm-pop";
  const add = (tag: string, cls: string, text: string) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    n.textContent = text;
    box.appendChild(n);
    return n;
  };
  add("div", "wm-pop-cat", p.kind || p.cat).style.color = colorOf(p.cat);
  add("h5", "", p.name);
  add("div", "wm-pop-walk", `~${p.mins} min drive · ${p.miles.toFixed(1)} mi`);
  if (p.note) add("p", "", p.note);
  const a = add("a", "", "Driving directions →") as HTMLAnchorElement;
  a.href = directionsUrl(p);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return box;
}

export default function DriveMap() {
  const [cat, setCat] = useState("");
  const [locked, setLocked] = useState(false);
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Leaflet.Map | null>(null);
  const markers = useRef<Record<number, Leaflet.Marker>>({});
  const catRef = useRef(cat);
  catRef.current = cat;

  const visible = useMemo(() => DRIVE_PLACES.filter(p => !cat || p.cat === cat), [cat]);

  // Show only the chosen category, and fit the map around it and the house.
  const showCat = (L: typeof Leaflet, map: Leaflet.Map, which: string) => {
    const pts: Leaflet.LatLngExpression[] = [[DRIVE_HOME.lat, DRIVE_HOME.lng]];
    DRIVE_PLACES.forEach(p => {
      const mk = markers.current[p.id];
      if (!which || p.cat === which) {
        mk.addTo(map);
        pts.push([p.lat, p.lng]);
      } else map.removeLayer(mk);
    });
    map.closePopup();
    map.fitBounds(L.latLngBounds(pts), { padding: [28, 28], maxZoom: 16 });
  };

  // Load Leaflet and build the map once the card is near the screen.
  useEffect(() => {
    const el = mapEl.current;
    if (!el) return;
    let cancelled = false;
    const build = async () => {
      const [{ default: L }] = await Promise.all([import("leaflet"), import("leaflet/dist/leaflet.css")]);
      if (cancelled || mapRef.current) return;
      const touch = window.matchMedia("(pointer: coarse)").matches;
      const map = L.map(el, { scrollWheelZoom: false, dragging: !touch, zoomControl: !touch, zoomSnap: 0.5 });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      // Phones: one-finger swipes keep scrolling the page until the guest taps the map.
      if (touch) {
        setLocked(true);
        map.on("click", () => {
          if (!map.dragging.enabled()) {
            map.dragging.enable();
            setLocked(false);
          }
        });
      }
      const homeIcon = L.divIcon({
        className: "wm-home",
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
      });
      const homePop = document.createElement("div");
      homePop.className = "wm-pop";
      homePop.innerHTML = "<h5></h5><p></p>";
      homePop.querySelector("h5")!.textContent = DRIVE_HOME.name;
      homePop.querySelector("p")!.textContent = DRIVE_HOME.address;
      L.marker([DRIVE_HOME.lat, DRIVE_HOME.lng], { icon: homeIcon, zIndexOffset: 1000, title: DRIVE_HOME.name }).addTo(map).bindPopup(homePop);
      DRIVE_PLACES.forEach(p => {
        const icon = L.divIcon({
          className: "wm-pin",
          iconSize: [18, 18],
          iconAnchor: [9, 9],
          html: `<span style="background:${colorOf(p.cat)}"></span>`,
        });
        markers.current[p.id] = L.marker([p.lat, p.lng], { icon, title: p.name, riseOnHover: true }).bindPopup(popupNode(p), {
          maxWidth: 260,
          autoPanPaddingTopLeft: [56, 12],
          autoPanPaddingBottomRight: [12, 12],
        });
      });
      mapRef.current = map;
      showCat(L, map, catRef.current);
    };
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          obs.disconnect();
          build();
        }
      },
      { rootMargin: "400px 0px" }
    );
    obs.observe(el);
    return () => {
      cancelled = true;
      obs.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
      markers.current = {};
    };
  }, []);

  // Chips change the category.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    import("leaflet").then(({ default: L }) => showCat(L, map, cat));
  }, [cat]);

  // List item: centre the map on the place and open its popup.
  const focus = (p: DrivePlace) => {
    const map = mapRef.current;
    const mk = markers.current[p.id];
    const el = mapEl.current;
    if (!map || !mk || !el) return;
    if (!map.hasLayer(mk)) mk.addTo(map);
    const r = el.getBoundingClientRect();
    const navH = (document.querySelector(".nav") as HTMLElement | null)?.offsetHeight || 0;
    if (r.top < navH || r.bottom > window.innerHeight) window.scrollTo({ top: r.top + window.pageYOffset - navH - 12, behavior: "smooth" });
    map.setView(mk.getLatLng(), Math.max(map.getZoom(), 15));
    mk.openPopup();
  };

  return (
    <div className="walk-map has-map" id="drive-map" data-search-title="Driving Map" data-search-cat="Your Stay" data-search-boost="2">
      <div className="walk-map-head">
        <div className="walk-map-ico">
          <Car />
        </div>
        <div className="walk-map-text">
          <h4>Driving Map</h4>
          <p>Restaurants, wineries, hikes, swimming holes, sights and things to do from this guide, with drive times from the house. Places that share a spot share one pin. Tap a pin for directions.</p>
        </div>
      </div>
      <div className="wm-chips" role="group" aria-label="Show places by type">
        <button type="button" className={`wm-chip${!cat ? " active" : ""}`} onClick={() => setCat("")}>
          All <span>{DRIVE_PLACES.length}</span>
        </button>
        {CATS.map(c => (
          <button key={c} type="button" className={`wm-chip${cat === c ? " active" : ""}`} onClick={() => setCat(c)}>
            <i style={{ background: colorOf(c) }} />
            {c} <span>{DRIVE_PLACES.filter(p => p.cat === c).length}</span>
          </button>
        ))}
      </div>
      <div className={`wm-map-wrap${locked ? " wm-locked" : ""}`}>
        <div className="wm-map" ref={mapEl} role="region" aria-label="Map of places to drive to from the house" />
        <div className="wm-hint">Tap the map to move around</div>
      </div>
      <ul className="wm-list">
        {visible.map(p => (
          <li key={p.id}>
            <button type="button" onClick={() => focus(p)}>
              <i style={{ background: colorOf(p.cat) }} />
              <span className="wm-name">
                {p.name}
                <small>{p.kind}</small>
              </span>
              <span className="wm-walk">
                ~{p.mins} min
                <small>{p.miles.toFixed(1)} mi</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="wm-note">
        Drive times come from road routes without traffic, rounded. Allow extra for parking and busy weekends, especially in
        Sedona. Pins come from OpenStreetMap and can be a few doors off.
      </p>
    </div>
  );
}
