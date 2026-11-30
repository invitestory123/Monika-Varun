import { createFileRoute } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import hero from "@/assets/palace-hero.jpg";
import foil from "@/assets/gold-foil.jpg";
import chandelierImg from "@/assets/chandelier.png";
import coupleImg from "@/assets/couple-dance.jpg";
import floralImg from "@/assets/roses-corner.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Monika & Varun · The Grand Wedding Reception" },
      {
        name: "description",
        content:
          "Together with their families, Monika and Varun request the pleasure of your company at their Grand Wedding Reception on Wednesday, 16 December 2026, 8:00 PM.",
      },
      { property: "og:title", content: "Monika & Varun · The Grand Wedding Reception" },
      {
        property: "og:description",
        content:
          "Together with their families, Monika and Varun request the pleasure of your company at their Grand Wedding Reception on Wednesday, 16 December 2026, 8:00 PM.",
      },
      { property: "og:image", content: "/og-image.jpg" },
      { property: "og:image:alt", content: "Monika & Varun Wedding Reception" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Monika & Varun · The Grand Wedding Reception" },
      {
        name: "twitter:description",
        content: "Wednesday, 16 December 2026 · 8:00 PM · The Grand Wedding Reception.",
      },
      { name: "twitter:image", content: "/og-image.jpg" },
    ],
  }),
  component: Invite,
});

const WEDDING = new Date("2026-12-16T20:00:00+05:30").getTime();
const MAPS =
  "https://maps.google.com/maps/place//data=!4m2!3m1!1s0x390d032ab66acb0f:0x4606db7eb25795b8?entry=s&sa=X&ved=2ahUKEwiQofe3zqqYAxWfcmwGHYn6DUEQ4kB6BAgZEAA&hl=en";
const CAL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Varun+%26+Monika+Wedding+Reception&dates=20261216T143000Z/20261216T183000Z&details=The+Grand+Wedding+Reception+celebrating+Varun+and+Monika&location=https%3A%2F%2Fmaps.google.com%2Fmaps%2Fplace%2F%2Fdata%3D%214m2%213m1%211s0x390d032ab66acb0f%3A0x4606db7eb25795b8";

/* ---------------- quiet ornament ---------------- */

function Floral({ className, flip = "" }: { className?: string; flip?: string }) {
  return (
    <img
      src={floralImg}
      alt=""
      aria-hidden
      width={1024}
      height={1024}
      loading="lazy"
      decoding="async"
      className={`pointer-events-none select-none ${className ?? ""}`}
      style={{
        transform: flip,
        objectFit: "contain",
        objectPosition: "left top",
        filter: "saturate(0.8) brightness(0.85) drop-shadow(0 10px 20px rgba(0,0,0,.45))",
      }}
    />
  );
}

function Chandelier({ className = "" }: { className?: string }) {
  return (
    <img
      src={chandelierImg}
      alt=""
      aria-hidden
      width={1024}
      height={1024}
      loading="lazy"
      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${className}`}
      style={{
        filter:
          "sepia(.25) saturate(.8) drop-shadow(0 0 28px color-mix(in oklab, var(--gold) 45%, transparent))",
      }}
    />
  );
}

/** Hairline rule with a tiny lozenge — the only flourish used. */
function Rule({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`draw-rule flex items-center justify-center gap-3 text-gold ${className}`}
    >
      <span className="h-[0.5px] w-14 bg-gradient-to-r from-transparent to-gold/70" />
      <span className="h-1.5 w-1.5 rotate-45 border-[0.5px] border-gold" />
      <span className="h-[0.5px] w-14 bg-gradient-to-l from-transparent to-gold/70" />
    </div>
  );
}

/** Embossed hairline frame with notched corners. */
function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`premium-card relative ${className}`}>
      <span aria-hidden className="draw-frame pointer-events-none absolute inset-0 hairline" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[5px] border-[0.5px] border-gold/20"
      />
      {[
        "left-0 top-0",
        "right-0 top-0 rotate-90",
        "right-0 bottom-0 rotate-180",
        "left-0 bottom-0 -rotate-90",
      ].map((p) => (
        <span
          key={p}
          aria-hidden
          className={`pointer-events-none absolute h-3 w-3 border-l-[0.5px] border-t-[0.5px] border-gold ${p}`}
          style={{ margin: -3 }}
        />
      ))}
      {children}
    </div>
  );
}

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <>
      <p data-reveal className="smallcaps text-gold/80">
        {kicker}
      </p>
      <h3
        data-reveal
        className="mt-4 font-display text-5xl font-light italic foil-text sm:text-6xl"
      >
        {title}
      </h3>
      <div data-reveal>
        <Rule className="mt-6" />
      </div>
    </>
  );
}

/* ---------------- countdown ---------------- */

function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const d = Math.max(0, WEDDING - (now ?? WEDDING));
  const parts = [
    ["Days", Math.floor(d / 864e5)],
    ["Hours", Math.floor(d / 36e5) % 24],
    ["Minutes", Math.floor(d / 6e4) % 60],
    ["Seconds", Math.floor(d / 1e3) % 60],
  ] as const;
  return (
    <Frame className="glass px-2 py-8 sm:px-6">
      <div className="grid grid-cols-4">
        {parts.map(([l, v], i) => (
          <div
            key={l}
            className={`flex flex-col items-center ${i ? "border-l-[0.5px] border-gold/30" : ""}`}
          >
            <span className="inline-flex h-[1em] items-center overflow-hidden font-display text-5xl font-light tabular-nums text-gold-soft sm:text-7xl">
              <span key={now === null ? l : v} className="count-roll block">
                {now === null ? "––" : String(v).padStart(2, "0")}
              </span>
            </span>
            <span className="mt-3 h-[0.5px] w-6 bg-gold/60" />
            <span className="smallcaps mt-3 !text-[0.58rem] !tracking-[0.32em] text-gold/80 sm:!text-[0.68rem]">
              {l}
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ---------------- scratch-to-reveal keepsake ---------------- */

const HEART =
  "M0.5,0.94 C0.2,0.72 0.03,0.53 0.03,0.31 C0.03,0.14 0.16,0.04 0.3,0.04 C0.4,0.04 0.46,0.1 0.5,0.18 C0.54,0.1 0.6,0.04 0.7,0.04 C0.84,0.04 0.97,0.14 0.97,0.31 C0.97,0.53 0.8,0.72 0.5,0.94 Z";
const SCRATCH_BURST = [
  [-88, -54],
  [-34, -96],
  [35, -94],
  [90, -48],
  [94, 34],
  [38, 92],
  [-42, 90],
  [-96, 30],
] as const;

function ScratchHeart() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d", { willReadFrequently: true });
    if (!c || !ctx) return;
    let cancelled = false;
    const paint = async () => {
      const img = new Image();
      img.src = foil;
      await Promise.all([
        img.decode().catch(() => {}),
        document.fonts?.load("48px 'Pinyon Script'").catch(() => {}),
      ]);
      if (cancelled) return;
      const W = (c.width = c.offsetWidth * 2);
      const H = (c.height = c.offsetHeight * 2);
      ctx.drawImage(img, 0, 0, W, H);
      // mute the foil to antique champagne
      ctx.globalCompositeOperation = "saturation";
      ctx.fillStyle = "hsl(40, 38%, 50%)";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "multiply";
      ctx.fillStyle = "#e6cf9f";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "soft-light";
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#f3e5c8");
      g.addColorStop(0.5, "#9e7b3b");
      g.addColorStop(1, "#f3e5c8");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
      // debossed hairline heart
      ctx.save();
      ctx.translate(W * 0.1, H * 0.1);
      ctx.scale(W * 0.8, H * 0.8);
      ctx.lineWidth = 1.5 / W;
      ctx.strokeStyle = "rgba(60,30,8,.45)";
      ctx.stroke(new Path2D(HEART));
      ctx.restore();
      ctx.fillStyle = "rgba(58,8,14,.82)";
      ctx.textAlign = "center";
      ctx.font = `${W * 0.1}px 'Pinyon Script', cursive`;
      ctx.fillText("Gently scratch", W / 2, H * 0.43);
      ctx.fillText("to reveal", W / 2, H * 0.55);
      ctx.font = `500 ${W * 0.028}px 'Cormorant Garamond', serif`;
      ctx.letterSpacing = `${W * 0.012}px`;
      ctx.fillText("THE DATE", W / 2, H * 0.65);
    };
    paint();

    let last: { x: number; y: number } | null = null;
    let moves = 0;
    const pt = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * c.width,
        y: ((e.clientY - r.top) / r.height) * c.height,
      };
    };
    const stroke = (e: PointerEvent) => {
      if (!last) return;
      const p = pt(e);
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = c.width * 0.13;
      ctx.shadowColor = "black";
      ctx.shadowBlur = c.width * 0.03;
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      last = p;
      if (++moves % 10 === 0) {
        const data = ctx.getImageData(0, 0, c.width, c.height).data;
        let clear = 0;
        for (let i = 3; i < data.length; i += 80) if (data[i]! < 40) clear++;
        if (clear / (data.length / 80) > 0.42) setDone(true);
      }
    };
    const down = (e: PointerEvent) => {
      c.setPointerCapture(e.pointerId);
      last = pt(e);
      last.x += 0.1;
      stroke(e);
    };
    const up = () => {
      last = null;
    };
    c.addEventListener("pointerdown", down);
    c.addEventListener("pointermove", stroke);
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", up);
    return () => {
      cancelled = true;
      c.removeEventListener("pointerdown", down);
      c.removeEventListener("pointermove", stroke);
      c.removeEventListener("pointerup", up);
      c.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div
      className={`relative aspect-square ${done ? "scratch-complete" : ""}`}
      style={{
        filter:
          "drop-shadow(0 24px 30px rgba(0,0,0,.55)) drop-shadow(0 0 40px color-mix(in oklab, var(--gold) 22%, transparent))",
      }}
    >
      <svg width="0" height="0" className="absolute">
        <clipPath id="heart-clip" clipPathUnits="objectBoundingBox">
          <path d={HEART} />
        </clipPath>
      </svg>
      <span aria-hidden className="scratch-halo absolute inset-[8%] rounded-full" />
      <div aria-hidden className="scratch-burst absolute inset-1/2 z-20">
        {done &&
          SCRATCH_BURST.map(([x, y], i) => (
            <span
              key={i}
              className="scratch-fragment"
              style={
                {
                  "--burst-x": `${x}px`,
                  "--burst-y": `${y}px`,
                  "--burst-delay": `${i * 45}ms`,
                } as CSSProperties
              }
            />
          ))}
      </div>
      <div className="absolute inset-0 foil-fill" style={{ clipPath: "url(#heart-clip)" }}>
        <div
          className="absolute inset-[3.5%] flex flex-col items-center justify-center bg-wine-deep text-center"
          style={{ clipPath: "url(#heart-clip)" }}
        >
          <div className="absolute inset-0 vignette" />
          <div
            className={`relative -mt-[6%] transition-all duration-[1400ms] ${done ? "translate-y-0 opacity-100" : "translate-y-2 opacity-90"}`}
          >
            <p className="smallcaps !text-[0.58rem] text-gold/80">Wednesday</p>
            <p className="mt-1 font-display text-7xl font-light leading-none foil-text sm:text-8xl">
              16
            </p>
            <p className="font-display text-2xl italic text-gold-soft">December</p>
            <p className="smallcaps mt-2 !text-[0.6rem] text-gold/70">8:00 PM · 2026</p>
          </div>
        </div>
        <canvas
          ref={canvas}
          aria-label="Gently scratch the gold heart to reveal the date"
          className={`absolute inset-0 h-full w-full cursor-grab touch-none transition-opacity duration-1000 active:cursor-grabbing ${done ? "pointer-events-none opacity-0" : ""}`}
        />
      </div>
      <p className="sr-only" aria-live="polite">
        {done ? "The wedding date is revealed." : ""}
      </p>
    </div>
  );
}

/* ---------------- drifting gold flecks ---------------- */

const FLECKS = Array.from({ length: 9 }, (_, i) => ({
  left: (i * 11.3 + 4) % 100,
  size: 4 + (i % 3) * 2,
  delay: (i % 6) * 2,
  dur: 16 + (i % 4) * 5,
  drift: (i % 2 === 0 ? 1 : -1) * (30 + (i % 3) * 20),
}));

function Flecks() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    (async () => {
      const { gsap } = await import("gsap");
      if (cancelled || !ref.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".fleck").forEach((el, i) => {
          const p = FLECKS[i];
          if (!p) return;
          gsap.to(el, {
            y: () => window.innerHeight + 120,
            x: p.drift,
            rotation: 180,
            duration: p.dur,
            ease: "none",
            repeat: -1,
            delay: p.delay,
          });
        });
      }, ref);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);
  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {FLECKS.map((p, i) => (
        <span
          key={i}
          className="fleck absolute -top-10 block rotate-45 bg-gold"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            opacity: 0.35,
            boxShadow: "0 0 8px var(--gold)",
          }}
        />
      ))}
    </div>
  );
}

/* ---------------- interactive in-page RSVP ---------------- */

function RsvpCard() {
  const [attending, setAttending] = useState<boolean | null>(null);
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("2");
  const [wishes, setWishes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("varun_monika_rsvp");
      if (saved) {
        const data = JSON.parse(saved);
        if (typeof data.attending === "boolean") {
          setAttending(data.attending);
          setName(data.name || "");
          setGuests(data.guests || "2");
          setWishes(data.wishes || "");
          setSubmitted(true);
        }
      }
    } catch {}
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (attending === null || !name.trim()) return;
    const payload = {
      attending,
      name: name.trim(),
      guests,
      wishes: wishes.trim(),
      timestamp: new Date().toISOString(),
    };
    try {
      localStorage.setItem("varun_monika_rsvp", JSON.stringify(payload));
    } catch {}
    setSubmitted(true);
  };

  const whatsappMsg = attending
    ? encodeURIComponent(
        `Hi Varun & Monika! ${name || "A guest"} will joyfully attend your Wedding Reception on 16th Dec! (${guests} guest${guests === "1" ? "" : "s"})${wishes ? ` Wishes: "${wishes}"` : ""}`,
      )
    : encodeURIComponent(
        `Hi Varun & Monika! Warm wishes from ${name || "a guest"}. Regretfully we will not be able to attend your Wedding Reception on 16th Dec, but sending you both our heartfelt congratulations!`,
      );

  return (
    <div className="w-full max-w-md mx-auto">
      {submitted ? (
        <Frame className="glass px-6 py-8 text-center sm:px-8">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-2xl text-gold">
            {attending ? "✓" : "♡"}
          </span>
          <h4 className="mt-4 font-display text-3xl font-light italic text-gold-soft">
            {attending ? "Joyfully Received!" : "Warmly Received"}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-gold-soft/85">
            {attending ? (
              <>
                Thank you, <strong className="text-gold font-normal">{name}</strong>! Varun & Monika look forward to celebrating their special evening with you on <strong>16th December 2026</strong>.
              </>
            ) : (
              <>
                Thank you for letting us know, <strong className="text-gold font-normal">{name}</strong>. You will be warmly remembered and missed!
              </>
            )}
          </p>

          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href={`https://wa.me/?text=${whatsappMsg}`}
              target="_blank"
              rel="noreferrer"
              className="premium-action smallcaps inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/15 px-6 py-2.5 !text-[0.7rem] text-gold-soft transition-all hover:bg-gold/25"
            >
              <span>Share via WhatsApp</span>
              <span aria-hidden>→</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="smallcaps inline-flex items-center gap-2 rounded-full border border-gold/30 bg-background/40 px-5 py-2.5 !text-[0.65rem] text-gold/75 hover:border-gold hover:text-gold cursor-pointer"
            >
              Change Response
            </button>
          </div>
        </Frame>
      ) : (
        <Frame className="glass px-6 py-8 text-left sm:px-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <p className="smallcaps text-gold/80 !text-[0.65rem] mb-2.5 text-center">
                Will you be attending?
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAttending(true)}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-center transition-all cursor-pointer ${
                    attending === true
                      ? "border-gold bg-gold/25 text-gold-soft shadow-[0_0_15px_rgba(230,207,159,0.25)]"
                      : "border-gold/30 bg-background/40 text-gold/70 hover:border-gold/60 hover:text-gold"
                  }`}
                >
                  <span className="font-display text-lg text-emerald-400">✓</span>
                  <span className="smallcaps !text-[0.68rem]">Yes, Attending</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAttending(false)}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-center transition-all cursor-pointer ${
                    attending === false
                      ? "border-gold bg-gold/25 text-gold-soft shadow-[0_0_15px_rgba(230,207,159,0.25)]"
                      : "border-gold/30 bg-background/40 text-gold/70 hover:border-gold/60 hover:text-gold"
                  }`}
                >
                  <span className="font-display text-lg text-rose-300">✕</span>
                  <span className="smallcaps !text-[0.68rem]">Cannot Attend</span>
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="rsvp-name" className="smallcaps block text-gold/80 !text-[0.62rem] mb-1">
                Your Name / Family Name
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Sharma & Family"
                className="w-full rounded-lg border border-gold/30 bg-background/60 px-3.5 py-2 text-sm text-gold-soft placeholder-gold/30 outline-none transition-colors focus:border-gold"
              />
            </div>

            {attending === true && (
              <div>
                <label htmlFor="rsvp-guests" className="smallcaps block text-gold/80 !text-[0.62rem] mb-1">
                  Number of Guests
                </label>
                <select
                  id="rsvp-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-lg border border-gold/30 bg-background/90 px-3.5 py-2 text-sm text-gold-soft outline-none transition-colors focus:border-gold"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5+">5+ Guests (Family)</option>
                </select>
              </div>
            )}

            <div>
              <label htmlFor="rsvp-wishes" className="smallcaps block text-gold/80 !text-[0.62rem] mb-1">
                Warm Wishes (Optional)
              </label>
              <input
                id="rsvp-wishes"
                type="text"
                value={wishes}
                onChange={(e) => setWishes(e.target.value)}
                placeholder="Blessings & wishes for Varun & Monika..."
                className="w-full rounded-lg border border-gold/30 bg-background/60 px-3.5 py-2 text-sm text-gold-soft placeholder-gold/30 outline-none transition-colors focus:border-gold"
              />
            </div>

            <button
              type="submit"
              disabled={attending === null || !name.trim()}
              className="premium-action foil-fill smallcaps mt-3 w-full rounded-full py-3.5 !text-[0.72rem] text-primary font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Confirm RSVP
            </button>
          </form>
        </Frame>
      )}
    </div>
  );
}

/* ---------------- page ---------------- */

function Invite() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fading, setFading] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);
  const openingVideo = useRef<HTMLVideoElement>(null);
  const openingMusic = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) return;
        gsap.to("[data-scroll-progress]", {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 30,
            opacity: 0,
            filter: "blur(4px)",
            duration: 1.3,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = Number(el.dataset["parallax"]) || 8;
          gsap.fromTo(
            el,
            { yPercent: -amt },
            {
              yPercent: amt,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("section") ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>(".foil-text:not([data-hero-name])").forEach((el) => {
          gsap.fromTo(
            el,
            { backgroundPosition: "0% 50%" },
            {
              backgroundPosition: "220% 50%",
              duration: 1.45,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>(".draw-rule, .draw-frame").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0 50% 0 50%)", opacity: 0.25 },
            {
              clipPath: "inset(0 0% 0 0%)",
              opacity: 1,
              duration: 0.9,
              ease: "power2.out",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top 90%", once: true },
            },
          );
        });
      });
      ScrollTrigger.refresh();
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const markOpeningTap = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setRipple({ x: event.clientX - rect.left, y: event.clientY - rect.top, id: Date.now() });
  };

  const playOpening = async () => {
    if (open || busy) return;
    const video = openingVideo.current;
    if (!video) return;
    const music = openingMusic.current;
    setBusy(true);
    setFading(false);
    video.currentTime = 0;
    if (music) {
      music.currentTime = 0;
      void music.play().catch(() => setMusicPlaying(false));
    }
    try {
      await video.play();
    } catch {
      music?.pause();
      setBusy(false);
    }
  };

  const toggleMusic = async () => {
    const music = openingMusic.current;
    if (!music) return;
    if (music.paused) {
      await music.play().catch(() => setMusicPlaying(false));
    } else {
      music.pause();
    }
  };

  const updateOpening = () => {
    const video = openingVideo.current;
    if (!video || !Number.isFinite(video.duration)) return;
    if (video.duration - video.currentTime <= 1.05) setFading(true);
  };

  const finishOpening = () => {
    setOpen(true);
    setBusy(false);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Flecks />
      <audio
        ref={openingMusic}
        src="/media/kaafi-hai-na-40s.mp3"
        preload="auto"
        loop
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
      />
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={musicPlaying ? "Pause background music" : "Play background music"}
        aria-pressed={musicPlaying}
        className={`music-control ${fading || open ? "is-visible" : ""} ${musicPlaying ? "is-playing" : ""}`}
      >
        <span aria-hidden className="music-control-ring" />
        <span aria-hidden className="music-control-note">
          ♫
        </span>
        <span className="sr-only">{musicPlaying ? "Pause music" : "Play music"}</span>
      </button>
      <div aria-hidden className="scroll-ornament">
        <span className="scroll-ornament-cap scroll-ornament-cap-top" />
        <span className="scroll-ornament-track">
          <span data-scroll-progress className="scroll-progress" />
        </span>
        <span className="scroll-ornament-cap scroll-ornament-cap-bottom" />
      </div>

      {/* ---------- Curtain opening ---------- */}
      <div
        className={`fixed inset-0 z-50 overflow-hidden bg-[#1b0308] transition-opacity duration-1000 ease-out ${fading || open ? "opacity-0" : "opacity-100"} ${open ? "invisible pointer-events-none" : ""}`}
      >
        <img
          src="/media/curtain-opening-poster.webp"
          alt="Closed burgundy velvet curtains with a Tap to Reveal invitation"
          className="absolute inset-0 h-full w-full object-contain"
        />
        <video
          ref={openingVideo}
          src="/media/curtain-opening-h3-max.mp4"
          poster="/media/curtain-opening-poster.webp"
          preload="auto"
          playsInline
          muted
          aria-hidden
          onTimeUpdate={updateOpening}
          onEnded={finishOpening}
          className="absolute inset-0 h-full w-full object-contain"
        />
        {ripple && (
          <span
            key={ripple.id}
            aria-hidden
            className="opening-ripple"
            style={{ left: ripple.x, top: ripple.y }}
          />
        )}
        {!busy && !open && (
          <button
            type="button"
            onPointerDown={markOpeningTap}
            onClick={playOpening}
            aria-label="Reveal the wedding invitation"
            className="absolute inset-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
          />
        )}
      </div>

      {/* ---------- Hero ---------- */}
      <section className="grain relative flex h-dvh min-h-[34rem] flex-col items-center overflow-hidden text-center">
        <img
          src={hero}
          alt="Palace at golden hour framed by velvet drapes"
          width={1536}
          height={1024}
          data-parallax="8"
          className="absolute inset-0 h-full w-full scale-110 object-cover"
          style={{ filter: "saturate(.7) brightness(.62) sepia(.15)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/20 to-background" />
        <div className="absolute inset-0 vignette" />
        <div
          data-hero-bloom
          aria-hidden
          className={`chandelier-glow pointer-events-none absolute inset-0 z-[5] ${fading || open ? "is-lit" : ""}`}
        />
        <Chandelier
          className={`-top-8 z-10 w-32 sm:w-44 ${fading || open ? "chandelier-illuminate" : ""}`}
        />
        <Floral className="absolute left-0 top-0 z-20 h-32 w-32 sm:h-48 sm:w-48" />
        <Floral
          flip="scale(-1,-1)"
          className="absolute bottom-0 right-0 z-20 h-36 w-36 sm:h-56 sm:w-56"
        />
        <div className="relative z-10 shrink-0 px-6 pt-28 sm:pt-32">
          <p data-hero-kicker className="smallcaps text-gold/85">
            Together with their families
          </p>
          <h2
            data-hero-name
            className={`mt-4 font-display text-6xl font-light italic leading-none foil-text sm:text-8xl ${fading || open ? "hero-gold-sweep" : ""}`}
          >
            Varun <span className="font-script not-italic text-5xl sm:text-7xl">&</span> Monika
          </h2>
          <p data-hero-kicker className="mt-4 font-display text-lg italic text-gold-soft/85">
            request the pleasure of your company at their Grand Wedding Reception
          </p>
        </div>
        <div data-hero-couple data-parallax="-5" className="relative z-10 min-h-0 w-full flex-1">
          <img
            src={coupleImg}
            alt="Varun in tuxedo and Monika in royal evening gown"
            width={1024}
            height={1408}
            className="absolute inset-0 h-full w-full object-contain object-bottom"
            style={{ filter: "saturate(.95) drop-shadow(0 20px 40px rgba(0,0,0,.6))" }}
          />
        </div>
        <div className="relative z-10 shrink-0 px-6 pb-8">
          <div data-hero-meta>
            <Rule />
          </div>
          <p
            data-hero-meta
            className="mt-4 font-display text-2xl font-light tracking-[0.4em] text-gold-soft sm:text-4xl"
          >
            16 · XII · 2026 · 8:00 PM
          </p>
          <p data-hero-meta className="smallcaps mt-2 text-gold/70">
            The Grand Wedding Reception
          </p>
          <div
            data-hero-meta
            className="mt-4 flex flex-col items-center gap-1.5 animate-bounce opacity-85"
          >
            <span className="smallcaps !text-[0.62rem] !tracking-[0.35em] text-gold font-medium">
              Scroll Down
            </span>
            <span className="text-gold text-base leading-none">↓</span>
          </div>
        </div>
      </section>

      {/* ---------- The Couple ---------- */}
      <section className="grain relative overflow-hidden px-6 py-28 text-center">
        <div className="absolute inset-0 vignette" />
        <div className="relative mx-auto max-w-5xl">
          <Heading kicker="The Couple" title="Two hearts, one celebration" />
          <p
            data-reveal
            className="mx-auto mt-6 max-w-md font-display text-lg italic text-gold-soft/75"
          >
            A union of timeless grace, effortless warmth, and a lifetime of shared laughter.
          </p>
          <div className="mt-16 grid items-center gap-10 md:grid-cols-[1fr_auto_1fr]">
            {[
              {
                r: "The Groom",
                n: "Varun",
                img: "/photos/varun-tux.jpg",
                l1: "A charming and handsome presence, known for his irresistible laughter and endless conversations,",
                l2: "with humour and warmth that makes even ordinary moments unforgettable.",
              },
              null,
              {
                r: "The Bride",
                n: "Monika",
                img: "/photos/monika-portrait.jpg",
                l1: "An enchanting smile, timeless beauty, and a grace that needs no introduction;",
                l2: "beneath it all lies a heart filled with kindness, patience, and unconditional care.",
              },
            ].map((c, i) =>
              c ? (
                <div key={i} data-reveal>
                  <Frame className="glass px-8 py-10 text-center sm:text-left">
                    <div className="mx-auto mb-6 flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border border-gold/40 shadow-xl ring-2 ring-gold/20 sm:mx-0">
                      <img
                        src={c.img}
                        alt={c.n}
                        className="h-full w-full object-cover object-top"
                        style={{ filter: "saturate(.95) contrast(1.05)" }}
                      />
                    </div>
                    <p className="smallcaps text-gold/75">
                      {i === 0 ? "I" : "II"} — {c.r}
                    </p>
                    <h4 className="mt-4 font-display text-4xl font-light text-gold-soft">{c.n}</h4>
                    <span className="mt-4 block h-[0.5px] w-10 bg-gold/60" />
                    <div className="mt-5 space-y-2 font-display text-base italic leading-relaxed text-gold-soft/85">
                      <p>{c.l1}</p>
                      <p>{c.l2}</p>
                    </div>
                  </Frame>
                </div>
              ) : (
                <span key={i} className="font-script text-6xl text-gold/80">
                  &
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ---------- Save the date ---------- */}
      <section className="grain relative overflow-hidden bg-wine-deep px-6 py-28 text-center">
        <div className="absolute inset-0 vignette" />
        <Floral
          flip="scaleY(-1)"
          className="absolute bottom-0 left-0 h-40 w-40 opacity-80 sm:h-56 sm:w-56"
        />
        <div className="relative">
          <Heading kicker="A keepsake for you" title="Save the Date" />
          <div data-reveal className="mx-auto mt-12 w-72 sm:w-80">
            <ScratchHeart />
          </div>
          <p data-reveal className="mt-8 font-display text-base italic text-gold-soft/60">
            Use your fingertip, as you would with gold leaf.
          </p>
        </div>
      </section>

      {/* ---------- Countdown ---------- */}
      <section className="grain relative overflow-hidden pt-28 text-center">
        <div className="absolute inset-0 vignette" />
        <Chandelier className="-top-6 w-28 opacity-90" />
        <div className="relative px-6 pt-10">
          <Heading kicker="Until forever" title="The Countdown Begins" />
          <div data-reveal className="mx-auto mt-12 max-w-2xl">
            <Countdown />
          </div>
        </div>
        <div className="relative mt-16 h-72 sm:h-[26rem]">
          <img
            src={hero}
            alt="Palace glowing at dusk over a reflecting pool"
            width={1536}
            height={1024}
            loading="lazy"
            data-parallax="6"
            className="absolute inset-0 h-full w-full object-cover object-[50%_62%]"
            style={{ filter: "saturate(.65) brightness(.6) sepia(.2)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>
      </section>

      {/* ---------- Events ---------- */}
      <section className="grain relative overflow-hidden px-6 py-28 text-center">
        <div className="absolute inset-0 vignette" />
        <Floral
          flip="scaleX(-1)"
          className="absolute right-0 top-0 h-36 w-36 opacity-80 sm:h-52 sm:w-52"
        />
        <div className="relative mx-auto max-w-xl">
          <Heading kicker="The Programme" title="Reception Programme" />
          <div className="mt-14 space-y-6">
            {[
              {
                n: "I",
                t: "Arrival & Welcome",
                d: "Wednesday, 16 December 2026",
                s: "8:00 PM · Welcoming guests to the royal evening",
              },
              {
                n: "II",
                t: "The First Dance & Toast",
                d: "Wednesday, 16 December 2026",
                s: "8:45 PM · Couple's First Dance, Royal Toast & Music",
              },
              {
                n: "III",
                t: "Dinner & Banquet",
                d: "Wednesday, 16 December 2026",
                s: "9:15 PM onwards · Royal reception dinner & celebration",
              },
              {
                n: "IV",
                t: "The Venue",
                d: "Wednesday, 16 December 2026",
                s: "Tap Directions below for exact Google Maps navigation",
              },
            ].map((e) => (
              <div key={e.t} data-reveal>
                <Frame className="glass flex items-center gap-6 px-6 py-7 text-left sm:px-8">
                  <span className="w-12 shrink-0 border-r-[0.5px] border-gold/40 pr-4 text-center font-display text-2xl font-light italic text-gold">
                    {e.n}
                  </span>
                  <div>
                    <p className="font-display text-3xl font-light italic text-gold-soft">{e.t}</p>
                    <p className="smallcaps mt-2 !text-[0.6rem] !tracking-[0.3em] text-gold/85">
                      {e.d}
                    </p>
                    <p className="mt-1 text-sm text-gold-soft/65">{e.s}</p>
                  </div>
                </Frame>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- RSVP ---------- */}
      <section className="grain relative overflow-hidden text-center">
        <img
          src={hero}
          alt=""
          aria-hidden
          width={1536}
          height={1024}
          loading="lazy"
          data-parallax="8"
          className="absolute inset-0 h-full w-full scale-110 object-cover"
          style={{ filter: "saturate(.65) brightness(.55) sepia(.2)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background/80" />
        <div className="absolute inset-0 vignette" />
        <Chandelier className="-top-6 w-28" />
        <Floral
          flip="scale(-1,-1)"
          className="absolute bottom-0 right-0 h-40 w-40 opacity-85 sm:h-56 sm:w-56"
        />
        <div className="relative flex min-h-[44rem] flex-col items-center px-6 pt-36 pb-20">
          <p data-reveal className="smallcaps text-gold/80">
            Kindly respond
          </p>
          <h3
            data-reveal
            className="mt-4 font-display text-5xl font-light italic leading-tight foil-text sm:text-6xl"
          >
            Will you join
            <br />
            our celebration?
          </h3>
          <div data-reveal>
            <Rule className="my-6" />
          </div>

          <div data-reveal className="w-full">
            <RsvpCard />
          </div>

          <div data-reveal className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={MAPS}
              target="_blank"
              rel="noreferrer"
              className="premium-action smallcaps inline-flex items-center gap-3 rounded-full border-[0.5px] border-gold/60 bg-background/40 px-7 py-3 text-gold-soft backdrop-blur transition-colors duration-500 hover:border-gold hover:bg-background/60"
            >
              Directions{" "}
              <span aria-hidden className="font-display text-base normal-case tracking-normal">
                →
              </span>
            </a>
            <a
              href={CAL}
              target="_blank"
              rel="noreferrer"
              className="premium-link smallcaps text-gold/70 transition-colors hover:text-gold px-4 py-3"
            >
              Add to calendar
            </a>
          </div>

          <p data-reveal className="mt-14 font-script text-4xl text-gold/80">
            With love, Varun & Monika
          </p>
        </div>
      </section>
    </main>
  );
}
