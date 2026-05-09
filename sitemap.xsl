<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  exclude-result-prefixes="sm image xhtml">

<xsl:output method="html" version="5.0" encoding="UTF-8" indent="yes"/>

<xsl:template match="/">
<html lang="de">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <meta name="robots" content="noindex,follow"/>
  <title>Sitemap — Gscheidhelfer Alltagshilfe</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous"/>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&amp;family=DM+Sans:wght@300;400;500;600&amp;family=DM+Mono:wght@400;500&amp;display=swap" rel="stylesheet"/>
  <style>
    /* ══════════════════════════════════════
       TOKENS
    ══════════════════════════════════════ */
    :root {
      --ink:       #0B0F1A;
      --ink2:      #1C2235;
      --ink3:      #2E3550;
      --slate:     #667084;
      --muted:     #9AA3B2;
      --border:    rgba(255,255,255,.07);
      --border-lt: rgba(255,255,255,.12);

      --jade:      #3EE8A0;
      --jade-dim:  #1DBD71;
      --jade-glow: rgba(62,232,160,.18);
      --amber:     #F6C346;
      --cobalt:    #4D8EFF;
      --rose:      #FF6B8A;
      --violet:    #9B7FFF;

      --surface:   rgba(255,255,255,.035);
      --surface-h: rgba(255,255,255,.065);
      --glass:     rgba(15,19,35,.7);

      --font-display: 'Cormorant Garamond', Georgia, serif;
      --font-body:    'DM Sans', system-ui, sans-serif;
      --font-mono:    'DM Mono', 'Fira Code', monospace;

      --r-sm: 8px;
      --r:    14px;
      --r-lg: 22px;
      --r-xl: 32px;

      --sh-jade: 0 0 24px rgba(62,232,160,.25);
      --sh-card: 0 4px 32px rgba(0,0,0,.35);
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; font-size: 16px; }

    body {
      font-family: var(--font-body);
      background: var(--ink);
      color: #D0D7E8;
      line-height: 1.65;
      min-height: 100vh;
      overflow-x: hidden;
    }

    a { color: inherit; text-decoration: none; }
    img { display: block; max-width: 100%; }

    /* ══════════════════════════════════════
       BACKGROUND CANVAS
    ══════════════════════════════════════ */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      z-index: 0;
      background:
        radial-gradient(ellipse 80% 60% at 10% -10%, rgba(62,232,160,.07) 0%, transparent 55%),
        radial-gradient(ellipse 60% 50% at 90% 20%,  rgba(77,142,255,.06) 0%, transparent 50%),
        radial-gradient(ellipse 50% 40% at 50% 90%,  rgba(155,127,255,.05) 0%, transparent 55%),
        linear-gradient(170deg, #0B0F1A 0%, #0E1425 50%, #0B0F1A 100%);
      pointer-events: none;
    }

    /* Subtle grid texture */
    body::after {
      content: '';
      position: fixed;
      inset: 0;
      z-index: 0;
      background-image:
        linear-gradient(rgba(255,255,255,.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,.02) 1px, transparent 1px);
      background-size: 48px 48px;
      pointer-events: none;
    }

    .page-wrap {
      position: relative;
      z-index: 1;
    }

    /* ══════════════════════════════════════
       HEADER
    ══════════════════════════════════════ */
    .hdr {
      padding: 72px 48px 64px;
      text-align: center;
      position: relative;
      border-bottom: 1px solid var(--border);
    }

    .hdr__eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(62,232,160,.08);
      border: 1px solid rgba(62,232,160,.2);
      border-radius: 100px;
      padding: 6px 16px;
      font-family: var(--font-mono);
      font-size: .72rem;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--jade);
      margin-bottom: 28px;
    }

    .hdr__eyebrow::before {
      content: '';
      width: 6px; height: 6px;
      border-radius: 50%;
      background: var(--jade);
      box-shadow: var(--sh-jade);
      animation: pulse 2.4s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: .5; transform: scale(.7); }
    }

    .hdr__title {
      font-family: var(--font-display);
      font-size: clamp(2.6rem, 6vw, 4.8rem);
      font-weight: 300;
      color: #EEF2FF;
      line-height: 1.05;
      letter-spacing: -.01em;
      margin-bottom: 8px;
    }

    .hdr__title em {
      font-style: italic;
      font-weight: 300;
      color: var(--jade);
    }

    .hdr__domain {
      font-family: var(--font-mono);
      font-size: .85rem;
      color: var(--muted);
      letter-spacing: .04em;
      margin-bottom: 48px;
    }

    .hdr__domain span {
      color: var(--jade-dim);
    }

    /* Stats row */
    .hdr__stats {
      display: inline-flex;
      align-items: stretch;
      gap: 0;
      background: var(--surface);
      border: 1px solid var(--border-lt);
      border-radius: var(--r-lg);
      overflow: hidden;
      backdrop-filter: blur(12px);
    }

    .stat-cell {
      padding: 20px 36px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      border-right: 1px solid var(--border);
    }
    .stat-cell:last-child { border-right: none; }

    .stat-cell__num {
      font-family: var(--font-display);
      font-size: 2.4rem;
      font-weight: 600;
      color: #EEF2FF;
      line-height: 1;
      letter-spacing: -.02em;
    }

    .stat-cell__num.accent { color: var(--jade); }

    .stat-cell__lbl {
      font-family: var(--font-mono);
      font-size: .65rem;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--slate);
    }

    /* ══════════════════════════════════════
       MAIN BODY
    ══════════════════════════════════════ */
    .body-wrap {
      max-width: 1120px;
      margin: 0 auto;
      padding: 64px 32px 96px;
    }

    /* ══════════════════════════════════════
       INFO STRIP
    ══════════════════════════════════════ */
    .info-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 48px;
    }

    .info-chip {
      background: var(--surface);
      border: 1px solid var(--border-lt);
      border-radius: var(--r);
      padding: 18px 20px;
      display: flex;
      align-items: center;
      gap: 14px;
      transition: background .2s, border-color .2s;
    }

    .info-chip:hover {
      background: var(--surface-h);
      border-color: rgba(255,255,255,.18);
    }

    .info-chip__icon {
      width: 38px; height: 38px;
      border-radius: var(--r-sm);
      display: flex; align-items: center; justify-content: center;
      font-size: 1rem;
      flex-shrink: 0;
    }
    .info-chip__icon.jade   { background: rgba(62,232,160,.1);  border: 1px solid rgba(62,232,160,.2); }
    .info-chip__icon.cobalt { background: rgba(77,142,255,.1);  border: 1px solid rgba(77,142,255,.2); }
    .info-chip__icon.amber  { background: rgba(246,195,70,.1);  border: 1px solid rgba(246,195,70,.2); }
    .info-chip__icon.violet { background: rgba(155,127,255,.1); border: 1px solid rgba(155,127,255,.2);}

    .info-chip__lbl {
      font-family: var(--font-mono);
      font-size: .62rem;
      letter-spacing: .1em;
      text-transform: uppercase;
      color: var(--slate);
      margin-bottom: 3px;
    }

    .info-chip__val {
      font-size: .88rem;
      font-weight: 500;
      color: #CBD5E8;
    }

    /* ══════════════════════════════════════
       SECTION LABEL
    ══════════════════════════════════════ */
    .section-label {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 20px;
    }

    .section-label__line {
      flex: 1;
      height: 1px;
      background: var(--border-lt);
    }

    .section-label__text {
      font-family: var(--font-mono);
      font-size: .68rem;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: var(--slate);
      white-space: nowrap;
    }

    /* ══════════════════════════════════════
       LEGEND
    ══════════════════════════════════════ */
    .legend {
      background: var(--surface);
      border: 1px solid var(--border-lt);
      border-radius: var(--r);
      padding: 14px 20px;
      margin-bottom: 32px;
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .legend__label {
      font-family: var(--font-mono);
      font-size: .65rem;
      letter-spacing: .1em;
      text-transform: uppercase;
      color: var(--slate);
      margin-right: 6px;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 5px 12px;
      border-radius: 100px;
      background: rgba(255,255,255,.04);
      border: 1px solid var(--border);
      font-size: .78rem;
      color: #A8B4C8;
      font-weight: 500;
    }

    .pdot {
      width: 8px; height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }
    .pd-10  { background: var(--jade);   box-shadow: 0 0 8px var(--jade); }
    .pd-90  { background: var(--cobalt); box-shadow: 0 0 8px var(--cobalt); }
    .pd-80  { background: var(--violet); box-shadow: 0 0 8px var(--violet); }
    .pd-70  { background: var(--amber);  box-shadow: 0 0 8px var(--amber); }
    .pd-30  { background: var(--slate); }

    /* ══ SEO IMPROVEMENTS PANEL ══ */
    .seo-panel {
      background: rgba(62,232,160,.04);
      border: 1px solid rgba(62,232,160,.15);
      border-radius: var(--r-lg);
      padding: 24px 28px;
      margin-bottom: 32px;
    }
    .seo-panel__title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: var(--font-mono);
      font-size: .68rem;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--jade);
      margin-bottom: 16px;
      font-weight: 500;
    }
    .seo-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }
    .seo-item {
      background: rgba(255,255,255,.03);
      border: 1px solid var(--border);
      border-radius: var(--r);
      padding: 14px 16px;
    }
    .seo-item__head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
    }
    .seo-item__icon {
      width: 22px; height: 22px;
      border-radius: 6px;
      display: flex; align-items: center; justify-content: center;
      font-size: .75rem;
      flex-shrink: 0;
    }
    .seo-item__icon.ok   { background: rgba(62,232,160,.12); }
    .seo-item__icon.info { background: rgba(77,142,255,.12); }
    .seo-item__label {
      font-family: var(--font-mono);
      font-size: .65rem;
      letter-spacing: .08em;
      text-transform: uppercase;
      color: var(--jade);
      font-weight: 500;
    }
    .seo-item__label.info { color: var(--cobalt); }
    .seo-item__desc {
      font-size: .78rem;
      color: #8B9AB0;
      line-height: 1.5;
    }
    @media (max-width: 700px) {
      .seo-grid { grid-template-columns: 1fr; }
    }

    /* ══════════════════════════════════════
       URL CARDS
    ══════════════════════════════════════ */
    .cards {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-bottom: 56px;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border-lt);
      border-radius: var(--r-lg);
      overflow: hidden;
      transition: background .2s, border-color .25s, transform .2s, box-shadow .25s;
      cursor: default;
    }

    .card:hover {
      background: var(--surface-h);
      border-color: rgba(255,255,255,.16);
      transform: translateY(-2px);
      box-shadow: var(--sh-card);
    }

    .card__top {
      display: grid;
      grid-template-columns: 5px 1fr auto;
      align-items: center;
    }

    .card__bar {
      width: 5px;
      align-self: stretch;
      border-radius: 0;
    }

    .card__inner {
      padding: 22px 24px 22px 20px;
      display: grid;
      grid-template-columns: 46px 1fr auto;
      align-items: center;
      gap: 16px;
    }

    .card__icon-wrap {
      width: 46px; height: 46px;
      border-radius: var(--r);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.3rem;
      flex-shrink: 0;
      background: rgba(255,255,255,.05);
      border: 1px solid var(--border-lt);
    }

    .card__content { min-width: 0; }

    .card__url {
      display: inline-flex;
      align-items: center;
      gap: 0;
      font-family: var(--font-mono);
      font-size: .88rem;
      color: #CBD5E8;
      font-weight: 400;
      margin-bottom: 8px;
      transition: color .15s;
    }

    .card__url:hover { color: var(--jade); }

    .card__url-base { color: #7888A0; }
    .card__url-path { color: #E8EEFF; font-weight: 500; }

    .card__meta {
      display: flex;
      align-items: center;
      gap: 18px;
      flex-wrap: wrap;
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: .74rem;
      color: var(--slate);
      font-family: var(--font-mono);
    }

    .meta-item svg { opacity: .5; flex-shrink: 0; }
    .meta-item strong { color: #8B9AB0; font-weight: 500; }

    /* Priority badge side */
    .card__right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
      flex-shrink: 0;
    }

    .priority-badge {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 100px;
      font-family: var(--font-mono);
      font-size: .75rem;
      font-weight: 500;
      border: 1px solid;
    }

    .priority-bar-wrap {
      width: 80px;
      height: 4px;
      background: rgba(255,255,255,.08);
      border-radius: 100px;
      overflow: hidden;
    }

    .priority-bar-fill {
      height: 100%;
      border-radius: 100px;
      transition: width .6s ease;
    }

    .freq-tag {
      font-family: var(--font-mono);
      font-size: .65rem;
      letter-spacing: .08em;
      text-transform: uppercase;
      color: var(--slate);
      padding: 3px 10px;
      background: rgba(255,255,255,.05);
      border: 1px solid var(--border);
      border-radius: 100px;
    }

    /* Colours per priority */
    .tier-10  { --tc: var(--jade);   --tc-bg: rgba(62,232,160,.08);   --tc-bd: rgba(62,232,160,.2);   }
    .tier-90  { --tc: var(--cobalt); --tc-bg: rgba(77,142,255,.08);   --tc-bd: rgba(77,142,255,.2);   }
    .tier-80  { --tc: var(--violet); --tc-bg: rgba(155,127,255,.08);  --tc-bd: rgba(155,127,255,.2);  }
    .tier-70  { --tc: var(--amber);  --tc-bg: rgba(246,195,70,.08);   --tc-bd: rgba(246,195,70,.2);   }
    .tier-30  { --tc: var(--slate);  --tc-bg: rgba(100,112,130,.08);  --tc-bd: rgba(100,112,130,.2);  }

    .priority-badge  { background: var(--tc-bg); border-color: var(--tc-bd); color: var(--tc); }
    .priority-badge .pdot { background: var(--tc); box-shadow: 0 0 6px var(--tc); }
    .priority-bar-fill { background: var(--tc); }

    /* Expand panel */
    .card__expand {
      border-top: 1px solid var(--border);
      padding: 0 20px 0 20px;
      max-height: 0;
      overflow: hidden;
      transition: max-height .35s ease, padding .35s ease;
    }

    .card:hover .card__expand,
    .card:focus-within .card__expand {
      max-height: 320px;
      padding: 16px 20px 20px 20px;
    }

    /* Image pills */
    .img-row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 10px;
    }

    .img-row-label {
      font-family: var(--font-mono);
      font-size: .62rem;
      letter-spacing: .1em;
      text-transform: uppercase;
      color: var(--slate);
      margin-right: 4px;
    }

    .img-pill {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 5px 12px 5px 5px;
      background: rgba(255,255,255,.04);
      border: 1px solid var(--border);
      border-radius: var(--r-sm);
      font-family: var(--font-mono);
      font-size: .72rem;
      color: var(--slate);
      transition: background .15s, border-color .15s;
    }

    .img-pill:hover {
      background: rgba(62,232,160,.06);
      border-color: rgba(62,232,160,.2);
      color: var(--jade);
    }

    .img-pill__thumb {
      width: 28px; height: 28px;
      border-radius: 5px;
      overflow: hidden;
      background: rgba(255,255,255,.06);
      flex-shrink: 0;
    }

    .img-pill__thumb img {
      width: 100%; height: 100%;
      object-fit: cover;
    }

    /* Hreflang row */
    .hreflang-row {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      margin-top: 8px;
    }

    .hreflang-label {
      font-family: var(--font-mono);
      font-size: .62rem;
      letter-spacing: .1em;
      text-transform: uppercase;
      color: var(--slate);
      margin-right: 4px;
    }

    .lang-tag {
      font-family: var(--font-mono);
      font-size: .7rem;
      padding: 3px 10px;
      background: rgba(77,142,255,.08);
      border: 1px solid rgba(77,142,255,.2);
      border-radius: 100px;
      color: var(--cobalt);
      letter-spacing: .04em;
    }

    /* ══════════════════════════════════════
       CTA FOOTER
    ══════════════════════════════════════ */
    .cta-box {
      background: linear-gradient(135deg, rgba(62,232,160,.06) 0%, rgba(77,142,255,.06) 100%);
      border: 1px solid rgba(62,232,160,.18);
      border-radius: var(--r-xl);
      padding: 52px 48px;
      text-align: center;
      margin-top: 56px;
      position: relative;
      overflow: hidden;
    }

    .cta-box::before {
      content: '';
      position: absolute;
      top: -60px; left: 50%;
      transform: translateX(-50%);
      width: 300px; height: 200px;
      background: radial-gradient(ellipse, rgba(62,232,160,.12) 0%, transparent 70%);
      pointer-events: none;
    }

    .cta-box__eyebrow {
      font-family: var(--font-mono);
      font-size: .68rem;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--jade);
      margin-bottom: 16px;
    }

    .cta-box h3 {
      font-family: var(--font-display);
      font-size: 2.4rem;
      font-weight: 300;
      color: #EEF2FF;
      line-height: 1.1;
      letter-spacing: -.01em;
      margin-bottom: 12px;
    }

    .cta-box p {
      color: var(--slate);
      font-size: .92rem;
      margin-bottom: 36px;
      max-width: 480px;
      margin-left: auto;
      margin-right: auto;
    }

    .cta-btns {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      flex-wrap: wrap;
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--jade);
      color: #0B0F1A;
      font-weight: 600;
      font-size: .9rem;
      padding: 12px 28px;
      border-radius: 100px;
      border: none;
      cursor: pointer;
      transition: box-shadow .2s, transform .15s;
    }

    .btn-primary:hover {
      box-shadow: 0 0 28px rgba(62,232,160,.45);
      transform: translateY(-1px);
    }

    .btn-ghost {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: #A8B4C8;
      font-size: .9rem;
      font-weight: 500;
      padding: 12px 28px;
      border-radius: 100px;
      border: 1px solid var(--border-lt);
      background: var(--surface);
      transition: border-color .2s, color .2s, background .2s;
    }

    .btn-ghost:hover {
      border-color: rgba(255,255,255,.25);
      color: #EEF2FF;
      background: var(--surface-h);
    }

    /* ══════════════════════════════════════
       PAGE FOOTER
    ══════════════════════════════════════ */
    .page-footer {
      border-top: 1px solid var(--border);
      padding: 28px 48px;
      text-align: center;
      font-size: .8rem;
      color: var(--slate);
      font-family: var(--font-mono);
      letter-spacing: .03em;
    }

    .page-footer a {
      color: var(--muted);
      transition: color .15s;
    }

    .page-footer a:hover { color: var(--jade); }

    /* ══════════════════════════════════════
       RESPONSIVE
    ══════════════════════════════════════ */
    @media (max-width: 800px) {
      .hdr { padding: 48px 24px 40px; }
      .hdr__stats { flex-direction: column; }
      .stat-cell { border-right: none; border-bottom: 1px solid var(--border); }
      .stat-cell:last-child { border-bottom: none; }
      .info-strip { grid-template-columns: 1fr 1fr; }
      .body-wrap { padding: 40px 20px 72px; }
      .card__inner { grid-template-columns: 40px 1fr; }
      .card__right { flex-direction: row; align-items: center; }
      .cta-box { padding: 36px 24px; }
      .cta-box h3 { font-size: 1.9rem; }
      .page-footer { padding: 24px; }
    }

    @media (max-width: 520px) {
      .info-strip { grid-template-columns: 1fr; }
      .legend { display: none; }
      .hdr__title { font-size: 2.2rem; }
    }
  </style>
</head>
<body>
<div class="page-wrap">

<!-- ══ HEADER ══ -->
<header class="hdr">
  <div class="hdr__eyebrow">XML Sitemap · Live</div>
  <h1 class="hdr__title">Gscheidhelfer <em>Sitemap</em></h1>
  <div class="hdr__domain">
    <span>www.</span>gscheidhelfer.de<span>/sitemap.xml</span>
  </div>

  <div class="hdr__stats">
    <div class="stat-cell">
      <div class="stat-cell__num accent"><xsl:value-of select="count(//sm:url)"/></div>
      <div class="stat-cell__lbl">Seiten</div>
    </div>
    <div class="stat-cell">
      <div class="stat-cell__num"><xsl:value-of select="count(//image:image)"/></div>
      <div class="stat-cell__lbl">Bilder</div>
    </div>
    <div class="stat-cell">
      <div class="stat-cell__num">5</div>
      <div class="stat-cell__lbl">Prioritäten</div>
    </div>
    <div class="stat-cell">
      <div class="stat-cell__num">DE</div>
      <div class="stat-cell__lbl">Hreflang</div>
    </div>
  </div>
</header>

<!-- ══ BODY ══ -->
<main class="body-wrap">

  <!-- Info Strip -->
  <div class="info-strip">
    <div class="info-chip">
      <div class="info-chip__icon jade">📍</div>
      <div>
        <div class="info-chip__lbl">Region</div>
        <div class="info-chip__val">Türkheim &amp; Umgebung</div>
      </div>
    </div>
    <div class="info-chip">
      <div class="info-chip__icon cobalt">🔄</div>
      <div>
        <div class="info-chip__lbl">Aktualisiert</div>
        <div class="info-chip__val">22. April 2026</div>
      </div>
    </div>
    <div class="info-chip">
      <div class="info-chip__icon amber">🌐</div>
      <div>
        <div class="info-chip__lbl">Schema</div>
        <div class="info-chip__val">sitemaps.org/0.9 + Image</div>
      </div>
    </div>
    <div class="info-chip">
      <div class="info-chip__icon violet">✅</div>
      <div>
        <div class="info-chip__lbl">GSC-Status</div>
        <div class="info-chip__val">Bereit einzureichen</div>
      </div>
    </div>
  </div>

  <!-- SEO Optimizations Panel -->
  <div class="seo-panel">
    <div class="seo-panel__title">SEO-Optimierungen — was verbessert wurde</div>
    <div class="seo-grid">
      <div class="seo-item">
        <div class="seo-item__head">
          <div class="seo-item__icon ok">✓</div>
          <div class="seo-item__label">Fehlende Seiten ergänzt</div>
        </div>
        <div class="seo-item__desc">leistung.html und blog-unterstuetzung-tuerkheim.html fehlten komplett in der Sitemap — Google konnte diese Seiten nicht effizient entdecken. Jetzt mit korrektem Tier und hreflang.</div>
      </div>
      <div class="seo-item">
        <div class="seo-item__head">
          <div class="seo-item__icon ok">✓</div>
          <div class="seo-item__label">22 Bilder statt 14</div>
        </div>
        <div class="seo-item__desc">Galerie-Fotos (photo-walk/kitchen/cafe/outdoor.webp), Service-Detailbilder (svc-*-img*.webp) und hero-new.webp in Image-Sitemap aufgenommen — maximale Google-Image-Search-Abdeckung.</div>
      </div>
      <div class="seo-item">
        <div class="seo-item__head">
          <div class="seo-item__icon ok">✓</div>
          <div class="seo-item__label">Granulare Prioritäten</div>
        </div>
        <div class="seo-item__desc">Neue Tier-Stufen 0.85 (So funktioniert's) und 0.65 (Blogartikel) für präzisere Crawl-Budget-Verteilung. Leistungen auf 0.9 angehoben.</div>
      </div>
      <div class="seo-item">
        <div class="seo-item__head">
          <div class="seo-item__icon ok">✓</div>
          <div class="seo-item__label">robots.txt synchronisiert</div>
        </div>
        <div class="seo-item__desc">Alle 11 Seiten und 18 Bilder explizit in robots.txt erlaubt. Fehlende Seiten und Bilder ergänzt, AI-Training-Crawler blockiert.</div>
      </div>
      <div class="seo-item">
        <div class="seo-item__head">
          <div class="seo-item__icon ok">✓</div>
          <div class="seo-item__label">DSGVO: Google Analytics offengelegt</div>
        </div>
        <div class="seo-item__desc">Google Analytics (G-9SNNLPF2PH) war auf jeder Seite aktiv, aber nicht in der Datenschutzerklärung erwähnt — kritische DSGVO-Lücke behoben. Cookie-Sektion aktualisiert.</div>
      </div>
      <div class="seo-item">
        <div class="seo-item__head">
          <div class="seo-item__icon ok">✓</div>
          <div class="seo-item__label">hreflang de-AT &amp; de-CH</div>
        </div>
        <div class="seo-item__desc">Alle Seiten enthalten hreflang für de, de-DE, de-AT, de-CH und x-default — maximale Abdeckung des deutschsprachigen Raums.</div>
      </div>
    </div>
  </div>

  <!-- Section label -->
  <div class="section-label">
    <div class="section-label__line"></div>
    <div class="section-label__text">Prioritäten-Legende</div>
    <div class="section-label__line"></div>
  </div>

  <!-- Legend -->
  <div class="legend">
    <span class="legend__label">Tier →</span>
    <div class="legend-item"><span class="pdot pd-10"></span> 1.0 — Homepage</div>
    <div class="legend-item"><span class="pdot pd-90"></span> 0.9 — Leistungen, Kontakt &amp; Preise</div>
    <div class="legend-item"><span class="pdot pd-80"></span> 0.85–0.8 — So funktioniert's &amp; Bewertungen</div>
    <div class="legend-item"><span class="pdot pd-70"></span> 0.7–0.65 — Blog, Galerie &amp; Blogartikel</div>
    <div class="legend-item"><span class="pdot pd-30"></span> 0.3 — Rechtliches</div>
  </div>

  <!-- Section label -->
  <div class="section-label" style="margin-top:40px;margin-bottom:16px;">
    <div class="section-label__line"></div>
    <div class="section-label__text">Indexierte URLs — <xsl:value-of select="count(//sm:url)"/> Seiten</div>
    <div class="section-label__line"></div>
  </div>

  <!-- CARDS -->
  <div class="cards">
    <xsl:apply-templates select="sm:urlset/sm:url"/>
  </div>

  <!-- CTA -->
  <div class="cta-box">
    <div class="cta-box__eyebrow">Nächster Schritt</div>
    <h3>Bereit für Google Search Console?</h3>
    <p>Diese Sitemap bei search.google.com/search-console einreichen und maximale Indexierungsgeschwindigkeit erzielen.</p>
    <div class="cta-btns">
      <a href="https://www.gscheidhelfer.de/" class="btn-primary">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
        Zur Startseite
      </a>
      <a href="https://www.gscheidhelfer.de/kontakt" class="btn-ghost">
        Kostenlose Beratung →
      </a>
    </div>
  </div>

</main>

<!-- ══ FOOTER ══ -->
<footer class="page-footer">
  © 2026 Gscheidhelfer Alltagshilfe ·
  <a href="https://www.gscheidhelfer.de/imprint">Impressum</a> ·
  <a href="https://www.gscheidhelfer.de/privacy">Datenschutz</a> ·
  Seniorenbetreuung Türkheim, Mindelheim, Bad Wörishofen
</footer>

</div><!-- page-wrap -->
</body>
</html>
</xsl:template>

<!-- ══════════════════════════════════════
     URL CARD TEMPLATE
══════════════════════════════════════ -->
<xsl:template match="sm:url">
  <xsl:variable name="loc"      select="sm:loc"/>
  <xsl:variable name="priority" select="sm:priority"/>
  <xsl:variable name="freq"     select="sm:changefreq"/>
  <xsl:variable name="lastmod"  select="sm:lastmod"/>
  <xsl:variable name="imgcount" select="count(image:image)"/>

  <!-- Tier class -->
  <xsl:variable name="tier-class">
    <xsl:choose>
      <xsl:when test="$priority = '1.0'">tier-10</xsl:when>
      <xsl:when test="$priority = '0.9'">tier-90</xsl:when>
      <xsl:when test="$priority = '0.85'">tier-80</xsl:when>
      <xsl:when test="$priority = '0.8'">tier-80</xsl:when>
      <xsl:when test="$priority = '0.7'">tier-70</xsl:when>
      <xsl:when test="$priority = '0.65'">tier-70</xsl:when>
      <xsl:otherwise>tier-30</xsl:otherwise>
    </xsl:choose>
  </xsl:variable>

  <!-- Bar color -->
  <xsl:variable name="bar-color">
    <xsl:choose>
      <xsl:when test="$priority = '1.0'">#3EE8A0</xsl:when>
      <xsl:when test="$priority = '0.9'">#4D8EFF</xsl:when>
      <xsl:when test="$priority = '0.85'">#9B7FFF</xsl:when>
      <xsl:when test="$priority = '0.8'">#9B7FFF</xsl:when>
      <xsl:when test="$priority = '0.7'">#F6C346</xsl:when>
      <xsl:when test="$priority = '0.65'">#F6C346</xsl:when>
      <xsl:otherwise>#667084</xsl:otherwise>
    </xsl:choose>
  </xsl:variable>

  <!-- Priority bar fill width -->
  <xsl:variable name="bar-width">
    <xsl:choose>
      <xsl:when test="$priority = '1.0'">100%</xsl:when>
      <xsl:when test="$priority = '0.9'">90%</xsl:when>
      <xsl:when test="$priority = '0.85'">85%</xsl:when>
      <xsl:when test="$priority = '0.8'">80%</xsl:when>
      <xsl:when test="$priority = '0.7'">70%</xsl:when>
      <xsl:when test="$priority = '0.65'">65%</xsl:when>
      <xsl:otherwise>30%</xsl:otherwise>
    </xsl:choose>
  </xsl:variable>

  <!-- Icon -->
  <xsl:variable name="icon">
    <xsl:choose>
      <xsl:when test="contains($loc, 'kontakt')">📞</xsl:when>
      <xsl:when test="contains($loc, 'leistung')">🛠️</xsl:when>
      <xsl:when test="contains($loc, 'preise')">💶</xsl:when>
      <xsl:when test="contains($loc, 'bewertungen')">⭐</xsl:when>
      <xsl:when test="contains($loc, 'so-funktionierts')">📋</xsl:when>
      <xsl:when test="contains($loc, 'blog')">✍️</xsl:when>
      <xsl:when test="contains($loc, 'galerie')">🖼</xsl:when>
      <xsl:when test="contains($loc, 'imprint')">⚖️</xsl:when>
      <xsl:when test="contains($loc, 'privacy')">🔒</xsl:when>
      <xsl:otherwise>🏠</xsl:otherwise>
    </xsl:choose>
  </xsl:variable>

  <!-- URL path part -->
  <xsl:variable name="path">
    <xsl:value-of select="substring-after($loc, 'gscheidhelfer.de/')"/>
  </xsl:variable>

  <div class="card {$tier-class}">
    <div class="card__top">
      <div class="card__bar" style="background:{$bar-color};"></div>
      <div class="card__inner">
        <!-- Icon -->
        <div class="card__icon-wrap"><xsl:value-of select="$icon"/></div>

        <!-- Content -->
        <div class="card__content">
          <a class="card__url" href="{$loc}">
            <span class="card__url-base">gscheidhelfer.de</span>
            <xsl:choose>
              <xsl:when test="$path = ''">
                <span class="card__url-path">/</span>
              </xsl:when>
              <xsl:otherwise>
                <span class="card__url-path">/<xsl:value-of select="$path"/></span>
              </xsl:otherwise>
            </xsl:choose>
          </a>
          <div class="card__meta">
            <div class="meta-item">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              <strong>Mod:</strong>
              <xsl:value-of select="$lastmod"/>
            </div>
            <div class="meta-item">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>
              <strong>Crawl:</strong>
              <xsl:value-of select="$freq"/>
            </div>
            <xsl:if test="$imgcount &gt; 0">
              <div class="meta-item">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                <strong>Bilder:</strong>
                <xsl:value-of select="$imgcount"/>
              </div>
            </xsl:if>
          </div>
        </div>

        <!-- Right side badges -->
        <div class="card__right">
          <div class="priority-badge">
            <span class="pdot"></span>
            <xsl:value-of select="$priority"/>
          </div>
          <div class="priority-bar-wrap">
            <div class="priority-bar-fill" style="width:{$bar-width};"></div>
          </div>
          <span class="freq-tag"><xsl:value-of select="$freq"/></span>
        </div>
      </div>
    </div><!-- card__top -->

    <!-- Expand panel (shown on hover) -->
    <xsl:if test="$imgcount &gt; 0 or xhtml:link">
      <div class="card__expand">
        <!-- Image pills -->
        <xsl:if test="$imgcount &gt; 0">
          <div class="img-row">
            <span class="img-row-label"><xsl:value-of select="$imgcount"/> Bild<xsl:if test="$imgcount &gt; 1">er</xsl:if>:</span>
            <xsl:for-each select="image:image">
              <div class="img-pill">
                <div class="img-pill__thumb">
                  <img src="{image:loc}" alt="{image:title}" loading="lazy"/>
                </div>
                <xsl:value-of select="substring-after(image:loc, 'gscheidhelfer.de/')"/>
              </div>
            </xsl:for-each>
          </div>
        </xsl:if>
        <!-- Hreflang -->
        <xsl:if test="xhtml:link">
          <div class="hreflang-row">
            <span class="hreflang-label">hreflang:</span>
            <xsl:for-each select="xhtml:link">
              <span class="lang-tag"><xsl:value-of select="@hreflang"/></span>
            </xsl:for-each>
          </div>
        </xsl:if>
      </div>
    </xsl:if>

  </div>
</xsl:template>

</xsl:stylesheet>
