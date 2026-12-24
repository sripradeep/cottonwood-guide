/* Content for the Grapevine Stays guides. Both homes are at 609 W Fir St, so the area guide is shared;
 * only the home details differ (CASA and CASITA at the bottom). */
import type { ReactNode } from "react";
import { HOST_PHONE, HOST_SMS } from "@/components/GuestTools";

export const P =
  typeof window !== "undefined" && window.location.hostname.endsWith(".github.io") ? "/cottonwood-guide/" : "/";

export const ADDRESS = "609 W Fir St · Cottonwood, AZ 86326";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("609 W Fir St, Cottonwood, AZ 86326");
export const WIFI_NETWORK = "FirStreet_WiFi";
export const WIFI_PASSWORD = "5ir$treet";
export const CHECKIN = "4:00 PM";
export const CHECKOUT = "11:00 AM";
export const ENTRY = "Self check-in with the smart lock. Your door code is sent 24 hours before arrival.";
export const LOGO = P + "images/Grapevine_Logo.png";
export const PARKING_IMG = P + "images/609_Cottonwood_Parking_Noaddress_Final2.png";
export const HERO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663317602054/2iWiJ59KVFa8fT2GJNUXDF/hero_cottonwood-ngDTPLCBpsJZ9HWGrPnM7i.webp";

const WINE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663317602054/2iWiJ59KVFa8fT2GJNUXDF/wine_hero-nyov3UfMdGjvNJb66jU2g7.webp";
const JEROME_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663317602054/2iWiJ59KVFa8fT2GJNUXDF/jerome_hero-jXuxaBZ3VYDRKtoG9RjTFA.webp";
const OLD_TOWN_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Commercial_Historic_District_%28Cottonwood%2C_Arizona%29.jpg/1280px-Commercial_Historic_District_%28Cottonwood%2C_Arizona%29.jpg";
const SEDONA_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Cathedral_Rock_-_Sedona_AZ-1.jpg/1280px-Cathedral_Rock_-_Sedona_AZ-1.jpg";
const DEAD_HORSE_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Dead_Horse_Ranch.jpg/1280px-Dead_Horse_Ranch.jpg";
const TUZIGOOT_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Tuzigoot_December_2013_1.JPG/1280px-Tuzigoot_December_2013_1.JPG";
const RAILROAD_IMG = "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Verde_Canyon_FP7_2025.jpg/1280px-Verde_Canyon_FP7_2025.jpg";
const BLAZIN_M_IMG = P + "images/BlazinMranch.jpg";
const TLAQUEPAQUE_IMG = P + "images/tlaquepaque.jpg";

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);
const TextUs = () => <a href={HOST_SMS}>text us at {HOST_PHONE}</a>;

/* ─── Home types ─────────────────────────────────────────────────────────── */

export type Home = {
  key: "casa" | "casita";
  name: string;
  docTitle: string;
  tagline: string;
  overview: string;
  stats: [string, string][];
  photos: [string, string][];
  amenities: string[];
  bookAgain?: string;
  /** The other home on the lot, as guests know it ("the Casita" / "the Casa"). */
  neighbor: string;
  lockbox: string;
  parkingNote?: ReactNode;
  petNote?: ReactNode;
  firePitLighter?: string;
  /** Extra how-to cards that only apply to this home. */
  extraHowTos?: HowTo[];
};

/* ─── Around the house (how-tos) ─────────────────────────────────────────── */

export type HowTo = {
  title: string;
  icon: "trash" | "flame" | "tub" | "thermo";
  intro?: ReactNode;
  steps?: ReactNode[];
  alert?: ReactNode;
  note?: ReactNode;
  wide?: boolean;
};

const HOT_TUB: HowTo = {
  title: "Hot Tub",
  icon: "tub",
  steps: [
    "Unclip the cover and fold it back. Please don't stand or sit on the cover.",
    "Check the water temperature on the topside control panel; use the temperature up/down buttons to adjust it.",
    "Press Jets to turn the jets on or off (they shut off on their own after a while). The Light button turns the light on and off.",
    "Shower before you get in, and keep glass out of and away from the tub. Kids should always be supervised.",
    "If the water's hot, keep each soak to about 15–20 minutes.",
    "When you're done, put the cover back on and clip it so the water stays warm and clean.",
  ],
  note: (
    <>
      The hot tub is cleaned on Tuesdays and Thursdays. If the water looks cloudy or the tub isn't heating, <TextUs />.
    </>
  ),
};

const THERMOSTAT: HowTo = {
  title: "Ecobee Thermostat",
  icon: "thermo",
  steps: [
    "Tap the screen to wake the Ecobee.",
    "Use the up/down arrows or the slider to set the temperature you'd like.",
    "To switch between Heat, Cool and Auto, open the menu and choose the mode.",
  ],
};

/** How-tos for a home: shared cards plus anything that only applies to that home. */
export function howTos(home: Home): HowTo[] {
  return [
    {
      title: "Trash",
      icon: "trash",
      intro: (
        <>
          The trash bins are near the garage and shared with {home.neighbor}. There's no recycling here, so everything goes in
          the trash bins. Please bag kitchen trash and drop it in the bins whenever it fills up, and keep the lids closed —
          javelinas and other wildlife will go after an open bin.
        </>
      ),
    },
    HOT_TUB,
    THERMOSTAT,
    ...(home.extraHowTos ?? []),
    {
      title: "Propane BBQ Grill",
      icon: "flame",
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
      title: "Wood Fire Pit",
      icon: "flame",
      steps: [
        "Firewood isn't stocked at the house; you can buy it at the Chevron down Fir St. Use only dry firewood — no trash, paper plates, or yard waste.",
        ...(home.firePitLighter ? [home.firePitLighter] : []),
        "Keep the fire small, and keep an adult with it the whole time. Skip it on windy evenings.",
        "Before you go to bed, drown the fire with water and stir the ashes until they're cool to the touch.",
      ],
      alert: (
        <>
          <b>Fire restrictions:</b> when Yavapai County has Stage 1 or Stage 2 fire restrictions in place (usually late spring
          through summer), wood and charcoal fires aren't allowed in Cottonwood — that includes this fire pit. The propane grill
          is still fine. Check the current stage at <Ext href="https://wildlandfire.az.gov">wildlandfire.az.gov</Ext> or{" "}
          <TextUs /> before you light a fire.
        </>
      ),
    },
  ];
}

/* ─── House rules & good to know ─────────────────────────────────────────── */

export const SIGN_OFF = "Geevee";

export type Rule = { title: string; body?: ReactNode; steps?: ReactNode[] };

export function houseRules(home: Home): Rule[] {
  return [
    { title: "Smoking", body: "No smoking or vaping inside the home or on the patios. Smoking is allowed elsewhere outside." },
    { title: "Visitors", body: "Visitors are welcome as long as the total number of people stays within the maximum guest count. No events or parties." },
    {
      title: "Pets",
      body: (
        <>
          Pets are welcome with a pet fee. No approval is needed within the pet limit; if you'd like to bring more pets, please
          reach out first. Pets may never be left alone in the home.{home.petNote && <> {home.petNote}</>}
        </>
      ),
    },
    {
      title: "Check-Out",
      body: `Check-out is by ${CHECKOUT}. Before you go:`,
      steps: [
        "Leave beds and used towels where they are.",
        "Put used dishes in the dishwasher.",
        "Turn off the lights.",
        "Lock all doors and windows.",
      ],
    },
    { title: "Late Check-Out", body: "Late check-out usually isn't possible, but if the next night is free, you're welcome to book it." },
    { title: "Early Check-In", body: "Early check-in is free, subject to availability. Just ask." },
    { title: "Lost Items", body: "If you leave something behind, we'll gladly mail it back. Just send us a prepaid UPS label." },
    { title: "Supplies", body: "We provide a starter supply of household essentials, toiletries, coffee and basic cooking staples. Pantry foods such as rice and pasta aren't provided." },
    { title: "Spare Bedding", body: "Spare bedding is in the closets or in nearby storage benches or coffee tables." },
    { title: "Shared Spaces", body: `Only the driveway is shared with ${home.neighbor}. The yard and hot tub are private to your home.` },
    { title: "Cameras", body: "Exterior cameras overlook the driveway, plus doorbell cameras." },
  ];
}

/* ─── Wine country ───────────────────────────────────────────────────────── */

export const WINE_INTRO =
  "Cottonwood sits at the center of the Verde Valley AVA — one of Arizona's most celebrated wine regions. Over a dozen tasting rooms line Old Town's Main Street, all within walking distance of each other.";
export const WINE_TIP: ReactNode = (
  <>
    Download the <b>Verde Valley Wine Trail Passport App</b> to check in at each winery and track your tasting journey.
  </>
);
export const WINE_LINKS: [string, string][] = [
  ["Verde Valley Wine Trail", "https://vvwinetrail.com"],
  ["Old Town Tasting Rooms", "https://www.oldtown.org/wineries.html"],
];
export type Winery = { name: string; address: string; hours: string; note: string; mins?: number };
export const WINE_GROUPS: { title: string; sub: string; items: Winery[] }[] = [
  {
    title: "Old Town Cottonwood",
    sub: "A short walk apart on N Main Street, about 7 minutes from the house",
    items: [
      { name: "Arizona Stronghold Vineyards", address: "1023 N Main St, Cottonwood", hours: "Daily from noon (Fri–Sat until 9pm)", note: "Cochise County grapes, expert staff" },
      { name: "Da Vines Vineyard & Bistro", address: "705 N Main St, Cottonwood", hours: "Wed–Sat 11am–8pm, Sun 11am–3pm", note: "French bistro menu + 100% AZ wine" },
      { name: "Merkin Vineyards Hilltop", address: "770 Verde Heights Dr, Cottonwood", hours: "Sun 10am–8pm, Mon–Thu 11am–9pm, Fri–Sat 11am–10pm", note: "Stunning hilltop views + full kitchen" },
      { name: "Rubrix Wines", address: "1040 N Main St, Cottonwood", hours: "Sun–Thu noon–7pm, Fri–Sat noon–10pm", note: "Small-batch boutique, live music weekends" },
      { name: "Tantrum Wines", address: "918 N Main St, Suite C", hours: "Call for hours: 928-634-2266", note: "Boutique local favorite" },
      { name: "Cellar 433 / Odyssey Cellars", address: "909 N Main St, Cottonwood", hours: "Call for hours: 928-852-4002", note: "Unique blends in Old Town" },
      { name: "Winery 101", address: "1019 N Main St, Cottonwood", hours: "Check current hours before you go", note: "" },
      { name: "Pillsbury Wine Company", address: "1012 N Main St, Cottonwood", hours: "Daily around noon–6 pm; check before you go", note: "Tasting room in a historic house on two acres in Old Town, pouring wines from its Willcox vineyard.", mins: 7 },
    ],
  },
  {
    title: "Jerome",
    sub: "Tasting rooms on Main Street, about 20 minutes up the hill",
    items: [
      { name: "Caduceus Cellars & Merkin Vineyards Tasting Room", address: "158 Main St, Jerome", hours: "Daily from 11 am; closes around 6 pm Sun–Thu and 7–8 pm Fri–Sat", note: "Maynard James Keenan's original Jerome tasting room on Main Street, open year-round.", mins: 19 },
      { name: "Passion Cellars", address: "301 Main St, Jerome", hours: "Daily from 11 am", note: "Small Jerome tasting room with a rooftop patio over Main Street; flights of four wines.", mins: 19 },
    ],
  },
  {
    title: "Clarkdale",
    sub: "Along SR 89A between Cottonwood and Clarkdale, and at Yavapai College",
    items: [
      { name: "Southwest Wine Center (Yavapai College)", address: "601 W Black Hills Dr, Clarkdale", hours: "Thu–Sun noon–6 pm", note: "Student-run teaching winery with a tasting room on the Yavapai College campus.", mins: 9 },
      { name: "Chateau Tumbleweed", address: "1151 W State Route 89A, Clarkdale", hours: "Thu–Mon noon–7 pm; check before you go", note: "Winemaker-owned tasting room on 89A between Cottonwood and Clarkdale; reservations needed on weekends." },
      { name: "Bodega Pierce", address: "1341 W State Route 89A, Clarkdale", hours: "Thu–Sun; reservations recommended", note: "Pierce family tasting room pouring wines from their Willcox estate vineyard." },
    ],
  },
  {
    title: "Page Springs & Cornville",
    sub: "Creekside wineries on Page Springs Road. Page Springs Cellars and Javelina Leap are under Dining",
    items: [
      { name: "Oak Creek Vineyards & Winery", address: "1555 N Page Springs Rd, Cornville", hours: "Call ahead for hours", note: "Family-owned boutique winery on Page Springs Road; taste under the mesquite trees.", mins: 25 },
    ],
  },
  {
    title: "Camp Verde",
    sub: "Small estate wineries about 35–40 minutes south",
    items: [
      { name: "Salt Mine Wine", address: "536 W Salt Mine Rd, Camp Verde", hours: "Weekends noon–5 pm (some Fridays)", note: "Small Camp Verde winery with a weekend tasting room that also hosts art shows.", mins: 35 },
      { name: "Clear Creek Vineyard & Winery", address: "4053 E State Route 260, Camp Verde", hours: "Wed–Sun 11 am–5 pm; Saturday tours by appointment", note: "Estate vineyard pouring mostly red Rio Claro wines, with wine and chocolate tastings.", mins: 40 },
    ],
  },
];

/* ─── Day trips ──────────────────────────────────────────────────────────── */

export const DAYTRIPS_TIP: ReactNode = (
  <>
    <b>Slide Rock &amp; Crescent Moon:</b> go early morning or after 2pm in summer — entry lines can be long mid-day. Creek
    areas can be slippery and some pools are deeper than they look; take extra care with children and non-swimmers. For shade
    and creekside picnic pull-offs, drive the lower part of <b>Oak Creek Canyon</b> on SR 89A north from Sedona and come back
    the same way. The upper canyon and the West Fork Trail are closed for now while flood repairs are made. For sunset and stargazing, the <b>Sedona Airport Overlook</b> offers
    panoramic red-rock views and some of the darkest skies in Arizona. Download the <b>AllTrails</b> app before you go for
    trail details, difficulty ratings, and closure status.
  </>
);

export type Attraction = { title: string; img: string; distance: string; description: string; tags: string[]; link?: string; facts?: [string, string][] };

export const DAYTRIPS: Attraction[] = [
  { title: "Sedona Red Rocks", img: SEDONA_IMG, distance: "~35 min", description: "One of the most photographed landscapes on Earth. Hike Cathedral Rock, Bell Rock, or Devil's Bridge. Explore vortex sites, art galleries, and world-class spas. The Sedona Airport Overlook is the best spot for sunset and Milky Way stargazing on clear nights.", tags: ["Hiking", "Vortex Sites", "Galleries", "Stargazing"], link: "https://visitsedona.com" },
  { title: "Jerome Ghost Town", img: JEROME_IMG, distance: "~17 min", description: "Perched on Cleopatra Hill at 5,000 ft, Jerome was Arizona's wildest copper mining town — largely abandoned when the mines closed, then reborn as a quirky arts community. Don't miss the Jerome Grand Hotel (The Asylum restaurant), the Haunted Hamburger, cobblestone shops, and the Hang Glider Launch overlook for sunset views.", tags: ["Ghost Town", "Art Galleries", "Ghost Tours", "Views"], link: "https://www.visitarizona.com/places/cities/jerome" },
  { title: "Verde Canyon Railroad", img: RAILROAD_IMG, distance: "~12 min", description: "Board a vintage train in nearby Clarkdale for a 4-hour round-trip through the breathtaking Verde Canyon — past towering red-rock pinnacles, ancient ruins, and a 734-foot tunnel carved through solid rock.", tags: ["Scenic Train", "Wildlife", "Canyon Views"], link: "https://verdecanyonrr.com" },
  { title: "Tuzigoot National Monument", img: TUZIGOOT_IMG, distance: "~15 min", description: "Walk among the ruins of a 1,000-year-old Sinagua hilltop pueblo with 110 rooms overlooking the Verde River floodplain. One of the best-preserved prehistoric sites in the Southwest.", tags: ["History", "Archaeology", "National Monument"], link: "https://www.nps.gov/tuzi/" },
  { title: "Alcantara Vineyards", img: WINE_IMG, distance: "~20 min", description: "Nestled along the Verde River, Alcantara is your first stop on the Verde Valley Wine Trail. Enjoy tastings with sweeping vineyard views, picnic grounds, and a serene riverside setting.", tags: ["Winery", "Vineyard Views", "Wine Trail"], link: "https://alcantaravineyard.com" },
  { title: "Old Town Cottonwood", img: OLD_TOWN_IMG, distance: "~7 min", description: "Stroll the historic Main Street lined with wine tasting rooms, farm-to-table restaurants, boutique shops, and antique stores. The walkable heart of the Verde Valley's social scene.", tags: ["Wine Tasting", "Dining", "Shopping", "Walkable"], link: "https://www.oldtown.org" },
  { title: "Chapel of the Holy Cross", img: SEDONA_IMG, distance: "~40 min", description: "An architectural marvel built directly into Sedona's red rocks, the Chapel of the Holy Cross offers not only spiritual solace but sweeping panoramic views of the surrounding canyon landscape. Free entry, open daily.", tags: ["Landmark", "Views", "Architecture", "Free Entry"], link: "https://www.chapeloftheholycross.com" },
  { title: "Tlaquepaque Arts Village", img: TLAQUEPAQUE_IMG, distance: "~35 min", description: "A charming Sedona shopping village modeled on a traditional Mexican village, with art galleries, boutiques, and restaurants. Perfect for finding a unique souvenir or enjoying a leisurely afternoon among fountains and archways.", tags: ["Art Galleries", "Shopping", "Restaurants", "Culture"], link: "https://www.tlaq.com" },
  { title: "Blazin' M Ranch", img: BLAZIN_M_IMG, distance: "~13 min", description: "A beloved Cottonwood institution for family fun — enjoy a chuckwagon dinner, live Western entertainment, games, and activities in a classic Arizona ranch setting. A great evening out for all ages.", tags: ["Family Fun", "Western Entertainment", "Dinner Show"], link: "https://blazinm.com" },
];

/* ─── Things to do ───────────────────────────────────────────────────────── */

/** mins = drive from the house; seasonal items only run part of the year. */
export type Thing = { name: string; mins?: number; seasonal?: boolean; address: string; note: string; hours: string; booking: string; price: string };
export const THINGS_LEDE =
  "Museums, wildlife, tours, golf and festivals around the Verde Valley — to add to the day trips above. Hours change with the seasons, so check before you go.";
export const THING_GROUPS: { title: string; sub: string; items: Thing[] }[] = [
  {
    title: "Cottonwood",
    sub: "Close to the house — museums, parks and a rainy-day pool",
    items: [
      { name: "Clemenceau Heritage Museum", mins: 5, address: "1 N Willard St, Cottonwood", note: "Volunteer-run Verde Valley history museum in a 1924 schoolhouse, with a large model-railroad layout.", hours: "Tue–Wed 9 am–noon, Fri–Sat 11 am–3 pm (call to confirm)", booking: "No", price: "Free / donation" },
      { name: "Old Town Center for the Arts", seasonal: true, address: "633 N 5th St (at Main), Cottonwood", note: "Intimate concert venue in a historic church; check the calendar for folk, acoustic and holiday shows.", hours: "Show nights; mainly a fall-to-spring season", booking: "Yes (tickets)", price: "$$" },
      { name: "Riverfront Park", mins: 9, address: "1284 E Riverfront Rd, Cottonwood", note: "City park next to Dead Horse Ranch with playgrounds, a disc golf course, sports fields and the big event lawn.", hours: "Daily, dawn to dusk", booking: "No", price: "Free" },
      { name: "Cottonwood Recreation Center (indoor pool)", mins: 5, address: "150 S 6th St, Cottonwood", note: "Indoor aquatics with a lazy river, 180-foot slide, zero-depth kids' area and hot tub; good on a cold or rainy day.", hours: "Center Mon–Fri 4:30 am–8 pm, Sat–Sun 6 am–8 pm; open swim from noon", booking: "No (day pass at the desk)", price: "$" },
    ],
  },
  {
    title: "Clarkdale",
    sub: "Copper, company-town history and the railroad depot",
    items: [
      { name: "Copper Art Museum", mins: 11, address: "849 Main St, Clarkdale", note: "Thousands of copper pieces in Clarkdale's former high school; an easy hour.", hours: "Daily 10 am–5 pm; closed Christmas", booking: "No", price: "$" },
      { name: "Clarkdale Historical Society Museum & Historic District", mins: 11, address: "900 First North St, Clarkdale", note: "Small company-town museum; then stroll the National Register historic district around Main St and the Clark Memorial Clubhouse.", hours: "Limited days, roughly Wed–Sat late morning to early afternoon (volunteer-run; call ahead)", booking: "No", price: "Free / donation" },
    ],
  },
  {
    title: "Jerome",
    sub: "Mining history and ghost stories on the hill",
    items: [
      { name: "Jerome State Historic Park (Douglas Mansion)", mins: 19, address: "100 Douglas Rd, Jerome", note: "Mining-history museum in the 1916 Douglas Mansion with a 3D model of Jerome's tunnels and big valley views.", hours: "Daily 9 am–4:30 pm; shorter hours Christmas Eve, closed Christmas", booking: "No", price: "$" },
      { name: "Gold King Mine & Ghost Town", mins: 20, address: "Perkinsville Rd (about 1 mile past the Jerome fire station), Jerome", note: "Quirky outdoor collection of old mining machinery, vehicles, buildings and animals, with gold panning extra; allow 2–3 hours.", hours: "Open daily except Tuesday, about 9 am–5 pm (shorter in winter)", booking: "No", price: "$" },
      { name: "Audrey Headframe Park", mins: 19, address: "55 Douglas Rd, Jerome", note: "Free stop beside the state park where you stand on glass over a 1,900-foot mine shaft.", hours: "Listed daily 8 am–5 pm; it may be closed for restoration, so check first", booking: "No", price: "Free" },
      { name: "Jerome Historical Society Mine Museum", mins: 19, address: "200 Main St, Jerome", note: "Small, inexpensive museum and gift shop on Main Street covering Jerome's mining boom.", hours: "Listed daily 10 am–5 pm (hours subject to change)", booking: "No", price: "$" },
    ],
  },
  {
    title: "Camp Verde",
    sub: "Cliff dwellings, an 1870s fort and a wildlife park, about 30 minutes south",
    items: [
      { name: "Montezuma Castle National Monument", mins: 35, address: "2800 Montezuma Castle Hwy, Camp Verde", note: "A short, flat paved loop to a five-story cliff dwelling; the fee also covers Tuzigoot for 7 days.", hours: "Daily 9 am–5 pm", booking: "No", price: "$" },
      { name: "Fort Verde State Historic Park", mins: 30, address: "125 E Hollamon St, Camp Verde", note: "Restored 1870s Army post with furnished officers' quarters; Victorian Christmas décor in December.", hours: "Daily 9 am–4:30 pm; shorter Christmas Eve, closed Christmas", booking: "No", price: "$" },
      { name: "Out of Africa Wildlife Park", mins: 25, address: "3505 W State Route 260, Camp Verde", note: "Big-cat feeding show, an African bush safari ride and a zip line; plan about half a day.", hours: "Daily 9:30 am–5 pm (last admission 4 pm); closed Thanksgiving and Christmas", booking: "Online tickets recommended", price: "$$" },
      { name: "Cliff Castle Casino Hotel & Shake, Rattle & Bowl", mins: 30, address: "555 W Middle Verde Rd, Camp Verde", note: "Casino with a 20-lane bowling center and cosmic bowling on weekend nights; a good rainy-day family option.", hours: "Casino open 24 hrs; bowling hours vary", booking: "No", price: "$" },
      { name: "Verde Valley Archaeology Center & Museum", address: "460 W Finnie Flat Rd, Camp Verde", note: "Small museum of Sinagua and Yavapai-Apache artifacts; pairs well with Montezuma Castle.", hours: "Tue–Sat 10 am–4 pm (last entry 3 pm)", booking: "No", price: "$" },
    ],
  },
  {
    title: "Sedona",
    sub: "Museums, galleries and quiet spots among the red rocks",
    items: [
      { name: "Sedona Heritage Museum", mins: 35, address: "735 Jordan Rd, Sedona", note: "Pioneer orchard homestead in Jordan Historical Park covering Sedona's ranching and movie-making past.", hours: "Daily 11 am–3 pm", booking: "No", price: "$" },
      { name: "Amitabha Stupa & Peace Park", mins: 30, address: "2650 Pueblo Dr, Sedona", note: "Quiet Buddhist stupa on a juniper hillside with red-rock views; short walk, please be respectful.", hours: "Daily, daylight hours", booking: "No", price: "Free / donation" },
      { name: "Sedona Arts Center", mins: 35, address: "15 Art Barn Rd, Sedona", note: "Uptown gallery of local fine art and rotating exhibitions; classes are offered too.", hours: "Mon–Sat 10 am–5 pm, Sun noon–5 pm; closed Thanksgiving, Christmas and New Year's Day", booking: "No", price: "Free" },
    ],
  },
  {
    title: "Outdoors & Golf",
    sub: "Fishing, trail rides, vortex walks and three nearby golf courses",
    items: [
      { name: "Verde Adventures 'Water to Wine' kayak trip", seasonal: true, address: "Meets near Cottonwood; finishes at Alcantara Vineyards, 3445 S Grapevine Way", note: "About 2-hour inflatable-kayak float on the Verde ending with wine tasting at Alcantara; good for beginners.", hours: "Mainly spring through fall; confirm winter dates", booking: "Yes", price: "$$" },
      { name: "Fishing the Dead Horse Ranch lagoons", mins: 12, address: "675 Dead Horse Ranch Rd, Cottonwood", note: "Arizona Game and Fish stocks the lagoons with trout in winter and spring; an Arizona license is needed from age 10.", hours: "Park hours; best trout fishing from late fall to spring", booking: "No (park day-use fee plus license)", price: "$" },
      { name: "Sedona vortex sites (Bell Rock, Cathedral Rock, Boynton Canyon)", address: "Bell Rock: Courthouse Vista Trailhead, SR 179; Cathedral Rock: Back O' Beyond Rd; Boynton Canyon: Boynton Pass Rd, Sedona", note: "Sedona's best-known 'energy' spots, each with an easy-to-moderate walk; arrive early because parking fills.", hours: "Daylight", booking: "No (Red Rock Pass to park)", price: "$" },
      { name: "M Diamond Ranch horseback rides", address: "Rimrock (confirm the street address when you book)", note: "Guided trail rides on a historic working cattle ranch along Beaver Creek.", hours: "Year-round, several rides daily", booking: "Yes", price: "$$" },
      { name: "Verde Santa Fe Golf Club (Agave Highlands)", mins: 12, address: "1915 S Verde Santa Fe Pkwy, Cornville", note: "Public 18-hole course closest to the house, usually a better value than the Sedona courses.", hours: "Daily, dawn to dusk", booking: "Tee time recommended", price: "$$" },
      { name: "Oakcreek Country Club", mins: 45, address: "690 Bell Rock Blvd, Sedona", note: "Robert Trent Jones-designed course in Village of Oak Creek with red-rock views; semi-private, so call about public tee times.", hours: "Daily", booking: "Yes", price: "$$$" },
      { name: "Sedona Golf Resort", mins: 45, address: "35 Ridge Trail Dr, Sedona", note: "Public course off SR-179 known for its Cathedral Rock views; twilight rates are lower.", hours: "Daily", booking: "Yes (GolfNow or call 928-284-9355)", price: "$$" },
    ],
  },
  {
    title: "Tours & Farther Afield",
    sub: "Jeep, balloon, helicopter and stargazing tours, plus day trips to Prescott and Arcosanti",
    items: [
      { name: "Jerome Ghost Tours (ghost walks)", mins: 19, address: "Old Town Jerome; meeting point given at booking (US Ghost Adventures meets at the Connor Hotel, 160 Main St)", note: "Evening walking tour of Jerome's 'haunted' sites with EMF readers; steep streets, so wear good shoes.", hours: "Evenings, year-round", booking: "Yes", price: "$$" },
      { name: "Pink Jeep Tours (Broken Arrow)", mins: 30, address: "204 N State Route 89A, Sedona", note: "Signature 2-hour off-road ride on Broken Arrow, the only operator permitted on that trail; it's bumpy.", hours: "Daily, several departures", booking: "Yes", price: "$$" },
      { name: "A Day in the West / Red Rock Western Jeep Tours", address: "2900 W State Route 89A, Sedona (confirm the meeting point when you book)", note: "Alternative jeep tours (Diamondback Gulch, Mogollon Rim, private tours) plus combo packages.", hours: "Daily about 8 am–6 pm", booking: "Yes", price: "$$" },
      { name: "Northern Light Balloon Expeditions", address: "Pickup from local lodging; office at 455 Dry Creek Rd, Sedona", note: "Sunrise hot air balloon flight over the red rocks with a champagne picnic, operating since 1974.", hours: "Year-round at sunrise, weather permitting", booking: "Yes", price: "$$$" },
      { name: "Red Rock Balloon Adventures", address: "2360 W State Route 89A Ste B1, Sedona", note: "The other Sedona balloon operator; sunrise flights over Red Rock Country.", hours: "Year-round at sunrise, weather permitting", booking: "Yes", price: "$$$" },
      { name: "Sedona stargazing tour (Evening Sky Tours / Sedona Stargazing Tours)", address: "Dark-sky site near the Village of Oak Creek; location given at booking", note: "Astronomer-led telescope session with parkas, blankets and chairs provided; dress warmly in winter.", hours: "Nightly, weather permitting", booking: "Yes", price: "$$" },
      { name: "Sedona helicopter tours (Apex Air Tours, Guidance Air)", mins: 35, address: "Sedona Airport, 1225 Airport Rd (Apex) / 1200 Airport Rd (Guidance Air), Sedona", note: "15–45 minute scenic flights over the red rocks and canyons, all from Sedona Airport.", hours: "Daily, weather permitting", booking: "Yes", price: "$$$" },
      { name: "Prescott: Whiskey Row & Sharlot Hall Museum", mins: 80, address: "Courthouse Plaza, Montezuma St, Prescott; Sharlot Hall Museum, 415 W Gurley St", note: "Day trip over Mingus Mountain; walk the historic saloon row and courthouse square, then the territorial-history museum two blocks away.", hours: "Museum about Tue–Sat 10 am–4 pm, Sun noon–4 pm; Whiskey Row daily", booking: "No", price: "$" },
      { name: "Arcosanti", mins: 55, address: "13555 S Cross L Rd, Mayer", note: "Paolo Soleri's experimental desert 'arcology' town about 45 minutes south; guided tours are required, and the café sells its famous bronze bells.", hours: "Visitor center daily; tours several times a day (schedule is seasonal)", booking: "Recommended", price: "$$" },
    ],
  },
  {
    title: "Seasonal Events",
    sub: "Once-a-year festivals — check each year's dates before you plan around them",
    items: [
      { name: "Walkin' on Main", seasonal: true, address: "Main St, Old Town Cottonwood", note: "Free Old Town street festival celebrating historic 89A, with a classic car show, music and vendors.", hours: "Annually in November", booking: "No", price: "Free" },
      { name: "Thunder Valley Rally", mins: 9, seasonal: true, address: "Riverfront Park, 1284 E Riverfront Rd, Cottonwood, and Old Town", note: "Motorcycle rally with live bands, a bike show and vendors; expect busy roads that weekend.", hours: "Annually in September", booking: "Tickets at the gate or online", price: "$$" },
      { name: "Verde Valley Wine Festival", mins: 9, seasonal: true, address: "Riverfront Park, 1284 E Riverfront Rd, Cottonwood", note: "One-day tasting festival with about 20 Arizona wineries, food trucks and live music.", hours: "Annually in May", booking: "Recommended (presale tickets are cheaper)", price: "$$" },
      { name: "Sedona International Film Festival", seasonal: true, address: "Mary D. Fisher Theatre, 2030 W State Route 89A, Sedona, and other venues", note: "Nine days of independent film screenings and filmmaker talks; popular shows sell out.", hours: "Annually in late February", booking: "Yes (passes or tickets)", price: "$$" },
    ],
  },
];

/* ─── Scenic drives ──────────────────────────────────────────────────────── */

export type ScenicDrive = { name: string; miles: number; time: string; route: string; road: string; highlights: string; status: string; season: string };
export const DRIVES_LEDE =
  "Twelve drives from the house, from paved byways to dirt forest roads. Road conditions change with the weather, so check AZ 511 or the Forest Service before the dirt-road drives.";
export const DRIVES: ScenicDrive[] = [
  { name: "Jerome & Mingus Mountain to Prescott", miles: 41, time: "About 1 hr 15 min one way; plan a full day with stops", route: "Cottonwood – SR 89A – Clarkdale – Jerome – over Mingus Mountain (7,000+ ft) – Prescott; return the same way or via SR 89/SR 169/I-17", road: "Paved two-lane mountain highway with tight switchbacks above Jerome; no clearance needed", highlights: "Jerome's hillside streets and Douglas Mansion; Mingus Mountain pullouts with Verde Valley views; Prescott's Courthouse Plaza and Whiskey Row", status: "Open. Winter storms can close it briefly or call for chains, so check AZ511.gov or call 511 before you go", season: "Year-round; spring and fall are best. In winter, avoid it on stormy days" },
  { name: "Lower Oak Creek Canyon (out and back)", miles: 30, time: "About 45 min to Uptown Sedona, then about 30 min each way in the canyon", route: "Cottonwood – SR 89A – Sedona – north into Oak Creek Canyon as far as Pine Flat Campground, then back the same way", road: "Paved", highlights: "Creekside canyon walls, Midgley Bridge, the Slide Rock area and fall color", status: "The lower canyon is open. The upper canyon (about 3 miles of switchbacks between Pine Flat Campground and Oak Creek Vista) is closed for flood repairs, which begin January 2027, so this is an out-and-back. For Flagstaff, take SR 179 to I-17. A few creek day-use sites are closed for now", season: "Spring and fall; check ADOT road status before going" },
  { name: "Red Rock Scenic Byway (SR 179)", miles: 55, time: "About 1.5–2 hrs loop with stops", route: "Cottonwood – SR 260 – I-17 north to exit 298 – SR 179 north through Village of Oak Creek to Sedona – return via SR 89A", road: "Paved; the byway itself is 7.5 miles", highlights: "Bell Rock, Courthouse Butte, Cathedral Rock views, Chapel of the Holy Cross turnoff, scenic pullouts near Little Horse Trailhead", status: "Open. You'll need a Red Rock Pass or America the Beautiful pass to park at trailheads", season: "Year-round; go early morning or late afternoon for light and parking" },
  { name: "Dry Creek Road / Boynton Pass loop", miles: 45, time: "About 1.5–2 hrs", route: "Cottonwood – SR 89A to West Sedona – Dry Creek Rd – Boynton Pass Rd (FR 152C) past Boynton and Fay canyons and Doe/Bear Mountain – FR 525 – back to SR 89A", road: "Paved to just past the Doe/Bear Mountain trailheads, then graded dirt on FR 152C/525; fine for a car when dry, muddy when wet", highlights: "Boynton Canyon, Fay Canyon, Doe Mountain, Bear Mountain, Enchantment Resort area views", status: "Open; check Coconino National Forest road status after storms", season: "Year-round in dry weather" },
  { name: "Schnebly Hill Road", miles: 21, time: "About 45 min to the start; the dirt section takes about 1 hr to the vista", route: "Cottonwood – Sedona – east on Schnebly Hill Rd (FR 153) from SR 179 up to Schnebly Hill Vista; continue to I-17 or return", road: "Paved for the first mile, then rough, rocky dirt; high-clearance 4x4 recommended", highlights: "Schnebly Hill Vista over the Sedona red rocks, Merry-Go-Round Rock, Munds Mountain views", status: "Listed as open by the Forest Service. The upper section to the vista can close in winter, so call the Red Rock Ranger District (928-203-2900) first", season: "Spring through fall; avoid after rain or snow" },
  { name: "Perkinsville Road (Jerome to Williams)", miles: 50, time: "About 2.5–3 hrs one way", route: "Jerome – Perkinsville Rd past the Gold King Mine – Perkinsville Bridge over the Verde River – north to Williams; return via I-40/I-17 or the same way", road: "Mostly graded dirt with washboard and one-lane bridges; paved for the last 24 miles into Williams. A passenger car is fine in good weather", highlights: "Views back over the Verde Valley, the historic Perkinsville ranch and railroad crossing, ponderosa forest near Williams", status: "Open; not reliably maintained after rain or snow", season: "Late spring through fall; avoid in winter" },
  { name: "Sycamore Canyon Road to Parsons Trailhead", miles: 15, time: "About 45 min–1 hr one way", route: "Cottonwood – Clarkdale – Tuzigoot Rd, cross the Verde River – north on Sycamore Canyon Rd (FR 131) to the end at Parsons Trailhead", road: "Rough dirt for about 11 miles; high clearance essential, 4x4 ideal", highlights: "Views over Sycamore Canyon Wilderness, Tuzigoot along the way, the Parsons Trail along Sycamore Creek", status: "No closures we know of right now. It can be impassable after winter storms or summer flash floods, and there's little or no cell service", season: "Fall through spring in dry weather" },
  { name: "Mingus Mountain Road (FR 104)", miles: 22, time: "About 45 min one way", route: "Cottonwood – SR 89A past Jerome to the Mingus summit area – FR 104 to the Mingus Mountain Recreation Area and lookout viewpoints", road: "Graded dirt; a car is fine when dry", highlights: "Hang-glider launch viewpoint over the Verde Valley, Mingus Lake, pine forest", status: "FR 104 has closed beyond FR 413 until May 1 in past winters, so check Prescott National Forest alerts outside the summer months", season: "May through October" },
  { name: "Camp Verde to Payson via SR 260", miles: 85, time: "About 1 hr 45 min one way", route: "Cottonwood – SR 260 to Camp Verde – east on SR 260 up the Mogollon Rim – SR 87 south to Payson", road: "Paved highway", highlights: "Climb from about 3,100 ft to over 7,000 ft, Mogollon Rim views, a side trip on Rim Road (FR 300), Payson's Rim Country", status: "Open; winter storms can bring snow and ice near the Rim", season: "Year-round; best from late spring to fall" },
  { name: "Lower Red Rock Loop Road", miles: 30, time: "About 1 hr round trip", route: "Cottonwood – SR 89A toward Sedona – Lower Red Rock Loop Rd past Red Rock State Park – Upper Red Rock Loop Rd back to SR 89A", road: "Paved, except a short section near the end", highlights: "Cathedral Rock views, Red Rock State Park, a turnoff toward Crescent Moon Ranch", status: "Open. The Crescent Moon / Red Rock Crossing day-use area is on the Forest Service flood-repair list, so check before you go", season: "Year-round" },
  { name: "Page Springs Road wine loop", miles: 25, time: "About 45 min of driving; half a day with stops", route: "Cottonwood – SR 89A – Page Springs Rd through the Page Springs winery cluster along Oak Creek – Cornville Rd – back to Cottonwood", road: "Paved", highlights: "Oak Creek riparian scenery, the winery cluster, Bubbling Ponds hatchery and birding ponds", status: "Open", season: "Year-round" },
  { name: "Jerome to Prescott, plus the Thumb Butte loop", miles: 52, time: "About 1 hr 15 min to Prescott, plus 45 min for the loop", route: "SR 89A over Mingus to Prescott – Gurley St – Thumb Butte Rd (FR 373) – Copper Basin Rd (CR 64) – White Spar Rd (SR 89) back to downtown", road: "Paved to Thumb Butte; the loop is partly graded dirt and rougher on FR 373, with potholes and mud after rain", highlights: "Thumb Butte, Copper Basin Overlook, ponderosa forest, Whiskey Row afterward", status: "Open; check conditions after storms", season: "Spring through fall" },
];

/* ─── Outdoors ───────────────────────────────────────────────────────────── */

export const OUTDOORS_INTRO =
  "The Verde Valley is your playground — hiking, kayaking, birding, and stargazing, most of it within about 15 minutes of the house.";
export const DEAD_HORSE: Attraction = {
  title: "Dead Horse Ranch State Park",
  img: DEAD_HORSE_IMG,
  distance: "~12 min",
  description:
    "About 12 minutes from your door, this 423-acre park along the Verde River offers 20+ miles of trails, canoe and kayak rentals, fishing lagoons, and some of the best bird-watching in Arizona. The riparian corridor is a lush oasis in the desert.",
  tags: ["Trails", "Kayaking", "Birding", "Camping"],
  facts: [
    ["Hours", "Summer 6am–8pm · Fall/Winter 7am–6pm"],
    ["Entry", "$10/vehicle (1 person) · $20/vehicle (2–4 people)"],
    ["Address", "675 Dead Horse Ranch Rd, Cottonwood"],
  ],
};
export const OUTDOOR_TIPS = [
  { title: "Verde River Kayaking", body: "Guided kayak tours are available from Cottonwood. Drift through canyon walls and native wildlife corridors on Arizona's most scenic river. Canoe and kayak rentals are also available at Dead Horse Ranch State Park." },
  { title: "Local Hikes", body: "Easy strolls close to home: the Jail Trail River Walk near Old Town, Cliff Rose Trail off Mingus Ave, and the Dead Horse Ranch lagoon trails. For red rock trails, Mingus Mountain and swimming holes, see the hiking guide below." },
  { title: "Stargazing", body: "Cottonwood's high desert elevation and low light pollution make it a premier stargazing destination. The Verde Canyon Railroad runs Saturday Starlight Adventures, and the Sedona Airport Overlook is spectacular on clear nights." },
  { title: "Verde Canyon Railroad", body: "A 4-hour round-trip scenic train ride through the untouched Verde Canyon — bald eagles, ancient ruins, and a 734-ft tunnel. Departs from Clarkdale. Book early; seasonal events sell out weeks in advance." },
];

/* ─── Antiques & shopping ────────────────────────────────────────────────── */

export type Hike = { name: string; kicker: string; where: string; pass: string; note: string; season?: string; status?: string };
export const HIKE_GROUPS: { title: string; sub: string; items: Hike[] }[] = [
  {
    title: "Hikes Close to Home",
    sub: "Dead Horse Ranch, Tuzigoot and the Verde River — 20 minutes or less from the house",
    items: [
      { name: "Lagoon Loops (West, Middle, East)", kicker: "0.4–2.6 mi loops · Easy", where: "Lagoon parking areas, Dead Horse Ranch State Park · ~12 min drive", pass: "State park entry fee per vehicle", note: "Flat walks around the fishing lagoons by the Verde River, good for birding and kids. West, Middle and East loops can be combined into one 2.6 mi route.", season: "Good all year; mornings are cool in winter" },
      { name: "Tavasci Marsh Trail", kicker: "About 2 mi round trip · Easy", where: "End of Flycatcher Rd, Dead Horse Ranch State Park · ~12 min drive", pass: "State park entry fee per vehicle", note: "Runs along a cattail marsh lined with cottonwoods, one of the best birding spots in the Verde Valley.", season: "Good all year; winter is good for birding" },
      { name: "Raptor Hill, Thumper and Lime Kiln Loop", kicker: "About 7 mi loop · Moderate", where: "Lime Kiln / Raptor Hill trailhead near Blackhawk Campground, Dead Horse Ranch State Park · ~12 min drive", pass: "State park entry fee if you start inside the park", note: "Climbs out of the river corridor into high-desert hills with wide Verde Valley and red rock views.", season: "Best October–April; little shade, so skip summer afternoons" },
      { name: "Lime Kiln Trail", kicker: "Out-and-back sections · Easy–moderate", where: "Deer Pass Trailhead (off SR 89A) or Dead Horse Ranch State Park · ~19 min drive", pass: "Free at Deer Pass; park fee from Dead Horse Ranch", note: "Follows a historic wagon road between Dead Horse Ranch and Red Rock State Park. Pick a short section; best fall through spring." },
      { name: "Tuzigoot Pueblo Trail & Tavasci Marsh Overlook", kicker: "0.3 mi loop, plus the marsh overlook · Easy", where: "Tuzigoot National Monument, Clarkdale", pass: "National monument entrance fee", note: "A short loop through the hilltop pueblo, very close to the house. Check NPS for the current pet policy." },
    ],
  },
  {
    title: "Sedona Hikes: Easy & Family",
    sub: "Short, mostly flat walks — good for kids, grandparents and slow mornings",
    items: [
      { name: "Fay Canyon Trail", kicker: "2.1 mi round trip · Easy", where: "Fay Canyon Trailhead, Boynton Pass Rd, West Sedona · ~40 min drive", pass: "Red Rock Pass", note: "One of the best easy canyon walks — nearly flat and partly shaded. A short side path leads to Fay Canyon Arch. Good for kids and dogs." },
      { name: "Bell Rock & Courthouse Butte Loop", kicker: "3.8 mi loop · Easy–moderate", where: "Courthouse Vista or Bell Rock Vista lots on SR 179 · ~45 min drive", pass: "Red Rock Pass (machines on site)", note: "A mostly level loop around two of Sedona's best-known landmarks; kids love scrambling on Bell Rock's lower ledges. Little shade, so mornings are best." },
      { name: "Baldwin Loop", kicker: "2–3 mi loop · Easy", where: "Baldwin Trailhead, end of Verde Valley School Rd · ~55 min drive", pass: "Red Rock Pass", note: "A gentle, nearly flat loop around the base of Cathedral Rock with Oak Creek views — the relaxed way to see Cathedral Rock." },
      { name: "Crescent Moon Picnic Site (Red Rock Crossing)", kicker: "Short creekside walks · Easy", where: "Off Upper Red Rock Loop Rd · ~30 min drive", pass: "Site day-use fee per vehicle (not covered by a Red Rock Pass)", note: "The classic Cathedral Rock reflection view, with shady sycamores and picnic tables along Oak Creek. Great for all ages." },
      { name: "Red Rock State Park", kicker: "Eagles' Nest Loop 1.5 mi · Easy–moderate", where: "4050 Red Rock Loop Rd, Sedona · ~35 min drive", pass: "State park entry fee (no Red Rock Pass needed)", note: "Family-friendly trails along Oak Creek with Cathedral Rock views, and one of the closest Sedona-area hikes to the house. Open 8 am–5 pm." },
      { name: "Birthing Cave", kicker: "About 2 mi round trip · Easy", where: "Long Canyon Trailhead, Long Canyon Rd, West Sedona · ~35 min drive", pass: "Check signage at the trailhead", note: "A short walk to a curved alcove with a framed red rock view, with a short scramble at the end. Small lot — arrive early." },
      { name: "Margs Draw Trail", kicker: "Up to 2 mi each way · Easy", where: "Sombart Lane Trailhead, off SR 179 near Uptown · ~35 min drive", pass: "Red Rock Pass", note: "A gentle, quiet walk through a red rock bowl close to Uptown. Good for kids and dogs." },
      { name: "Sugarloaf Loop", kicker: "About 2 mi loop · Easy–moderate", where: "Sugarloaf Trailhead, Buena Vista Dr, West Sedona · ~30 min drive", pass: "Red Rock Pass", note: "A short loop with views of Coffee Pot Rock and a quick optional summit. Nice for a sunset walk." },
      { name: "Teacup Trail", kicker: "2.4 mi loop · Easy", where: "Sugarloaf Trailhead, end of Little Elf Dr, West Sedona · ~30 min drive", pass: "Red Rock Pass or America the Beautiful pass", note: "A mellow connector toward Capitol Butte with Coffee Pot Rock views; it pairs well with the Sugarloaf Loop.", season: "Good all year" },
      { name: "Chimney Rock Loop (Thunder Mountain)", kicker: "2.1 mi loop · Easy", where: "Thunder Mountain Trailhead or Andante Trailhead, West Sedona · ~30 min drive", pass: "Check signage; Red Rock Pass at Forest Service fee trailheads", note: "A short loop around Chimney Rock with views of Capitol Butte, right in town and good for sunset.", season: "Good all year" },
      { name: "Seven Sacred Pools", kicker: "1.1 mi round trip · Easy", where: "Soldier Pass Trailhead (Sedona Shuttle stop; small gated lot) · ~35 min drive", pass: "Red Rock Pass or America the Beautiful pass", note: "A short walk past the Devil's Kitchen sinkhole to stepped red rock pools, on the way to Soldier Pass.", season: "The pools are often dry. Very busy, so take the shuttle" },
      { name: "Cockscomb Trail", kicker: "3.3 mi round trip · Easy", where: "Cockscomb / Doe Mountain trailhead, Boynton Pass Rd · ~45 min drive", pass: "Red Rock Pass or America the Beautiful pass", note: "Open desert around Doe Mountain to the base of the jagged Cockscomb. Add the Aerie Trail for a 5.4 mi loop.", season: "Little shade; best October–April" },
      { name: "Girdner Trail (Sedona Cultural Park)", kicker: "About 4 mi round trip · Easy", where: "Cultural Park Trailhead, Cultural Park Pl at SR 89A, West Sedona · ~25 min drive", pass: "Red Rock Pass at Forest Service fee sites; check signage", note: "Follows the Dry Creek wash through juniper flats with red rock views. Turn around whenever you like; the full trail is 4.7 mi each way.", season: "Avoid the wash when storms are forecast" },
      { name: "Palatki Heritage Site", kicker: "About 1 mi of short walks · Easy", where: "FR 525 off Boynton Pass Rd (rough gravel, fine for cars) · ~40 min drive", pass: "Timed reservation on Recreation.gov (released 120 days ahead), plus a Red Rock Pass or America the Beautiful pass", note: "Short guided walks to Sinagua cliff dwellings and a rock-art grotto. Bring photo ID.", season: "October–May, 9:30 am–3 pm; closed Wednesdays and Christmas. It can close after rain or snow, so call 928-282-3849" },
    ],
  },
  {
    title: "Sedona Hikes: Moderate",
    sub: "Half-day hikes with some climbing and big views",
    items: [
      { name: "Devil's Bridge", kicker: "About 4 mi round trip · Moderate", where: "Mescal Trailhead, Long Canyon Rd, West Sedona · ~35 min drive", pass: "Red Rock Pass · Sedona Shuttle stop", note: "Sedona's largest natural arch. Go early — there's often a line for photos on the bridge, and the final stone steps are steep." },
      { name: "Mescal Trail / Mescal Mountain Loop", kicker: "4.7 mi loop · Moderate", where: "Mescal Trailhead, Long Canyon Rd (Sedona Shuttle stop) · ~35 min drive", pass: "Red Rock Pass or America the Beautiful pass", note: "Ledge walking with views of Boynton Canyon and Chimney Rock, an easy way to get big red rock scenery.", season: "Good all year; hot and exposed in summer" },
      { name: "Long Canyon Trail", kicker: "7.2 mi round trip · Moderate", where: "Long Canyon Trailhead, Long Canyon Rd · ~35 min drive", pass: "Red Rock Pass (no pay machine at the trailhead, so buy one ahead)", note: "A quiet canyon that moves from open desert into shaded cypress and oak, and it's less crowded than Boynton.", season: "The first 0.75 mi is unshaded and hot in summer" },
      { name: "Boynton Canyon Trail", kicker: "6 mi round trip · Moderate", where: "Boynton Canyon Rd, by the Enchantment Resort entrance · ~35 min drive", pass: "Red Rock Pass", note: "The canyon gets shadier and cooler as it climbs. The short Boynton Vista spur near the start is a nice option for kids." },
      { name: "Soldier Pass Trail", kicker: "4 mi round trip · Moderate", where: "Soldier Pass Trailhead, West Sedona · ~35 min drive", pass: "Red Rock Pass · Sedona Shuttle stop", note: "Passes Devil's Kitchen sinkhole and the Seven Sacred Pools, then climbs to a cave. The lot has only 14 spaces, so the shuttle is the easy way in." },
      { name: "Little Horse Trail to Chicken Point", kicker: "About 3.5 mi round trip · Moderate", where: "Little Horse Trailhead, SR 179 · ~40 min drive", pass: "Red Rock Pass · Sedona Shuttle stop", note: "A steady climb to wide slickrock views of Chapel Rock and the Twin Nuns. Little shade, so carry water." },
      { name: "Doe Mountain", kicker: "About 2.7 mi · Moderate", where: "Doe/Bear Mountain Trailhead, Boynton Pass Rd · ~40 min drive", pass: "Red Rock Pass", note: "Short switchbacks up to a flat mesa with 360° views. Lovely at sunset — bring a headlamp for the walk down." },
      { name: "Brins Mesa Trail", kicker: "About 3 mi round trip to the rim · Moderate", where: "Jim Thompson / Jordan Road Trailhead, Uptown · ~40 min drive", pass: "Red Rock Pass", note: "A steady climb to an open mesa with wide views; can be linked with Soldier Pass. Little shade." },
      { name: "Jim Thompson Trail", kicker: "5.5 mi round trip · Moderate", where: "Jordan Road Trailhead, Uptown (same lot as Brins Mesa) · ~40 min drive", pass: "Red Rock Pass or America the Beautiful pass", note: "A historic wagon road with close views of Steamboat Rock and Wilson Mountain, starting minutes from Uptown.", season: "Good all year" },
      { name: "Airport Loop Trail", kicker: "3.5 mi loop · Moderate", where: "Airport Saddle Trailhead, Airport Rd · ~30 min drive", pass: "Small free lot (often full); paid lot farther up", note: "Circles Airport Mesa with nonstop views of Sedona. A few narrow ledges, so keep small kids close." },
      { name: "Huckaby Trail", kicker: "About 6 mi round trip · Moderate", where: "Huckaby Trailhead, Schnebly Hill Rd · ~35 min drive", pass: "Red Rock Pass", note: "Drops to Oak Creek with views of Steamboat Rock. Reaching Midgley Bridge means a creek crossing, so turn around at the creek when the water is high." },
      { name: "Templeton Trail", kicker: "About 7 mi out and back · Moderate", where: "From the Cathedral Rock, Little Horse or Baldwin trailheads", pass: "Red Rock Pass", note: "Contours around the base of Cathedral Rock to Oak Creek — a good longer alternative to the steep Cathedral Rock climb." },
      { name: "Templeton Trail (Baldwin loop)", kicker: "4.4 mi loop · Moderate", where: "Baldwin Trailhead, end of pavement on Verde Valley School Rd", pass: "Red Rock Pass or America the Beautiful pass", note: "Wraps the south side of Cathedral Rock along Oak Creek for classic views without the crowded scramble.", season: "Oak Creek crossings can be high after storms" },
      { name: "Secret Canyon Trail #121", kicker: "9.8 mi round trip · Moderate", where: "Secret Canyon Trailhead, about 3.4 mi up FR 152 (Vultee Arch Rd) off Dry Creek Rd", pass: "Red Rock Pass or America the Beautiful pass", note: "A deep, shady wilderness canyon.", season: "FR 152 needs high clearance; avoid it when wet, and watch for flash floods in the burn area", status: "Check Coconino National Forest alerts before you go: nearby trails had fire and flood closures in 2026." },
    ],
  },
  {
    title: "Sedona Hikes: Big Days",
    sub: "Steep or long — for fit hikers with an early start",
    items: [
      { name: "Cathedral Rock Trail", kicker: "1.1 mi round trip · Hard (short, steep)", where: "Cathedral Rock Trailhead, Back O' Beyond Rd · ~40 min drive", pass: "Red Rock Pass · Sedona Shuttle stop", note: "Short but steep, with hands-on scrambling on slickrock and no shade. Good shoes and an early start make it much more enjoyable. The lot is tiny — the shuttle is easiest." },
      { name: "Bear Mountain", kicker: "About 5 mi round trip · Hard", where: "Doe/Bear Mountain Trailhead, Boynton Pass Rd · ~40 min drive", pass: "Red Rock Pass", note: "A steep climb of about 2,000 ft with some scrambling and almost no shade. Best on a cool day with an early start and plenty of water." },
      { name: "Vultee Arch via Sterling Pass", kicker: "About 8 mi round trip · Hard", where: "Sterling Pass Trailhead on SR 89A in Oak Creek Canyon (room for 4–5 cars) · ~45 min drive", pass: "Red Rock Pass or America the Beautiful pass", note: "A very steep first mile over a forested pass, then down to a natural sandstone arch. About 1,981 ft of climbing to the pass.", season: "Snow and ice are possible on the pass in winter", status: "Check Coconino National Forest alerts before you go: nearby trails had fire and flood closures in 2026." },
      { name: "A.B. Young Trail #100", kicker: "5.2 mi round trip · Hard", where: "Pullout near Bootlegger on SR 89A, about 8.5 mi north of Uptown, across Oak Creek", pass: "Red Rock Pass or America the Beautiful pass", note: "Tight switchbacks to the canyon rim and an old fire lookout, with views straight down Oak Creek Canyon.", season: "Includes a creek crossing (cold, and higher after storms); snow and ice on the rim in winter", status: "Check Coconino National Forest alerts before you go: nearby trails had fire and flood closures in 2026." },
      { name: "Wilson Mountain", kicker: "About 11 mi round trip · Hard", where: "Midgley Bridge, SR 89A north of Uptown · ~35 min drive", pass: "Red Rock Pass", note: "Sedona's big summit hike, about 2,400 ft of climbing. Allow a full day and lots of water; snow is possible on top in winter." },
    ],
  },
  {
    title: "Mingus Mountain Hikes",
    sub: "Cool pine forest above Jerome — the best escape from summer heat",
    items: [
      { name: "Woodchute Trail (Mingus Mountain)", kicker: "About 6.7 mi round trip · Moderate", where: "Woodchute Trailhead near Potato Patch Campground, top of Mingus Mountain · ~45 min drive", pass: "Free · high clearance helps on the last stretch", note: "Cool pine forest at about 7,000 ft with big Verde Valley views — the best summer escape from the heat. Expect snow in winter." },
      { name: "Mingus Mountain View Point Loop", kicker: "About 4.4 mi loop · Moderate–hard", where: "Mingus Mountain Campground (FR 104 off SR 89A) · ~50 min drive", pass: "Check at the trailhead", note: "Rim views straight down to Jerome and the valley, in tall pines. Best late spring through fall." },
      { name: "Gaddes Canyon Trail #110", kicker: "2.6 mi round trip · Moderate", where: "Gaddes Trail #110 sign, about 0.2 mi up FR 104B from FR 104", pass: "No fee listed", note: "A shaded pine-and-juniper trail past Gaddes Spring. Signs on the ground can be confusing, so carry a map.", season: "Can be snowbound in winter, when FR 104 may be gated" },
      { name: "North Mingus Trail #105", kicker: "9 mi round trip · Hard", where: "Lower trailhead on FR 338 (Mescal Gulch) off SR 89A; upper end via FR 104 on top of Mingus", pass: "No hiker fee listed", note: "A steep, rocky climb up the north face of Mingus with big views over Jerome and the Verde Valley.", season: "Snow and ice are possible up top December–March, and FR 104 may close for winter; the lower FR 338 start is the winter option" },
    ],
  },
  {
    title: "Hikes Near Page Springs, Rimrock & Camp Verde",
    sub: "Creekside walks, petroglyphs and red rock swimming holes south and east of town",
    items: [
      { name: "Bubbling Ponds Preserve", kicker: "0.5–1.8 mi · Easy", where: "Page Springs Rd, Cornville (next to the fish hatchery) · ~25 min drive", pass: "Free", note: "Flat, shady paths along Oak Creek and one of the valley's top birding spots. Pairs well with the Page Springs wineries." },
      { name: "Montezuma Well", kicker: "Short loop · Easy", where: "Off I-17 exit 293, Rimrock · ~45 min drive", pass: "Free (Montezuma Castle nearby has a fee)", note: "A short walk around a spring-fed sinkhole. Montezuma Castle's paved path makes a good second stop on the way home." },
      { name: "Crane Petroglyph Heritage Site", kicker: "About 1 mi round trip · Easy", where: "FR 618 near I-17 exit 298, Rimrock · ~50 min drive", pass: "Red Rock Pass", note: "A short walk to more than 1,000 petroglyphs. Open 9 am–4:30 pm (from noon on Wednesdays). Close to the Bell Trail." },
      { name: "Bell Trail to The Crack (Wet Beaver Creek)", kicker: "About 7 mi round trip · Moderate", where: "Bell Trailhead, FR 618 near I-17 exit 298 · ~45 min drive", pass: "Free", note: "Ends at a red rock swimming hole on Wet Beaver Creek. Open and sunny, so start early in warm months and bring plenty of water." },
      { name: "West Clear Creek Trail #17 (Bull Pen)", kicker: "Up to 11 mi round trip · Moderate", where: "Bull Pen Trailhead, end of FR 215 off SR 260 east of Camp Verde", pass: "No fee listed", note: "Follows a clear, year-round creek into a deep wilderness canyon. Turn back at any creek crossing for a shorter day.", season: "Creek crossings are cold in winter. Skip it when rain is forecast (flash floods), and FR 215 is rough when wet" },
    ],
  },
  {
    title: "Sycamore Canyon Hikes",
    sub: "A quiet wilderness canyon past Tuzigoot, at the end of a long dirt road",
    items: [
      { name: "Parsons Trail (Sycamore Canyon)", kicker: "About 8 mi round trip · Moderate", where: "End of Sycamore Canyon Rd (FR 131), past Tuzigoot · ~50 min drive", pass: "Free · last miles are gravel", note: "A shady creekside canyon walk with pools and several creek crossings — plan on wet feet. It can close in monsoon season, so check with the Red Rock Ranger District (928-203-2900)." },
      { name: "Packard Trail to Packard Mesa", kicker: "Up to 13 mi round trip · Hard", where: "Parsons / Packard trailhead area at Sycamore Creek, end of FR 131", pass: "No fee listed", note: "A steep climb out of Sycamore Creek to an open mesa with long canyon views. A shorter climb to the mesa rim makes a good turnaround.", season: "Cool months; includes a creek crossing" },
      { name: "Taylor Cabin via Dogie Trail", kicker: "18.8 mi round trip · Hard · Full day", where: "Dogie Trailhead at the end of FR 525C (Sycamore Pass Rd) · 1 hr 15 min or more of driving, so plan a full day", pass: "No fee listed", note: "A remote route to a historic stone cowboy cabin deep in Sycamore Canyon. Most guests treat it as a backpacking trip or turn around at Sycamore Creek.", season: "Best in spring and fall; high clearance recommended. Hot and dry in summer" },
    ],
  },
  {
    title: "Fossil Creek: Full-Day Trips",
    sub: "Spring-fed turquoise water about 1.5 hours away — plan the whole day around it",
    items: [
      { name: "Bob Bear Trail (Fossil Creek)", kicker: "8 mi round trip · Hard · Full day", where: "Bob Bear Trailhead on FR 708 near Strawberry · ~1 hr 35 min drive, so plan a full day", pass: "No permit October 2–March 31; permit required April 1–October 1 on Recreation.gov", note: "Descends to the turquoise water near Fossil Springs; the climb back out is steep.", season: "Winter is the easy permit window. Little shade and no water on the trail" },
      { name: "Flume Trail to Fossil Springs", kicker: "8.9 mi round trip · Hard · Full day", where: "Irving / Flume lot, about 14 mi of rough dirt on FR 708 from SR 260 near Camp Verde · about 1 hr 15 min drive, so plan a full day", pass: "No permit October 2–March 31; permit required April 1–October 1", note: "Follows the historic flume road up the canyon to the springs.", season: "Gates have closed at 3 pm. After rain, call 928-226-4611 for road status" },
    ],
  },
];

export const HIKE_TIP: ReactNode = (
  <>
    Most Sedona trailheads need a <strong>Red Rock Pass</strong> (see Guest Tips), and the small lots fill early — arriving
    before 8 am or taking the free <Ext href="https://sedonashuttle.com">Sedona Shuttle</Ext> makes the day much easier.
    Carry more water than you think you need, especially from May to September. The West Fork Trail in Oak Creek Canyon is
    closed through February 2027 after flood damage, and a few other trails near the canyon had closures in 2026 — check{" "}
    <Ext href="https://www.fs.usda.gov/r03/coconino/alerts">Coconino Forest alerts</Ext> before you go. Mingus Mountain roads
    can close in winter, and Fossil Creek and Sycamore Canyon are full days on rough dirt roads with little cell service.
    Drive times are to each trailhead, without traffic.
  </>
);

export const SWIM_GROUPS: { title: string; sub: string; items: Hike[] }[] = [
  {
    title: "Close to Home",
    sub: "Easy Verde River spots within about 15 minutes",
    items: [
      { name: "Verde River at Dead Horse Ranch State Park", kicker: "Short walk to the river · Wading", where: "Dead Horse Ranch State Park, Cottonwood · ~12 min drive", pass: "State park entry fee per vehicle", note: "The easiest river dip from the house — shallow, slow stretches that are good for wading and cooling off on a hot afternoon. No lifeguard." },
      { name: "Tuzigoot River Access Point", kicker: "Short walk to the river · Wading", where: "Tuzigoot Rd at the Verde River bridge, Clarkdale · ~15 min drive", pass: "$10 per vehicle, self-pay (Arizona State Parks pass accepted)", note: "A quiet Verde River Greenway access for wading and river play, just below Tuzigoot. Separate from the national monument." },
    ],
  },
  {
    title: "Oak Creek & Sedona",
    sub: "Sedona's classic creek spots — best June through September",
    items: [
      { name: "Slide Rock State Park", kicker: "Short walk to the creek · Natural water slide", where: "6871 N SR 89A, Oak Creek Canyon (via Sedona) · ~45 min drive", pass: "State park fee per vehicle (higher May–September)", note: "Arizona's famous sandstone water slide and creek pools — a summer favorite for kids. The lot fills by early afternoon in summer, and the rocks are slippery, so water shoes help. Info: 928-282-3034." },
      { name: "Grasshopper Point", kicker: "Short walk to the water · Swimming hole", where: "SR 89A, about 2 miles north of Uptown Sedona · ~40 min drive", pass: "Day-use fee per vehicle (Red Rock Pass not accepted)", note: "A big, deep swimming hole below a cliff, just outside Uptown. Small lot, so arrive early." },
      { name: "Red Rock Crossing (Crescent Moon)", kicker: "Short, easy walk · Wading and swimming", where: "Crescent Moon Picnic Site, Red Rock Crossing Rd · ~30 min drive", pass: "$15 per vehicle (not covered by a Red Rock Pass)", note: "Shallow pools and wading under Cathedral Rock, with shady picnic spots — lovely for families." },
    ],
  },
  {
    title: "Worth the Hike",
    sub: "A longer trip, with a swim as the reward",
    items: [
      { name: "The Crack at Wet Beaver Creek", kicker: "About 7 mi round trip · Deep pool in a sandstone gorge", where: "Bell Trailhead, FR 618 near I-17 exit 298 · ~45 min drive", pass: "Check at the trailhead", note: "A deep red rock pool at the end of the Bell Trail. Start early, bring plenty of water for the hike out, and watch for poison ivy along the creek. No cell service." },
      { name: "Parsons Spring (Sycamore Canyon)", kicker: "About 8 mi round trip · Large creek pool", where: "Parsons Trailhead, end of Sycamore Canyon Rd (FR 131) · ~50 min drive", pass: "Free · last miles are gravel", note: "A big pool at the end of a shady canyon hike. Remote, so start early and carry plenty of water." },
      { name: "The Bull Pen (West Clear Creek)", kicker: "About 1 mi each way · Creek pools", where: "End of Bull Pen Rd (FR 215) off SR 260, east of Camp Verde", pass: "Free", note: "Clear creek pools in a red rock canyon, with a smaller, calmer pool that's good for families. The last few miles are a bumpy dirt road that most cars can manage; parking is limited in summer." },
      { name: "Fossil Creek", kicker: "Short walks from the canyon lots · Turquoise pools", where: "Via FR 708 (dirt) from SR 260, Camp Verde — plan a full day", pass: "Advance parking permit required April 1–October 1 on recreation.gov", note: "Spring-fed turquoise pools that stay cold year-round. In permit season, book about a month ahead. Glass and campfires aren't allowed. Road hotline: 928-226-4611." },
      { name: "Beasley Flat (Verde River)", kicker: "About 1/4 mi to the river · Tubing", where: "FR 574 off SR 260, south of Camp Verde", pass: "Small day-use fee per vehicle", note: "A gentle half-mile stretch of the Verde River that's popular for tubing on summer days." },
    ],
  },
];

export const SWIM_TIP: ReactNode = (
  <>
    Creek swimming season runs roughly May through September. Conditions change, so check before you go —{" "}
    <Ext href="https://azstateparks.com/slide-rock">Slide Rock</Ext>,{" "}
    <Ext href="https://www.fs.usda.gov/r03/coconino/alerts">Coconino Forest alerts</Ext> and{" "}
    <Ext href="https://az511.gov">AZ 511</Ext> for roads. Skip the water if it has rained recently or the creek looks high or
    muddy, and stay out of narrow, fast-moving stretches. There are no lifeguards, so don't swim alone. Wear water shoes on
    the slippery rocks, and pack out what you bring. SR 89A north of Slide Rock is closed for now, so reach Oak Creek
    from Sedona. Some Oak Creek day-use sites, including Grasshopper Point and Crescent Moon (Red Rock Crossing), may be
    closed while flood repairs continue, so check Coconino Forest alerts before going.
  </>
);

export const ANTIQUES_INTRO =
  "All of Old Town's antique shops are clustered within a 2-block radius on N Main Street — you can easily browse them all in an afternoon. From Victorian furniture to Native American art, mid-century collectibles to hand-crafted jewelry, there's something for every taste and budget.";
export const ANTIQUES = [
  { name: "Simply Amazing Marketplace", desc: "Tripadvisor's #1 rated antique destination in Cottonwood — eclectic mix of antiques, Mexican imports, and folk art.", addr: "N Main St, Old Town" },
  { name: "J&J Antiques", desc: "Curated selection of quality antiques and collectibles.", addr: "796 N Main St · 928-202-4495" },
  { name: "Papillon II", desc: "Charming antique shop with French and European influences.", addr: "1004 N Main St · 928-649-1649" },
  { name: "Bohemian Artifacts", desc: "Eclectic bohemian finds and one-of-a-kind vintage pieces.", addr: "725 N Main St · Open 11am–7pm" },
  { name: "Larry's Antiques & Things", desc: "A Cottonwood institution — come take home a piece of local history.", addr: "Mon–Sat 10am–5pm, Sun 10am–4pm" },
  { name: "Green Shed Antiques", desc: "Beloved local shop with a wide variety of vintage goods.", addr: "Old Town Cottonwood" },
  { name: "Art Glitter", desc: "Art shop just off Main Street.", addr: "N Balboa St, Old Town Cottonwood" },
];
export const ANTIQUES_LINK = "https://visitcottonwoodaz.org/az/old-town/shop/antiques/";

/* ─── Dining ─────────────────────────────────────────────────────────────── */

export const DINING_GROUPS = [
  {
    title: "Local Favorites",
    sub: "Tried-and-true spots recommended by locals",
    items: [
      { name: "Crema Craft Kitchen & Bar", type: "Breakfast / Brunch", note: "Cottonwood's most beloved breakfast spot — expect a line on weekends. Worth every minute." },
      { name: "Old Town Red Rooster Cafe", type: "Lunch / Casual", note: "Charming local cafe perfect for a relaxed lunch in the heart of Old Town." },
      { name: "Nic's Italian Steak & Crab House", type: "Dinner / Upscale", note: "A throwback fine dining experience with exceptional steaks and fresh seafood." },
      { name: "Bing's Burger Station", type: "Casual / Burgers", note: "Classic burgers and milkshakes — a Cottonwood institution for a quick, satisfying meal." },
      { name: "The White Horse Wood Fired Grill", type: "Steakhouse / Wood-Fired", note: "Wood-fired steaks and Wagyu burgers; the braised ribs get a lot of mentions. On SR 260 at the south end of town.", addr: "1100 S State Route 260, Ste 21, Cottonwood" },
      { name: "Eden", type: "American Bistro", note: "Neighborhood bistro run by chef Eden Archer, with its own parking. Fish and chips and chicken piccata are often mentioned.", addr: "1750 E Villa Dr, Ste A, Cottonwood · ~7 min drive" },
      { name: "Juanita's Kitchen (Juanita's Taqueria)", type: "Mexican / Taqueria", note: "Casual taqueria with a salsa bar — carne asada tacos and burritos are the favorites. Open for breakfast.", addr: "611 E State Route 89A, Cottonwood · ~4 min drive" },
    ],
  },
  {
    title: "Wine & Dine",
    sub: "Tasting rooms and restaurants with full food menus",
    items: [
      { name: "Merkin Vineyards Hilltop Trattoria", type: "Wine + Italian", note: "Hilltop views, wood-fired dishes, and exceptional Verde Valley wines. A must-visit experience." },
      { name: "Da Vines Vineyard Bistro", type: "Wine + French Bistro", note: "Elegant French bistro menu paired with handcrafted Page Springs wines. Reservations recommended." },
      { name: "The Tavern Grille", type: "American / Gastropub", note: "A true gem in Old Town — hearty burgers, artisan pizzas, and vibrant salads with a modern touch." },
      { name: "Aquí – Arizona Kitchen & Agave Bar", type: "Arizona Kitchen / Agave Bar", note: "Arizona-inspired cooking with a deep mezcal and tequila list. New in Old Town in 2026.", addr: "804 N Main St, Cottonwood" },
      { name: "Adriana's Mexican Food", type: "Mexican", note: "Beloved local Mexican restaurant with authentic flavors and a warm, welcoming atmosphere." },
    ],
  },
  {
    title: "More on Main Street",
    sub: "More places to eat and drink in Old Town — check hours before you go",
    items: [
      { name: "Belfry", type: "Grill / Brewery", note: "791 N Main St, at the south end of Old Town. belfrybrewery.com" },
      { name: "Hog Wild BBQ", type: "Barbecue", note: "On N Main St, at the south end of Old Town." },
      { name: "Four 8 Fried Chicken", type: "Fried Chicken", note: "1001 N Main St. four8friedchicken.com" },
      { name: "Old Town Cafe", type: "Cafe", note: "1025 N Main St." },
      { name: "Bocce", type: "Pizza", note: "On N Main St, at the north end of Old Town." },
      { name: "Kactus Kates", type: "Pub", note: "On E Pinal St, just off Main Street." },
      { name: "Queen B Sushi", type: "Sushi / Japanese", note: "New in 2026 from the Merkin Vineyards team, using produce from Merkin's farms. About 44 seats, so reserve ahead.", addr: "816 N Main St, Cottonwood · ~7 min drive" },
      { name: "Ay, Chihuahua! Mexican Food", type: "Mexican", note: "Family-owned Old Town spot; tacos and the Mexican pizza are the favorites.", addr: "1028 N Main St, Ste B, Cottonwood · ~7 min drive" },
      { name: "Sedonuts", type: "Donuts & coffee", price: "$", note: "Fresh donuts and espresso a short walk from the rest of Old Town's Main Street.", addr: "777 N Main St, Cottonwood · ~7 min drive" },
      { name: "The Copper Jackalope", type: "Craft beer taproom", price: "$$", note: "Taproom pouring a wide range of Arizona craft beers, with indoor and outdoor seating.", addr: "1048 N Main St, Cottonwood · ~7 min drive" },
    ],
  },
  {
    title: "Around Cottonwood",
    sub: "Beyond Old Town — Thai, Chinese, Italian, Mexican and classic diners, all within about 10 minutes",
    items: [
      { name: "Saverino's Italian-American Kitchen & Raw Bar", type: "Italian / Raw Bar", note: "Opened in 2026 with handmade pastas and an oyster and raw bar. Dinner.", addr: "654 S Main St, Cottonwood · ~6 min drive" },
      { name: "MAI Thai on Main", type: "Thai", note: "Casual Thai with plenty of vegan and tofu options — pad Thai, green curry and tom yum.", addr: "157 S Main St, Cottonwood · ~7 min drive" },
      { name: "Thai Palace", type: "Thai", note: "Serving Thai food since 2007; pad Thai and coconut soup are favorites. Takes reservations.", addr: "704 N Balboa St, Cottonwood · ~7 min drive" },
      { name: "Golden Dragon Chinese Restaurant", type: "Chinese", note: "Long-running Chinese restaurant just east of Safeway.", addr: "1675 E Cottonwood St, Ste N, Cottonwood · ~6 min drive" },
      { name: "Las Salsitas", type: "Mexican / Tex-Mex", note: "Tex-Mex and Southwestern on South Main, open from breakfast.", addr: "202 N Main St, Cottonwood · ~8 min drive" },
      { name: "Plaza Bonita Family Mexican Restaurant", type: "Mexican", note: "Family Mexican restaurant since 2003, with a full bar and daily happy hour.", addr: "991 S Main St, Cottonwood · ~7 min drive" },
      { name: "Calavera Bar & Grill", type: "Bar & Grill", note: "Bar and grill on South Main Street.", addr: "747 S Main St, Cottonwood · ~6 min drive" },
      { name: "Vinnie's New York Pizzeria", type: "Pizza", note: "Inexpensive New York-style pizza, with delivery.", addr: "516 E State Route 89A, Ste 101, Cottonwood · ~4 min drive" },
      { name: "Annie's", type: "Breakfast / Diner", note: "Classic breakfast diner — biscuits and gravy and corned beef hash.", addr: "660 E Mingus Ave, Cottonwood · ~6 min drive" },
      { name: "The Neighborhood Coffee Shop", type: "Coffee shop", price: "$", note: "Coffee and baked goods on the 89A corridor; open early morning to early afternoon.", addr: "516 E State Route 89A, Ste 113, Cottonwood · ~4 min drive" },
      { name: "Romeros Panaderia", type: "Mexican bakery", price: "$", note: "Inexpensive pan dulce and conchas; go early, since the cases thin out by late morning.", addr: "304 N 15th St, Cottonwood · ~8 min drive" },
      { name: "R&R Pizza", type: "Pizza", price: "$", note: "Neighborhood pizza place on south Main Street, a handy takeout option close to the house.", addr: "636 S Main St, Cottonwood · ~6 min drive" },
      { name: "Main Stage Sports Bar & Naughty Burgers", type: "Sports bar & burgers", price: "$$", note: "Big half-pound burgers, lots of TVs, plus karaoke and live music nights.", addr: "1 S Main St, Cottonwood · ~7 min drive" },
      { name: "The KROW Sports Bar & Grille", type: "Sports bar & grill", price: "$$", note: "Casual sports bar with 16 TVs and a game room, and online ordering for takeout.", addr: "321 S Main St, Cottonwood · ~7 min drive" },
    ],
  },
  {
    title: "Sweet Treats",
    sub: "Chocolate and ice cream",
    items: [
      { name: "Gayle's Chocolates", type: "Chocolate Shop", note: "Handmade chocolates, made in Cottonwood since 1979.", addr: "541 N Main St, Cottonwood · ~8 min drive" },
      { name: "Lolita's Neveria", type: "Mexican Ice Cream", note: "Traditional Mexican frozen desserts and paletas.", addr: "210 N Main St, Cottonwood · ~8 min drive" },
    ],
  },
  {
    title: "Clarkdale",
    sub: "Clarkdale's small historic Main Street, about 10 minutes from the house",
    items: [
      { name: "Violette's Bakery Cafe", type: "French-style bakery cafe", price: "$", note: "Locals line up for the morning pastries and waffles; cinnamon rolls on Thursdays and Saturdays only, and it closes at 2 pm.", addr: "900 Main St, Clarkdale · ~10 min drive" },
      { name: "Hermosillo Hot Dogs", type: "Sonoran hot dogs & tacos", price: "$$", note: "Sonoran-style hot dogs, tacos and margaritas, with a patio facing Clarkdale's town park.", addr: "1000 Main St, Clarkdale · ~10 min drive" },
      { name: "Copper Spike Cafe", type: "Cafe at Verde Canyon Railroad depot", price: "$$", note: "Sandwiches, smoked pulled pork and Arizona beer at the depot; easy to pair with a train ride.", addr: "300 N Broadway, Clarkdale · ~12 min drive" },
      { name: "Smelter Town Brewery", type: "Brewpub", note: "Small brewery on Clarkdale's historic Main Street. Opens mid-afternoon.", addr: "921 Main St, Ste A, Clarkdale · ~10 min drive" },
      { name: "10-12 Lounge", type: "Bar", price: "$", note: "Laid-back Main Street bar, next door to Smelter Town Brewery.", addr: "910 Main St, Clarkdale · ~10 min drive" },
    ],
  },
  {
    title: "Jerome",
    sub: "Up the hill in the old mining town, about 20 minutes away",
    items: [
      { name: "The Clinkscale", type: "Modern American", note: "In an 1899 building on Jerome's Main Street, with a small hotel and bar. Breakfast, lunch and dinner.", addr: "309 Main St, Jerome · ~19 min drive" },
      { name: "Haunted Hamburger", type: "Burgers", note: "Long-running Jerome burger spot with a dog-friendly patio and big valley views.", addr: "410 N Clark St, Jerome · ~19 min drive" },
      { name: "The Haunted Pizano", type: "Pizza / Italian", note: "Stone-fired pizza and pasta from the Haunted Hamburger owners. Reservations recommended.", addr: "111 Main St, Jerome · ~19 min drive" },
      { name: "Bobby D's BBQ", type: "BBQ", note: "Ribs and brisket in the historic English Kitchen building, with outdoor seating and views.", addr: "119 E Jerome Ave, Jerome" },
      { name: "Vaqueros Grill & Cantina", type: "Mexican / Southwestern", note: "Small Mexican and Southwestern spot on Jerome's Main Street. No reservations.", addr: "363 Main St, Jerome · ~19 min drive" },
      { name: "Grapes Restaurant & Bar", type: "Italian / American", price: "$$", note: "Casual pastas, salads and a long wine list, from the owners of Haunted Hamburger.", addr: "111 Main St, Jerome · ~19 min drive" },
      { name: "The Flatiron", type: "Breakfast & coffee cafe", price: "$", note: "Tiny cafe at the fork in Main Street, known for scones and breakfast quesadillas; closed Tuesday and Wednesday.", addr: "416 Main St, Jerome · ~18 min drive" },
      { name: "Spirit Room", type: "Historic saloon & live music", price: "$", note: "Long-running saloon in the Connor Hotel with weekend afternoon bands and a Thursday open mic.", addr: "166 Main St, Jerome · ~19 min drive" },
    ],
  },
  {
    title: "Page Springs, Cornville & Rimrock",
    sub: "Creekside wine-country dining and small-town spots east of Cottonwood",
    items: [
      { name: "Up the Creek Bistro & Wine Bar", type: "Bistro / Wine Bar", note: "Creekside bistro in the Page Springs wine area. Takes reservations; closed Monday and Tuesday.", addr: "1975 N Page Springs Rd, Cornville · ~20 min drive" },
      { name: "Page Springs Cellars", type: "Winery + Bistro", note: "Winery on Oak Creek with a bistro menu of pizzas, salads and entrées.", addr: "1500 N Page Springs Rd, Cornville · ~25 min drive" },
      { name: "Javelina Leap Vineyard, Winery & Bistro", type: "Winery + Bistro", note: "Tastings with charcuterie boards and bistro bites; live music on weekends.", addr: "1565 Page Springs Rd, Cornville · ~25 min drive" },
      { name: "Manzanita Restaurant", type: "German / European", price: "$$$", note: "Family-run European restaurant known for sauerbraten and schnitzel; reservations suggested, open Tuesday to Sunday.", addr: "11425 E Cornville Rd, Cornville · ~17 min drive" },
      { name: "El Patio Bar & Grill", type: "Mexican", price: "$$", note: "Family-owned Mexican spot near Montezuma Well, liked for fajitas and margaritas.", addr: "1955 E Cornville Rd, Lake Montezuma · ~30 min drive" },
      { name: "Robbie's", type: "American bar & grill", price: "$", note: "Casual local hangout for burgers, pizza and beer, with a morning breakfast cafe.", addr: "5155 N Dave Wingfield Rd, Lake Montezuma · ~35 min drive" },
    ],
  },
  {
    title: "Camp Verde",
    sub: "Small-town Main Street dining about 30 minutes south",
    items: [
      { name: "Moscato Italian Restaurant", type: "Italian", note: "Homemade pasta and sausage in a 1901 building in Camp Verde. Reservations suggested.", addr: "368 S Main St, Camp Verde · ~30 min drive" },
      { name: "Thanks A Latte", type: "Coffee / Café", note: "Roasts its own coffee, with light breakfast and lunch and a pet-friendly patio. Closed Monday and Tuesday.", addr: "348 S Main St, Camp Verde · ~30 min drive" },
      { name: "La Casita", type: "Mexican", note: "Local Mexican restaurant just off Camp Verde's Main Street.", addr: "37 W Hollamon St, Camp Verde · ~30 min drive" },
      { name: "Montezuma Burger Haus", type: "Burgers & breakfast", price: "$", note: "Inexpensive burgers plus breakfast plates like biscuits and gravy, in the same plaza as Thanks A Latte.", addr: "348 S Main St, Ste 11, Camp Verde · ~30 min drive" },
      { name: "Astoria International Bistro", type: "Eastern European bistro", price: "$$", note: "Cozy spot for chicken Kiev and Hungarian goulash, with gluten-free specials.", addr: "348 S Main St, Ste 17, Camp Verde · ~30 min drive" },
      { name: "Crusty's Pizza", type: "Pizza", price: "$", note: "Popular local pizza, wings and subs; call ahead for takeout because 4 to 6 pm gets busy.", addr: "522 Finnie Flat Rd, Ste A, Camp Verde · ~30 min drive" },
      { name: "Verde Brewing Company", type: "Brewery & kitchen", price: "$$", note: "Camp Verde's brewery, with a food menu and a dog-friendly beer garden near I-17.", addr: "724 Industrial Dr, #7A, Camp Verde · ~30 min drive" },
    ],
  },
  {
    title: "Worth the Drive: Sedona",
    sub: "Standouts in Sedona and the Village of Oak Creek, for a day among the red rocks",
    items: [
      { name: "Elote Cafe", type: "Modern Mexican", note: "Chef Jeff Smedstad's modern Mexican dinner menu in Uptown. Reservations recommended.", addr: "350 Jordan Rd, Sedona · ~35 min drive" },
      { name: "Mariposa Latin Inspired Grill", type: "Latin Grill", note: "Steaks and seafood with some of the best red rock views in West Sedona.", addr: "700 W State Route 89A, Sedona · ~30 min drive" },
      { name: "Pisa Lisa", type: "Wood-Fired Pizza", note: "Wood-fired pizza, salads and gelato, in West Sedona and the Village of Oak Creek. No reservations.", addr: "2245 W State Route 89A, Sedona · 6657 SR 179, Village of Oak Creek · ~30 min drive" },
      { name: "Hideaway House", type: "Italian / View Dining", note: "Deck dining with red rock views, just off SR 179 near Uptown.", addr: "231 State Route 179, Sedona · ~30 min drive" },
      { name: "Red Rock Cafe", type: "Breakfast Café", note: "Breakfast spot in the Village of Oak Creek, next to Clark's Market — known for its cinnamon rolls.", addr: "100 Verde Valley School Rd, Ste 107, Sedona · ~45 min drive" },
      { name: "Cucina Rustica", type: "Italian / Mediterranean", note: "Italian and Mediterranean dinners at The Collective in the Village of Oak Creek.", addr: "7000 State Route 179, Sedona · ~45 min drive" },
      { name: "Coffee Pot Restaurant", type: "Breakfast diner", price: "$", note: "Classic West Sedona breakfast stop with a 101-omelet menu; expect a short weekend wait.", addr: "2050 W State Route 89A, Sedona · ~30 min drive" },
      { name: "ChocolaTree", type: "Organic vegetarian cafe & chocolatier", price: "$$", note: "Organic plant-based meals, elixirs and handmade chocolate in a garden setting in West Sedona.", addr: "1595 W State Route 89A, Sedona · ~30 min drive" },
      { name: "Indian Gardens Cafe & Market", type: "Cafe & market", price: "$$", note: "Breakfast, lunch and picnic supplies in a 1947 building in Oak Creek Canyon; a good stop before a canyon hike.", addr: "3951 N State Route 89A, Sedona" },
      { name: "Oak Creek Brewery & Grill", type: "Brewpub", price: "$$", note: "Brewpub upstairs at Tlaquepaque with a patio and red rock views. (The separate West Sedona brewery has closed; this one is open.)", addr: "336 State Route 179, Ste D201, Sedona · ~35 min drive" },
      { name: "Butterfly Burger", type: "Upscale burgers & cocktails", price: "$$", note: "Gourmet burgers and cocktails in the Village of Oak Creek, the closest Sedona-area stop coming from Cottonwood via 179.", addr: "6657 State Route 179, Village of Oak Creek · ~45 min drive" },
      { name: "Cress on Oak Creek", type: "Fine dining", price: "$$$", note: "Creekside fine dining at L'Auberge de Sedona, the special-occasion pick; reserve ahead.", addr: "301 L'Auberge Ln, Sedona · ~35 min drive" },
      { name: "Broome & Orchard", type: "New American", price: "$$$", note: "A Sedona Monthly 2026 editor's pick for New American dining; confirm the location when you book.", addr: "101 N State Route 89A, Sedona" },
    ],
  },
];

/* ─── Guest tips ─────────────────────────────────────────────────────────── */

export const GUEST_TIPS: { title: string; body: ReactNode }[] = [
  { title: "Getting Around", body: "A car is recommended for day trips to Sedona and Jerome. Old Town Cottonwood is very walkable — most tasting rooms and restaurants are within a 5-minute stroll of each other." },
  {
    title: "Friends or Family Visiting?",
    body: (
      <>
        Old Town has two small hotels within walking distance of the tasting rooms and restaurants:{" "}
        <Ext href="https://thetavernhotel.com">The Tavern Hotel</Ext> at 904 N Main St, and the{" "}
        <Ext href="https://ironhorseoldtown.com">Iron Horse Inn</Ext> on N Main St.
      </>
    ),
  },
  {
    title: "Sedona Trailhead Parking & Red Rock Pass",
    body: (
      <>
        Most Forest Service trailheads around Sedona (Devil's Bridge, Cathedral Rock, Bell Rock, Boynton Canyon and more) need
        a Red Rock Pass on your dashboard. Buy a daily or weekly pass at trailhead kiosks, the Sedona visitor center, or many
        local stores — an America the Beautiful pass also works. Popular lots fill by mid-morning, so start early or take the
        free shuttle. <Ext href="https://www.fs.usda.gov/r03/coconino/passes">Current pass details</Ext>
      </>
    ),
  },
  {
    title: "Free Sedona Trailhead Shuttle",
    body: (
      <>
        The free Sedona Shuttle runs from park-and-ride lots to the Cathedral Rock, Soldier Pass, Little Horse, Dry Creek Vista
        and Mescal trailheads. Dry Creek Vista and Mescal are the easiest ways to reach Devil's Bridge without hunting for
        parking. Days and hours change with the season. <Ext href="https://www.sedonashuttle.com">Current schedule</Ext>
      </>
    ),
  },
  {
    title: "Verde Shuttle: Cottonwood to Sedona",
    body: (
      <>
        The Verde Shuttle bus links Cottonwood and Sedona along SR 89A, with stops in West Sedona, Uptown and Tlaquepaque — a
        good way to have dinner and a glass of wine in Sedona without driving back. Fares are a couple of dollars.{" "}
        <Ext href="https://www.verdeshuttle.com">Stops and hours</Ext>
      </>
    ),
  },
  { title: "Sip & Stroll Events", body: "Old Town hosts regular Sip & Stroll events where you can sample wines from multiple tasting rooms with a single ticket. Check oldtown.org/events for the current schedule. Page Springs Cellars opens at noon — arrive early on weekends to avoid a wait." },
  { title: "Best Time to Visit", body: "Spring (March–May) and Fall (September–November) offer the most comfortable temperatures. Summers are warm, but evenings cool down beautifully at Cottonwood's 3,300 ft elevation. For strenuous hikes like Parsons Trail or The Crack, start early and bring extra water in summer." },
  { title: "National Parks Pass", body: "If you plan to visit Tuzigoot and Montezuma Castle, consider an America the Beautiful Annual Pass ($80) — it covers all NPS sites and pays for itself quickly. Fossil Creek requires a free permit (recreation.gov) — book well in advance." },
  { title: "Book the Railroad Early", body: "Verde Canyon Railroad tickets sell out weeks in advance, especially for seasonal events like the Christmas Journey and Uncorked Wine Festival. Book at verdecanyonrr.com. Saturday Starlight Adventures are especially popular." },
  { title: "Wildlife Note", body: "Coyotes, javelina and the occasional rattlesnake live in the area, especially around dusk. Keep a respectful distance, keep pets leashed outdoors, and keep the trash bins closed." },
  {
    title: "Emergency & Medical",
    body: (
      <>
        In an emergency, call <b>911</b>. The nearest emergency room is at Verde Valley Medical Center, 269 S Candy Lane,
        Cottonwood (open 24/7, 928-639-6000) — about 5 minutes away. Urgent care: 549 S Main St, Cottonwood. Cottonwood Police
        (non-emergency): 928-634-4246. For anything about the home, <TextUs /> — texting is the quickest way to reach us.
      </>
    ),
  },
];

export const DISTANCES: [string, string][] = [
  ["Old Town Cottonwood", "~7 min"],
  ["Dead Horse Ranch", "~12 min"],
  ["Verde Canyon Railroad", "~12 min"],
  ["Tuzigoot Monument", "~15 min"],
  ["Jerome", "~17 min"],
  ["Uptown Sedona", "~35 min"],
  ["Prescott", "~1 hr"],
  ["Flagstaff (via I-17)", "~1 hr"],
];

/* ─── The two homes ──────────────────────────────────────────────────────── */

const CASITA_IMG = (id: string) => `https://a0.muscache.com/im/pictures/hosting/Hosting-1627618297620116650/original/${id}.jpeg`;

export const CASA: Home = {
  key: "casa",
  name: "Cottonwood Casa",
  docTitle: "Cottonwood Casa Guest Guide | Cottonwood, AZ",
  tagline: "A sophisticated desert retreat in the Mingus Foothills — mountain views, hot tub, fire pit, and everything you need to feel right at home.",
  overview:
    "A spacious desert home that feels as good as it looks. Wide-plank floors, linen drapes catching the Arizona light, and a dining room anchored beneath a sculptural chandelier. Mingus Mountain views from your door, with Sedona's red rocks in the distance. Soak in the hot tub (seats 6), gather around the fire pit (seats 8), or unwind across multiple living areas designed with high-end mid-century modern furnishings.",
  stats: [["Bedrooms", "3"], ["Bathrooms", "2.5"], ["Max Guests", "8"], ["To Old Town", "~7 min"], ["To Sedona", "~35 min"], ["To Jerome", "~17 min"]],
  photos: [
    [P + "images/Photo_20260614015645_540ccb69-b174-41c8-9788-957ca829f986.jpg", "Exterior"],
    [P + "images/Photo_20260613232757_a07f6a05-18cd-4150-a266-48d2a6749789.jpg", "Living room"],
    [P + "images/PXL_20260621_031917295.NIGHT.jpg", "Hot tub"],
    [P + "images/Photo_20260607192651_34d8c326-53c2-4a78-953f-5e93a36138dc.jpg", "Primary bedroom"],
    [P + "images/Photo_20260614000611_4dfeba9b-a4b7-447a-aab3-fb2b8e86aed4.jpg", "Dining area"],
  ],
  amenities: ["Hot tub (seats 6)", "Fire pit (seats 8)", "Mountain & desert views", "Dedicated workspace", "Smart TVs + blackout curtains", "Well-equipped kitchen", "Free parking (2 spots)", "Pet friendly", "Self check-in", "High-speed WiFi", "Drip coffee maker", "Multiple living areas"],
  neighbor: "the Casita",
  lockbox: "At the front of the house, directly under the bay window.",
  parkingNote: (
    <>
      Bringing a third car? Park it in the driveway, making sure it doesn't block other guests.
    </>
  ),
  extraHowTos: [
    {
      title: "Indoor Fireplace",
      icon: "flame",
      intro: "Please don't use the indoor fireplace. The wood fire pit outside is yours to enjoy — see the Wood Fire Pit card.",
    },
  ],
};

export const CASITA: Home = {
  key: "casita",
  name: "Mingus Foothills Casita",
  docTitle: "Mingus Foothills Casita Guest Guide | Cottonwood, AZ",
  tagline: "An intimate desert casita in the Mingus Foothills — hot tub, fire pit, mountain views, and thoughtful design for up to four guests.",
  overview:
    "A quiet casita designed for genuine rest. Natural light pours through linen drapes onto wide-plank floors, and the whole space carries a calm, uncluttered feel. The king bedroom has blackout curtains and a Smart TV; the queen room offers the same comfort at a slightly smaller scale. Hot tub seats 4, fire pit seats 4. Uptown Sedona is about 35 minutes away, Jerome about 17, and Old Town Cottonwood's wine scene is about 7 minutes down the road.",
  stats: [["Bedrooms", "2"], ["Bathrooms", "1"], ["Max Guests", "4"], ["To Old Town", "~7 min"], ["To Sedona", "~35 min"], ["To Jerome", "~17 min"]],
  photos: [
    [CASITA_IMG("3de9b7c0-c75d-4721-9063-b7e7a005ac31"), "Exterior"],
    [CASITA_IMG("93488ef7-9baf-4a11-b60c-953d3c77fca2"), "Living area"],
    [CASITA_IMG("5ae2e394-0915-449e-a040-0b65d2e68663"), "Hot tub"],
    [CASITA_IMG("3d69ba65-0c7b-45c0-b5ff-f6cc683a9324"), "King bedroom"],
    [CASITA_IMG("2a0edca6-6127-4b12-aa6a-57cee4d292a4"), "Fire pit"],
  ],
  amenities: ["Hot tub (seats 4)", "Fire pit (seats 4)", "Mountain & desert views", "King bedroom", "Queen bedroom", "Smart TVs + blackout curtains", "Well-equipped kitchen", "Free parking", "Self check-in", "High-speed WiFi", "Drip coffee + espresso", "At-home coffee setup"],
  bookAgain: "https://www.airbnb.com/rooms/1627618297620116650",
  neighbor: "the Casa",
  lockbox: "Attached to the fence post next to the back patio.",
  petNote: "The pet fee is $50 per pet, per booking.",
  firePitLighter: "The fire pit lighter is in one of the drawers.",
};
