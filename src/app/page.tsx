"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Volume2,
  VolumeX,
  Compass,
  Cpu,
  MapPin,
  ArrowUpRight,
  Sparkles,
  Camera,
  Mountain,
  Layers,
  Focus,
  Maximize2,
  ShieldCheck,
  Mail,
  Phone,
  Globe,
  X,
} from "lucide-react";

type FrameFormat = "2.39:1" | "1.90:1" | "1.43:1";

interface HighlightItem {
  category: string;
  title: string;
  detail: string;
}

interface ExperienceItem {
  index: string;
  year: string;
  role: string;
  company: string;
  location: string;
  domainSpec: string;
  summaryQuote: string;
  overview: string;
  highlights: HighlightItem[];
  metrics: { label: string; value: string }[];
  stack: string[];
  backdrop: string;
}

interface TravelStory {
  id: string;
  tag: string;
  aspectRatio: FrameFormat;
  elevation: string;
  weather: string;
  titlePlain: string;
  titleItalic: string;
  subtitle: string;
  location: string;
  coords: string;
  date: string;
  summary: string;
  story: string[];
  image: string;
  secondaryImage: string;
  accent: string;
}

const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    index: "01 // CURRENT",
    year: "PRESENT",
    role: "SOFTWARE ENGINEER III (SE 3)",
    company: "WALMART GLOBAL TECH",
    location: "BANGALORE, INDIA",
    domainSpec: "JAVA 17 • SPRING BOOT • KAFKA",
    summaryQuote:
      "Software Engineer III building scalable backend microservices and distributed systems at Walmart Global Tech.",
    overview:
      "Working on high-volume backend microservices, event-driven Kafka workflows, and cloud infrastructure.",
    highlights: [
      {
        category: "BACKEND MICROSERVICES",
        title: "Java 17 & Spring Boot 3.x Services",
        detail:
          "Designing and maintaining scalable backend services with low latency and high availability.",
      },
      {
        category: "DISTRIBUTED DATA & CACHING",
        title: "Kafka Messaging & Redis Caching",
        detail:
          "Building event-driven pipelines using Apache Kafka and optimizing read performance with Redis.",
      },
    ],
    metrics: [
      { label: "ROLE", value: "SE III" },
      { label: "STACK", value: "JAVA / SPRING" },
      { label: "LOCATION", value: "BANGALORE" },
    ],
    stack: [
      "Java 17",
      "Spring Boot 3.x",
      "Apache Kafka",
      "Redis",
      "Microservices",
      "RESTful Web Services",
      "React.js",
      "AWS",
    ],
    backdrop:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
  },
  {
    index: "02 // PREVIOUS",
    year: "JAN 2023 — 2026",
    role: "SOFTWARE ENGINEER",
    company: "SABRE HOSPITALITY",
    location: "BANGALORE, INDIA",
    domainSpec: "16 MICROSERVICES • 5,000+ PROPERTIES",
    summaryQuote:
      "Full Stack Software Engineer building Java microservices, React applications, and payment integrations for 5,000+ hotel properties.",
    overview:
      "Built and maintained 16 Spring Boot microservices handling 20,000+ requests/minute, migrated legacy UIs to React and Redux, and integrated global payment gateways.",
    highlights: [
      {
        category: "PRODUCTION SUPPORT & HIGH AVAILABILITY",
        title: "Offline Mode for 5,000+ Properties & 2-Hour Outage Recovery",
        detail:
          "Engineered fault-tolerant offline states for the property management system so check-in/out workflows continued during central outages across 5,000+ properties. Used Splunk for log aggregation to fix critical NullPointerExceptions and database issues. Resolved a severe production outage caused by Chrome security upgrades, restoring pin-pad payment gateways and PDF rendering within 2 hours.",
      },
      {
        category: "BACKEND ENGINEERING & DATA CONSISTENCY",
        title: "16 Spring Boot Microservices & 30% Faster Queries",
        detail:
          "Maintained 16 Spring Boot microservices and optimized Hibernate/JPA layers to process 20,000+ requests/minute. Designed pre-aggregated sum tables to replace expensive on-the-fly calculations, reducing API response latency by 30%. Used @Transactional contexts for strict ACID compliance and maintained 85%+ unit test coverage with JUnit 5 and Mockito.",
      },
      {
        category: "SYSTEM MODERNIZATION & FULL STACK UI",
        title: "React/Redux Migration, Jest Testing & 6-Language Support",
        detail:
          "Migrated monolithic legacy UIs into React and Redux architectures using HTML5, CSS3, Webpack, and AJAX. Added automated component testing with Jest to prevent UI regressions, and built an SOA internationalization framework supporting 6 languages.",
      },
      {
        category: "PAYMENT WORKFLOW INTEGRATION & APIS",
        title: "Elavon & Shift4 Gateways + Digital Signature Check-In",
        detail:
          "Built secure RESTful integrations between POS systems and payment gateways (Elavon, Shift4) for card transactions, and deployed a digital signature framework for paperless guest registration.",
      },
    ],
    metrics: [
      { label: "PROPERTIES", value: "5,000+" },
      { label: "THROUGHPUT", value: "20,000+ RPM" },
      { label: "LATENCY REDUCTION", value: "30%" },
    ],
    stack: [
      "Java 17",
      "Spring Boot 3.x",
      "Hibernate / JPA",
      "React & Redux",
      "MariaDB (SQL)",
      "Redis",
      "Kafka",
      "AWS (S3, SNS, SQS, EC2)",
      "Splunk",
      "JUnit 5 / Mockito / Jest",
      "Elavon & Shift4",
      "Docker & Jenkins",
    ],
    backdrop:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
  },
  {
    index: "03 // EDUCATION",
    year: "2019 — 2023",
    role: "B.E. IN COMPUTER SCIENCE & ENGINEERING",
    company: "SIDDAGANGA INSTITUTE OF TECHNOLOGY",
    location: "KARNATAKA, INDIA",
    domainSpec: "CGPA: 9.62 / 10.0",
    summaryQuote:
      "Bachelor of Engineering in Computer Science and Engineering — CGPA: 9.62 / 10.0.",
    overview:
      "Undergraduate degree in Computer Science and Engineering (2019 – 2023).",
    highlights: [
      {
        category: "EDUCATION",
        title: "B.E. in Computer Science and Engineering (CGPA: 9.62/10)",
        detail:
          "Core focus on Data Structures, Algorithms, Object-Oriented Programming, Databases, Operating Systems, and Computer Networks.",
      },
    ],
    metrics: [
      { label: "CGPA", value: "9.62 / 10" },
      { label: "DEGREE", value: "B.E. CSE" },
      { label: "BATCH", value: "2019 — 2023" },
    ],
    stack: [
      "Java",
      "JavaScript",
      "Data Structures & Algorithms",
      "Concurrency",
      "SQL",
      "Operating Systems",
      "React.js",
      "Node.js",
    ],
    backdrop:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=80",
  },
];

const PROJECTS = [
  {
    code: "PERSONAL PROJECT",
    aspectClass: "aspect-[2.39/1]",
    domain: "PYTHON • LLM • PLAYWRIGHT",
    titlePlain: "BROWSER TASK",
    titleItalic: "Automation using LLMs",
    tagline:
      "Architected an AI-driven automation engine leveraging multi-threading and an asynchronous reasoning-action (ReAct) loop, translating natural language directives into autonomous browser workflows.",
    specs: ["PYTHON", "OPENAI API", "PLAYWRIGHT", "OLLAMA", "KAFKA"],
    impact: "Multi-threaded ReAct loop for automated browser execution.",
    image:
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    code: "ENTERPRISE PROJECT",
    aspectClass: "aspect-[2.39/1]",
    domain: "JAVA 17 • SPRING BOOT • REACT",
    titlePlain: "PROPERTY & PAYMENT",
    titleItalic: "Microservices Platform",
    tagline:
      "16 Spring Boot microservices with offline continuity for 5,000+ properties, pre-aggregated SQL sum tables (30% lower latency), and Elavon/Shift4 payment gateway integrations.",
    specs: ["JAVA 17", "SPRING BOOT 3.X", "HIBERNATE/JPA", "REACT & REDUX", "MARIADB", "SPLUNK"],
    impact: "20,000+ requests/min • 30% faster APIs • 85%+ unit test coverage.",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",
  },
];

const SKILLS_GROUPS = [
  {
    category: "LANGUAGES & FRAMEWORKS",
    tag: "CODE",
    items: [
      "Java 17",
      "JavaScript",
      "Spring Boot (3.x)",
      "Hibernate / JPA",
      "React",
      "Redux",
      "Node.js",
      "Webpack",
      "HTML5 / CSS3",
      "AJAX",
    ],
  },
  {
    category: "DATABASES, STREAMING & ARCHITECTURE",
    tag: "SYSTEMS",
    items: [
      "MariaDB (SQL)",
      "Redis",
      "Kafka",
      "No-SQL",
      "Microservices",
      "RESTful Web Services",
      "SOA",
      "High Availability",
      "Concurrency",
    ],
  },
  {
    category: "CLOUD, DEVOPS & TESTING",
    tag: "INFRA & QA",
    items: [
      "AWS (S3, SNS, SQS, EC2)",
      "Docker",
      "Jenkins (CI/CD)",
      "Splunk",
      "Git",
      "JUnit 5",
      "Jest",
      "Mockito",
    ],
  },
];

const TRAVEL_STORIES: TravelStory[] = [
  {
    id: "north-sikkim",
    tag: "TRAVEL 01",
    aspectRatio: "1.43:1",
    elevation: "17,800 FT",
    weather: "-5°C • FROZEN LAKE",
    titlePlain: "NORTH SIKKIM",
    titleItalic: "Gurudongmar & Yumthang",
    subtitle: "High-altitude roads through Lachen, Lachung, and Yumthang Valley",
    location: "NORTH SIKKIM, INDIA",
    coords: "28.0258° N, 88.7097° E",
    date: "HIMALAYAS",
    summary:
      "Standing at Gurudongmar Lake (17,800 ft) and walking through the prayer-flag valleys of North Sikkim.",
    story: [
      "Traveled across the steep mountain roads of North Sikkim through Lachen and Lachung up to Gurudongmar Lake, one of the highest lakes in the world at 17,800 ft.",
      "Explored the high-altitude valleys lined with prayer flags and surrounded by glaciers and snow-covered Himalayan peaks.",
    ],
    image: "/images/gurudongmar-sikkim.jpg",
    secondaryImage: "/images/north-sikkim-valley.jpg",
    accent: "from-cyan-300 via-pink-400 to-orange-400",
  },
  {
    id: "meghalaya",
    tag: "TRAVEL 02",
    aspectRatio: "2.39:1",
    elevation: "4,900 FT",
    weather: "SUNSET & WATERFALLS",
    titlePlain: "MEGHALAYA",
    titleItalic: "Cherrapunji & Rainbow Falls",
    subtitle: "Seven Sisters Waterfalls, Rainbow Falls, and Nongriat Root Bridges",
    location: "MEGHALAYA, INDIA",
    coords: "25.2702° N, 91.7323° E",
    date: "NORTHEAST INDIA",
    summary:
      "Overlooking the deep valleys of Cherrapunji (Sohra) at sunset and trekking through the forest to Rainbow Falls in Nongriat.",
    story: [
      "Watched the sunset over the steep cliffside waterfalls and deep valleys of Cherrapunji (Sohra).",
      "Trekked down 3,500+ stone steps in Nongriat past the Double Decker Living Root Bridge to reach the turquoise pool at Rainbow Falls.",
    ],
    image: "/images/meghalaya-canyon.jpg",
    secondaryImage: "/images/meghalaya-waterfall.jpg",
    accent: "from-pink-300 via-orange-300 to-cyan-300",
  },
  {
    id: "kurinjal-trek",
    tag: "TRAVEL 03",
    aspectRatio: "1.43:1",
    elevation: "4,500 FT",
    weather: "MONSOON MIST",
    titlePlain: "KURINJAL",
    titleItalic: "Peak Trek",
    subtitle: "Kudremukh National Park trail in the Western Ghats",
    location: "CHIKMAGALUR, KARNATAKA",
    coords: "13.2147° N, 75.2505° E",
    date: "WESTERN GHATS",
    summary:
      "Trekking along the green ridgeline to Kurinjal Peak through shola forests and grasslands inside Kudremukh National Park.",
    story: [
      "A 14 km round-trip trek in Chikmagalur district starting from the Kudremukh forest base through mist-covered trails and streams.",
      "The final ridge climb leads to Kurinjal Peak with panoramic views of the Western Ghats mountain ranges.",
    ],
    image: "/images/kurinjal-trek.jpg",
    secondaryImage: "/images/kurinjal-summit.jpg",
    accent: "from-orange-300 via-pink-400 to-cyan-300",
  },
];

function DepthFocusSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inFocus, setInFocus] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInFocus(entry.isIntersecting);
      },
      {
        rootMargin: "-10% 0px -10% 0px",
        threshold: 0.08,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative transition-[filter,opacity,transform] duration-700 ease-out will-change-[transform,opacity] ${
        inFocus
          ? "blur-0 opacity-100 scale-100"
          : "blur-[5px] opacity-40 scale-[0.985]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState<
    "ABOUT" | "EXPERIENCE" | "TRAVEL" | "CONTACT"
  >("ABOUT");

  const [frameOverride, setFrameOverride] = useState<FrameFormat | "AUTO">("AUTO");
  const [activeFrame, setActiveFrame] = useState<FrameFormat>("2.39:1");
  const [dofPlane, setDofPlane] = useState<"FOREGROUND" | "SUBJECT" | "HORIZON">("SUBJECT");

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeStoryModal, setActiveStoryModal] = useState<TravelStory | null>(null);
  const [selectedExperience, setSelectedExperience] = useState(0);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const heroSectionRef = useRef<HTMLDivElement | null>(null);
  const heroBgRef = useRef<HTMLDivElement | null>(null);
  const heroStreakRef = useRef<HTMLDivElement | null>(null);
  const heroTitleRef = useRef<HTMLDivElement | null>(null);
  const heroSummaryRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressPercentRef = useRef<HTMLSpanElement | null>(null);
  const bokehLayerRef = useRef<HTMLDivElement | null>(null);

  const frameOverrideRef = useRef<FrameFormat | "AUTO">("AUTO");
  const dofPlaneRef = useRef<"FOREGROUND" | "SUBJECT" | "HORIZON">("SUBJECT");

  const audioCtxRef = useRef<AudioContext | null>(null);
  const droneGainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    frameOverrideRef.current = frameOverride;
  }, [frameOverride]);

  useEffect(() => {
    dofPlaneRef.current = dofPlane;
    if (heroBgRef.current && heroTitleRef.current) {
      if (dofPlane === "FOREGROUND") {
        heroBgRef.current.style.filter = "blur(10px)";
        heroTitleRef.current.style.filter = "blur(4px)";
      } else if (dofPlane === "HORIZON") {
        heroBgRef.current.style.filter = "blur(0px)";
        heroTitleRef.current.style.filter = "blur(6px)";
      } else {
        heroBgRef.current.style.filter = "blur(5px)";
        heroTitleRef.current.style.filter = "blur(0px)";
      }
    }
  }, [dofPlane]);

  useEffect(() => {
    let rafId: number | null = null;
    let lastSection = "ABOUT";
    let lastFrame: FrameFormat = "2.39:1";

    const updateFrame = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const globalRatio = Math.min(1, Math.max(0, scrollY / maxScroll));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${globalRatio})`;
      }

      if (progressPercentRef.current) {
        progressPercentRef.current.textContent = `${String(
          Math.round(globalRatio * 100)
        ).padStart(3, "0")}%`;
      }

      if (heroSectionRef.current && scrollY < vh * 2.6) {
        const totalHeroScroll = Math.max(1, heroSectionRef.current.offsetHeight - vh);
        const hRatio = Math.min(1, Math.max(0, scrollY / totalHeroScroll));

        const titleScale = 1 + Math.pow(hRatio * 2.8, 2.25);
        const titleOpacity = hRatio < 0.65 ? 1 : Math.max(0, 1 - (hRatio - 0.65) * 3.2);

        const plane = dofPlaneRef.current;
        const heroBgBlur =
          plane === "FOREGROUND"
            ? 10
            : plane === "HORIZON"
            ? 0
            : Math.max(0, 6 - hRatio * 11);

        if (heroTitleRef.current) {
          heroTitleRef.current.style.transform = `translate3d(0,0,0) scale(${titleScale.toFixed(3)})`;
          heroTitleRef.current.style.opacity = titleOpacity.toFixed(3);
        }

        if (heroBgRef.current) {
          heroBgRef.current.style.transform = `translate3d(0,0,0) scale(${(1.04 + hRatio * 0.18).toFixed(3)})`;
          heroBgRef.current.style.filter =
            heroBgBlur < 0.4 ? "none" : `blur(${heroBgBlur.toFixed(1)}px)`;
        }

        if (heroStreakRef.current) {
          heroStreakRef.current.style.opacity = String(Math.max(0.15, 1 - hRatio * 1.1));
          heroStreakRef.current.style.transform = `scaleX(${(0.75 + hRatio * 0.8).toFixed(2)})`;
        }

        if (heroSummaryRef.current) {
          const monoOpacity = hRatio > 0.54 ? Math.min(1, (hRatio - 0.54) * 3.0) : 0;
          const monoY = hRatio > 0.54 ? Math.max(0, (1 - monoOpacity) * 24) : 24;
          heroSummaryRef.current.style.opacity = monoOpacity.toFixed(3);
          heroSummaryRef.current.style.transform = `translate3d(0, ${monoY.toFixed(1)}px, 0)`;
          heroSummaryRef.current.style.pointerEvents = hRatio > 0.58 ? "auto" : "none";
        }
      }

      let nextSection: typeof activeSection = "ABOUT";
      let nextFrame: FrameFormat = "2.39:1";

      if (globalRatio < 0.2) {
        nextSection = "ABOUT";
        nextFrame =
          globalRatio > 0.08 && globalRatio < 0.18 ? "1.43:1" : "2.39:1";
      } else if (globalRatio < 0.58) {
        nextSection = "EXPERIENCE";
        nextFrame = "2.39:1";
      } else if (globalRatio < 0.86) {
        nextSection = "TRAVEL";
        nextFrame = "1.43:1";
      } else {
        nextSection = "CONTACT";
        nextFrame = "2.39:1";
      }

      if (nextSection !== lastSection) {
        lastSection = nextSection;
        setActiveSection(nextSection);
      }

      if (frameOverrideRef.current === "AUTO" && nextFrame !== lastFrame) {
        lastFrame = nextFrame;
        setActiveFrame(nextFrame);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateFrame);
      }
    };

    updateFrame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    let mouseRaf: number | null = null;
    const onMouseMove = (e: MouseEvent) => {
      if (mouseRaf !== null) return;
      mouseRaf = window.requestAnimationFrame(() => {
        mouseRaf = null;
        if (!bokehLayerRef.current) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * -28;
        const ny = (e.clientY / window.innerHeight - 0.5) * -20;
        bokehLayerRef.current.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
      });
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (mouseRaf !== null) window.cancelAnimationFrame(mouseRaf);
    };
  }, []);

  const cycleFrameFormat = () => {
    const order: (FrameFormat | "AUTO")[] = ["AUTO", "2.39:1", "1.90:1", "1.43:1"];
    const next = order[(order.indexOf(frameOverride) + 1) % order.length];
    setFrameOverride(next);
    if (next !== "AUTO") {
      setActiveFrame(next);
    }
  };

  const getMatteBarHeightClass = () => {
    switch (activeFrame) {
      case "2.39:1":
        return "h-[10.5vh] min-h-[58px]";
      case "1.90:1":
        return "h-[7vh] min-h-[50px]";
      case "1.43:1":
        return "h-[46px]";
    }
  };

  const toggleAmbientAudio = () => {
    if (!soundEnabled) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
        masterGain.gain.exponentialRampToValueAtTime(
          0.06,
          ctx.currentTime + 2.0
        );
        masterGain.connect(ctx.destination);

        const freqs = [73.42, 110.0, 146.83, 174.61];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          osc.type = idx % 2 === 0 ? "sawtooth" : "sine";
          osc.frequency.setValueAtTime(f, ctx.currentTime);

          filter.type = "lowpass";
          filter.frequency.setValueAtTime(210, ctx.currentTime);

          osc.connect(filter);
          filter.connect(masterGain);
          osc.start();
        });

        audioCtxRef.current = ctx;
        droneGainRef.current = masterGain;
        setSoundEnabled(true);
      } catch {
        setSoundEnabled(false);
      }
    } else {
      if (audioCtxRef.current && droneGainRef.current) {
        const ctx = audioCtxRef.current;
        droneGainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          ctx.currentTime + 0.6
        );
        setTimeout(() => {
          ctx.close();
          audioCtxRef.current = null;
        }, 650);
      }
      setSoundEnabled(false);
    }
  };

  const matteHeightClass = getMatteBarHeightClass();
  const activeItem = EXPERIENCE_LIST[selectedExperience];

  return (
    <div className="relative min-h-screen bg-transparent text-[#f5f3ef] selection:bg-pink-500/30 selection:text-pink-200">
      <div className="film-grain pointer-events-none fixed inset-0 z-40" />

      {/* =====================================================================
          FOREGROUND DEPTH-OF-FIELD BOKEH LAYER (SUNRISE/SUNSET CYAN, PINK, ORANGE)
      ====================================================================== */}
      <div
        ref={bokehLayerRef}
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden transition-opacity duration-500 will-change-transform"
        style={{
          opacity: dofPlane === "FOREGROUND" ? 0.95 : dofPlane === "SUBJECT" ? 0.65 : 0.3,
        }}
      >
        <div className="anamorphic-bokeh-pink absolute -top-16 left-[6%] w-72 h-[420px]" />
        <div className="anamorphic-bokeh-cyan absolute bottom-10 right-[8%] w-80 h-[460px]" />
        <div className="anamorphic-bokeh-orange absolute top-[38%] right-[20%] w-36 h-64" />
        <div className="anamorphic-bokeh-pink absolute bottom-[24%] left-[15%] w-44 h-72" />
      </div>

      {/* =====================================================================
          VIEWPORT FRAME: PURE BLACK (#000000) LEFT/RIGHT BORDERS
      ====================================================================== */}
      <div className="pointer-events-none fixed inset-y-0 left-0 z-40 w-[14px] sm:w-[28px] bg-[#000000] border-r border-pink-400/25 shadow-[4px_0_25px_rgba(0,0,0,0.9)]" />
      <div className="pointer-events-none fixed inset-y-0 right-0 z-40 w-[14px] sm:w-[28px] bg-[#000000] border-l border-cyan-400/25 shadow-[-4px_0_25px_rgba(0,0,0,0.9)]" />

      {/* =====================================================================
          TOP DYNAMIC FRAME BAR (PURE #000000)
      ====================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-[#000000] border-b border-pink-400/30 shadow-[0_12px_40px_rgba(0,0,0,0.95)] transition-all duration-700 ease-out ${matteHeightClass} flex items-center justify-between gap-4 px-5 sm:px-9`}
      >
        <div className="flex items-center gap-2.5 shrink-0 min-w-0">
          <a
            href="#about"
            className="flex items-center gap-2 group focus:outline-none whitespace-nowrap"
          >
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-400 via-pink-400 to-orange-400 shadow-[0_0_10px_#f472b6] shrink-0" />
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-zinc-100 group-hover:text-pink-300 transition-colors">
              ANURAG
            </span>
          </a>
          <span className="hidden sm:inline-block text-zinc-700">/</span>
          <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.16em] bg-gradient-to-r from-cyan-300 via-pink-300 to-orange-300 bg-clip-text text-transparent uppercase whitespace-nowrap">
            SE III @ WALMART
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 px-2 py-1 rounded-full border border-white/10 bg-white/[0.03] font-mono text-[10px] tracking-[0.16em] uppercase text-zinc-300 shrink-0">
          <a
            href="#about"
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-colors ${
              activeSection === "ABOUT"
                ? "bg-pink-500/20 text-pink-200 border border-pink-400/40"
                : "hover:text-cyan-300"
            }`}
          >
            ABOUT
          </a>
          <a
            href="#experience"
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-colors ${
              activeSection === "EXPERIENCE"
                ? "bg-pink-500/20 text-pink-200 border border-pink-400/40"
                : "hover:text-cyan-300"
            }`}
          >
            EXPERIENCE
          </a>
          <a
            href="#travel"
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-colors ${
              activeSection === "TRAVEL"
                ? "bg-pink-500/20 text-pink-200 border border-pink-400/40"
                : "hover:text-cyan-300"
            }`}
          >
            TRAVEL & HOBBIES
          </a>
          <a
            href="#contact"
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-colors ${
              activeSection === "CONTACT"
                ? "bg-pink-500/20 text-pink-200 border border-pink-400/40"
                : "hover:text-cyan-300"
            }`}
          >
            CONTACT
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden xl:flex items-center rounded-full border border-white/15 bg-white/[0.04] p-0.5 font-mono text-[9px] tracking-[0.12em] uppercase shrink-0">
            <span className="px-2 text-zinc-400 flex items-center gap-1 whitespace-nowrap">
              <Focus className="w-3 h-3 text-cyan-400 shrink-0" />
              <span>DEPTH:</span>
            </span>
            {(["FOREGROUND", "SUBJECT", "HORIZON"] as const).map((plane) => (
              <button
                key={plane}
                onClick={() => setDofPlane(plane)}
                className={`px-2 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap ${
                  dofPlane === plane
                    ? "bg-gradient-to-r from-cyan-400 via-pink-400 to-orange-400 text-black font-semibold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {plane === "FOREGROUND"
                  ? "NEAR"
                  : plane === "SUBJECT"
                  ? "MID"
                  : "FAR"}
              </button>
            ))}
          </div>

          <button
            onClick={cycleFrameFormat}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-pink-400/40 bg-pink-500/10 text-[10px] font-mono tracking-[0.14em] text-pink-200 hover:bg-gradient-to-r hover:from-cyan-400 hover:via-pink-400 hover:to-orange-400 hover:text-black transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <Maximize2 className="w-3 h-3 shrink-0" />
            <span>
              {frameOverride === "AUTO" ? `${activeFrame} AUTO` : activeFrame}
            </span>
          </button>

          <button
            onClick={toggleAmbientAudio}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-mono tracking-[0.16em] uppercase transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              soundEnabled
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                : "border-white/15 bg-white/5 text-zinc-400 hover:text-white"
            }`}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="hidden sm:inline">SOUND: ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">SOUND</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* =====================================================================
          BOTTOM DYNAMIC FRAME BAR (PURE #000000)
      ====================================================================== */}
      <footer
        className={`fixed bottom-0 left-0 right-0 z-50 bg-[#000000] border-t border-cyan-400/30 shadow-[0_-12px_40px_rgba(0,0,0,0.95)] transition-all duration-700 ease-out ${matteHeightClass} flex flex-col justify-between px-5 sm:px-10 py-2`}
      >
        <div className="w-full h-[2px] bg-white/10 overflow-hidden rounded-full">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-cyan-400 via-pink-400 to-orange-400 will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        <div className="flex items-center justify-between gap-4 my-auto">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-zinc-400 shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
            <span>BANGALORE, INDIA</span>
            <span className="hidden sm:inline text-zinc-700">•</span>
            <span className="hidden sm:inline text-cyan-300/90">
              FULL STACK SOFTWARE ENGINEER
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-zinc-400 shrink-0">
            <span className="text-pink-300">[{activeFrame}]</span>
            <span ref={progressPercentRef} className="text-zinc-300">
              000%
            </span>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          HERO: SCROLL ZOOM & SUMMARY
      ====================================================================== */}
      <section
        id="about"
        ref={heroSectionRef}
        className="relative h-[220vh] w-full"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          <div
            ref={heroBgRef}
            className="absolute inset-0 will-change-transform"
            style={{
              filter: "blur(5px)",
              transform: "translate3d(0,0,0) scale(1.04)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80"
              alt="Background"
              className="h-full w-full object-cover object-center brightness-90 contrast-115"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#040406]/85 via-transparent to-[#040406]/90" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(4,4,6,0.92)_90%)]" />
          </div>

          <div
            ref={heroStreakRef}
            className="anamorphic-streak absolute left-0 right-0 h-[2px] pointer-events-none will-change-transform"
            style={{ top: "50%" }}
          />

          {/* Stage 1: Name & Title */}
          <div
            ref={heroTitleRef}
            className="relative z-10 flex flex-col items-center justify-center text-center px-4 pointer-events-none will-change-[transform,opacity]"
          >
            <div className="mb-5 flex flex-wrap items-center justify-center gap-3 px-4 py-1.5 rounded-full border border-white/15 bg-black/60 font-mono text-[10px] tracking-[0.28em] uppercase text-pink-300">
              <span>SOFTWARE ENGINEER III @ WALMART</span>
              <span className="text-zinc-600">|</span>
              <span className="text-cyan-300">EX-SABRE HOSPITALITY</span>
            </div>

            <h1
              className="font-display text-cinema-mask-space text-4xl sm:text-7xl md:text-[9.5rem] font-extrabold tracking-[0.14em] sm:tracking-[0.18em] uppercase leading-none select-none"
              style={{ fontFamily: "var(--font-syne), sans-serif" }}
            >
              ANURAG
            </h1>

            <p className="mt-6 max-w-3xl font-sans text-xs sm:text-base tracking-[0.22em] uppercase text-zinc-200 flex flex-wrap items-center justify-center gap-2">
              <span>FULL STACK SOFTWARE ENGINEER</span>
              <span className="text-pink-400">•</span>
              <span>JAVA & REACT</span>
            </p>
          </div>

          {/* Stage 2: Resume Summary */}
          <div
            ref={heroSummaryRef}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center will-change-[transform,opacity]"
            style={{
              opacity: 0,
              transform: "translate3d(0, 24px, 0)",
              pointerEvents: "none",
            }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-pink-400/40 bg-pink-500/10 font-mono text-[10px] tracking-[0.25em] uppercase text-pink-300 mb-4">
              <span>BANGALORE, INDIA • 3+ YEARS EXPERIENCE</span>
            </div>

            <h2
              className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-[0.05em] uppercase max-w-4xl leading-[1.1] text-white"
              style={{ fontFamily: "var(--font-syne), sans-serif" }}
            >
              FULL STACK{" "}
              <span
                className="font-serif italic font-normal lowercase text-cinema-mask-horizon text-4xl sm:text-6xl md:text-7xl"
                style={{ fontFamily: "var(--font-instrument), serif" }}
              >
                software engineer
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm sm:text-base text-zinc-200 leading-relaxed font-normal">
              Full Stack Software Engineer with 3+ years of experience building scalable Java microservices and responsive React.js web applications. Currently working as{" "}
              <span className="text-white font-semibold">SE 3 at Walmart</span>{" "}
              (previously at{" "}
              <span className="text-white font-semibold">Sabre Hospitality</span>), with a strong focus on backend architecture, secure payment integrations, and high system availability.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#experience"
                className="group flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-400 via-pink-400 to-orange-400 text-black font-mono text-xs font-semibold tracking-[0.2em] uppercase hover:scale-105 transition-transform"
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>EXPERIENCE & PROJECTS</span>
              </a>
              <a
                href="#travel"
                className="flex items-center gap-3 px-7 py-3.5 rounded-full border border-white/25 bg-black/70 text-white font-mono text-xs tracking-[0.2em] uppercase hover:border-pink-400 hover:text-pink-200 transition-colors"
              >
                <Compass className="w-3.5 h-3.5 text-pink-400" />
                <span>TRAVEL & PHOTOS</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          WORK EXPERIENCE, PROJECTS & SKILLS
      ====================================================================== */}
      <section
        id="experience"
        className="relative py-36 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto"
      >
        <DepthFocusSection>
          <div className="relative mb-16 border-l-2 border-pink-400 pl-6 sm:pl-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.28em] uppercase text-cyan-300 mb-3">
              <Cpu className="w-4 h-4" />
              <span>EXPERIENCE & EDUCATION</span>
            </div>

            <h2
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[0.06em] uppercase leading-none"
              style={{ fontFamily: "var(--font-syne), sans-serif" }}
            >
              WORK{" "}
              <span
                className="font-serif italic font-normal lowercase text-cinema-mask-horizon text-5xl sm:text-7xl lg:text-8xl"
                style={{ fontFamily: "var(--font-instrument), serif" }}
              >
                experience
              </span>
            </h2>
          </div>
        </DepthFocusSection>

        <DepthFocusSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Role List */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {EXPERIENCE_LIST.map((item, index) => {
                const isSelected = selectedExperience === index;
                return (
                  <button
                    key={item.index}
                    onClick={() => setSelectedExperience(index)}
                    className={`group text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden ${
                      isSelected
                        ? "border-pink-400/70 bg-gradient-to-br from-pink-500/10 via-[#0b0b0f] to-[#050507] opacity-100 scale-100 shadow-[0_12px_35px_rgba(0,0,0,0.8)]"
                        : "border-white/10 bg-[#08080c]/80 opacity-60 blur-[1px] hover:opacity-95 hover:blur-0"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-pink-300 mb-2">
                      <span>{item.index}</span>
                      <span className="text-orange-300">{item.year}</span>
                    </div>
                    <h3
                      className="font-display text-lg sm:text-xl font-bold tracking-wide text-white uppercase"
                      style={{ fontFamily: "var(--font-syne), sans-serif" }}
                    >
                      {item.role}
                    </h3>
                    <div className="flex items-center justify-between text-xs font-mono tracking-[0.14em] text-cyan-300 mt-1.5">
                      <span>{item.company}</span>
                      <span className="text-zinc-400 text-[10px]">{item.location}</span>
                    </div>
                  </button>
                );
              })}

              <div className="p-6 rounded-2xl border border-white/10 bg-[#08080c]/90 space-y-3 font-mono text-xs shadow-lg">
                <div className="text-[10px] tracking-[0.25em] uppercase text-pink-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <span>CONTACT</span>
                </div>
                <div className="text-zinc-200 truncate">
                  anuragcooldavkh@gmail.com
                </div>
                <div className="text-zinc-300">+91 8789499879</div>
                <a
                  href="https://linkedin.com/in/insideall"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-pink-300 transition-colors pt-1"
                >
                  <span>linkedin.com/in/insideall</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: Selected Role Details */}
            <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-white/15 bg-[#08080c]/95 shadow-[0_25px_70px_rgba(0,0,0,0.85)]">
              <div className="relative w-full aspect-[16/10] sm:aspect-[2.39/1] overflow-hidden bg-[#040406] group">
                <img
                  src={activeItem.backdrop}
                  alt={activeItem.role}
                  className="w-full h-full object-cover object-center brightness-80 contrast-115 scale-105 group-hover:scale-100 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-[#08080c]/35 to-transparent" />

                <div className="absolute top-3 sm:top-4 left-4 sm:left-5 right-4 sm:right-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.22em] uppercase">
                  <span className="px-2.5 py-1 rounded bg-black/80 border border-white/15 text-pink-300">
                    {activeItem.company}
                  </span>
                  <span className="hidden sm:inline-block px-2.5 py-1 rounded bg-black/80 border border-white/15 text-cyan-300">
                    {activeItem.domainSpec}
                  </span>
                </div>

                <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 right-4 sm:right-6">
                  <p
                    className="font-serif italic text-base sm:text-2xl md:text-3xl text-pink-100 leading-snug sm:leading-tight line-clamp-3"
                    style={{ fontFamily: "var(--font-instrument), serif" }}
                  >
                    {activeItem.summaryQuote}
                  </p>
                </div>
              </div>

              <div className="p-8 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3
                      className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white"
                      style={{ fontFamily: "var(--font-syne), sans-serif" }}
                    >
                      {activeItem.role} —{" "}
                      <span className="bg-gradient-to-r from-cyan-300 via-pink-300 to-orange-300 bg-clip-text text-transparent">
                        {activeItem.company}
                      </span>
                    </h3>
                  </div>
                  <span className="font-mono text-xs tracking-[0.2em] text-zinc-400">
                    {activeItem.year} • {activeItem.location}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {activeItem.overview}
                </p>

                <div className="mt-6 space-y-4">
                  {activeItem.highlights.map((h) => (
                    <div
                      key={h.title}
                      className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-pink-400/40 transition-colors"
                    >
                      <div className="font-mono text-[10px] tracking-[0.24em] uppercase text-pink-300">
                        {h.category}
                      </div>
                      <div className="font-sans text-sm sm:text-base font-semibold text-white mt-0.5">
                        {h.title}
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300 mt-1.5 leading-relaxed">
                        {h.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-white/10 my-6">
                  {activeItem.metrics.map((m) => (
                    <div key={m.label}>
                      <div
                        className="font-display text-2xl sm:text-3xl font-extrabold text-cinema-mask-horizon"
                        style={{ fontFamily: "var(--font-syne), sans-serif" }}
                      >
                        {m.value}
                      </div>
                      <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mt-1">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-zinc-400 mr-2">
                    TECH STACK:
                  </span>
                  {activeItem.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-[11px] font-mono tracking-wider bg-white/5 border border-white/15 text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </DepthFocusSection>

        {/* PROJECTS */}
        <DepthFocusSection className="mt-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-mono text-xs tracking-[0.3em] uppercase text-pink-300">
                PROJECTS
              </span>
              <h3
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-wide uppercase mt-1"
                style={{ fontFamily: "var(--font-syne), sans-serif" }}
              >
                KEY{" "}
                <span
                  className="font-serif italic font-normal lowercase text-cinema-mask-horizon"
                  style={{ fontFamily: "var(--font-instrument), serif" }}
                >
                  projects
                </span>
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, idx) => {
              const isOtherHovered =
                hoveredProject !== null && hoveredProject !== idx;
              return (
                <div
                  key={project.titlePlain}
                  onMouseEnter={() => setHoveredProject(idx)}
                  onMouseLeave={() => setHoveredProject(null)}
                  className={`group relative rounded-3xl overflow-hidden border bg-[#08080c]/95 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.8)] ${
                    isOtherHovered
                      ? "border-white/5 opacity-40 blur-[5px] scale-[0.97]"
                      : "border-white/15 hover:border-pink-400/70 opacity-100 blur-0 scale-100"
                  }`}
                >
                  <div className={`relative w-full ${project.aspectClass} overflow-hidden bg-[#040406]`}>
                    <img
                      src={project.image}
                      alt={project.titlePlain}
                      loading="lazy"
                      className="w-full h-full object-cover brightness-85 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-[#08080c]/25 to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase">
                      <span className="px-2.5 py-1 rounded bg-black/80 border border-white/15 text-cyan-300">
                        {project.code}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-black/80 border border-white/15 text-pink-300">
                        {project.domain}
                      </span>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="flex items-start justify-between gap-4">
                      <h4
                        className="font-display text-2xl sm:text-3xl font-extrabold tracking-wide uppercase text-white"
                        style={{ fontFamily: "var(--font-syne), sans-serif" }}
                      >
                        {project.titlePlain}{" "}
                        <span
                          className="font-serif italic font-normal lowercase text-pink-300 block sm:inline"
                          style={{ fontFamily: "var(--font-instrument), serif" }}
                        >
                          {project.titleItalic}
                        </span>
                      </h4>
                      <span className="p-2.5 rounded-full bg-white/10 text-white group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:via-pink-400 group-hover:to-orange-400 group-hover:text-black transition-colors shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                      {project.tagline}
                    </p>
                    <p className="mt-3 text-xs font-mono text-orange-300">
                      ▸ {project.impact}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
                      {project.specs.map((spec) => (
                        <span
                          key={spec}
                          className="text-[10px] font-mono tracking-[0.18em] text-zinc-400"
                        >
                          #{spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </DepthFocusSection>

        {/* TECHNICAL SKILLS */}
        <DepthFocusSection className="mt-24">
          <div className="mb-8">
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-cyan-300">
              SKILLS
            </span>
            <h3
              className="font-display text-2xl sm:text-4xl font-extrabold tracking-wide uppercase mt-1"
              style={{ fontFamily: "var(--font-syne), sans-serif" }}
            >
              TECHNICAL{" "}
              <span
                className="font-serif italic font-normal lowercase text-cinema-mask-horizon"
                style={{ fontFamily: "var(--font-instrument), serif" }}
              >
                skills
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILLS_GROUPS.map((group) => (
              <div
                key={group.category}
                className="p-7 rounded-2xl border border-white/10 bg-[#08080c]/90 hover:border-pink-400/50 transition-colors shadow-lg"
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase text-pink-300 mb-3">
                  <span>{group.category}</span>
                  <span className="text-cyan-300">{group.tag}</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 font-mono text-xs text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </DepthFocusSection>
      </section>

      {/* =====================================================================
          TRAVEL & HOBBIES
      ====================================================================== */}
      <section
        id="travel"
        className="relative py-24 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto border-t border-white/10"
      >
        <DepthFocusSection>
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-l-2 border-cyan-400 pl-6 sm:pl-10">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.3em] uppercase text-orange-300 mb-3">
                <Mountain className="w-4 h-4 text-pink-400" />
                <span>PERSONAL // TRAVEL & PHOTOGRAPHY</span>
              </div>
              <h2
                className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[0.06em] uppercase leading-none text-white"
                style={{ fontFamily: "var(--font-syne), sans-serif" }}
              >
                TRAVEL &{" "}
                <span
                  className="font-serif italic font-normal lowercase text-cinema-mask-space text-5xl sm:text-7xl lg:text-8xl"
                  style={{ fontFamily: "var(--font-instrument), serif" }}
                >
                  photos
                </span>
              </h2>
            </div>
          </div>
        </DepthFocusSection>

        <div className="space-y-24">
          {TRAVEL_STORIES.map((scene) => {
            const isTallFrame = scene.aspectRatio === "1.43:1";
            return (
              <DepthFocusSection key={scene.id}>
                <article
                  onClick={() => setActiveStoryModal(scene)}
                  className="group relative rounded-3xl overflow-hidden border border-white/15 bg-[#08080c] cursor-pointer hover:border-pink-400/70 transition-colors duration-500 shadow-[0_25px_70px_rgba(0,0,0,0.85)]"
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      isTallFrame
                        ? "min-h-[380px] sm:min-h-0 aspect-[4/3] sm:aspect-[1.43/1] max-h-[680px]"
                        : "min-h-[360px] sm:min-h-0 aspect-[16/10] sm:aspect-[2.39/1]"
                    }`}
                  >
                    <img
                      src={scene.image}
                      alt={scene.titlePlain}
                      loading="lazy"
                      className="h-full w-full object-cover object-center brightness-85 contrast-110 group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/95 via-[#050508]/35 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#050508]/85 via-[#050508]/20 to-transparent" />

                    <div className="absolute top-4 sm:top-5 left-4 sm:left-5 right-4 sm:right-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.22em] uppercase">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 sm:px-3 py-1 rounded-full border font-semibold ${
                            isTallFrame
                              ? "bg-black/80 border-pink-400/50 text-pink-200"
                              : "bg-black/80 border-cyan-400/50 text-cyan-200"
                          }`}
                        >
                          {scene.tag}
                        </span>
                        <span className="hidden md:inline-block px-3 py-1 rounded-full bg-black/80 border border-white/15 text-zinc-200">
                          {scene.elevation} • {scene.weather}
                        </span>
                      </div>

                      <div className="px-2.5 sm:px-3 py-1 rounded-full bg-black/80 border border-white/15 text-orange-300 flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 text-pink-400" />
                        <span>{scene.location}</span>
                      </div>
                    </div>

                    <div className="absolute bottom-5 sm:bottom-8 left-5 right-5 sm:left-12 sm:right-12 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
                      <div className="max-w-2xl">
                        <span className="font-mono text-[10px] sm:text-xs tracking-[0.24em] uppercase text-cyan-300">
                          {scene.subtitle}
                        </span>
                        <h3
                          className="mt-1.5 sm:mt-2 font-display text-2xl sm:text-5xl lg:text-6xl font-extrabold tracking-[0.06em] uppercase leading-none text-white"
                          style={{ fontFamily: "var(--font-syne), sans-serif" }}
                        >
                          {scene.titlePlain}{" "}
                          <span
                            className={`font-serif italic font-normal lowercase text-3xl sm:text-6xl lg:text-7xl bg-gradient-to-r ${scene.accent} bg-clip-text text-transparent`}
                            style={{ fontFamily: "var(--font-instrument), serif" }}
                          >
                            {scene.titleItalic}
                          </span>
                        </h3>
                        <p className="mt-2 sm:mt-4 font-sans text-xs sm:text-base text-zinc-200/95 max-w-xl line-clamp-2 sm:line-clamp-none">
                          {scene.summary}
                        </p>
                      </div>

                      <div className="shrink-0 flex items-center gap-3">
                        <div className="hidden sm:block w-24 h-16 rounded-xl overflow-hidden border border-white/25 shadow-lg group-hover:border-pink-400/70 transition-colors">
                          <img
                            src={scene.secondaryImage}
                            alt={`${scene.titlePlain} 2`}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <span className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-black/75 border border-white/25 text-[10px] sm:text-xs font-mono tracking-[0.2em] uppercase text-white group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:via-pink-400 group-hover:to-orange-400 group-hover:text-black group-hover:border-transparent transition-all">
                          <span>VIEW PHOTOS (2)</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </DepthFocusSection>
            );
          })}
        </div>

        {/* HOBBIES */}
        <DepthFocusSection className="mt-28">
          <div className="mb-10">
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-cyan-300">
              PERSONAL INTERESTS
            </span>
            <h3
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-wide uppercase mt-1"
              style={{ fontFamily: "var(--font-syne), sans-serif" }}
            >
              HOBBIES &{" "}
              <span
                className="font-serif italic font-normal lowercase text-cinema-mask-horizon"
                style={{ fontFamily: "var(--font-instrument), serif" }}
              >
                interests
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl border border-white/10 bg-[#08080c]/90 hover:border-pink-400/50 transition-colors shadow-lg">
              <Camera className="w-6 h-6 text-pink-400 mb-4" />
              <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-zinc-400">
                PHOTOGRAPHY
              </div>
              <h4
                className="font-display text-xl font-bold uppercase mt-1"
                style={{ fontFamily: "var(--font-syne), sans-serif" }}
              >
                LANDSCAPE & TRAVEL PHOTOS
              </h4>
              <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                Capturing photos during road trips and treks.
              </p>
            </div>

            <div className="p-7 rounded-2xl border border-white/10 bg-[#08080c]/90 hover:border-cyan-400/50 transition-colors shadow-lg">
              <Layers className="w-6 h-6 text-cyan-400 mb-4" />
              <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-zinc-400">
                TRAVEL
              </div>
              <h4
                className="font-display text-xl font-bold uppercase mt-1"
                style={{ fontFamily: "var(--font-syne), sans-serif" }}
              >
                MOTORCYCLES & TREKKING
              </h4>
              <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                Road trips and mountain trekking across India.
              </p>
            </div>

            <div className="p-7 rounded-2xl border border-white/10 bg-[#08080c]/90 hover:border-orange-400/50 transition-colors shadow-lg">
              <Sparkles className="w-6 h-6 text-orange-400 mb-4" />
              <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-zinc-400">
                TECH
              </div>
              <h4
                className="font-display text-xl font-bold uppercase mt-1"
                style={{ fontFamily: "var(--font-syne), sans-serif" }}
              >
                AI & AUTOMATION
              </h4>
              <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                Exploring LLMs, Ollama, and browser automation tools.
              </p>
            </div>
          </div>
        </DepthFocusSection>
      </section>

      {/* =====================================================================
          CONTACT
      ====================================================================== */}
      <section
        id="contact"
        className="relative py-40 px-6 border-t border-white/10 bg-gradient-to-b from-transparent to-[#020203] text-center"
      >
        <DepthFocusSection className="max-w-4xl mx-auto">
          <span className="font-mono text-xs tracking-[0.35em] uppercase text-pink-300">
            CONTACT
          </span>
          <h2
            className="mt-4 font-display text-4xl sm:text-6xl font-extrabold tracking-[0.08em] uppercase text-white"
            style={{ fontFamily: "var(--font-syne), sans-serif" }}
          >
            GET IN{" "}
            <span
              className="font-serif italic font-normal lowercase text-cinema-mask-horizon text-5xl sm:text-7xl"
              style={{ fontFamily: "var(--font-instrument), serif" }}
            >
              touch
            </span>
          </h2>
          <p className="mt-6 text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Software Engineer III at Walmart Global Tech • Bangalore, India.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:anuragcooldavkh@gmail.com"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-pink-400 to-orange-400 text-black font-mono text-xs font-semibold tracking-[0.2em] uppercase hover:opacity-90 transition-opacity"
            >
              <Mail className="w-4 h-4" />
              <span>anuragcooldavkh@gmail.com</span>
            </a>
            <a
              href="https://linkedin.com/in/insideall"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-cyan-400/40 bg-cyan-500/10 text-cyan-200 font-mono text-xs tracking-[0.2em] uppercase hover:bg-cyan-400 hover:text-black transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>linkedin.com/in/insideall</span>
            </a>
            <a
              href="tel:+918789499879"
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-white/20 bg-white/5 text-zinc-200 font-mono text-xs tracking-[0.2em] uppercase hover:border-pink-400/50 transition-colors"
            >
              <Phone className="w-4 h-4 text-pink-400" />
              <span>+91 8789499879</span>
            </a>
          </div>

          <div className="mt-24 pt-12 border-t border-white/10 font-mono text-[10px] tracking-[0.24em] uppercase text-zinc-400 space-y-2 leading-loose">
            <p>
              ANURAG • SOFTWARE ENGINEER III @ WALMART • EX-SABRE HOSPITALITY
            </p>
            <p>
              B.E. COMPUTER SCIENCE & ENGINEERING — SIDDAGANGA INSTITUTE OF TECHNOLOGY (CGPA: 9.62 / 10.0)
            </p>
          </div>
        </DepthFocusSection>
      </section>

      {/* =====================================================================
          STORY MODAL
      ====================================================================== */}
      {activeStoryModal && (
        <div className="fixed inset-0 z-50 bg-black/95 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-6 py-24">
            <div className="flex items-center justify-between border-b border-white/15 pb-5 mb-10">
              <div className="font-mono text-xs tracking-[0.25em] uppercase text-pink-300">
                {activeStoryModal.tag} — {activeStoryModal.location}
              </div>
              <button
                onClick={() => setActiveStoryModal(null)}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 text-xs font-mono tracking-[0.2em] uppercase text-zinc-200 hover:bg-pink-400 hover:text-black transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>CLOSE</span>
              </button>
            </div>

            <div
              className={`relative rounded-3xl overflow-hidden border border-white/15 mb-10 ${
                activeStoryModal.aspectRatio === "1.43:1"
                  ? "aspect-[1.43/1] max-h-[560px] w-full"
                  : "aspect-[2.39/1] w-full"
              }`}
            >
              <img
                src={activeStoryModal.image}
                alt={activeStoryModal.titlePlain}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <span className="font-mono text-xs tracking-[0.3em] uppercase text-cyan-300">
                  {activeStoryModal.coords} • {activeStoryModal.elevation}
                </span>
                <h2
                  className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-wide uppercase text-white"
                  style={{ fontFamily: "var(--font-syne), sans-serif" }}
                >
                  {activeStoryModal.titlePlain}{" "}
                  <span
                    className="font-serif italic font-normal lowercase text-pink-300"
                    style={{ fontFamily: "var(--font-instrument), serif" }}
                  >
                    {activeStoryModal.titleItalic}
                  </span>
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl border border-white/10 bg-[#08080c]/95 font-mono text-xs mb-10">
              <div>
                <span className="text-zinc-400 block text-[10px] tracking-[0.2em]">
                  ELEVATION & WEATHER
                </span>
                <span className="text-pink-300">
                  {activeStoryModal.elevation} • {activeStoryModal.weather}
                </span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[10px] tracking-[0.2em]">
                  REGION
                </span>
                <span className="text-cyan-300">{activeStoryModal.date}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[10px] tracking-[0.2em]">
                  COORDINATES
                </span>
                <span className="text-zinc-200">{activeStoryModal.coords}</span>
              </div>
            </div>

            <p className="text-xl text-pink-200/95 border-l-2 border-pink-400 pl-6 my-8">
              {activeStoryModal.summary}
            </p>

            <div className="space-y-6 text-zinc-200 text-base sm:text-lg leading-relaxed font-light">
              {activeStoryModal.story.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 rounded-2xl overflow-hidden border border-white/10 aspect-[2.39/1]">
              <img
                src={activeStoryModal.secondaryImage}
                alt="Secondary View"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
