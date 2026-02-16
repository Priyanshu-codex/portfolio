import { useState, useEffect, useRef } from "react";

const FontLink = () => (
  <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');`}</style>
);

function useIsMobile() {
  const [m, setM] = useState(false);
  useEffect(() => { const c = () => setM(window.innerWidth <= 768); c(); window.addEventListener("resize", c); return () => window.removeEventListener("resize", c); }, []);
  return m;
}

const GlobalStyle = () => (
  <style>{`
    :root {
      --gold:#c9a961; --gold-light:#e5d4a8; --gold-dim:rgba(201,169,97,.12);
      --dark:#080808; --dark2:#0f0f0f; --dark3:#161616; --dark4:#1e1e1e;
      --text:#f0ece4; --muted:#6a6258; --border:rgba(201,169,97,.15);
      --glow:0 0 40px rgba(201,169,97,.22);
    }
    *,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
    html{scroll-behavior:smooth;-webkit-text-size-adjust:100%;text-size-adjust:100%;}
    body{font-family:'DM Sans',sans-serif;background:var(--dark);color:var(--text);overflow-x:hidden;-webkit-font-smoothing:antialiased;padding-bottom:env(safe-area-inset-bottom);}
    ::-webkit-scrollbar{width:2px;}::-webkit-scrollbar-track{background:var(--dark);}::-webkit-scrollbar-thumb{background:var(--gold);border-radius:2px;}
    input,textarea{outline:none;-webkit-appearance:none;appearance:none;border-radius:8px;font-size:16px;}
    button{cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;}
    a{text-decoration:none;-webkit-tap-highlight-color:transparent;}

    /* ── Keyframes ── */
    @keyframes fadeUp{from{opacity:0;transform:translateY(50px)}to{opacity:1;transform:none}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
    @keyframes floatSlow{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-7px) rotate(4deg)}}
    @keyframes loaderBar{from{width:0}to{width:100%}}
    @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
    @keyframes glitch1{0%,92%,100%{transform:translate(0);filter:none}93%{transform:translate(-4px,2px);filter:hue-rotate(90deg)}95%{transform:translate(4px,-2px);filter:hue-rotate(-90deg)}}
    @keyframes glitch2{0%,92%,100%{transform:translate(0);filter:none}93%{transform:translate(4px,-2px);filter:hue-rotate(-90deg)}95%{transform:translate(-4px,2px);filter:hue-rotate(90deg)}}
    @keyframes scrollBob{0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(8px)}}
    @keyframes aurora{0%,100%{transform:translate(-50%,-50%) rotate(0deg) scale(1)}33%{transform:translate(-50%,-50%) rotate(120deg) scale(1.1)}66%{transform:translate(-50%,-50%) rotate(240deg) scale(.9)}}
    @keyframes orbPulse{0%,100%{transform:scale(1);opacity:.6}50%{transform:scale(1.18);opacity:1}}
    @keyframes scanLine{0%{top:-2px}100%{top:100%}}
    @keyframes typeFlash{0%,49%{opacity:1}50%,99%{opacity:0}}
    @keyframes borderPulse{0%,100%{border-color:var(--border)}50%{border-color:rgba(201,169,97,.5)}}
    @keyframes bgBreath{0%,100%{background-size:100% 100%}50%{background-size:110% 110%}}
    @keyframes slideInLeft{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:none}}
    @keyframes spin{to{transform:rotate(360deg)}}

    /* ── Scroll reveal classes ── */
    .rv  {opacity:0;transform:translateY(55px);transition:opacity .9s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1);}
    .rv.on{opacity:1;transform:none;}
    .rvl {opacity:0;transform:translateX(-65px);transition:opacity .9s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1);}
    .rvl.on{opacity:1;transform:none;}
    .rvr {opacity:0;transform:translateX(65px);transition:opacity .9s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1);}
    .rvr.on{opacity:1;transform:none;}
    .rvs {opacity:0;transform:scale(.9);transition:opacity .9s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1);}
    .rvs.on{opacity:1;transform:none;}

    /* ── Shimmer text ── */
    .shim{background:linear-gradient(120deg,var(--gold) 0%,var(--gold-light) 30%,#fff 50%,var(--gold-light) 70%,var(--gold) 100%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:shimmer 4s linear infinite;}

    /* ── Film grain overlay ── */
    body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:9998;opacity:.025;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='g'%3E%3CfeTurbulence baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");mix-blend-mode:overlay;}

    /* ── Mobile Responsive (iPhone 12 Pro 390px) ── */
    @media(max-width:768px){
      .nav-wrap{padding:.85rem 1rem !important;}
      .nav-desktop{display:none !important;}
      .nav-ham{display:flex !important;}
      .hero-section{padding:6rem 1.2rem 3.5rem !important;min-height:100dvh !important;}
      .hero-badge{font-size:.6rem !important;letter-spacing:1.5px !important;padding:.3rem .85rem !important;}
      .hero-name{font-size:clamp(2.3rem,11vw,3.2rem) !important;line-height:1.08 !important;}
      .hero-sub{font-size:1rem !important;}
      .hero-cta{flex-direction:column !important;align-items:stretch !important;max-width:300px !important;margin:0 auto !important;gap:.7rem !important;}
      .hero-cta button{width:100% !important;min-height:50px !important;padding:.9rem 1rem !important;}
      .hero-scroll{display:none !important;}
      .hero-stats{gap:1.5rem !important;margin-top:2.5rem !important;}
      .sec-wrap{padding:3.5rem 1.2rem !important;}
      .sec-title{font-size:clamp(1.8rem,9vw,2.6rem) !important;margin-bottom:2rem !important;}
      .about-grid{grid-template-columns:1fr !important;gap:2rem !important;}
      .stats-row{gap:.5rem !important;}
      .stat-box{padding:.85rem .4rem !important;}
      .stat-num{font-size:1.7rem !important;}
      .stat-label{font-size:.62rem !important;}
      .code-card{font-size:.7rem !important;padding:1rem !important;line-height:1.7 !important;}
      .skills-grid{grid-template-columns:1fr !important;gap:1rem !important;}
      .projects-grid{grid-template-columns:1fr !important;gap:1.2rem !important;}
      .proj-img{height:148px !important;}
      .contact-grid{grid-template-columns:1fr !important;gap:2rem !important;}
      .form-wrap{padding:1.2rem !important;}
      .footer-main{padding:2rem 1.2rem 0 !important;}
      .footer-top{flex-direction:column !important;gap:.9rem !important;align-items:flex-start !important;}
      .footer-grid{grid-template-columns:1fr !important;gap:1.8rem !important;padding:2rem 0 !important;}
      .aurora-wrap{opacity:.25 !important;}
    }
    @media(max-width:390px){
      .hero-name{font-size:2.15rem !important;}
      .stat-num{font-size:1.5rem !important;}
      .sec-wrap{padding:3rem 1rem !important;}
      .form-wrap{padding:1rem !important;}
    }
    @media(max-width:768px) and (orientation:landscape){
      .hero-section{min-height:auto !important;padding:5rem 1.5rem 2.5rem !important;}
    }
  `}</style>
);

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("on"); }), { threshold: 0.07 });
    document.querySelectorAll(".rv,.rvl,.rvr,.rvs").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ── Aurora Background ── */
function Aurora() {
  return (
    <div className="aurora-wrap" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "25%", left: "35%", width: "130vw", height: "130vh", background: "conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(201,169,97,.05) 60deg, rgba(201,169,97,.09) 120deg, transparent 180deg, rgba(120,90,40,.04) 240deg, transparent 360deg)", animation: "aurora 20s linear infinite", transformOrigin: "50% 50%", filter: "blur(90px)" }} />
      <div style={{ position: "absolute", top: "-15%", right: "-15%", width: "75vw", height: "75vw", background: "radial-gradient(circle, rgba(201,169,97,.07) 0%, transparent 65%)", animation: "orbPulse 9s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "-15%", left: "-8%", width: "60vw", height: "60vw", background: "radial-gradient(circle, rgba(201,169,97,.05) 0%, transparent 65%)", animation: "orbPulse 13s ease-in-out infinite reverse" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "100%", height: "100%", background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,169,97,.02) 0%, transparent 70%)" }} />
    </div>
  );
}

/* ── Particles ── */
function Particles() {
  const ref = useRef();
  const isMobile = useIsMobile();
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let W = canvas.width = window.innerWidth, H = canvas.height = window.innerHeight;
    const n = isMobile ? 18 : 55;
    const pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.5 + .3, dx: (Math.random() - .5) * .28, dy: (Math.random() - .5) * .28, o: Math.random() * .45 + .1, ph: Math.random() * Math.PI * 2 }));
    let frame = 0, raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H); frame++;
      pts.forEach(p => {
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > W) p.dx *= -1;
        if (p.y < 0 || p.y > H) p.dy *= -1;
        const pulse = .7 + .3 * Math.sin(frame * .018 + p.ph);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,169,97,${p.o * pulse})`; ctx.fill();
      });
      if (!isMobile) pts.forEach((a, i) => pts.slice(i + 1).forEach(b => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 115) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = `rgba(201,169,97,${.08 * (1 - d / 115)})`; ctx.lineWidth = .5; ctx.stroke(); }
      }));
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, [isMobile]);
  return <canvas ref={ref} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />;
}

/* ── Loader ── */
function Loader({ done }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "var(--dark)", zIndex: 99999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2rem", opacity: done ? 0 : 1, visibility: done ? "hidden" : "visible", transition: "opacity .9s ease, visibility .9s" }}>
      <div style={{ display: "flex", gap: 1 }}>
        {"PRIYANSHU".split("").map((ch, i) => (
          <span key={i} style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2.5rem,8vw,5rem)", fontWeight: 700, color: "var(--gold)", letterSpacing: 5, display: "inline-block", animation: `fadeUp .65s cubic-bezier(.16,1,.3,1) ${i * .08}s both` }}>{ch}</span>
        ))}
      </div>
      <div style={{ width: 220, height: 1, background: "var(--border)", borderRadius: 1, overflow: "hidden" }}>
        <div style={{ height: "100%", background: "linear-gradient(90deg,var(--gold),var(--gold-light),var(--gold))", backgroundSize: "200% auto", animation: "loaderBar 1.7s cubic-bezier(.4,0,.2,1) forwards, shimmer 2s linear infinite" }} />
      </div>
      <p style={{ color: "var(--muted)", fontSize: ".68rem", letterSpacing: 4, textTransform: "uppercase", animation: "fadeIn .8s ease 1.2s both" }}>Loading Portfolio</p>
    </div>
  );
}

/* ── Scroll Progress ── */
function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const h = () => { const d = document.body.scrollHeight - window.innerHeight; setPct(d > 0 ? window.scrollY / d * 100 : 0); };
    window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 2, zIndex: 99998, background: "transparent" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg,var(--gold),var(--gold-light),var(--gold))", backgroundSize: "200% auto", animation: "shimmer 3s linear infinite", transition: "width .12s linear", boxShadow: "0 0 14px rgba(201,169,97,.7), 0 0 40px rgba(201,169,97,.3)" }} />
    </div>
  );
}

/* ── Navbar ── */
function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();
  useEffect(() => { const h = () => setScrolled(window.scrollY > 60); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);
  useEffect(() => { if (!isMobile) setOpen(false); }, [isMobile]);
  const go = id => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  const items = ["about", "skills", "projects", "contact"];
  return (
    <>
      <nav className="nav-wrap" style={{ position: "fixed", top: 0, width: "100%", zIndex: 1000, padding: scrolled ? ".7rem 3rem" : "1.1rem 3rem", background: scrolled ? "rgba(8,8,8,.97)" : "rgba(8,8,8,.65)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", borderBottom: `1px solid ${scrolled ? "var(--border)" : "transparent"}`, display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all .4s cubic-bezier(.4,0,.2,1)" }}>
        <div onClick={() => go("home")} style={{ display: "flex", alignItems: "center", gap: ".6rem", cursor: "pointer" }}>
          <div style={{ width: 36, height: 36, border: "1.5px solid var(--gold)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", transition: "all .3s ease" }}
            onMouseEnter={e => e.currentTarget.style.background = "var(--gold)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--gold)" }}>PM</span>
          </div>
        </div>
        <ul className="nav-desktop" style={{ display: "flex", gap: ".35rem", listStyle: "none", alignItems: "center" }}>
          {items.map(id => (
            <li key={id}><button onClick={() => go(id)} style={{ background: active === id ? "rgba(201,169,97,.1)" : "transparent", border: `1px solid ${active === id ? "var(--gold)" : "transparent"}`, color: active === id ? "var(--gold)" : "var(--muted)", padding: ".46rem 1.2rem", borderRadius: 30, fontFamily: "'DM Sans',sans-serif", fontSize: ".83rem", fontWeight: active === id ? 600 : 400, letterSpacing: .8, transition: "all .3s ease" }}
              onMouseEnter={e => { if (active !== id) { e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.borderColor = "rgba(201,169,97,.35)"; } }}
              onMouseLeave={e => { if (active !== id) { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "transparent"; } }}>
              {id[0].toUpperCase() + id.slice(1)}</button></li>
          ))}
        </ul>
        <button className="nav-ham" onClick={() => setOpen(o => !o)} aria-label="Toggle menu" style={{ display: "none", flexDirection: "column", justifyContent: "center", gap: 5, background: "none", border: "none", padding: 8, minWidth: 44, minHeight: 44 }}>
          {[0, 1, 2].map(i => <span key={i} style={{ width: 22, height: 2, background: "var(--gold)", display: "block", borderRadius: 2, transition: "all .3s ease", opacity: i === 1 && open ? 0 : 1, transform: i === 0 && open ? "rotate(45deg) translate(5px,5px)" : i === 1 && open ? "scaleX(0)" : i === 2 && open ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />)}
        </button>
      </nav>
      {open && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(8,8,8,.98)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1.1rem", zIndex: 999, paddingBottom: "env(safe-area-inset-bottom)" }}>
          <div style={{ position: "absolute", top: "20%", left: "8%", width: 1, height: "60%", background: "linear-gradient(to bottom,transparent,var(--border),transparent)" }} />
          <div style={{ position: "absolute", top: "20%", right: "8%", width: 1, height: "60%", background: "linear-gradient(to bottom,transparent,var(--border),transparent)" }} />
          {items.map((id, i) => (
            <button key={id} onClick={() => go(id)} style={{ background: active === id ? "rgba(201,169,97,.07)" : "none", border: `1px solid ${active === id ? "var(--gold)" : "var(--border)"}`, color: active === id ? "var(--gold)" : "var(--text)", fontSize: "1.45rem", fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic", padding: ".85rem 0", borderRadius: 8, width: "76%", maxWidth: 280, minHeight: 56, animation: `fadeUp .4s cubic-bezier(.16,1,.3,1) ${i * .08}s both` }}>
              {id[0].toUpperCase() + id.slice(1)}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

/* ── Typing hook ── */
function useTyping(words) {
  const [text, setText] = useState(""); const [wIdx, setWIdx] = useState(0); const [del, setDel] = useState(false); const [cIdx, setCIdx] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      const word = words[wIdx];
      if (!del) { setText(word.substring(0, cIdx + 1)); setCIdx(c => c + 1); if (cIdx + 1 === word.length) { setTimeout(() => setDel(true), 1800); return; } }
      else { setText(word.substring(0, cIdx - 1)); setCIdx(c => c - 1); if (cIdx - 1 === 0) { setDel(false); setWIdx(i => (i + 1) % words.length); } }
    }, del ? 48 : 90);
    return () => clearTimeout(t);
  }, [cIdx, del, wIdx, words]);
  return text;
}

/* ── Hero ── */
function Hero() {
  const text = useTyping(["Software Developer", "Full Stack Developer", "Problem Solver", "DSA Enthusiast", "Tech Explorer 🚀"]);
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const [mp, setMp] = useState({ x: 0, y: 0 });
  const isMobile = useIsMobile();
  useEffect(() => {
    if (isMobile) return;
    const h = e => setMp({ x: e.clientX / window.innerWidth - .5, y: e.clientY / window.innerHeight - .5 });
    window.addEventListener("mousemove", h); return () => window.removeEventListener("mousemove", h);
  }, [isMobile]);

  return (
    <section id="home" className="hero-section" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "7rem 2rem 5rem", position: "relative", background: "var(--dark)" }}>
      {/* Mouse-follow radial */}
      {!isMobile && <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: `radial-gradient(ellipse 55% 50% at ${50 + mp.x * 22}% ${45 + mp.y * 22}%, rgba(201,169,97,.08), transparent 70%)`, transition: "background .6s ease" }} />}
      {/* Grid lines decoration */}
      <div style={{ position: "absolute", top: "12%", left: 0, right: 0, height: 1, background: "linear-gradient(to right,transparent 5%,var(--border) 25%,var(--border) 75%,transparent 95%)", opacity: .45 }} />
      <div style={{ position: "absolute", bottom: "12%", left: 0, right: 0, height: 1, background: "linear-gradient(to right,transparent 5%,var(--border) 25%,var(--border) 75%,transparent 95%)", opacity: .45 }} />
      {/* Corner marks */}
      {!isMobile && <>
        <div style={{ position: "absolute", top: "8%", left: "8%", width: 20, height: 20, borderTop: "1px solid var(--gold)", borderLeft: "1px solid var(--gold)", opacity: .5 }} />
        <div style={{ position: "absolute", top: "8%", right: "8%", width: 20, height: 20, borderTop: "1px solid var(--gold)", borderRight: "1px solid var(--gold)", opacity: .5 }} />
        <div style={{ position: "absolute", bottom: "8%", left: "8%", width: 20, height: 20, borderBottom: "1px solid var(--gold)", borderLeft: "1px solid var(--gold)", opacity: .5 }} />
        <div style={{ position: "absolute", bottom: "8%", right: "8%", width: 20, height: 20, borderBottom: "1px solid var(--gold)", borderRight: "1px solid var(--gold)", opacity: .5 }} />
      </>}

      <div style={{ position: "relative", zIndex: 2, maxWidth: 900, width: "100%" }}>
        {/* Live badge */}
        <div className="hero-badge" style={{ display: "inline-flex", alignItems: "center", gap: ".5rem", padding: ".38rem 1.2rem", border: "1px solid var(--gold)", borderRadius: 30, color: "var(--gold)", fontSize: ".72rem", letterSpacing: 3, textTransform: "uppercase", marginBottom: "1.8rem", background: "rgba(201,169,97,.05)", animation: "fadeUp .7s cubic-bezier(.16,1,.3,1) .2s both" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4caf50", display: "block", animation: "orbPulse 2s ease infinite", boxShadow: "0 0 8px #4caf50" }} />
          B.Tech CSE · Software Developer
        </div>

        {/* Glitch name */}
        <h1 className="hero-name" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(3rem,10vw,7rem)", fontWeight: 700, lineHeight: 1.05, marginBottom: "1.3rem", position: "relative", animation: "fadeUp .8s cubic-bezier(.16,1,.3,1) .4s both", wordBreak: "break-word" }}>
          <span className="shim">Priyanshu Mahobia</span>
          <span aria-hidden style={{ position: "absolute", top: 0, left: 0, width: "100%", background: "linear-gradient(135deg,#fff 30%,var(--gold) 70%)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", clipPath: "polygon(0 0,100% 0,100% 35%,0 35%)", animation: "glitch1 6s infinite" }}>Priyanshu Mahobia</span>
          <span aria-hidden style={{ position: "absolute", top: 0, left: 0, width: "100%", background: "linear-gradient(135deg,#fff 30%,var(--gold) 70%)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", clipPath: "polygon(0 65%,100% 65%,100% 100%,0 100%)", animation: "glitch2 6s infinite" }}>Priyanshu Mahobia</span>
        </h1>

        {/* Typing */}
        <p className="hero-sub" style={{ fontSize: "clamp(.95rem,3vw,1.4rem)", color: "var(--muted)", fontWeight: 300, letterSpacing: .8, minHeight: "2.1rem", marginBottom: "2.5rem", animation: "fadeUp .8s cubic-bezier(.16,1,.3,1) .6s both" }}>
          {text}<span style={{ display: "inline-block", width: 2, height: "1em", background: "var(--gold)", marginLeft: 3, verticalAlign: "middle", animation: "typeFlash 1s step-end infinite" }} />
        </p>

        {/* CTAs */}
        <div className="hero-cta" style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", animation: "fadeUp .8s cubic-bezier(.16,1,.3,1) .8s both" }}>
          <button onClick={() => go("contact")} style={{ padding: ".95rem 2.8rem", background: "var(--gold)", color: "var(--dark)", border: "none", borderRadius: 6, fontFamily: "'DM Sans',sans-serif", fontSize: ".88rem", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", transition: "all .35s cubic-bezier(.34,1.56,.64,1)", boxShadow: "0 8px 30px rgba(201,169,97,.35)" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 18px 50px rgba(201,169,97,.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(201,169,97,.35)"; }}>Get in Touch</button>
          <button onClick={() => go("projects")} style={{ padding: ".95rem 2.8rem", background: "transparent", color: "var(--gold)", border: "1.5px solid var(--gold)", borderRadius: 6, fontFamily: "'DM Sans',sans-serif", fontSize: ".88rem", fontWeight: 500, letterSpacing: 1.5, textTransform: "uppercase", transition: "all .35s cubic-bezier(.34,1.56,.64,1)" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(201,169,97,.1)"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(201,169,97,.2)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>View Projects</button>
        </div>

        {/* Mini stats */}
        <div className="hero-stats" style={{ display: "flex", justifyContent: "center", gap: "3.5rem", marginTop: "4rem", animation: "fadeUp .8s cubic-bezier(.16,1,.3,1) 1.1s both", flexWrap: "wrap" }}>
          {[["4+", "Projects"], ["8+", "Technologies"], ["1", "Training"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2.4rem", fontWeight: 700, color: "var(--gold)", lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: ".65rem", color: "var(--muted)", letterSpacing: 2.5, textTransform: "uppercase", marginTop: ".3rem" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll mouse indicator */}
      <div className="hero-scroll" style={{ position: "absolute", bottom: "2rem", left: "50%", animation: "scrollBob 2.5s ease-in-out infinite", display: "flex", flexDirection: "column", alignItems: "center", gap: ".5rem", color: "var(--muted)", fontSize: ".62rem", letterSpacing: 3, textTransform: "uppercase" }}>
        <div style={{ width: 22, height: 36, border: "1px solid var(--border)", borderRadius: 13, display: "flex", justifyContent: "center", paddingTop: 5 }}>
          <div style={{ width: 3, height: 7, background: "var(--gold)", borderRadius: 3, animation: "float 1.5s ease infinite" }} />
        </div>
        Scroll
      </div>
    </section>
  );
}

/* ── About ── */
function About() {
  const [counts, setCounts] = useState([0, 0, 0]);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        [4, 8, 1].forEach((t, i) => { let cur = 0; const step = t / 50; const id = setInterval(() => { cur = Math.min(cur + step, t); setCounts(c => { const n = [...c]; n[i] = Math.floor(cur); return n; }); if (cur >= t) clearInterval(id); }, 28); });
        obs.disconnect();
      }
    }, { threshold: .4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" style={{ background: "var(--dark2)", position: "relative", zIndex: 1, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 300, height: 300, background: "radial-gradient(circle at top right, rgba(201,169,97,.07), transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, width: 200, height: 200, background: "radial-gradient(circle at bottom left, rgba(201,169,97,.04), transparent 70%)", pointerEvents: "none" }} />
      <div className="sec-wrap" style={{ maxWidth: 1200, margin: "0 auto", padding: "7rem 2rem" }}>
        <p className="rv" style={{ fontSize: ".68rem", letterSpacing: 4, textTransform: "uppercase", color: "var(--gold)", marginBottom: ".8rem", display: "flex", alignItems: "center", gap: ".8rem" }}>
          01 — About Me <span style={{ flex: 1, maxWidth: 55, height: 1, background: "linear-gradient(to right,var(--gold),transparent)", display: "block" }} />
        </p>
        <h2 className="rv sec-title" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: "3.5rem" }}>
          Passionate about <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Code</span> &amp; <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Innovation</span>
        </h2>
        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          <div className="rvl">
            {["I am a B.Tech Computer Science Engineering student with a strong passion for software development, programming, and problem-solving. I love building real-world solutions through code.", "Proficient in C, C++, Java, Python, PHP, HTML, CSS and JavaScript. Completed vocational training in Full Stack Development with hands-on frontend and backend experience.", "Currently deepening DSA knowledge, pursuing internship opportunities and building personal projects. Motivated and eager to contribute to the tech industry 🚀"].map((p, i) => (
              <p key={i} style={{ color: "var(--muted)", lineHeight: 1.9, fontSize: ".95rem", marginBottom: "1.1rem", borderLeft: i === 0 ? "2px solid var(--gold)" : "none", paddingLeft: i === 0 ? "1rem" : 0 }}>{p}</p>
            ))}
            <div ref={ref} className="stats-row" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: ".7rem", marginTop: "2rem" }}>
              {[["Projects", 0], ["Technologies", 1], ["Training", 2]].map(([label, idx]) => (
                <div key={label} className="stat-box" style={{ textAlign: "center", padding: "1.1rem .5rem", border: "1px solid var(--border)", borderRadius: 12, background: "rgba(201,169,97,.02)", transition: "all .45s cubic-bezier(.34,1.56,.64,1)", cursor: "default", position: "relative", overflow: "hidden" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.transform = "translateY(-6px) scale(1.04)"; e.currentTarget.style.boxShadow = "var(--glow)"; e.currentTarget.style.background = "rgba(201,169,97,.05)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.background = "rgba(201,169,97,.02)"; }}>
                  <span className="stat-num" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2.3rem", fontWeight: 700, color: "var(--gold)", display: "block", lineHeight: 1 }}>{counts[idx]}+</span>
                  <span className="stat-label" style={{ fontSize: ".65rem", color: "var(--muted)", letterSpacing: 1, textTransform: "uppercase" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rvr"><CodeCard /></div>
        </div>
      </div>
    </section>
  );
}

function CodeCard() {
  const isMobile = useIsMobile();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const ref = useRef();
  const onMove = e => {
    if (isMobile) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    setTilt({ rx: -(y - .5) * 14, ry: (x - .5) * 14 }); setGlow({ x: x * 100, y: y * 100 });
  };
  const lines = [
    <span style={{ color: "#546e7a" }}>{"// priyanshu.config.js"}</span>,
    <><span style={{ color: "#c792ea" }}>const </span><span style={{ color: "var(--gold)" }}>dev</span> = {"{"}</>,
    <>&nbsp;&nbsp;<span style={{ color: "#89ddff" }}>name</span>: <span style={{ color: "#c3e88d" }}>"Priyanshu Mahobia"</span>,</>,
    <>&nbsp;&nbsp;<span style={{ color: "#89ddff" }}>role</span>: <span style={{ color: "#c3e88d" }}>"Full Stack Dev"</span>,</>,
    <>&nbsp;&nbsp;<span style={{ color: "#89ddff" }}>languages</span>: [<span style={{ color: "#c3e88d" }}>"C","C++","Java","Python"</span>],</>,
    <>&nbsp;&nbsp;<span style={{ color: "#89ddff" }}>web</span>: [<span style={{ color: "#c3e88d" }}>"HTML","CSS","JS","PHP"</span>],</>,
    <>&nbsp;&nbsp;<span style={{ color: "#89ddff" }}>focus</span>: <span style={{ color: "#c3e88d" }}>"DSA &amp; Systems"</span>,</>,
    <>&nbsp;&nbsp;<span style={{ color: "#89ddff" }}>available</span>: <span style={{ color: "#f78c6c" }}>true</span></>,
    <>{"}"};</>,
    <><span style={{ color: "#c792ea" }}>export default </span><span style={{ color: "var(--gold)" }}>dev</span>;</>,
  ];
  return (
    <div ref={ref} className="code-card" onMouseMove={onMove} onMouseLeave={() => { setTilt({ rx: 0, ry: 0 }); setGlow({ x: 50, y: 50 }); }}
      style={{ background: "var(--dark3)", border: "1px solid var(--border)", borderRadius: 16, padding: "1.8rem", fontFamily: "'Courier New',monospace", fontSize: ".85rem", lineHeight: 2, position: "relative", overflow: "hidden", transition: "transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s ease", transform: isMobile ? "none" : `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`, boxShadow: isMobile ? "none" : "0 30px 60px rgba(0,0,0,.5)" }}>
      {/* Spotlight glow */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: `radial-gradient(circle 160px at ${glow.x}% ${glow.y}%, rgba(201,169,97,.1), transparent 70%)`, transition: "background .15s ease" }} />
      {/* Top line */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,var(--gold),var(--gold-light),transparent)" }} />
      {/* Scan line */}
      <div style={{ position: "absolute", left: 0, right: 0, height: 1, background: "linear-gradient(to right,transparent,rgba(201,169,97,.18),transparent)", animation: "scanLine 4s linear infinite", pointerEvents: "none" }} />
      <div style={{ display: "flex", gap: 6, marginBottom: "1.2rem" }}>
        {["#ff5f57", "#ffbd2e", "#28c840"].map(c => <span key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c, display: "block" }} />)}
      </div>
      <div style={{ overflowX: "auto" }}>
        {lines.map((line, i) => (
          <div key={i} style={{ display: "flex", gap: ".75rem", animation: `fadeUp .4s cubic-bezier(.16,1,.3,1) ${i * .06}s both` }}>
            <span style={{ color: "#252525", userSelect: "none", minWidth: 16, flexShrink: 0, textAlign: "right" }}>{i + 1}</span>
            <span>{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Skills ── */
function Skills() {
  const skills = [
    { icon: "💻", title: "Programming", desc: "Strong foundation in C, C++, Java and Python. Solving complex problems with efficient algorithms and data structures.", tags: ["C", "C++", "Java", "Python", "DSA"] },
    { icon: "🌐", title: "Web Dev", desc: "Building responsive, interactive websites using modern HTML5, CSS3, JavaScript and PHP backend from scratch.", tags: ["HTML5", "CSS3", "JavaScript", "PHP"] },
    { icon: "🚀", title: "Full Stack", desc: "End-to-end application development. Trained in complete web workflows from database design to polished frontend UI.", tags: ["Node.js", "Express", "MySQL", "REST API"] },
    { icon: "📐", title: "Problem Solving", desc: "Analytical mindset for complex challenges. Competitive programming enthusiast, improving DSA skills every single day.", tags: ["Algorithms", "Git", "GitHub", "Logic"] },
  ];
  return (
    <section id="skills" style={{ background: "var(--dark)", position: "relative", zIndex: 1, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "70%", height: 1, background: "linear-gradient(to right,transparent,var(--border),transparent)", pointerEvents: "none" }} />
      <div className="sec-wrap" style={{ maxWidth: 1200, margin: "0 auto", padding: "7rem 2rem" }}>
        <p className="rv" style={{ fontSize: ".68rem", letterSpacing: 4, textTransform: "uppercase", color: "var(--gold)", marginBottom: ".8rem" }}>02 — Expertise</p>
        <h2 className="rv sec-title" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, marginBottom: "3.5rem" }}>
          Skills &amp; <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Tech Stack</span>
        </h2>
        <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1.5rem" }}>
          {skills.map((s, i) => <SkillCard key={s.title} skill={s} delay={i * .12} />)}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <div className="rvs" style={{ transitionDelay: `${delay}s`, background: "var(--dark2)", border: `1px solid ${hov ? "rgba(201,169,97,.6)" : "var(--border)"}`, borderRadius: 16, padding: "1.8rem", transition: "all .45s cubic-bezier(.34,1.56,.64,1)", transform: hov ? "translateY(-12px) scale(1.02)" : "none", boxShadow: hov ? "0 28px 60px rgba(0,0,0,.5), var(--glow)" : "none", position: "relative", overflow: "hidden" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 2, width: hov ? "100%" : 0, background: "linear-gradient(to right,var(--gold),var(--gold-light))", transition: "width .55s ease" }} />
      <div style={{ position: "absolute", top: 0, right: 0, width: 70, height: 70, background: "radial-gradient(circle at top right, rgba(201,169,97,.1), transparent 70%)", opacity: hov ? 1 : 0, transition: "opacity .4s" }} />
      <div style={{ width: 52, height: 52, borderRadius: 14, background: hov ? "var(--gold)" : "rgba(201,169,97,.08)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", marginBottom: "1.3rem", transition: "all .45s cubic-bezier(.34,1.56,.64,1)", transform: hov ? "rotate(10deg) scale(1.15)" : "none" }}>{skill.icon}</div>
      <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.45rem", marginBottom: ".7rem", color: hov ? "var(--gold)" : "var(--text)", transition: "color .3s" }}>{skill.title}</h3>
      <p style={{ color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.75, marginBottom: "1.1rem" }}>{skill.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem" }}>
        {skill.tags.map(t => (
          <span key={t} style={{ padding: ".22rem .7rem", border: "1px solid var(--border)", borderRadius: 20, fontSize: ".67rem", color: "var(--gold)", letterSpacing: .4, transition: "all .3s ease", cursor: "default" }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.color = "var(--dark)"; e.currentTarget.style.borderColor = "var(--gold)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.borderColor = "var(--border)"; }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

/* ── Projects ── */
const PROJECTS = [
  { emoji: "🌾", bg: "linear-gradient(135deg,#0a1a0a,#0f2d0f,#1a3d10)", title: "AI Crop Module", description: "An intelligent agricultural system using ML algorithms to monitor crop health in real-time. Provides AI-powered recommendations on irrigation, fertilization and pest control to maximize yield.", features: ["Real-time crop monitoring", "AI disease detection", "Smart irrigation", "Yield prediction"], tags: ["Python", "AI/ML", "Data Analysis", "Agriculture"] },
  { emoji: "📚", bg: "linear-gradient(135deg,#1a0d05,#2d1608,#3d2010)", title: "Granthika", description: "A full-featured digital library platform for academic institutions. Browse, search and borrow books digitally with admin panel, inventory management and due-date reminders.", features: ["Book catalog search", "Borrowing system", "Admin dashboard", "Due reminders"], tags: ["PHP", "MySQL", "HTML/CSS", "JavaScript"] },
  { emoji: "🤝", bg: "linear-gradient(135deg,#08081f,#0e0e2d,#12123a)", title: "InternMate", description: "A platform connecting students with internship opportunities. Features smart skill-based matching, application tracking and interview scheduling to simplify the hunt.", features: ["Student profiles", "Skill-based match", "Application tracker", "Interview scheduler"], tags: ["PHP", "MySQL", "JavaScript", "REST API"] },
  { emoji: "🔐", bg: "linear-gradient(135deg,#0d0d0d,#141414,#1c1c1c)", title: "Think Vault App", description: "A personal knowledge management app to capture, organize and retrieve information instantly. Notes are tagged, linked together and searched via full-text search.", features: ["Rich-text editor", "Custom tags", "Full-text search", "Knowledge graph"], tags: ["JavaScript", "Node.js", "CSS3", "LocalStorage"] },
];

function Projects() {
  return (
    <section id="projects" style={{ background: "var(--dark2)", position: "relative", zIndex: 1, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "40%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 500, background: "radial-gradient(ellipse, rgba(201,169,97,.03) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div className="sec-wrap" style={{ maxWidth: 1200, margin: "0 auto", padding: "7rem 2rem" }}>
        <p className="rv" style={{ fontSize: ".68rem", letterSpacing: 4, textTransform: "uppercase", color: "var(--gold)", marginBottom: ".8rem" }}>03 — Work</p>
        <h2 className="rv sec-title" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, marginBottom: "3.5rem" }}>
          Featured <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Projects</span>
        </h2>
        <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.8rem" }}>
          {PROJECTS.map((p, i) => <ProjectCard key={p.title} project={p} delay={i * .1} />)}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, delay }) {
  const [hov, setHov] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const ref = useRef();
  const isMobile = useIsMobile();
  const onMove = e => {
    if (isMobile) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    setTilt({ rx: -(y - .5) * 8, ry: (x - .5) * 8 }); setGlow({ x: x * 100, y: y * 100 });
  };
  return (
    <div ref={ref} className="rv" style={{ transitionDelay: `${delay}s`, background: "var(--dark3)", border: `1px solid ${hov ? "rgba(201,169,97,.55)" : "var(--border)"}`, borderRadius: 18, overflow: "hidden", position: "relative", transition: "all .5s cubic-bezier(.34,1.56,.64,1)", transform: isMobile ? (hov ? "translateY(-6px)" : "none") : (hov ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-12px)` : "perspective(900px)"), boxShadow: hov ? "0 35px 70px rgba(0,0,0,.65), var(--glow)" : "none" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => { setHov(false); setTilt({ rx: 0, ry: 0 }); setGlow({ x: 50, y: 50 }); }} onMouseMove={onMove}>
      {/* Spotlight */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1, background: `radial-gradient(circle 200px at ${glow.x}% ${glow.y}%, rgba(201,169,97,.08), transparent 70%)`, transition: "background .15s ease" }} />
      {/* Image */}
      <div className="proj-img" style={{ height: 175, background: project.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3.5rem", position: "relative", overflow: "hidden" }}>
        <span style={{ animation: hov ? "float 1.8s ease infinite" : "floatSlow 4s ease infinite", display: "block", filter: "drop-shadow(0 12px 25px rgba(0,0,0,.6))", position: "relative", zIndex: 2 }}>{project.emoji}</span>
        {/* Feature overlay */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(8,8,8,.8)", backdropFilter: hov ? "blur(6px)" : "none", WebkitBackdropFilter: hov ? "blur(6px)" : "none", opacity: hov ? 1 : 0, transition: "all .4s ease", display: "flex", flexWrap: "wrap", alignContent: "center", justifyContent: "center", gap: ".4rem", padding: ".8rem", zIndex: 3 }}>
          {project.features.map((f, fi) => <span key={f} style={{ padding: ".22rem .6rem", background: "rgba(201,169,97,.15)", border: "1px solid rgba(201,169,97,.5)", borderRadius: 20, fontSize: ".62rem", color: "var(--gold)", animation: hov ? `fadeUp .35s ease ${fi * .06}s both` : "none" }}>✓ {f}</span>)}
        </div>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 50, background: "linear-gradient(to top,var(--dark3),transparent)", zIndex: 1 }} />
      </div>
      {/* Body */}
      <div style={{ padding: "1.5rem", position: "relative", zIndex: 2 }}>
        <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.6rem", marginBottom: ".65rem", color: hov ? "var(--gold)" : "var(--text)", transition: "color .3s" }}>{project.title}</h3>
        <p style={{ color: "var(--muted)", fontSize: ".86rem", lineHeight: 1.72, marginBottom: "1.1rem" }}>{project.description}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".38rem" }}>
          {project.tags.map(t => <span key={t} style={{ padding: ".2rem .62rem", background: "rgba(201,169,97,.05)", border: "1px solid var(--border)", borderRadius: 20, fontSize: ".67rem", color: "var(--muted)", transition: "all .3s ease" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted)"; }}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ── Notification chime using Web Audio API (no files needed) ── */
async function playSuccessChime() {
  try {
    const ctx = getAudioContext();

    // 🔥 Resume if suspended (important for Chrome/Safari)
    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    const now = ctx.currentTime;

    const notes = [
      { freq: 523.25, time: 0.00, dur: 0.18 },
      { freq: 659.25, time: 0.15, dur: 0.18 },
      { freq: 783.99, time: 0.30, dur: 0.5 }
    ];

    notes.forEach(note => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(note.freq, now + note.time);

      gain.gain.setValueAtTime(0.0001, now + note.time);
      gain.gain.exponentialRampToValueAtTime(0.3, now + note.time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + note.time + note.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + note.time);
      osc.stop(now + note.time + note.dur);
    });

  } catch (err) {
    console.warn("Audio not supported");
  }
}

// ✅ Create ONE global audio context
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}


/* ── Contact ── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");
  const handleSubmit = async e => {
    e.preventDefault(); setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", subject: "", message: "" });
        playSuccessChime(); // 🔔 Play chime on success
        setTimeout(() => setStatus("idle"), 4000);
      }
      else { setStatus("idle"); alert("Something went wrong."); }
    } catch { setStatus("idle"); alert("Could not connect to server."); }
  };
  const inp = { width: "100%", background: "var(--dark3)", border: "1px solid var(--border)", borderRadius: 10, padding: ".88rem 1rem", color: "var(--text)", fontFamily: "'DM Sans',sans-serif", fontSize: "16px", transition: "all .3s ease", WebkitAppearance: "none", appearance: "none" };

  return (
    <section id="contact" style={{ background: "var(--dark)", position: "relative", zIndex: 1, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 500, background: "radial-gradient(ellipse, rgba(201,169,97,.04) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div className="sec-wrap" style={{ maxWidth: 1200, margin: "0 auto", padding: "7rem 2rem" }}>
        <p className="rv" style={{ fontSize: ".68rem", letterSpacing: 4, textTransform: "uppercase", color: "var(--gold)", marginBottom: ".8rem" }}>04 — Contact</p>
        <h2 className="rv sec-title" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, marginBottom: "3.5rem" }}>
          Let&apos;s <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Connect</span>
        </h2>
        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: "3.5rem", alignItems: "start" }}>
          <div className="rvl">
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2rem", marginBottom: "1rem", fontStyle: "italic" }}>Open to Opportunities</h3>
            <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "2rem", fontSize: ".93rem" }}>I'm actively looking for internships and exciting projects. Feel free to reach out — I'd love to connect, collaborate and grow together!</p>
            {[["📧", "priyanshumahobia22@gmail.com"], ["📍", "India — Open to Remote"], ["🎓", "B.Tech CSE — Available for Internships"]].map(([icon, val]) => (
              <div key={val} style={{ display: "flex", alignItems: "flex-start", gap: ".9rem", marginBottom: ".9rem", padding: ".7rem .9rem", border: "1px solid var(--border)", borderRadius: 10, transition: "all .35s ease" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.background = "rgba(201,169,97,.04)"; e.currentTarget.style.transform = "translateX(6px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "none"; }}>
                <span style={{ fontSize: "1rem", flexShrink: 0 }}>{icon}</span>
                <span style={{ color: "var(--muted)", fontSize: ".9rem", lineHeight: 1.5, wordBreak: "break-word" }}>{val}</span>
              </div>
            ))}
          </div>
          <div className="rvr">
            <div className="form-wrap" style={{ background: "var(--dark2)", border: "1px solid var(--border)", borderRadius: 18, padding: "2rem", position: "relative", overflow: "hidden", transition: "border-color .4s ease", animation: "borderPulse 4s ease infinite" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,var(--gold),var(--gold-light),transparent)" }} />
              <form onSubmit={handleSubmit}>
                {[["Name", "name", "text", "Your full name"], ["Email", "email", "email", "your@email.com"], ["Subject", "subject", "text", "What's this about?"]].map(([label, id, type, ph]) => (
                  <div key={id} style={{ marginBottom: "1.1rem" }}>
                    <label style={{ display: "block", fontSize: ".67rem", letterSpacing: 1.8, textTransform: "uppercase", color: "var(--muted)", marginBottom: ".42rem" }}>{label}</label>
                    <input type={type} placeholder={ph} required value={form[id]} onChange={e => setForm(f => ({ ...f, [id]: e.target.value }))} style={inp}
                      onFocus={e => { e.target.style.borderColor = "var(--gold)"; e.target.style.boxShadow = "0 0 0 3px rgba(201,169,97,.1)"; e.target.style.background = "var(--dark4)"; }}
                      onBlur={e => { e.target.style.borderColor = "var(--border)"; e.target.style.boxShadow = "none"; e.target.style.background = "var(--dark3)"; }} />
                  </div>
                ))}
                <div style={{ marginBottom: "1.3rem" }}>
                  <label style={{ display: "block", fontSize: ".67rem", letterSpacing: 1.8, textTransform: "uppercase", color: "var(--muted)", marginBottom: ".42rem" }}>Message</label>
                  <textarea placeholder="Tell me more..." required rows={4} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} style={{ ...inp, resize: "vertical", minHeight: 105 }}
                    onFocus={e => { e.target.style.borderColor = "var(--gold)"; e.target.style.boxShadow = "0 0 0 3px rgba(201,169,97,.1)"; e.target.style.background = "var(--dark4)"; }}
                    onBlur={e => { e.target.style.borderColor = "var(--border)"; e.target.style.boxShadow = "none"; e.target.style.background = "var(--dark3)"; }} />
                </div>
                <button type="submit" disabled={status !== "idle"} style={{ width: "100%", padding: "1rem", background: status === "sent" ? "rgba(76,175,80,.15)" : status === "sending" ? "rgba(255,255,255,.04)" : "var(--gold)", color: status === "sent" ? "#4caf50" : status === "sending" ? "var(--muted)" : "var(--dark)", border: status !== "idle" ? `1px solid ${status === "sent" ? "#4caf50" : "var(--border)"}` : "none", borderRadius: 10, fontFamily: "'DM Sans',sans-serif", fontSize: ".88rem", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", cursor: status !== "idle" ? "not-allowed" : "pointer", boxShadow: status === "idle" ? "0 8px 30px rgba(201,169,97,.3)" : "none", transition: "all .4s cubic-bezier(.34,1.56,.64,1)" }}
                  onMouseEnter={e => { if (status === "idle") { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 18px 50px rgba(201,169,97,.5)"; } }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = status === "idle" ? "0 8px 30px rgba(201,169,97,.3)" : "none"; }}>
                  {status === "sending" ? "⏳ Sending..." : status === "sent" ? "✅ Message Sent!" : "Send Message ✉️"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  /* ── SVG Icons ── */
  const IC = {
    gh:  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.341-3.369-1.341-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>,
    li:  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
    tw:  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
    em:  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>,
    loc: <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>,
  };

  /* ── Nav items ── */
  const NAV = ["About","Skills","Projects","Contact"];

  /* ── Social cards ── */
  const SOCIAL = [
    { icon: IC.gh, name: "GitHub",   handle: "Priyanshu-codex",      url: "https://github.com/Priyanshu-codex" },
    { icon: IC.li, name: "LinkedIn", handle: "priyanshu-mahobia",     url: "https://www.linkedin.com/in/priyanshu-mahobia-b71b85309" },
    { icon: IC.tw, name: "Twitter",  handle: "@PriyanshuM30952",      url: "https://x.com/PriyanshuM30952" },
    { icon: IC.em, name: "Email",    handle: "priyanshumahobia22@gmail.com", url: "mailto:priyanshumahobia22@gmail.com" },
  ];

  /* ── Sub-label ── */
  const Label = ({ t }) => (
    <p style={{ margin:"0 0 1.2rem", fontSize:".58rem", letterSpacing:4, textTransform:"uppercase", color:"var(--gold)", display:"flex", alignItems:"center", gap:".7rem" }}>
      {t}
      <span style={{ flex:1, height:1, background:"linear-gradient(to right,rgba(201,169,97,.3),transparent)", display:"block" }} />
    </p>
  );

  return (
    <footer style={{ background:"var(--dark2)", position:"relative", zIndex:1, overflow:"hidden" }}>

      {/* ── ambient glow ── */}
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 70% 50% at 50% 0%, rgba(201,169,97,.04), transparent 70%)", pointerEvents:"none" }} />

      {/* ── shimmer top border ── */}
      <div style={{ height:1, background:"linear-gradient(90deg,transparent,var(--gold) 30%,var(--gold-light) 50%,var(--gold) 70%,transparent)", opacity:.55 }} />

      {/* ══════════════════════════════════
           CTA  BAND
      ══════════════════════════════════ */}
      <div style={{ borderBottom:"1px solid var(--border)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"2.8rem 2rem", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"1.5rem" }}>
          <div>
            <p style={{ margin:"0 0 .45rem", fontSize:".58rem", letterSpacing:4, textTransform:"uppercase", color:"var(--gold)" }}>Open to Opportunities</p>
            <h3 style={{ margin:0, fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1.45rem,3.5vw,2rem)", fontWeight:700, lineHeight:1.25, color:"var(--text)" }}>
              Interested in working&nbsp;
              <span style={{ color:"var(--gold)", fontStyle:"italic" }}>together?</span>
            </h3>
          </div>
          <FooterCTABtn onClick={() => go("contact")} />
        </div>
      </div>

      {/* ══════════════════════════════════
           MAIN  GRID  ( 3 cols )
      ══════════════════════════════════ */}
      <div className="footer-main" style={{ maxWidth:1200, margin:"0 auto", padding:"3rem 2rem 0" }}>
        <div className="footer-grid" style={{ display:"grid", gridTemplateColumns:"1.9fr 1fr 1.6fr", gap:"3rem", paddingBottom:"2.5rem", borderBottom:"1px solid var(--border)" }}>

          {/* ─── COL 1 : Brand ─── */}
          <div style={{ display:"flex", flexDirection:"column", gap:"1.2rem" }}>

            {/* Name + role */}
            <div>
              <h2 style={{ margin:"0 0 .3rem", fontFamily:"'Cormorant Garamond',serif", fontSize:"1.7rem", fontWeight:700, letterSpacing:.4, color:"var(--text)" }}>
                Priyanshu Mahobia
              </h2>
              <p style={{ margin:0, fontSize:".6rem", letterSpacing:3.5, textTransform:"uppercase", color:"var(--gold)" }}>
                B.Tech CSE &nbsp;·&nbsp; Full Stack Developer
              </p>
            </div>

            {/* Thin gold rule */}
            <div style={{ width:40, height:1.5, borderRadius:2, background:"linear-gradient(to right,var(--gold),transparent)" }} />

            {/* Contact info */}
            <div style={{ display:"flex", flexDirection:"column", gap:".5rem" }}>
              {[
                { ic: IC.em,  txt: "priyanshumahobia22@gmail.com", href: "mailto:priyanshumahobia22@gmail.com" },
                { ic: IC.loc, txt: "India — Open to Remote",        href: null },
              ].map(({ ic, txt, href }) => (
                <FooterInfoLine key={txt} icon={ic} text={txt} href={href} />
              ))}
            </div>
          </div>

          {/* ─── COL 2 : Navigation ─── */}
          <div>
            <Label t="Navigation" />
            <ul style={{ listStyle:"none", margin:0, padding:0, display:"flex", flexDirection:"column", gap:".6rem" }}>
              {NAV.map(n => <FooterNavItem key={n} label={n} onClick={() => go(n.toLowerCase())} />)}
            </ul>
          </div>

          {/* ─── COL 3 : Social cards ─── */}
          <div>
            <Label t="Find Me On" />
            <div style={{ display:"flex", flexDirection:"column", gap:".55rem" }}>
              {SOCIAL.map(s => <FooterSocialCard key={s.name} {...s} />)}
            </div>
          </div>

        </div>

        {/* ══════════════════════════════════
             BOTTOM  BAR
        ══════════════════════════════════ */}
        <div className="footer-top" style={{ display:"flex", justifyContent:"center", alignItems:"center", padding:"1rem 0" }}>
          <p style={{ margin:0, fontSize:".7rem", color:"var(--muted)" }}>
            © 2026 <span style={{ color:"var(--gold)", fontWeight:600 }}>Priyanshu Mahobia</span>. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

/* ── CTA Button ── */
function FooterCTABtn({ onClick }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick}
      style={{ display:"flex", alignItems:"center", gap:".6rem", padding:".78rem 1.9rem", border:`1.5px solid ${h ? "transparent" : "var(--gold)"}`, borderRadius:6, background: h ? "var(--gold)" : "transparent", color: h ? "var(--dark)" : "var(--gold)", fontFamily:"'DM Sans',sans-serif", fontSize:".8rem", fontWeight:700, letterSpacing:1.8, textTransform:"uppercase", transition:"all .35s cubic-bezier(.34,1.56,.64,1)", flexShrink:0, boxShadow: h ? "0 12px 35px rgba(201,169,97,.4)" : "none", transform: h ? "translateY(-3px)" : "none" }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}>
      Get In Touch
      <span style={{ fontSize:"1rem", transition:"transform .3s ease", transform: h ? "translateX(3px)" : "none", display:"inline-block" }}>→</span>
    </button>
  );
}

/* ── Info line (email / location) ── */
function FooterInfoLine({ icon, text, href }) {
  const [h, setH] = useState(false);
  const Tag = href ? "a" : "span";
  return (
    <Tag {...(href ? { href, target:"_blank", rel:"noopener noreferrer" } : {})}
      style={{ display:"flex", alignItems:"center", gap:".5rem", color: h ? "var(--gold)" : "var(--muted)", fontSize:".82rem", textDecoration:"none", transition:"color .3s ease", wordBreak:"break-all" }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}>
      <span style={{ flexShrink:0, opacity:.65 }}>{icon}</span>
      {text}
    </Tag>
  );
}

/* ── Nav item ── */
function FooterNavItem({ label, onClick }) {
  const [h, setH] = useState(false);
  return (
    <li>
      <button onClick={onClick}
        style={{ background:"none", border:"none", padding:0, display:"flex", alignItems:"center", gap:".55rem", color: h ? "var(--gold)" : "var(--muted)", fontSize:".86rem", letterSpacing:.3, transition:"all .3s ease", transform: h ? "translateX(6px)" : "none" }}
        onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}>
        <span style={{ width:16, height:1, background: h ? "var(--gold)" : "var(--border)", display:"block", flexShrink:0, transition:"background .3s ease" }} />
        {label}
      </button>
    </li>
  );
}

/* ── Social card row ── */
function FooterSocialCard({ icon, name, handle, url }) {
  const [h, setH] = useState(false);
  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      style={{ display:"flex", alignItems:"center", gap:".75rem", padding:".55rem .75rem", border:`1px solid ${h ? "rgba(201,169,97,.45)" : "var(--border)"}`, borderRadius:9, background: h ? "rgba(201,169,97,.05)" : "rgba(255,255,255,.01)", transition:"all .32s cubic-bezier(.34,1.56,.64,1)", textDecoration:"none", transform: h ? "translateX(4px)" : "none" }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}>
      {/* Icon box */}
      <div style={{ width:30, height:30, borderRadius:7, border:`1px solid ${h ? "rgba(201,169,97,.35)" : "var(--border)"}`, display:"flex", alignItems:"center", justifyContent:"center", background: h ? "rgba(201,169,97,.1)" : "transparent", color: h ? "var(--gold)" : "var(--muted)", flexShrink:0, transition:"all .3s ease" }}>
        {icon}
      </div>
      {/* Text */}
      <div style={{ flex:1, minWidth:0 }}>
        <p style={{ margin:0, fontSize:".78rem", fontWeight:600, color: h ? "var(--gold)" : "var(--text)", transition:"color .3s", lineHeight:1.25 }}>{name}</p>
        <p style={{ margin:0, fontSize:".67rem", color:"var(--muted)", letterSpacing:.2, lineHeight:1.25, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{handle}</p>
      </div>
      {/* Arrow */}
      <span style={{ fontSize:".65rem", color:"var(--muted)", opacity: h ? 1 : 0, transition:"opacity .25s ease", flexShrink:0 }}>↗</span>
    </a>
  );
}

/* ── Back to Top ── */
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const h = () => setShow(window.scrollY > 500); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ position: "fixed", bottom: `calc(1.5rem + env(safe-area-inset-bottom))`, right: "1.2rem", width: 46, height: 46, borderRadius: "50%", background: "rgba(201,169,97,.12)", color: "var(--gold)", border: "1px solid rgba(201,169,97,.5)", fontSize: "1.1rem", zIndex: 9000, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", opacity: show ? 1 : 0, transform: show ? "scale(1)" : "scale(.5)", pointerEvents: show ? "all" : "none", transition: "all .4s cubic-bezier(.34,1.56,.64,1)", boxShadow: "var(--glow)" }}
      onMouseEnter={e => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.color = "var(--dark)"; e.currentTarget.style.transform = "scale(1.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.background = "rgba(201,169,97,.12)"; e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.transform = "scale(1)"; }}>↑</button>
  );
}

/* ── Active section hook ── */
function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const ids = ["home", "about", "skills", "projects", "contact"];
    const h = () => { const y = window.scrollY + 120; let cur = "home"; ids.forEach(id => { const el = document.getElementById(id); if (el && el.offsetTop <= y) cur = id; }); setActive(cur); };
    window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h);
  }, []);
  return active;
}

/* ── App ── */
export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const active = useActiveSection();
  useReveal();
  useEffect(() => { const t = setTimeout(() => setLoaderDone(true), 2300); return () => clearTimeout(t); }, []);
  return (
    <>
      <FontLink />
      <GlobalStyle />
      <Loader done={loaderDone} />
      <ScrollProgress />
      <Aurora />
      <Particles />
      <Navbar active={active} />
      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
