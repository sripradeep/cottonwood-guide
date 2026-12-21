/* Practical house + area info shared by the Casa and Casita guides (both at 609 W Fir St). */
import type { ReactNode } from "react";
import { AlertTriangle, Bus, Car, Flame, PawPrint, Phone, Smartphone, Trash2 } from "lucide-react";
import { CardLink, HOST_PHONE, HOST_SMS, slugify } from "./GuestTools";

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="font-bold text-terracotta underline hover:opacity-80">
    {children}
  </a>
);

const TextUs = () => (
  <a href={HOST_SMS} className="font-bold text-terracotta underline hover:opacity-80">
    text us at {HOST_PHONE}
  </a>
);

/* ─── Around the house ───────────────────────────────────────────────────── */

type HouseCard = { icon: React.ElementType; title: string; intro?: ReactNode; steps?: ReactNode[]; alert?: ReactNode; note?: ReactNode };

const HOUSE_CARDS: HouseCard[] = [
  {
    icon: Trash2,
    title: "Trash & Recycling",
    intro: (
      <>
        The trash and recycling bins are kept by the curb at the driveway. Please bag kitchen trash and drop it in the bins
        whenever it fills up, and keep the lids closed — javelinas and other wildlife will go after an open bin. Before you
        check out, take any remaining trash out to the bins.
      </>
    ),
  },
  {
    icon: Flame,
    title: "Propane BBQ Grill",
    steps: [
      "Open the grill lid, then open the propane tank valve by turning it counter-clockwise.",
      "Turn a burner knob to high and press the igniter. Light the other burners the same way.",
      "Let it heat for about 10 minutes with the lid closed before you start cooking.",
      "When you're done, turn every burner knob off, then close the tank valve (clockwise).",
      "Give the grates a quick brush while they're still warm so the grill is ready for the next guests.",
    ],
    note: (
      <>
        Propane is on us — if the tank runs low, just <TextUs /> and we'll replace it.
      </>
    ),
  },
  {
    icon: Flame,
    title: "Wood Fire Pit",
    steps: [
      <>
        Use only dry firewood — no trash, paper plates, or yard waste. There may be some firewood left from earlier guests;
        more is sold at local grocery stores and gas stations.
      </>,
      "Keep the fire small, and keep an adult with it the whole time. Skip it on windy evenings.",
      "Before you go to bed, drown the fire with water and stir the ashes until they're cool to the touch.",
    ],
    alert: (
      <>
        <b>Fire restrictions:</b> when Yavapai County has Stage 1 or Stage 2 fire restrictions in place (usually late
        spring through summer), wood and charcoal fires aren't allowed in Cottonwood — that includes this fire pit. The
        propane grill is still fine. Check the current stage at <A href="https://wildlandfire.az.gov">wildlandfire.az.gov</A>{" "}
        or <TextUs /> before you light a fire.
      </>
    ),
  },
];

export function HouseGuide() {
  return (
    <div className="mt-12">
      <h3 className="font-display text-2xl font-bold text-foreground mb-1 text-center">Around the House</h3>
      <p className="font-body text-sm text-muted-foreground mb-6 text-center">Trash day, the grill, and the fire pit.</p>
      <div className="grid md:grid-cols-3 gap-5">
        {HOUSE_CARDS.map(c => {
          const id = "house-" + slugify(c.title);
          const Icon = c.icon;
          return (
            <div
              key={c.title}
              id={id}
              data-search-title={c.title}
              data-search-cat="Around the House"
              data-search-boost="2"
              className="relative bg-white rounded-xl border border-border p-6"
            >
              <CardLink id={id} />
              <div className="tint-terracotta w-10 h-10 rounded-full flex items-center justify-center mb-4">
                <Icon size={18} className="text-terracotta" />
              </div>
              <h4 className="font-display text-lg font-semibold text-foreground mb-2 pr-8">{c.title}</h4>
              {c.intro && <p className="font-body text-sm text-muted-foreground leading-relaxed">{c.intro}</p>}
              {c.steps && (
                <ol className="mt-1 space-y-2">
                  {c.steps.map((s, i) => (
                    <li key={i} className="flex gap-3 font-body text-sm text-muted-foreground leading-relaxed">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-terracotta text-white text-[11px] font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              )}
              {c.alert && (
                <div className="info-alert mt-4 flex gap-2 rounded-lg p-3 font-body text-xs text-foreground leading-relaxed">
                  <AlertTriangle size={15} className="text-terracotta flex-shrink-0 mt-0.5" />
                  <span>{c.alert}</span>
                </div>
              )}
              {c.note && <p className="mt-3 font-body text-xs text-muted-foreground italic leading-relaxed">{c.note}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Guest-tips additions ───────────────────────────────────────────────── */

export const PRACTICAL_TIPS: { icon: React.ElementType; title: string; body: ReactNode }[] = [
  {
    icon: Car,
    title: "Sedona Trailhead Parking & Red Rock Pass",
    body: (
      <>
        Most Forest Service trailheads around Sedona (Devil's Bridge, Cathedral Rock, Bell Rock, Boynton Canyon and more)
        need a Red Rock Pass on your dashboard. Buy a daily or weekly pass at trailhead kiosks, the Sedona visitor center,
        or many local stores — an America the Beautiful pass also works. Popular lots fill by mid-morning, so start early
        or take the free shuttle. <A href="https://www.fs.usda.gov/r03/coconino/passes">Current pass details</A>
      </>
    ),
  },
  {
    icon: Bus,
    title: "Free Sedona Trailhead Shuttle",
    body: (
      <>
        The free Sedona Shuttle runs from park-and-ride lots to the Cathedral Rock, Soldier Pass, Little Horse, Dry Creek
        Vista and Mescal trailheads. Dry Creek Vista and Mescal are the easiest ways to reach Devil's Bridge without hunting
        for parking. Days and hours change with the season. <A href="https://www.sedonashuttle.com">Current schedule</A>
      </>
    ),
  },
  {
    icon: Bus,
    title: "Verde Shuttle: Cottonwood to Sedona",
    body: (
      <>
        The Verde Shuttle bus links Cottonwood and Sedona along SR 89A, with stops in West Sedona, Uptown and Tlaquepaque —
        a good way to have dinner and a glass of wine in Sedona without driving back. Fares are a couple of dollars.{" "}
        <A href="https://www.verdeshuttle.com">Stops and hours</A>
      </>
    ),
  },
  {
    icon: Phone,
    title: "Emergency & Medical",
    body: (
      <>
        In an emergency, call <b>911</b>. The nearest emergency room is at Verde Valley Medical Center, 269 S Candy Lane,
        Cottonwood (open 24/7, 928-639-6000) — about 5 minutes away. Urgent care: 549 S Main St, Cottonwood. Cottonwood
        Police (non-emergency): 928-634-4246. For anything about the home, <TextUs /> — texting is the quickest way to
        reach us.
      </>
    ),
  },
  {
    icon: Smartphone,
    title: "Save This Guide to Your Phone",
    body: (
      <>
        On iPhone, tap the <b>Share</b> button in Safari, then <b>Add to Home Screen</b>. On Android, open the Chrome
        menu (⋮) and tap <b>Add to Home screen</b> or <b>Install app</b>. Once you've opened it, the guide's text —
        WiFi details included — works even without a signal.
      </>
    ),
  },
  {
    icon: PawPrint,
    title: "Wildlife Note",
    body: "Coyotes, javelina and the occasional rattlesnake live in the area, especially around dusk. Keep a respectful distance, keep pets leashed outdoors, and keep the trash bins closed.",
  },
];
