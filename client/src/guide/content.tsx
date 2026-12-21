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
};

/* ─── Around the house (how-tos) ─────────────────────────────────────────── */

export type HowTo = { title: string; icon: "trash" | "flame"; intro?: ReactNode; steps?: ReactNode[]; alert?: ReactNode; note?: ReactNode; wide?: boolean };

export const HOWTOS: HowTo[] = [
  {
    title: "Trash & Recycling",
    icon: "trash",
    intro: (
      <>
        The trash and recycling bins are kept by the curb at the driveway. Please bag kitchen trash and drop it in the bins
        whenever it fills up, and keep the lids closed — javelinas and other wildlife will go after an open bin. Before you
        check out, take any remaining trash out to the bins.
      </>
    ),
  },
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
      "Use only dry firewood — no trash, paper plates, or yard waste. There may be some firewood left from earlier guests; more is sold at local grocery stores and gas stations.",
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
export const WINERIES = [
  { name: "Arizona Stronghold Vineyards", address: "1023 N Main St, Cottonwood", hours: "Daily from noon (Fri–Sat until 9pm)", note: "Cochise County grapes, expert staff" },
  { name: "Da Vines Vineyard & Bistro", address: "705 N Main St, Cottonwood", hours: "Wed–Sat 11am–8pm, Sun 11am–3pm", note: "French bistro menu + 100% AZ wine" },
  { name: "Merkin Vineyards Hilltop", address: "770 Verde Heights Dr, Cottonwood", hours: "Sun 10am–8pm, Mon–Thu 11am–9pm, Fri–Sat 11am–10pm", note: "Stunning hilltop views + full kitchen" },
  { name: "Burning Tree / Rubrix Wines", address: "1040 N Main St, Cottonwood", hours: "Sun–Thu noon–7pm, Fri–Sat noon–10pm", note: "Small-batch boutique, live music weekends" },
  { name: "Tantrum Wines", address: "918 N Main St, Suite C", hours: "Call for hours: 928-634-2266", note: "Boutique local favorite" },
  { name: "Cellar 433 / Odyssey Cellars", address: "909 N Main St, Cottonwood", hours: "Call for hours: 928-852-4002", note: "Unique blends in Old Town" },
  { name: "Winery 101", address: "1019 N Main St, Cottonwood", hours: "Check current hours before you go", note: "" },
];

/* ─── Day trips ──────────────────────────────────────────────────────────── */

export const DAYTRIPS_TIP: ReactNode = (
  <>
    <b>Slide Rock &amp; Crescent Moon:</b> go early morning or after 2pm in summer — entry lines can be long mid-day. Creek
    areas can be slippery and some pools are deeper than they look; take extra care with children and non-swimmers. For shade
    and creek access, hike the <b>West Fork Trail</b> in Oak Creek Canyon. Drive scenic <b>State Route 89A</b> toward Flagstaff
    for roadside picnic pull-offs along the creek. For sunset and stargazing, the <b>Sedona Airport Overlook</b> offers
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
  { title: "Local Hikes", body: "Easy strolls: Jail Trail River Walk (near Old Town) and Cliff Rose Trail off Mingus Ave. For adventure: Parsons Trail and The Crack are stunning but strenuous — bring extra water and start early in summer." },
  { title: "Stargazing", body: "Cottonwood's high desert elevation and low light pollution make it a premier stargazing destination. The Verde Canyon Railroad runs Saturday Starlight Adventures, and the Sedona Airport Overlook is spectacular on clear nights." },
  { title: "Verde Canyon Railroad", body: "A 4-hour round-trip scenic train ride through the untouched Verde Canyon — bald eagles, ancient ruins, and a 734-ft tunnel. Departs from Clarkdale. Book early; seasonal events sell out weeks in advance." },
];

/* ─── Antiques & shopping ────────────────────────────────────────────────── */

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
      { name: "Whitehouse Wood Fired Grill", type: "Dinner / Wood-Fired", note: "Artisan wood-fired dishes in a warm, rustic setting — a local favorite for dinner." },
      { name: "Eden", type: "Dinner / Farm-to-Table", note: "Seasonal, locally sourced menu in a beautiful garden setting. One of Cottonwood's most celebrated dining experiences." },
      { name: "Bing's Burger Station", type: "Casual / Burgers", note: "Classic burgers and milkshakes — a Cottonwood institution for a quick, satisfying meal." },
      { name: "Juanita's Mexican Food", type: "Mexican", note: "Authentic, no-frills Mexican food beloved by locals. Great value and generous portions." },
    ],
  },
  {
    title: "Wine & Dine",
    sub: "Tasting rooms and restaurants with full food menus",
    items: [
      { name: "Merkin Vineyards Hilltop Trattoria", type: "Wine + Italian", note: "Hilltop views, wood-fired dishes, and exceptional Verde Valley wines. A must-visit experience." },
      { name: "Da Vines Vineyard Bistro", type: "Wine + French Bistro", note: "Elegant French bistro menu paired with handcrafted Page Springs wines. Reservations recommended." },
      { name: "The Tavern Grille", type: "American / Gastropub", note: "A true gem in Old Town — hearty burgers, artisan pizzas, and vibrant salads with a modern touch." },
      { name: "Aqui Arizona Kitchen & Agave Bar", type: "Southwestern", note: "Creative Southwestern cuisine with an impressive agave spirits selection." },
      { name: "DA Ranch", type: "Steakhouse / Western", note: "Classic Western steakhouse with hearty cuts and a true Arizona ranch atmosphere." },
      { name: "Adriana's Mexican Food", type: "Mexican", note: "Beloved local Mexican restaurant with authentic flavors and a warm, welcoming atmosphere." },
    ],
  },
  {
    title: "More on Main Street",
    sub: "More places to eat and drink in Old Town — check hours before you go",
    items: [
      { name: "Belfry", type: "Grill / Brewery", note: "791 N Main St, at the south end of Old Town. belfrybrewery.com" },
      { name: "Colt Grille", type: "Restaurant", note: "On N Main St in Old Town." },
      { name: "Hog Wild BBQ", type: "Barbecue", note: "On N Main St, at the south end of Old Town." },
      { name: "Four 8 Fried Chicken", type: "Fried Chicken", note: "1001 N Main St. four8friedchicken.com" },
      { name: "Old Town Cafe", type: "Cafe", note: "1025 N Main St." },
      { name: "Bocce", type: "Pizza", note: "On N Main St, at the north end of Old Town." },
      { name: "Kactus Kates", type: "Pub", note: "On E Pinal St, just off Main Street." },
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
  ["Flagstaff", "~1 hr"],
];

/* ─── The two homes ──────────────────────────────────────────────────────── */

const CASITA_IMG = (id: string) => `https://a0.muscache.com/im/pictures/hosting/Hosting-1627618297620116650/original/${id}.jpeg`;

export const CASA: Home = {
  key: "casa",
  name: "Cottonwood Casa",
  docTitle: "Cottonwood Casa Guest Guide | Cottonwood, AZ",
  tagline: "A sophisticated desert retreat in the Mingus Foothills — mountain views, hot tub, fire pit, and everything you need to feel right at home.",
  overview:
    "A spacious desert home that feels as good as it looks. Wide-plank floors, linen drapes catching the Arizona light, and a dining room anchored beneath a sculptural chandelier. Sweeping Sedona red rock and Mingus Mountain views from your door. Soak in the hot tub (seats 6), gather around the fire pit (seats 8), or unwind across multiple living areas designed with high-end MCM furnishings.",
  stats: [["Bedrooms", "3"], ["Bathrooms", "2.5"], ["Max Guests", "8"], ["To Old Town", "~7 min"], ["To Sedona", "~35 min"], ["To Jerome", "~17 min"]],
  photos: [
    [P + "images/Photo_20260614015645_540ccb69-b174-41c8-9788-957ca829f986.jpg", "Exterior"],
    [P + "images/Photo_20260613232757_a07f6a05-18cd-4150-a266-48d2a6749789.jpg", "Living room"],
    [P + "images/PXL_20260621_031917295.NIGHT.jpg", "Hot tub"],
    [P + "images/Photo_20260607192651_34d8c326-53c2-4a78-953f-5e93a36138dc.jpg", "Primary bedroom"],
    [P + "images/Photo_20260614000611_4dfeba9b-a4b7-447a-aab3-fb2b8e86aed4.jpg", "Dining area"],
  ],
  amenities: ["Hot tub (seats 6)", "Fire pit (seats 8)", "Mountain & desert views", "Dedicated workspace", "Smart TVs + blackout curtains", "Fully stocked kitchen", "Free parking (2 spots)", "Pet friendly", "Self check-in", "High-speed WiFi", "Drip coffee maker", "Multiple living areas"],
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
  amenities: ["Hot tub (seats 4)", "Fire pit (seats 4)", "Mountain & desert views", "King bedroom", "Queen bedroom", "Smart TVs + blackout curtains", "Fully stocked kitchen", "Free parking", "Self check-in", "High-speed WiFi", "Drip coffee + espresso", "At-home coffee setup"],
  bookAgain: "https://www.airbnb.com/rooms/1627618297620116650",
};
