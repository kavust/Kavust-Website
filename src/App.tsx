import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  X,
  Plus,
  Instagram,
  Linkedin,
  Facebook,
} from "lucide-react";
import WineAtlas, { loadD3 } from "./sections/WineAtlas";
import type { Language } from "./i18n";
import "@fontsource/bodoni-moda/400.css";

import "@fontsource-variable/manrope";
import "@fontsource/bodoni-moda/400-italic.css";
import "./edition.css";

const eventPath = "/events/backblaze-executive-event";
const email = "kavustyeap@gmail.com";
const pour = "/images/experience-wine-service.jpg";
const room = "/images/experience-restaurant-interior.jpg";
const gallery = [
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczMwJkpEKBdWBC-NHWMgp-4X6zry2JbnnwcObFxumJCt1vqnGEjwm_HPiqY749AN5b1kJD2cksNQzqPToheMZxpBIfMu8iOn0visl08PlflmYt45xGVi=w900-h1350-no",
    span: "lg:col-span-4",
    alt: "İbrahim Kavüşt at the Backblaze private event",
  },
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczPkbrlSqNr2chXbAW6eDP5pItwPT_MTRWpihYDeZR4E46441nb_dWAGp1C1cV0_scuJSOmusSQv__OiwNIeDrCuywCaX8g6KtsKmYi7Xg6tz1aOacYN=w1200-h800-no",
    span: "lg:col-span-4",
    alt: "İbrahim Kavüşt presenting during the private dinner",
  },
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczOF8LX_x87tt8GHyvB5_27_PzsW_75TsHSKW14puUVLs2kTKaI8eEmWkB8X0L1e2hz57vkmAclXt1O0-qcinclD-rtu0rNGtQCTmFlAha93Iv3iaw9v=w1200-h800-no",
    span: "lg:col-span-4",
    alt: "İbrahim Kavüşt speaking to dinner guests",
  },
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczMM-dYFE8zo2zixTTXVBSJ3kfQQ66Vkbzb-aYWuVRKP4g3n0WRcnP3Zg6kMiBQsQwp7PyUY8X4ILxt-1PSStnDOaenFgFK8aJBM7Iwkn2uZIQS-6t_x=w1200-h800-no",
    span: "lg:col-span-7",
    alt: "Dinner room during the wine presentation",
  },
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczOS51S3jw_bgtpo3BIXDOeGO-OdiH4vtdx155yOQflLC2ZelUEBjb0IpPLqmxree-L9zd2kT6s_4UslwVnJPSMxqcNTZT6-7ogh5rLEimmlz_1UlIxr=w1200-h800-no",
    span: "lg:col-span-5",
    alt: "Long table private executive dinner in San Francisco",
  },
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczOM8Hsp-bmJkAitIez6dvf-V_4kIMU1lJ0kq7alZsxqtEVOMcxRVtnlfap8LrXkfVFf7XXEGCgbB5wdvp0gi3X6dR9WPISqg8NnsODvPjrU7gAn3hja=w1200-h800-no",
    span: "lg:col-span-7",
    alt: "Private dinner table during the Backblaze executive event",
  },
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczPITVQQBMhFTeGxnR1_07s3T_NNhiDNzTkutPux-rWoztReEwVOBe4v4EnICmQEshuU8-2wUxOKZSipD7O2-Ba-Vi4wWuF8UghilIaHWkWWqgu6ibGn=w1200-h800-no",
    span: "lg:col-span-5",
    alt: "Printed tasting menu on a place setting",
  },
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczOQ5FrA7TgfYc641kb7vAd9EQkCMFh7Lwmcg4S4Zi7BEfawwQnAyjbgQ1g4GNRyc5NWpHKz3sfhS5BLttPgIGhVW4wvm5sdsIPEdHyXu3q70fARQiU1=w800-h1200-no",
    span: "lg:col-span-4",
    alt: "Passed appetizers prepared for the event",
  },
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczOj20JDqZsuRXgN6M93MUAuAPRF5yB8s7gdIUmGZQbQEu2rwPxUZWwytd3UEpfhJzyJZ8y2ja3C258MbVKKIP6FVC_PGRfptfaj761RaPxLVhFC7AiV=w1200-h800-no",
    span: "lg:col-span-4",
    alt: "Food pairing detail served at the event",
  },
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczPvUMtJrwE1bKaX0KuBkskqGDj4S7aQwyOiEGad9H5ZRvuevodE9uWrUvtGcFxsRKXGa8q-_JdXbY4TkjK3LKISmTtmUntbQHFGOHArOP4ammvvUHXY=w1200-h800-no",
    span: "lg:col-span-4",
    alt: "Austin Hope Cabernet Sauvignon bottle",
  },
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczN1bhkx9wnc56YiiS6VNRrfiWx3wtgoU_z7D1mAjhdifs97iLuOpZFzVmp0BvN_pv3hCoB4t-D8hd_O9GHR0tuzwPqgdcvbKIEmZgF_kHs-WTdU0BvK=w1200-h800-no",
    span: "lg:col-span-6",
    alt: "Guests gathering before dinner in San Francisco",
  },
  {
    file: "https://lh3.googleusercontent.com/pw/AP1GczODiB0DrDY5GIpQwvBr_Obw_eTxQgu2o_UF8IVjdXJTxThlBYtjonCbBmMaM8y9V8h056RGhHSWcZcQtfW9klv0O6Bvi_TI0J4HuqT4Uk6YnkVupkSR=w1200-h800-no",
    span: "lg:col-span-6",
    alt: "Guests in conversation during reception",
  },
];
function Sound({ tr }: { tr: boolean }) {
  const [playing, play] = useState(false);
  const context = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!playing) return;
    const audio = context.current!;
    let beat = 0;
    const chords = [
      [45, 52, 60, 64, 71],
      [41, 48, 57, 60, 67],
      [43, 50, 59, 62, 69],
      [40, 47, 55, 59, 66],
    ];
    function phrase() {
      const chord = chords[beat++ % 4];
      chord.forEach((note, i) => {
        const osc = audio.createOscillator(),
          gain = audio.createGain(),
          start = audio.currentTime + i * 0.38;
        osc.frequency.value = 440 * 2 ** ((note - 69) / 12);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.045, start + 0.28);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 5);
        osc.connect(gain).connect(audio.destination);
        osc.start(start);
        osc.stop(start + 5.1);
      });
    }
    phrase();
    const timer = setInterval(phrase, 4000);
    return () => {
      clearInterval(timer);
      void audio.close();
    };
  }, [playing]);
  return (
    <button
      className="sound"
      aria-label={tr ? "Ortam müziği" : "Ambient music"}
      aria-pressed={playing}
      onClick={() => {
        if (!playing) context.current = new AudioContext();
        play(!playing);
      }}
    >
      {[6, 13, 20, 10, 16, 7].map((height, i) => (
        <i key={i} style={{ height, animationDelay: -i * 0.21 + "s" }} />
      ))}
    </button>
  );
}

function Header({ tr, toggle }: { tr: boolean; toggle: () => void }) {
  const menu = useRef<HTMLDialogElement>(null);
  const [solid, set] = useState(scrollY > 30);
  useEffect(() => {
    const update = () => set(scrollY > 30);
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  const links = [
    ["/#pairings", tr ? "Tadım" : "Pairings"],
    ["/#about", tr ? "Hakkımda" : "About"],
    ["/#services", tr ? "Hizmetler" : "Services"],
    ["/events", tr ? "Etkinlikler" : "Events"],
    ["/#wine-atlas", tr ? "Şarap Atlası" : "Wine Atlas"],
    ["/#contact", tr ? "İletişim" : "Contact"],
  ];
  return (
    <>
      <header className={"mast micro " + (solid ? "solid" : "")}>
        <a className="monogram" href="/#home" aria-label="İbrahim Kavüşt">
          <svg width="48" height="48" viewBox="0 0 52 52" fill="currentColor">
            <path d="M3 11H23V12H17V41H23V42H3V41H9V12H3ZM19 11H36V12H30V26L44 12H39V11H51V12H46L34 24L49 41H52V42H33V41H39L30 29V41H32V42H19V41H23V12H19Z" />
            <circle cx="13" cy="5" r="3" />
          </svg>
        </a>
        <nav>
          {links.map(([url, title]) => (
            <a href={url} key={url}>
              {title}
            </a>
          ))}
        </nav>
        <div className="actions">
          <Sound tr={tr} />
          <button onClick={toggle} aria-label={tr ? "English" : "Türkçe"}>
            <span className={tr ? "dim" : ""}>EN</span> /{" "}
            <span className={tr ? "" : "dim"}>TR</span>
          </button>
          <button
            aria-label={tr ? "Menü" : "Menu"}
            className="bars"
            onClick={() => menu.current?.showModal()}
          >
            <i />
            <i />
          </button>
        </div>
      </header>
      <dialog ref={menu} className="drawer">
        <button
          className="close"
          aria-label={tr ? "Kapat" : "Close"}
          onClick={() => menu.current?.close()}
        >
          <X />
        </button>
        {links.map(([url, title], i) => (
          <a href={url} onClick={() => menu.current?.close()} key={url}>
            <small className="micro">0{i + 1}</small>
            {title}
            <ArrowUpRight />
          </a>
        ))}
      </dialog>
    </>
  );
}

function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext("2d")!;
    let cancelled = false,
      frame = 0;
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    Promise.all([
      loadD3(),
      fetch("/wine-atlas/world.json").then((r) => r.json()),
    ])
      .then(([, world]) => {
        if (cancelled) return;
        const d3 = window.d3 as {
          geoArea: (shape: unknown) => number;
          geoOrthographic: () => Projection;
          geoPath: (
            p: Projection,
            c: CanvasRenderingContext2D,
          ) => (shape: unknown) => void;
          geoGraticule10: () => unknown;
        };
        interface Projection {
          scale: (n: number) => Projection;
          translate: (p: number[]) => Projection;
          rotate: (p: number[]) => Projection;
        }
        for (const f of world.features) {
          const polygons: number[][][][] =
            f.geometry.type === "Polygon"
              ? [f.geometry.coordinates]
              : f.geometry.coordinates;
          for (const coordinates of polygons) {
            if (d3.geoArea({ type: "Polygon", coordinates }) > 2 * Math.PI)
              coordinates.forEach((r) => r.reverse());
          }
        }
        const globe = d3.geoOrthographic().scale(420).translate([450, 450]);
        const draw = d3.geoPath(globe, ctx);
        const grid = d3.geoGraticule10();
        const regions = new Set([
          "TUR",
          "FRA",
          "ITA",
          "ESP",
          "GEO",
          "PRT",
          "ARG",
          "USA",
          "ZAF",
          "AUS",
          "NZL",
          "CHL",
          "DEU",
          "GRC",
        ]);
        let last = -100;
        const start = performance.now();
        function spin(t: number) {
          if (cancelled) return;
          if (!still) frame = requestAnimationFrame(spin);
          if (t - last < 95 || el.getBoundingClientRect().bottom < 0) return;
          last = t;
          globe.rotate([-18 + (t - start) * 0.002, -29, -14]);
          ctx.clearRect(0, 0, 900, 900);
          ctx.beginPath();
          draw({ type: "Sphere" });
          ctx.strokeStyle = "#d7af77";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.beginPath();
          draw(grid);
          ctx.strokeStyle = "#e7ba803f";
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.strokeStyle = "#eecf9399";
          for (const f of world.features) {
            ctx.beginPath();
            draw(f);
            ctx.fillStyle = regions.has(f.properties.id)
              ? "#bc815a99"
              : "#56342770";
            ctx.fill();
            ctx.stroke();
          }
        }
        spin(start);
      })
      .catch(() => {
        el.hidden = true;
      });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <canvas
      aria-hidden="true"
      className="celestial"
      width="900"
      height="900"
      ref={ref}
    />
  );
}

function Hero({ tr }: { tr: boolean }) {
  const [scene, set] = useState(0);
  const touch = useRef([0, 0]);
  const advance = (step: number) => set((i) => (i + step + 3) % 3);
  const chapters = [
    [
      tr ? "Özel Sommelier" : "Private Sommelier",
      "İbrahim",
      "Kavüşt",
      tr ? "Davet planla" : "Plan a dinner",
      "#contact",
    ],
    [
      tr ? "San Francisco • Etkinlikler" : "San Francisco • Events",
      tr ? "Özel" : "Private",
      tr ? "Davetler" : "Evenings",
      tr ? "Geceye katıl" : "Inside the dinner",
      eventPath,
    ],
    [
      tr ? "Ülkeler ve üzümler" : "Regions & varieties",
      tr ? "Şarap" : "Wine",
      tr ? "Atlası" : "Atlas",
      tr ? "Haritayı keşfet" : "Explore the map",
      "#wine-atlas",
    ],
  ];
  const [role, first, second, label, href] = chapters[scene];
  return (
    <section
      className={"cinema scene" + scene}
      id="home"
      aria-label={tr ? "Vitrin" : "Highlights"}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") advance(1);
        if (e.key === "ArrowLeft") advance(-1);
      }}
      onTouchStart={(e) =>
        (touch.current = [e.touches[0].clientX, e.touches[0].clientY])
      }
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current[0];
        if (
          Math.abs(dx) > 55 &&
          Math.abs(dx) >
            Math.abs(e.changedTouches[0].clientY - touch.current[1]) * 1.8
        )
          advance(dx < 0 ? 1 : -1);
      }}
    >
      <div className="screen" key={scene}>
        {scene === 2 ? (
          <Globe />
        ) : (
          <img
            alt=""
            src={scene === 0 ? "/images/crystal.webp" : gallery[4].file}
            onError={(e) => {
              e.currentTarget.onerror = null;
              if (!e.currentTarget.src.endsWith(room))
                e.currentTarget.src = room;
            }}
          />
        )}
      </div>
      <div className="motes" aria-hidden="true">
        {Array.from({ length: 32 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 47) % 100) + "%",
              top: ((i * 73) % 95) + "%",
              animationDuration: 9 + (i % 8) + "s",
              animationDelay: -i * 0.83 + "s",
            }}
          />
        ))}
      </div>
      <div className="titleblock" aria-live="polite">
        <div key={scene}>
          <div className="role micro">
            <span /> {role}
          </div>
          <h1>
            {first}
            <em>{second}</em>
          </h1>
          <a className="reserve micro" href={href}>
            {label}
            <ArrowUpRight size={19} strokeWidth={1.35} />
          </a>
        </div>
      </div>
      <div className="filmfoot">
        <div className="transport">
          <button
            aria-label={tr ? "Önceki" : "Previous"}
            onClick={() => advance(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label={tr ? "Sonraki" : "Next"}
            onClick={() => advance(1)}
          >
            <ArrowRight />
          </button>
          <span>0{scene + 1}</span>
          <div className="track">
            {chapters.map(([title], i) => (
              <button
                key={i}
                aria-label={title}
                aria-pressed={scene === i}
                onClick={() => set(i)}
              />
            ))}
          </div>
          <span>03</span>
        </div>
        <a href="#pairings" className="down micro">
          <ArrowDown size={16} />
          {tr ? "Keşfet" : "Scroll"}
        </a>
        <div className="location micro">
          <i /> San Francisco Bay Area
        </div>
      </div>
    </section>
  );
}
function Pairings({ tr }: { tr: boolean }) {
  const [index, choose] = useState(0);
  const courses = [
    [
      "İstiridye",
      "Oysters",
      "Chablis",
      "Bourgogne · France",
      "#f7e6a5",
      "Limon yerine bir yudum Chablis. Canlı asiditesi istiridyenin tuzlu tadını öne çıkarır.",
      "Try a sip of Chablis in place of lemon. Its bright acidity brings out the briny finish of the oyster.",
    ],
    [
      "Izgara levrek",
      "Grilled sea bass",
      "Emir",
      "Kapadokya · Türkiye",
      "#deb55e",
      "Levrek ızgaradan hafif bir is tadı alır. Emir’in narenciye notaları balığın ince dokusunu bastırmadan bu tada canlılık katar.",
      "A little smoke from the grill goes a long way with sea bass. The citrus notes in Emir lift that smoky edge without overwhelming the delicate fish.",
    ],
    [
      "Mantarlı risotto",
      "Mushroom risotto",
      "Pinot Noir",
      "Sonoma Coast · California",
      "#c73139",
      "Pinot Noir’ın orman toprağını anımsatan kokusu mantarla buluşur. Asiditesi tereyağlı pirincin ardından damağı tazeler.",
      "The earthy side of Pinot Noir echoes the mushrooms. Its acidity refreshes the palate after a spoonful of buttery rice.",
    ],
    [
      "Kuzu pirzola",
      "Lamb chops",
      "Öküzgözü",
      "Elazığ · Türkiye",
      "#8c0925",
      "Kuzu pirzolanın kızarmış kenarlarıyla Öküzgözü’nün vişne tadını birlikte dene. Şarabın asiditesi kuzunun yağını dengeler.",
      "Try the browned edge of the lamb with the sour cherry notes of Öküzgözü. The acidity balances the richness of the chop.",
    ],
    [
      "Cevizli tart",
      "Walnut tart",
      "Tawny Port",
      "Douro · Portugal",
      "#ba5d20",
      "Tawny Port’un kavrulmuş fındık ve karamel notaları tartın cevizli dolgusunu tamamlar. Küçük bir kadeh yeter.",
      "Toasted nuts and caramel in a Tawny Port pick up the roasted walnuts in the filling. A small pour is plenty.",
    ],
  ];
  const item = courses[index];
  return (
    <section id="pairings" className="flight">
      <div className="micro">
        {tr ? "Tadım menüsü" : "Tasting menu"} &nbsp; / &nbsp;{" "}
        {tr ? "Bir tabak seç" : "Choose a dish"}
      </div>
      <div className="pairgrid">
        <div>
          {courses.map((c, i) => (
            <button
              key={i}
              aria-pressed={i === index}
              onClick={() => choose(i)}
            >
              <small className="micro">0{i + 1}</small>
              {c[tr ? 0 : 1]}
              <ArrowUpRight size={20} />
            </button>
          ))}
        </div>
        <div className="disc" aria-hidden="true">
          <svg viewBox="0 0 300 300" fill="none">
            <defs>
              <radialGradient id="glass">
                <stop stopColor="#100403" stopOpacity=".75" />
                <stop offset=".74" stopColor="#100403" stopOpacity=".5" />
                <stop offset=".98" stopColor="#fff6e5" stopOpacity=".18" />
                <stop offset="1" stopColor="#fff6e5" stopOpacity=".5" />
              </radialGradient>
            </defs>
            {Array.from({ length: 120 }, (_, i) => (
              <path
                key={i}
                d={i % 5 ? "M150 7v4" : "M150 4v10"}
                transform={"rotate(" + 3 * i + " 150 150)"}
                stroke="#d1ae77"
                opacity={i % 5 ? 0.38 : 0.85}
              />
            ))}
            <circle cx="150" cy="150" r="124" stroke="#e7bc8080" />
            <circle
              cx="150"
              cy="150"
              r="112"
              fill={item[4]}
              style={{ transition: "fill .8s" }}
            />
            <circle cx="150" cy="150" r="112" fill="url(#glass)" />
            <g
              style={{
                transformOrigin: "150px 150px",
                transform: "rotate(" + index * 72 + "deg)",
                transition: "transform .85s cubic-bezier(.2,.7,.2,1)",
              }}
            >
              <path d="M150 9l-6 11 6 11 6-11Z" fill="#eacf9d" />
              <circle
                cx="150"
                cy="150"
                r="103"
                stroke="#fff9"
                strokeWidth="2"
                strokeDasharray="55 15 6 201 99 300"
              />
            </g>
          </svg>
          <em>0{index + 1}</em>
        </div>
        <article aria-live="polite">
          <div key={index}>
            <small className="micro">{item[3]}</small>
            <h2>{item[2]}</h2>
            <p>{item[tr ? 5 : 6]}</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function Story({ tr }: { tr: boolean }) {
  const [service, choose] = useState(0);
  const services = tr
    ? [
        [
          "Özel davetler",
          "Evde bir kutlama ya da bir şirket yemeği için menüyü birlikte inceliyoruz. Şişeleri seçiyor, servis sırasını planlıyor ve akşam boyunca masayla ben ilgileniyorum.",
        ],
        [
          "Şarap eşleştirme",
          "Menünü ve bütçeni paylaş. İlk kadehten tatlıya kadar her tabağa uygun şarapları, servis sıcaklıklarını ve alternatifleri içeren bir liste hazırlayayım.",
        ],
        [
          "Ekip eğitimi",
          "Restoranının kendi şarap listesiyle çalışıyoruz. Ekibinle şişe açma, tadım ve misafire şarap önerme pratiği yapıyoruz.",
        ],
      ]
    : [
        [
          "Private dinners",
          "For a celebration at home or a dinner with colleagues, we start with the menu. I select the bottles, plan the order of service and look after the table throughout the evening.",
        ],
        [
          "Wine pairing",
          "Share your menu and budget. I’ll put together a bottle list for each course, with serving temperatures and alternatives from the first pour to dessert.",
        ],
        [
          "Team training",
          "We work from your restaurant’s own wine list. Your team practices opening bottles, tasting together and recommending a wine in words a guest can use.",
        ],
      ];
  return (
    <>
      <section id="about" className="story spread">
        <div>
          <p className="micro">
            01 &nbsp; / &nbsp; {tr ? "Hakkımda" : "About me"}
          </p>
          <h2>
            İbrahim
            <br />
            <em>Kavüşt</em>
          </h2>
          <p>
            {tr
              ? "Bir masaya yaklaştığımda ilk sorum hep aynı. “Normalde ne içmeyi seversiniz?” Şarap seçimine oradan başlarım."
              : "When I come to a table, my first question is always the same. “What do you usually like to drink?” That’s where I start choosing the wine."}
          </p>
          <p>
            {tr
              ? "Ege kıyılarında başladığım yolculuk beni Dubai’ye, ardından Kaliforniya’ya getirdi. Şimdi San Francisco ve çevresinde özel davetlerde sommelier olarak çalışıyor, restoran ekiplerine eğitim veriyorum."
              : "I started on Türkiye’s Aegean coast. Hospitality took me to Dubai and then to California. Today I host private wine dinners and train restaurant teams across the San Francisco Bay Area."}
          </p>
          <details id="experience">
            <summary className="micro">
              {tr ? "Deneyim" : "Experience"} <Plus size={18} />
            </summary>
            {[
              "2023 –   The Barrel Bistro and Wine Bar · San Mateo",
              "2021 – 23   Le Méridien Mina Seyahi · Dubai",
              "2021 – 22   Expo 2020 · Marriott International",
              "2021   Esen Tourism · Kuşadası",
              "2019 – 21   Çeştur · Çeşme",
              "2017   Inter Turquoise Travel · İzmir",
            ].map((s) => (
              <p key={s}>{s}</p>
            ))}
          </details>
        </div>
        <figure>
          <img
            loading="lazy"
            src={gallery[0].file}
            onError={(e) => (e.currentTarget.src = pour)}
            alt="İbrahim Kavüşt, San Francisco"
          />
          <figcaption className="micro">
            San Francisco &nbsp; / &nbsp; 2026
          </figcaption>
        </figure>
      </section>
      <section id="services" className="services spread">
        <img
          loading="lazy"
          key={service}
          src={
            [
              pour,
              "/images/about-wine-table.jpeg",
              "/images/service-training.webp",
            ][service]
          }
          alt=""
        />
        <div>
          <p className="micro">
            02 &nbsp; / &nbsp; {tr ? "Hizmetler" : "Services"}
          </p>
          {services.map(([title, copy], i) => (
            <div className="service" key={i}>
              <button aria-expanded={service === i} onClick={() => choose(i)}>
                {title}
                <Plus />
              </button>
              {service === i && <p>{copy}</p>}
            </div>
          ))}
          <a className="pill micro" href="#contact">
            {tr ? "İletişime geç" : "Get in touch"}
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}

function Events({ tr, detail }: { tr: boolean; detail: boolean }) {
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const move = (step: number) =>
    setIndex((i) => (i + step + gallery.length) % gallery.length);
  return (
    <section id="events">
      <div
        className="evening"
        style={{
          backgroundImage:
            "linear-gradient(0deg,#0b0608,transparent),linear-gradient(90deg,#0e0408cc,transparent),url(" +
            gallery[4].file +
            "),url(" +
            room +
            ")",
        }}
      >
        <a className="micro" href={detail ? "/events" : "/#home"}>
          <ArrowLeft size={17} />
          {detail
            ? tr
              ? "Tüm etkinlikler"
              : "All events"
            : tr
              ? "Ana sayfa"
              : "Home"}
        </a>
        <p className="micro">San Francisco &nbsp; / &nbsp; 29.09.2026</p>
        <h2>
          Backblaze
          <br />
          <em>{tr ? "Özel Davet" : "Private Dinner"}</em>
        </h2>
        {!detail && (
          <a className="pill micro" href={eventPath}>
            {tr ? "Geceyi keşfet" : "Explore the evening"}
            <ArrowUpRight size={17} />
          </a>
        )}
      </div>
      {detail && (
        <>
          <p className="quote">
            {tr
              ? "Backblaze ekibinin San Francisco’daki yemeğinde servis temposunu masadaki sohbet belirledi. Bazen bir şarabı anlatmak için bir dakikam vardı. Bazen de sadece kadehi doldurup sözü masaya bıraktım."
              : "At this dinner for Backblaze in San Francisco, the conversation set the pace of service. Sometimes I had a minute to introduce a wine. Sometimes I just poured and let the table talk."}
          </p>
          <div className="photos">
            {gallery.map(({ file, alt }, i) => (
              <button
                key={file}
                onClick={() => {
                  setIndex(i);
                  modal.current?.showModal();
                }}
              >
                <img
                  loading="lazy"
                  src={file}
                  alt={tr ? "Backblaze daveti, fotoğraf " + (i + 1) : alt}
                  onError={(e) => {
                    e.currentTarget.parentElement!.hidden = true;
                  }}
                />
              </button>
            ))}
          </div>
          <dialog
            className="lightbox"
            ref={modal}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") move(-1);
              if (e.key === "ArrowRight") move(1);
            }}
          >
            <button
              className="close"
              aria-label={tr ? "Kapat" : "Close"}
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
            <img src={gallery[index].file} alt={gallery[index].alt} />
            <div className="micro">
              <button
                aria-label={tr ? "Önceki" : "Previous"}
                onClick={() => move(-1)}
              >
                <ArrowLeft />
              </button>
              {index + 1} / {gallery.length}
              <button
                aria-label={tr ? "Sonraki" : "Next"}
                onClick={() => move(1)}
              >
                <ArrowRight />
              </button>
            </div>
          </dialog>
        </>
      )}
    </section>
  );
}

function Contact({ tr }: { tr: boolean }) {
  const [status, set] = useState("");
  return (
    <footer id="contact">
      <div className="spread">
        <div>
          <p className="micro">
            {tr ? "İletişim" : "Contact"} &nbsp; / &nbsp; San Francisco Bay Area
          </p>
          <h2>
            {tr ? "Davetini" : "Plan your"}
            <br />
            <em>{tr ? "planlayalım." : "evening."}</em>
          </h2>
          <a href={"mailto:" + email}>{email} ↗</a>
          <div className="social">
            <a
              aria-label="Instagram"
              href="https://www.instagram.com/ibokavust/"
            >
              <Instagram />
            </a>
            <a
              aria-label="LinkedIn"
              href="https://www.linkedin.com/in/ibrahim-kav%C3%BC%C5%9Ft-867986244"
            >
              <Linkedin />
            </a>
            <a aria-label="Facebook" href="https://www.facebook.com/kavusting">
              <Facebook />
            </a>
          </div>
        </div>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            set("sending");
            try {
              const response = await fetch(
                "https://formsubmit.co/ajax/" + email,
                {
                  method: "POST",
                  body: new FormData(form),
                  headers: { Accept: "application/json" },
                },
              );
              if (
                !response.ok ||
                String((await response.json()).success) !== "true"
              )
                throw Error();
              form.reset();
              set("sent");
            } catch {
              set("error");
            }
          }}
        >
          <label>
            {tr ? "Ad soyad" : "Full name"}
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            {tr ? "E-posta" : "Email"}
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            {tr ? "Konu" : "Subject"}
            <input name="subject" required />
          </label>
          <label>
            {tr ? "Mesaj" : "Message"}
            <textarea
              name="message"
              rows={3}
              required
              placeholder={
                tr
                  ? "Tarih, şehir, misafir sayısı…"
                  : "Date, location, number of guests…"
              }
            />
          </label>
          <button className="pill micro" disabled={status === "sending"}>
            {status === "sending" ? "…" : tr ? "Mesaj gönder" : "Send inquiry"}
            <ArrowUpRight size={17} />
          </button>
          <p role="status">
            {status === "sent"
              ? tr
                ? "Mesajınız gönderildi."
                : "Your message was sent."
              : status === "error"
                ? tr
                  ? "Gönderilemedi. Lütfen e-posta ile ulaşın."
                  : "Could not send. Please email me directly."
                : ""}
          </p>
        </form>
      </div>
      <div className="end micro">
        © {new Date().getFullYear()} İbrahim Kavüşt
        <a href="#top">
          {tr ? "Başa dön" : "Back to top"}
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, set] = useState<Language>(() => {
    const saved = localStorage.getItem("kavust-language");
    return saved === "tr" || saved === "en"
      ? saved
      : navigator.language.startsWith("tr")
        ? "tr"
        : "en";
  });
  const tr = lang === "tr";
  const path = location.pathname.replace(/\/+$/, "");
  const detail = path === eventPath;
  const events = detail || path === "/events";
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("kavust-language", lang);
    document.title =
      (detail
        ? "Backblaze · "
        : events
          ? tr
            ? "Etkinlikler · "
            : "Events · "
          : "") +
      "İbrahim Kavüşt | " +
      (tr ? "Özel" : "Private") +
      " Sommelier · San Francisco Bay Area";
  }, [lang, tr, events, detail]);
  useEffect(() => {
    const anchor = document.getElementById(location.hash.slice(1));
    if (anchor instanceof HTMLDetailsElement) anchor.open = true;
    anchor?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div id="top">
      <Header tr={tr} toggle={() => set(tr ? "en" : "tr")} />
      <main>
        {events ? (
          <Events tr={tr} detail={detail} />
        ) : (
          <>
            <Hero tr={tr} />
            <Pairings tr={tr} />
            <Story tr={tr} />
            <WineAtlas language={lang} />
          </>
        )}
      </main>
      <Contact tr={tr} />
    </div>
  );
}
