"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const NAV_LINKS = ["Features", "How It Works", "Practice Modes"];

const FEATURES = [
  {
    icon: "🧠",
    title: "AI Mock Interviews",
    desc: "Simulate real interviews with an adaptive AI interviewer that adjusts to your skill level and role.",
    btn: "Start Mock",
    href: "/interview",
    color: "#6C63FF",
  },
  {
    icon: "📐",
    title: "Aptitude & Reasoning",
    desc: "Master quantitative aptitude, logical reasoning and verbal ability with 2000+ curated questions.",
    btn: "Practice Now",
    href: "/logical_reasoning",
    color: "#FF6584",
  },
  {
    icon: "💻",
    title: "Technical Interviews",
    desc: "Solve DSA problems, system design challenges, and domain-specific questions with live hints.",
    btn: "Start Technical",
    href: "/code",
    color: "#43D9AD",
  },
  {
    icon: "🗂️",
    title: "Previous Year Papers",
    desc: "Access company-wise and exam-wise previous year questions with detailed solutions.",
    btn: "Explore Papers",
    href: "/home",
    color: "#F59E0B",
  },
  {
    icon: "📊",
    title: "Performance Analytics",
    desc: "Track your progress with detailed reports, weak area identification, and improvement trends.",
    btn: "View Analytics",
    href: "/home",
    color: "#3B82F6",
  },
  {
    icon: "🎯",
    title: "Personalized Roadmap",
    desc: "Get a custom study plan based on your target company, role, and current skill assessment.",
    btn: "Get Roadmap",
    href: "/home",
    color: "#EC4899",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Create Your Profile",
    desc: "Tell us your target role, company, and experience level. Our AI builds your personalized prep plan.",
    icon: "👤",
  },
  {
    num: "02",
    title: "Practice Daily",
    desc: "Solve aptitude, reasoning, and technical questions. Each session adapts to strengthen your weak spots.",
    icon: "📚",
  },
  {
    num: "03",
    title: "Take Mock Interviews",
    desc: "Face realistic AI-powered interviews. Get instant feedback on answers, body language cues, and pacing.",
    icon: "🎤",
  },
  {
    num: "04",
    title: "Ace the Real One",
    desc: "Walk in confident. Review your feedback, fix the weak spots, and repeat until the answers feel natural.",
    icon: "🏆",
  },
];

const STATS = [
  { value: "AI", label: "Mock Interviews" },
  { value: "Voice", label: "Spoken Practice" },
  { value: "Code", label: "Technical Rounds" },
  { value: "Guest", label: "No Account Needed" },
];

const PRACTICE_MODES = [
  { title: "Voice mock interview", desc: "Answer out loud and get structured feedback on clarity, depth, and communication.", color: "#6C63FF" },
  { title: "Technical practice", desc: "Work through coding and CS questions with a built-in editor and explanations.", color: "#43D9AD" },
  { title: "Aptitude & reasoning", desc: "Practice the screening-round patterns companies use before technical interviews.", color: "#FF6584" },
];


export default function PrepNOVA() {
  const router = useRouter();
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Legacy inline-style object (plain objects + style functions).
  // Typed loosely until this page is migrated to Tailwind classes.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const styles: Record<string, any> = {
    root: {
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      background: "#080B14",
      color: "#E8ECF4",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "14px 48px",
      background: scrolled ? "rgba(8,11,20,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(108,99,255,0.15)" : "none",
      transition: "all 0.3s ease",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      fontWeight: 800,
      fontSize: 22,
      letterSpacing: "-0.5px",
      color: "#fff",
    },
    logoBadge: {
      background: "linear-gradient(135deg, #6C63FF, #43D9AD)",
      borderRadius: 8,
      padding: "4px 8px",
      fontSize: 13,
      fontWeight: 700,
      color: "#fff",
    },
    navLinks: {
      display: "flex",
      gap: 32,
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    navLink: {
      fontSize: 14,
      fontWeight: 500,
      color: "#9BA3B8",
      cursor: "pointer",
      transition: "color 0.2s",
      textDecoration: "none",
    },
    navCta: {
      background: "linear-gradient(135deg, #6C63FF, #5A52E0)",
      color: "#fff",
      border: "none",
      borderRadius: 10,
      padding: "10px 22px",
      fontSize: 14,
      fontWeight: 600,
      cursor: "pointer",
      letterSpacing: "0.2px",
    },

    // HERO
    hero: {
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "120px 48px 80px",
      position: "relative",
      overflow: "hidden",
      textAlign: "center",
    },
    heroBg: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(108,99,255,0.18) 0%, transparent 70%)",
      pointerEvents: "none",
    },
    heroBadge: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: "rgba(108,99,255,0.12)",
      border: "1px solid rgba(108,99,255,0.3)",
      borderRadius: 100,
      padding: "6px 16px",
      fontSize: 13,
      fontWeight: 600,
      color: "#A89FFF",
      marginBottom: 28,
      letterSpacing: "0.3px",
    },
    heroTitle: {
      fontSize: "clamp(38px, 6vw, 72px)",
      fontWeight: 900,
      lineHeight: 1.08,
      letterSpacing: "-2px",
      margin: "0 0 24px",
      maxWidth: 900,
    },
    heroGrad: {
      background: "linear-gradient(135deg, #6C63FF 0%, #43D9AD 50%, #FF6584 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    heroSub: {
      fontSize: 18,
      color: "#A7B2C8",
      maxWidth: 560,
      lineHeight: 1.7,
      marginBottom: 40,
    },
    heroBtns: {
      display: "flex",
      gap: 16,
      justifyContent: "center",
      flexWrap: "wrap",
    },
    btnPrimary: {
      background: "linear-gradient(135deg, #6C63FF, #5A52E0)",
      color: "#fff",
      border: "none",
      borderRadius: 12,
      padding: "14px 32px",
      fontSize: 15,
      fontWeight: 700,
      cursor: "pointer",
      letterSpacing: "0.2px",
      boxShadow: "0 0 30px rgba(108,99,255,0.4)",
      transition: "transform 0.2s, box-shadow 0.2s",
    },
    btnOutline: {
      background: "transparent",
      color: "#E8ECF4",
      border: "1.5px solid rgba(255,255,255,0.18)",
      borderRadius: 12,
      padding: "14px 32px",
      fontSize: 15,
      fontWeight: 600,
      cursor: "pointer",
      backdropFilter: "blur(8px)",
    },
    heroCard: {
      marginTop: 72,
      background: "linear-gradient(135deg, #1A1D2E 0%, #0F1220 100%)",
      border: "1px solid rgba(108,99,255,0.2)",
      borderRadius: 24,
      padding: "32px 48px",
      display: "flex",
      gap: 64,
      justifyContent: "center",
      flexWrap: "wrap",
      width: "100%",
      maxWidth: 900,
      boxShadow: "0 0 60px rgba(108,99,255,0.08)",
    },
    statItem: {
      textAlign: "center",
    },
    statValue: {
      fontSize: 38,
      fontWeight: 900,
      background: "linear-gradient(135deg, #6C63FF, #43D9AD)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      letterSpacing: "-1px",
    },
    statLabel: {
      fontSize: 13,
      color: "#8A94AC",
      fontWeight: 500,
      marginTop: 4,
    },

    // SECTION
    section: {
      padding: "96px 48px",
      maxWidth: 1200,
      margin: "0 auto",
    },
    sectionTag: {
      display: "inline-block",
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: "2px",
      color: "#6C63FF",
      textTransform: "uppercase",
      marginBottom: 14,
    },
    sectionTitle: {
      fontSize: "clamp(28px, 4vw, 44px)",
      fontWeight: 900,
      letterSpacing: "-1.5px",
      lineHeight: 1.1,
      margin: "0 0 16px",
    },
    sectionSub: {
      fontSize: 16,
      color: "#8A94AC",
      maxWidth: 480,
      lineHeight: 1.7,
    },

    // FEATURES GRID
    featGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
      gap: 20,
      marginTop: 56,
    },
    featCard: (color: string, hovered: boolean) => ({
      background: hovered ? "rgba(26,29,46,0.95)" : "rgba(13,16,30,0.7)",
      border: `1px solid ${hovered ? color + "55" : "rgba(255,255,255,0.06)"}`,
      borderRadius: 20,
      padding: "32px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      transform: hovered ? "translateY(-4px)" : "none",
      boxShadow: hovered ? `0 20px 60px ${color}20` : "none",
    }),
    featIcon: (color: string) => ({
      width: 52,
      height: 52,
      borderRadius: 14,
      background: color + "18",
      border: `1px solid ${color}30`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 24,
      marginBottom: 20,
    }),
    featTitle: {
      fontSize: 18,
      fontWeight: 700,
      marginBottom: 10,
      letterSpacing: "-0.3px",
    },
    featDesc: {
      fontSize: 14,
      color: "#8A94AC",
      lineHeight: 1.7,
      marginBottom: 24,
    },
    featBtn: (color: string) => ({
      display: "inline-block",
      background: color + "18",
      color: color,
      border: `1px solid ${color}40`,
      borderRadius: 100,
      padding: "7px 18px",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
    }),

    // HOW IT WORKS
    howSection: {
      padding: "96px 48px",
      background: "rgba(108,99,255,0.03)",
      borderTop: "1px solid rgba(255,255,255,0.04)",
      borderBottom: "1px solid rgba(255,255,255,0.04)",
    },
    howInner: {
      maxWidth: 1200,
      margin: "0 auto",
    },
    stepsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
      gap: 24,
      marginTop: 56,
      position: "relative",
    },
    stepCard: {
      background: "rgba(13,16,30,0.8)",
      border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: 20,
      padding: "32px 28px",
      position: "relative",
    },
    stepNum: {
      fontSize: 56,
      fontWeight: 900,
      color: "rgba(108,99,255,0.12)",
      lineHeight: 1,
      marginBottom: 16,
      letterSpacing: "-3px",
    },
    stepIcon: {
      fontSize: 32,
      marginBottom: 16,
    },
    stepTitle: {
      fontSize: 18,
      fontWeight: 700,
      marginBottom: 10,
    },
    stepDesc: {
      fontSize: 14,
      color: "#8A94AC",
      lineHeight: 1.7,
    },

    // TESTIMONIALS
    testGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
      gap: 20,
      marginTop: 56,
    },
    testCard: (hovered: boolean) => ({
      background: hovered ? "rgba(26,29,46,0.98)" : "rgba(13,16,30,0.7)",
      border: `1px solid ${hovered ? "rgba(108,99,255,0.3)" : "rgba(255,255,255,0.06)"}`,
      borderRadius: 20,
      padding: "28px",
      transition: "all 0.3s ease",
      transform: hovered ? "translateY(-3px)" : "none",
      cursor: "default",
    }),
    testTop: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      marginBottom: 18,
    },
    avatar: (color: string) => ({
      width: 44,
      height: 44,
      borderRadius: 12,
      background: `linear-gradient(135deg, ${color}88, ${color}44)`,
      border: `1px solid ${color}60`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 800,
      fontSize: 14,
      color: "#fff",
      flexShrink: 0,
    }),
    testName: {
      fontSize: 15,
      fontWeight: 700,
    },
    testRole: {
      fontSize: 12,
      color: "#8A94AC",
      marginTop: 2,
    },
    testText: {
      fontSize: 14,
      color: "#A7B2C8",
      lineHeight: 1.75,
    },

    // PRICING
    pricGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 20,
    marginTop: 56,
},
    pricCard: (highlight: boolean) => ({
      display: "flex",
      flexDirection: "column",
      background: highlight
        ? `linear-gradient(160deg, rgba(108,99,255,0.15) 0%, rgba(67,217,173,0.08) 100%)`
        : "rgba(13,16,30,0.7)",
      border: highlight ? "1.5px solid rgba(108,99,255,0.5)" : "1px solid rgba(255,255,255,0.06)",
      borderRadius: 24,
      padding: "36px 28px",
      position: "relative",
      boxShadow: highlight ? "0 0 60px rgba(108,99,255,0.12)" : "none",
    }),
    pricBadge: {
      position: "absolute",
      top: -14,
      left: "50%",
      transform: "translateX(-50%)",
      background: "linear-gradient(135deg, #6C63FF, #43D9AD)",
      color: "#fff",
      borderRadius: 100,
      padding: "4px 16px",
      fontSize: 12,
      fontWeight: 700,
      whiteSpace: "nowrap",
    },
    pricName: {
      fontSize: 14,
      fontWeight: 700,
      color: "#8A94AC",
      letterSpacing: "1px",
      textTransform: "uppercase",
      marginBottom: 12,
    },
    pricPrice: {
      fontSize: 44,
      fontWeight: 900,
      letterSpacing: "-2px",
      lineHeight: 1,
    },
    pricPer: {
      fontSize: 15,
      color: "#8A94AC",
      fontWeight: 400,
    },
    pricFeatures: {
      listStyle: "none",
      margin: "28px 0",
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: 12,
    },
    pricFeat: {
      fontSize: 14,
      color: "#9BA3B8",
      display: "flex",
      alignItems: "center",
      gap: 10,
    },
    pricCheck: (color: string) => ({
      width: 20,
      height: 20,
      borderRadius: 6,
      background: color + "20",
      border: `1px solid ${color}40`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 11,
      color: color,
      flexShrink: 0,
    }),
    pricBtn: (highlight: boolean) => ({
      marginTop: "auto",
      width: "100%",
      background: highlight ? "linear-gradient(135deg, #6C63FF, #43D9AD)" : "rgba(255,255,255,0.06)",
      color: highlight ? "#fff" : "#9BA3B8",
      border: highlight ? "none" : "1px solid rgba(255,255,255,0.1)",
      borderRadius: 12,
      padding: "13px",
      fontSize: 14,
      fontWeight: 700,
      cursor: "pointer",
      letterSpacing: "0.3px",
    }),

    // CTA SECTION
    ctaSection: {
      padding: "80px 48px",
      textAlign: "center",
    },
    ctaBox: {
      background: "linear-gradient(135deg, rgba(108,99,255,0.15) 0%, rgba(67,217,173,0.08) 50%, rgba(255,101,132,0.08) 100%)",
      border: "1px solid rgba(108,99,255,0.25)",
      borderRadius: 32,
      padding: "72px 48px",
      maxWidth: 800,
      margin: "0 auto",
      position: "relative",
      overflow: "hidden",
    },
    ctaGlow: {
      position: "absolute",
      width: 400,
      height: 400,
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      pointerEvents: "none",
    },
    footer: {
      borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "32px 48px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 16,
    },
    footerText: {
      fontSize: 13,
      color: "#3A4055",
    },
  };

  return (
    <div style={styles.root}>
      {/* Google Font Import */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080B14; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #080B14; }
        ::-webkit-scrollbar-thumb { background: rgba(108,99,255,0.3); border-radius: 3px; }
        .hero-btn-primary:hover { transform: translateY(-2px) !important; box-shadow: 0 0 50px rgba(108,99,255,0.55) !important; }
        @media (max-width: 820px) { .landing-nav-links { display: none !important; } }
      `}</style>

      {/* NAV */}
      <nav style={styles.nav}>
        <div style={styles.logo}>
          <span style={styles.logoBadge}>PN</span>
          PrepNOVA
        </div>
        <ul className="landing-nav-links" style={styles.navLinks}>
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase().replace(/ /g, "-")}`}
                style={{ ...styles.navLink, color: activeNav === l ? "#fff" : "#9BA3B8" }}
                onMouseEnter={() => setActiveNav(l)}
                onMouseLeave={() => setActiveNav(null)}
              >{l}</a>
            </li>
          ))}
        </ul>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <button style={{ background: "none", border: "none", color: "#C6CEE2", fontSize: 14, fontWeight: 600, cursor: "pointer" }} onClick={() => router.push("/sign-in")}>Sign in</button>
          <button style={styles.navCta} onClick={() => router.push("/home")}>Get Started Free →</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.heroBg} />
        <div style={styles.heroBadge}>
          <span>⚡</span> AI-Powered Interview Prep Platform
        </div>
        <h1 style={styles.heroTitle}>
          Crack Your Dream Job
          <br />
          <span style={styles.heroGrad}>Before the Interview.</span>
        </h1>
        <p style={styles.heroSub}>
          Master aptitude, reasoning, and technical interviews with adaptive AI mock sessions. Real questions. Real feedback. Real results.
        </p>
        <div style={styles.heroBtns}>
          <button className="hero-btn-primary" style={styles.btnPrimary} onClick={() => router.push("/home")}>
            🚀 Start Practicing Free
          </button>
          <button style={styles.btnOutline} onClick={() => router.push("/interview")}>
            ▶ Try a Mock Interview
          </button>
        </div>
        <div style={styles.heroCard}>
          {STATS.map((s) => (
            <div key={s.label} style={styles.statItem}>
              <div style={styles.statValue}>
                {s.value}
              </div>
              <div style={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ ...styles.section, paddingTop: 48 }}>
        <span style={styles.sectionTag}>What We Offer</span>
        <h2 style={styles.sectionTitle}>Everything You Need<br />to <span style={styles.heroGrad}>Prepare & Succeed</span></h2>
        <p style={styles.sectionSub}>One platform for all your interview preparation needs — from aptitude to AI mock rounds.</p>
        <div style={styles.featGrid}>
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              style={styles.featCard(f.color, hoveredCard === i)}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={styles.featIcon(f.color)}>{f.icon}</div>
              <div style={styles.featTitle}>{f.title}</div>
              <div style={styles.featDesc}>{f.desc}</div>
              <button style={{ ...styles.featBtn(f.color), background: "none", border: "none", cursor: "pointer", padding: 0 }} onClick={() => router.push(f.href ?? "/home")}>{f.btn} →</button>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={styles.howSection}>
        <div style={styles.howInner}>
          <span style={styles.sectionTag}>Process</span>
          <h2 style={styles.sectionTitle}>
            How PrepNOVA <span style={styles.heroGrad}>Works</span>
          </h2>
          <p style={styles.sectionSub}>A clear practice loop: choose a role, answer, review feedback, and improve.</p>
          <div style={styles.stepsGrid}>
            {STEPS.map((s, i) => (
              <div key={s.num} style={styles.stepCard}>
                <div style={styles.stepNum}>{s.num}</div>
                <div style={styles.stepIcon}>{s.icon}</div>
                <div style={styles.stepTitle}>{s.title}</div>
                <div style={styles.stepDesc}>{s.desc}</div>
                {i < STEPS.length - 1 && (
                  <div style={{
                    position: "absolute",
                    right: -12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "rgba(108,99,255,0.3)",
                    fontSize: 20,
                    zIndex: 2,
                    display: "none",
                  }}>→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRACTICE MODES */}
      <section id="practice-modes" style={styles.section}>
        <span style={styles.sectionTag}>Practice Modes</span>
        <h2 style={styles.sectionTitle}>Practice the <span style={styles.heroGrad}>Real Rounds</span></h2>
        <p style={styles.sectionSub}>PrepNova is an early product built for honest, repeatable interview practice — no inflated claims, just tools you can try right now.</p>
        <div style={styles.testGrid}>
          {PRACTICE_MODES.map((m) => (
            <div key={m.title} style={styles.testCard(false)}>
              <div style={{ ...styles.avatar(m.color), marginBottom: 16 }}>PN</div>
              <div style={styles.testName}>{m.title}</div>
              <p style={{ ...styles.testText, marginTop: 10 }}>{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaBox}>
          <div style={styles.ctaGlow} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🚀</div>
            <h2 style={{ ...styles.sectionTitle, marginBottom: 16, textAlign: "center" }}>
              Ready to <span style={styles.heroGrad}>Crack It?</span>
            </h2>
            <p style={{ ...styles.sectionSub, textAlign: "center", margin: "0 auto 36px" }}>
              Start as a guest, or create an account to save your interviews and feedback.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button style={{ ...styles.btnPrimary, fontSize: 16, padding: "16px 40px" }} onClick={() => router.push("/home")}>
                Start Free Today →
              </button>
              <button style={{ ...styles.btnOutline, fontSize: 16, padding: "16px 40px" }} onClick={() => router.push("/sign-in")}>
                Sign In
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={{ ...styles.logo, fontSize: 18 }}>
          <span style={{ ...styles.logoBadge, fontSize: 11 }}>PN</span>
          PrepNOVA
        </div>
        <div style={styles.footerText}>
          © 2026 PrepNOVA. Built to help you succeed.
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          <a href="/home" style={{ ...styles.footerText, color: "#8A94AC", textDecoration: "none" }}>Dashboard</a>
          <a href="/sign-in" style={{ ...styles.footerText, color: "#8A94AC", textDecoration: "none" }}>Sign in</a>
          <a href="/sign-up" style={{ ...styles.footerText, color: "#8A94AC", textDecoration: "none" }}>Sign up</a>
        </div>
      </footer>
    </div>
  );
}