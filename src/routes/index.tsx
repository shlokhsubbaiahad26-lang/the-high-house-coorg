import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import {
  Bath, BedDouble, Car, CheckCircle2, Clock, Coffee, Flame, MapPin, Mountain, Phone,
  ShieldCheck, Star, Trees, Tv, Users, UtensilsCrossed, Wifi, MessageCircle, Menu, X,
} from "lucide-react";
import hero from "@/assets/villa-exterior.png.asset.json";
import veranda from "@/assets/veranda.jpg.asset.json";
import valley from "@/assets/valley.jpg.asset.json";
import bedroom from "@/assets/bedroom.jpg.asset.json";
import sports from "@/assets/sports.jpg.asset.json";
import bonfire from "@/assets/bonfire.jpg.asset.json";
import walk from "@/assets/walk.jpg.asset.json";
import falls from "@/assets/falls.jpg.asset.json";
import food from "@/assets/food.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The High House Homestay — Private Coffee Estate Villa in Coorg" },
      { name: "description", content: "An exclusive 4-bedroom hilltop villa in Karugunda, Madikeri, rented to one group at a time — up to 13 guests, private grounds and home-cooked meals, including Kodava specialties." },
      { property: "og:title", content: "The High House Homestay — Karugunda, Coorg" },
      { property: "og:description", content: "Your private hilltop sanctuary in the heart of Coorg. Whole-villa stays for up to 13 guests." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WA_NUMBER = "919148289637";
const WA_DEFAULT = "Hi Darshan! I'd like to check availability for The High House Homestay in Karugunda, Coorg.";
const waLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const AIRBNB = "https://www.airbnb.co.in/s/Karugunda--Madikeri/homes";

const nav = [
  ["The Villa", "villa"], ["Bedrooms", "bedrooms"], ["Grounds & Activities", "grounds"],
  ["Coorgi Dining", "dining"], ["Reviews", "reviews"], ["Location", "location"],
] as const;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-terracotta" : "text-primary"}`}>{children}</p>;
}

function Index() {
  useReveal();
  return (
    <div className="bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Bedrooms />
      <Grounds />
      <Dining />
      <Reviews />
      <Location />
      <Inquiry />
      <Footer />
      <a href={waLink(WA_DEFAULT)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-cream shadow-xl transition hover:-translate-y-0.5">
        <MessageCircle className="size-5" /> <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="min-w-0">
          <span className="block font-serif text-xl font-semibold leading-tight text-forest">The High House Homestay</span>
          <span className="block text-[11px] tracking-wide text-muted-foreground">Karugunda • Madikeri, Coorg</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm lg:flex">
          {nav.map(([l, id]) => <a key={id} href={`#${id}`} className="text-foreground/80 transition hover:text-primary">{l}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-medium xl:flex">
            <Star className="size-3.5 fill-primary text-primary" /> 4.98 Superhost
          </span>
          <a href="#inquire" className="hidden rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 sm:inline-block">Check Villa Availability</a>
          <button className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-3 border-t border-border px-5 py-4 lg:hidden">
          {nav.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}
          <a href="#inquire" onClick={() => setOpen(false)} className="rounded-xl bg-primary px-4 py-2.5 text-center text-primary-foreground">Check Villa Availability</a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const [ci, setCi] = useState(""); const [co, setCo] = useState(""); const [g, setG] = useState("8");
  const go = (e: FormEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("prefill", { detail: { ci, co, g } }));
    document.getElementById("inquire")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section id="top" className="relative flex min-h-[92vh] flex-col justify-end overflow-hidden">
      <img src={hero.url} alt="The High House Homestay villa with its driveway and lush gardens in Coorg" width={860} height={562} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-linear-to-b from-coffee/50 via-coffee/30 to-forest/90" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-10 pt-32">
        <span className="inline-block rounded-full border border-cream/30 bg-cream/10 px-4 py-1.5 text-xs font-medium text-cream backdrop-blur">
          Exclusive Whole-Villa Stay • Up to 13 Guests • 18 km from Madikeri
        </span>
        <h1 className="mt-6 max-w-4xl text-5xl font-medium leading-[1.05] text-cream md:text-7xl">Your private hilltop sanctuary in the heart of Coorg.</h1>
        <p className="mt-6 max-w-2xl text-lg text-cream/85">Set on half an acre of private grounds amid lush coffee estates in Karugunda—rented exclusively to one group at a time for complete privacy.</p>
        <form onSubmit={go} className="mt-12 grid gap-3 rounded-xl bg-card p-4 shadow-2xl sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
          <Field label="Check-in Date"><input type="date" value={ci} onChange={(e) => setCi(e.target.value)} className="inp" /></Field>
          <Field label="Check-out Date"><input type="date" value={co} onChange={(e) => setCo(e.target.value)} className="inp" /></Field>
          <Field label="Group Size">
            <select value={g} onChange={(e) => setG(e.target.value)} className="inp">
              {Array.from({ length: 13 }, (_, i) => <option key={i} value={i + 1}>{i + 1} {i ? "Guests" : "Guest"}</option>)}
            </select>
          </Field>
          <button className="self-end rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground hover:opacity-90">Check Availability</button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">{label}{children}</label>;
}

function About() {
  const hl = [
    [ShieldCheck, "100% Private Whole-Villa Booking", "No shared spaces"],
    [Trees, "0.5-Acre Grounds", "Football, badminton & cricket courts"],
    [UtensilsCrossed, "Dedicated Caretaker & On-Site Chef", "Looked after, start to finish"],
    [Car, "25-Min Scenic Drive", "From Madikeri town"],
  ] as const;
  return (
    <section id="villa" className="mx-auto grid max-w-7xl gap-16 px-5 py-28 lg:grid-cols-2">
      <div className="reveal">
        <Eyebrow>The Villa & Private Grounds</Eyebrow>
        <h2 className="text-4xl leading-tight text-forest md:text-5xl">A whole house on the hill, just for your people.</h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Wake to mist drifting over the coffee estates, curtains lifting in the breeze. The High House is calm and minimal by design—airy living rooms made for long conversations, a sunlit terrace for slow breakfasts, and wide verandas that open onto the valley.</p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Outside, half an acre of private lawns belongs entirely to your group—for cricket at noon, badminton at dusk and bonfires long after dark.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {hl.map(([I, t, d]) => (
            <div key={t} className="flex gap-3 rounded-xl border border-border bg-card p-4">
              <I className="size-6 shrink-0 text-primary" />
              <div className="min-w-0"><p className="font-medium">{t}</p><p className="text-sm text-muted-foreground">{d}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div className="reveal relative min-h-[560px]">
        <img src={veranda.url} alt="Veranda with flowing curtains" loading="lazy" className="absolute left-0 top-0 h-[78%] w-[60%] rounded-xl object-cover shadow-xl" />
        <img src={valley.url} alt="Misty valley over coffee estates" loading="lazy" className="absolute bottom-0 right-0 h-[70%] w-[52%] rounded-xl border-8 border-background object-cover shadow-xl" />
      </div>
    </section>
  );
}

function Bedrooms() {
  const rooms = [
    ["Bedroom 1", "2 Double Beds", "Estate View", "En-suite Bathroom"],
    ["Bedroom 2", "1 Queen Bed + 1 Single Bed", "Balcony Access", "En-suite Bathroom"],
    ["Bedroom 3", "2 Double Beds", "Garden View", "En-suite Bathroom"],
    ["Bedroom 4", "Spacious Group Suite", "Mountain Breeze", "No Attached Bathroom"],
  ];
  const am = [[Bath, "3 Bedrooms with Attached Bathrooms"], [Wifi, "High-Speed Wi-Fi"], [UtensilsCrossed, "Stocked Kitchen (Microwave, Toaster, Stove)"], [Tv, "Cable TV"], [Mountain, "Veranda & Terrace"], [Car, "Free On-Site Parking"]] as const;
  return (
    <section id="bedrooms" className="bg-secondary py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="reveal grid items-end gap-8 lg:grid-cols-2">
          <div><Eyebrow>Sleeping Arrangements</Eyebrow><h2 className="text-4xl text-forest md:text-5xl">4 spacious bedrooms. 13 guests, comfortably.</h2></div>
          <img src={bedroom.url} alt="Serene bedroom with estate view" loading="lazy" className="h-56 w-full rounded-xl object-cover" />
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {rooms.map(([n, b, v, bathroom]) => (
            <div key={n} className="reveal rounded-xl bg-card p-6 shadow-sm">
              <BedDouble className="size-7 text-primary" />
              <h3 className="mt-4 text-2xl text-forest">{n}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground"><li>{b}</li><li>{bathroom}</li><li>{v}</li></ul>
            </div>
          ))}
        </div>
        <div className="reveal mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 rounded-xl bg-forest px-6 py-5 text-sm text-cream">
          <span className="font-semibold uppercase tracking-widest text-terracotta">Whole-Villa Amenities</span>
          {am.map(([I, t]) => <span key={t} className="flex items-center gap-2"><I className="size-4" />{t}</span>)}
        </div>
      </div>
    </section>
  );
}

function Grounds() {
  const cards = [
    [sports.url, "Outdoor Sports & Lawn Games", "Private half-acre grounds featuring football and cricket areas."],
    [bonfire.url, "Evening Bonfire & BBQ Nights", "Cozy outdoor gatherings under starlit Coorg skies (available on prior request)."],
    [walk.url, "Coffee Estate Walks", "Morning strolls through surrounding shade-grown coffee and pepper plantations."],
    [falls.url, "Explore Madikeri & Talakaveri", "Easy access to Talakaveri, Bhagamandala, Raja's Seat, Abbey Falls and Tadiandamol Peak."],
  ];
  return (
    <section id="grounds" className="mx-auto max-w-7xl px-5 py-28">
      <div className="reveal max-w-2xl"><Eyebrow>Grounds, Bonfires & Coorg</Eyebrow><h2 className="text-4xl text-forest md:text-5xl">Days outdoors, nights by the fire.</h2></div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {cards.map(([src, t, d]) => (
          <article key={t} className="reveal group relative h-96 overflow-hidden rounded-xl">
            <img src={src} alt={t} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-coffee/90 via-coffee/20 to-transparent" />
            <div className="absolute bottom-0 p-7 text-cream"><h3 className="text-3xl">{t}</h3><p className="mt-2 max-w-md text-cream/85">{d}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Dining() {
  return (
    <section id="dining" className="bg-coffee py-28 text-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <img src={food.url} alt="Spread of authentic Kodava cuisine and filter coffee" loading="lazy" className="reveal h-[520px] w-full rounded-xl object-cover" />
        <div className="reveal">
          <Eyebrow light>Authentic Home-Cooked Kodava Dining</Eyebrow>
          <h2 className="text-4xl leading-tight md:text-5xl">The meals guests talk about long after they leave.</h2>
          <p className="mt-6 text-lg leading-relaxed text-cream/80">Our in-house cook prepares generous spreads of real Coorg food—the kind made in Kodava homes, with spices and produce from the hills around you.</p>
          <p className="mt-4 text-lg leading-relaxed text-cream/80">The menu isn't limited to Coorg cuisine—all kinds of food can be cooked for your group. Share your favourite dishes and meal preferences with Darshan in advance.</p>
          <ul className="mt-8 space-y-4">
            {[["Breakfast, Lunch & Dinner", "Arranged with prior notice for your whole group"], ["Traditional Kodava delicacies", "Pandi curry, akki roti, kadambuttu, noolputtu and more"], ["Local desserts & estate filter coffee", "Brewed fresh, every morning"]].map(([t, d]) => (
              <li key={t} className="flex gap-3"><Coffee className="mt-1 size-5 shrink-0 text-terracotta" /><div><p className="font-medium">{t}</p><p className="text-sm text-cream/70">{d}</p></div></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const t = [
    ["Spotless and so peaceful", "The villa was spotless and the plantation setting was the most peaceful place we've stayed in Coorg. Waking up to the mist was magical.", "Family reunion, 12 guests"],
    ["Darshan made it effortless", "Darshan was warm and helpful from the first message—directions, meal planning, sightseeing tips. Everything was taken care of.", "Friends' getaway, 9 guests"],
    ["Sampath's cooking!", "Sampath looked after us like family and his Coorgi food was unbelievably delicious. The pandi curry alone is worth the trip.", "Birthday weekend, 13 guests"],
  ];
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-5 py-28">
      <div className="reveal flex flex-col items-center gap-6 rounded-xl bg-forest px-6 py-10 text-center text-cream md:flex-row md:justify-around">
        <div><p className="font-serif text-6xl">4.98<span className="text-2xl text-cream/60"> / 5</span></p><p className="mt-1 text-sm text-cream/80">on Airbnb • Top 5% Guest Favourite</p></div>
        <div className="flex gap-1">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-6 fill-terracotta text-terracotta" />)}</div>
        <div><p className="font-serif text-6xl">4.9<span className="text-2xl text-cream/60"> / 5</span></p><p className="mt-1 text-sm text-cream/80">across 280+ web reviews</p></div>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {t.map(([h, q, w]) => (
          <figure key={h} className="reveal rounded-xl border border-border bg-card p-7">
            <div className="flex gap-0.5">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-primary text-primary" />)}</div>
            <h3 className="mt-4 text-2xl text-forest">{h}</h3>
            <blockquote className="mt-3 leading-relaxed text-muted-foreground">“{q}”</blockquote>
            <figcaption className="mt-5 text-sm font-medium">{w}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Location() {
  const d = [["Bengaluru", "~5.5 hrs"], ["Mysuru", "~2.5 hrs"], ["Mangaluru Airport", "~3.5 hrs"], ["Kannur Airport", "~2.5 hrs"]];
  const rules = [["Check-in", "2:00 PM"], ["Check-out", "11:00 AM"], ["Bookings", "Whole-villa groups, up to 13 guests"], ["Meals & bonfire", "Arranged with prior notice"], ["Pets", "No pets allowed"]];
  return (
    <section id="location" className="bg-secondary py-28">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2">
        <div className="reveal rounded-xl bg-card p-8">
          <Eyebrow>Getting Here</Eyebrow>
          <h2 className="text-4xl text-forest">Karugunda Village</h2>
          <p className="mt-3 flex gap-2 text-muted-foreground"><MapPin className="mt-0.5 size-5 shrink-0 text-primary" />Talakaveri–Bhagamandala Road, 18 km from Madikeri town, Kodagu, Karnataka</p>
          <ul className="mt-8 divide-y divide-border">
            {d.map(([p, t]) => <li key={p} className="flex justify-between py-3"><span>From {p}</span><span className="font-medium text-forest">{t}</span></li>)}
          </ul>
        </div>
        <div className="reveal rounded-xl bg-forest p-8 text-cream">
          <Eyebrow light>Good to Know</Eyebrow>
          <h2 className="text-4xl">House Policies</h2>
          <ul className="mt-8 divide-y divide-cream/15">
            {rules.map(([k, v]) => <li key={k} className="flex justify-between gap-4 py-3"><span className="flex items-center gap-2 text-cream/75"><Clock className="size-4" />{k}</span><span className="text-right font-medium">{v}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().regex(/^\+?[0-9 ]{10,15}$/, "Enter a valid WhatsApp number"),
  ci: z.string().min(1, "Choose a check-in date"),
  co: z.string().min(1, "Choose a check-out date"),
  guests: z.coerce.number().int().min(1).max(13),
  meal: z.string().max(50),
  notes: z.string().trim().max(1000),
}).refine((v) => v.co > v.ci, { message: "Check-out must be after check-in", path: ["co"] });

function Inquiry() {
  const [f, setF] = useState({ name: "", phone: "", ci: "", co: "", guests: "8", meal: "All meals", notes: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);
  useEffect(() => {
    const h = (e: Event) => { const d = (e as CustomEvent<{ ci: string; co: string; g: string }>).detail; setF((p) => ({ ...p, ci: d.ci, co: d.co, guests: d.g })); };
    window.addEventListener("prefill", h); return () => window.removeEventListener("prefill", h);
  }, []);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(f);
    if (!r.success) { const m: Record<string, string> = {}; r.error.issues.forEach((i) => { m[String(i.path[0])] = i.message; }); setErr(m); return; }
    setErr({});
    const v = r.data;
    setDone(`Hi Darshan! I'd like to check availability for The High House Homestay in Karugunda, Coorg.\n\nName: ${v.name}\nWhatsApp: ${v.phone}\nDates: ${v.ci} to ${v.co}\nGuests: ${v.guests}\nMeals: ${v.meal}${v.notes ? `\nNotes: ${v.notes}` : ""}`);
  };
  return (
    <section id="inquire" className="mx-auto max-w-4xl px-5 py-28">
      <div className="reveal text-center"><Eyebrow>Direct Group Booking</Eyebrow><h2 className="text-4xl text-forest md:text-5xl">Inquire for your dates</h2><p className="mt-4 text-muted-foreground">Book direct with Darshan for the whole villa.</p></div>
      <div className="mt-10 rounded-xl border border-border bg-card p-8 shadow-sm">
        {done ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto size-14 text-forest" />
            <h3 className="mt-4 text-3xl text-forest">Thank you, {f.name.split(" ")[0]}!</h3>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">Your inquiry is ready. Send it to Darshan on WhatsApp and he'll confirm availability for your dates personally.</p>
            <a href={waLink(done)} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground"><MessageCircle className="size-5" />Send to Darshan on WhatsApp</a>
            <button onClick={() => setDone(null)} className="mt-4 block w-full text-sm text-muted-foreground underline">Edit details</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
            <F l="Full Name" e={err["name"]}><input className="inp" value={f.name} onChange={set("name")} maxLength={100} /></F>
            <F l="WhatsApp Number" e={err["phone"]}><input className="inp" type="tel" placeholder="+91" value={f.phone} onChange={set("phone")} maxLength={16} /></F>
            <F l="Check-in Date" e={err["ci"]}><input className="inp" type="date" value={f.ci} onChange={set("ci")} /></F>
            <F l="Check-out Date" e={err["co"]}><input className="inp" type="date" value={f.co} onChange={set("co")} /></F>
            <F l="Number of Guests"><select className="inp" value={f.guests} onChange={set("guests")}>{Array.from({ length: 13 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select></F>
            <F l="Meal Preference"><select className="inp" value={f.meal} onChange={set("meal")}>{["All meals", "Coorg / Kodava specialties", "Breakfast only", "Breakfast & dinner", "Vegetarian", "Other food preferences (add in Notes)", "No meals"].map((m) => <option key={m}>{m}</option>)}</select></F>
            <div className="sm:col-span-2"><F l="Notes"><textarea className="inp min-h-28" value={f.notes} onChange={set("notes")} maxLength={1000} placeholder="Favourite dishes, dietary preferences, occasion, bonfire/BBQ request, arrival time…" /></F></div>
            <button className="rounded-xl bg-primary px-6 py-3.5 font-medium text-primary-foreground hover:opacity-90 sm:col-span-2"><Users className="mr-2 inline size-4" />Send Inquiry</button>
          </form>
        )}
      </div>
    </section>
  );
}

function F({ l, e, children }: { l: string; e?: string | undefined; children: ReactNode }) {
  return <label className="flex flex-col gap-1.5 text-sm font-medium">{l}{children}{e && <span className="text-xs text-destructive">{e}</span>}</label>;
}

function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3">
        <div><p className="font-serif text-3xl">The High House Homestay</p><p className="mt-3 text-sm text-cream/70">An exclusive whole-villa coffee estate stay for up to 13 guests.</p></div>
        <div className="text-sm text-cream/80"><p className="flex gap-2"><MapPin className="size-4 shrink-0" />Karugunda Village, Talakaveri–Bhagamandala Road, Madikeri, Kodagu, Karnataka</p>
          <p className="mt-3 flex gap-2"><Phone className="size-4" /><a href="tel:+919148289637">+91 91482 89637</a> / <a href="tel:+919448005639">+91 94480 05639</a></p></div>
        <div className="flex flex-col gap-2 text-sm"><a href={AIRBNB} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">View our Airbnb listing →</a><a href={waLink(WA_DEFAULT)} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline"><Flame className="mr-1 inline size-4" />Chat with Darshan</a></div>
      </div>
      <p className="border-t border-cream/10 py-5 text-center text-xs text-cream/50">© {new Date().getFullYear()} The High House Homestay, Coorg</p>
    </footer>
  );
}
