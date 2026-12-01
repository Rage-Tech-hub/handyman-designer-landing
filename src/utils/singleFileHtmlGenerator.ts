export function generateStandaloneLandingPageHtml(): string {
  return `<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Handyman Designer London | Bespoke TV Mounting, Shelving &amp; Assembly</title>
  <meta name="description" content="Bespoke TV wall mounting, architectural shelving, furniture assembly, painting, and precision home repairs across London. Deal directly with Roberson — interior designer &amp; handyman." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Handyman Designer",
    "description": "Interior designer and multi-trade handyman service in London for furniture installation, shelving, TV wall mounting, picture hanging, painting, door and lock adjustments, and minor plumbing and electrical repairs.",
    "telephone": "+44-7466999421",
    "email": "handymandesigner@gmail.com",
    "areaServed": {
      "@type": "City",
      "name": "London"
    },
    "sameAs": [
      "https://www.instagram.com/handymandesigner/"
    ]
  }
  </script>
  <style>
    :root {
      --bg: #FAF9F6;
      --surface: #F1EFEA;
      --ink: #1A1A1A;
      --muted: #5C5852;
      --accent: #C47D3B;
      --accent-hover: #B26D2E;
      --border: #DEDAD2;
      --ease: cubic-bezier(0.22, 1, 0.36, 1);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; background: var(--bg); color: var(--ink); line-height: 1.6; }
    body { padding-bottom: 74px; }
    img { max-width: 100%; display: block; }
    a { color: inherit; }
    .font-display { font-family: 'Cormorant Garamond', Georgia, serif; }
    .container { width: 100%; max-width: 1200px; margin: 0 auto; padding: 0 22px; }

    .topbar { background: var(--ink); color: var(--bg); font-size: 12px; padding: 8px 0; }
    .topbar-inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
    header { position: sticky; top: 0; z-index: 40; background: rgba(250, 249, 246, 0.96); backdrop-filter: blur(8px); border-bottom: 1px solid var(--border); }
    .nav-wrap { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 14px 0; }
    .brand { display: flex; align-items: center; gap: 12px; text-decoration: none; }
    .brand-mark { width: 40px; height: 40px; border-radius: 6px; background: var(--ink); color: var(--accent); border: 1px solid rgba(196,125,59,0.45); display: grid; place-items: center; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 18px; font-weight: 600; }
    .nav-links { display: none; gap: 28px; font-size: 14px; font-weight: 500; color: #4A4742; }
    .nav-links a { text-decoration: none; position: relative; }
    .nav-links a::after { content: ''; position: absolute; left: 0; right: 0; bottom: -4px; height: 1px; background: var(--accent); transform: scaleX(0); transform-origin: left; transition: transform 280ms var(--ease); }
    .nav-links a:hover::after { transform: scaleX(1); }

    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 20px; border-radius: 6px; font-weight: 600; font-size: 15px; text-decoration: none; border: 1px solid transparent; cursor: pointer; transition: transform 220ms var(--ease), background-color 220ms var(--ease), border-color 220ms var(--ease); }
    .btn:hover { transform: translateY(-1px); }
    .btn-primary { background: var(--accent); color: var(--ink); }
    .btn-primary:hover { background: var(--accent-hover); }
    .btn-outline-light { border-color: rgba(250,249,246,0.35); color: var(--bg); background: rgba(250,249,246,0.08); }
    .btn-outline-light:hover { border-color: var(--accent); }
    .btn-outline-dark { border-color: var(--border); background: #fff; color: var(--ink); }
    .hide-mobile { display: none; }
    @media (min-width: 768px) { .hide-mobile { display: inline-flex; } body { padding-bottom: 0; } }
    @media (min-width: 960px) { .nav-links { display: flex; } }

    /* Hero Slider */
    .hero { position: relative; background: var(--ink); color: var(--bg); overflow: hidden; padding: 48px 0 40px; border-bottom: 1px solid var(--border); }
    .hero-slides { position: absolute; inset: 0; pointer-events: none; }
    .hero-slide { position: absolute; inset: 0; opacity: 0; transform: scale(1.02); transition: opacity 420ms var(--ease), transform 420ms var(--ease); }
    .hero-slide.active { opacity: 1; transform: scale(1); }
    .hero-slide img { width: 100%; height: 100%; object-fit: cover; }
    .hero-scrim { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(26,26,26,0.94) 0%, rgba(26,26,26,0.78) 55%, rgba(26,26,26,0.55) 100%); }
    .hero-inner { position: relative; z-index: 2; display: grid; gap: 36px; align-items: start; }
    @media (min-width: 960px) { .hero-inner { grid-template-columns: 1.15fr 0.85fr; } }

    @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    .stagger-1 { animation: fadeUp 380ms var(--ease) 40ms both; }
    .stagger-2 { animation: fadeUp 400ms var(--ease) 120ms both; }
    .stagger-3 { animation: fadeUp 420ms var(--ease) 200ms both; }
    .stagger-4 { animation: fadeUp 420ms var(--ease) 280ms both; }

    h1 { font-family: 'Cormorant Garamond', Georgia, serif; font-size: clamp(36px, 5vw, 54px); line-height: 1.06; font-weight: 600; margin: 16px 0; }
    .hero-sub { font-size: 17px; color: rgba(250,249,246,0.85); max-width: 54ch; margin-bottom: 24px; }
    .cta-row { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 26px; }

    .slide-meta { border-top: 1px solid rgba(250,249,246,0.16); padding-top: 18px; display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
    .slide-tabs { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 14px; }
    @media (min-width: 640px) { .slide-tabs { grid-template-columns: repeat(4, 1fr); } }
    .slide-tab { text-align: left; padding: 9px 11px; border-radius: 6px; border: 1px solid rgba(250,249,246,0.18); background: rgba(26,26,26,0.5); color: rgba(250,249,246,0.75); cursor: pointer; font-size: 12px; }
    .slide-tab.active { border-color: var(--accent); background: rgba(250,249,246,0.12); color: #fff; }
    .slide-arrow { width: 38px; height: 38px; border-radius: 6px; border: 1px solid rgba(250,249,246,0.28); background: rgba(26,26,26,0.65); color: #fff; cursor: pointer; font-size: 18px; }
    .slide-arrow:hover { border-color: var(--accent); }

    .quote-card { background: var(--bg); color: var(--ink); border: 1px solid var(--border); border-radius: 12px; padding: 26px; box-shadow: 0 18px 40px rgba(0,0,0,0.28); }
    label { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px; }
    input, textarea { width: 100%; padding: 11px 12px; border: 1px solid #D4CFC5; border-radius: 6px; font-size: 15px; font-family: inherit; background: #fff; color: var(--ink); }
    input:focus, textarea:focus { outline: 2px solid var(--accent); border-color: var(--accent); }
    .field { margin-bottom: 14px; }
    .placeholder-tag { display: inline-block; background: #FEF3C7; color: #78350F; font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 4px; text-transform: uppercase; letter-spacing: 0.04em; }

    section { padding: 64px 0; }
    .section-stone { background: var(--surface); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
    .eyebrow { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.14em; color: #9A5B20; margin-bottom: 8px; }
    h2 { font-family: 'Cormorant Garamond', Georgia, serif; font-size: clamp(28px, 3.6vw, 40px); font-weight: 600; line-height: 1.15; margin-bottom: 10px; }
    .lead { color: var(--muted); max-width: 62ch; margin-bottom: 34px; }
    .grid-3 { display: grid; gap: 22px; }
    .grid-2 { display: grid; gap: 24px; }
    @media (min-width: 768px) { .grid-3 { grid-template-columns: repeat(3, 1fr); } .grid-2 { grid-template-columns: repeat(2, 1fr); } }

    .card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 26px; transition: transform 280ms var(--ease), border-color 280ms var(--ease); }
    .card:hover { transform: translateY(-3px); border-color: var(--accent); }
    .card-light { background: var(--bg); }
    .reveal { opacity: 0; transform: translateY(18px); transition: opacity 420ms var(--ease), transform 420ms var(--ease); }
    .reveal.visible { opacity: 1; transform: translateY(0); }

    .faq-item { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; margin-bottom: 10px; overflow: hidden; }
    .faq-btn { width: 100%; text-align: left; background: none; border: 0; padding: 16px 20px; font-size: 15px; font-weight: 600; color: var(--ink); cursor: pointer; display: flex; justify-content: space-between; align-items: center; }
    .faq-panel { padding: 14px 20px 18px; background: var(--bg); border-top: 1px solid var(--border); color: #4A4742; font-size: 14px; display: none; }
    .faq-item.open .faq-panel { display: block; }

    footer { background: var(--ink); color: var(--bg); padding: 54px 0 42px; font-size: 14px; }
    .sticky-mobile { position: fixed; bottom: 0; left: 0; right: 0; background: var(--bg); border-top: 1px solid var(--border); padding: 10px 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; z-index: 50; }
    @media (min-width: 768px) { .sticky-mobile { display: none; } }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      .stagger-1, .stagger-2, .stagger-3, .stagger-4, .reveal, .hero-slide, .card, .btn { animation: none !important; transition: none !important; opacity: 1 !important; transform: none !important; }
    }
  </style>
</head>
<body>
  <div class="topbar">
    <div class="container topbar-inner">
      <span>London &amp; Greater London &middot; Direct Service with Roberson (Interior Designer &amp; Handyman)</span>
      <a href="tel:+447466999421" style="color:#E5B88B;font-weight:600;text-decoration:none;">Direct Line: +44 7466 999421</a>
    </div>
  </div>

  <header>
    <div class="container nav-wrap">
      <a href="#hero" class="brand">
        <!-- PLACEHOLDER LOGO -->
        <div class="brand-mark" aria-hidden="true">HD</div>
        <div>
          <div class="font-display" style="font-size:21px;font-weight:600;line-height:1;">Handyman Designer</div>
          <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:var(--muted);margin-top:3px;">London &middot; Craft &amp; Interiors</div>
        </div>
      </a>
      <nav class="nav-links">
        <a href="#services">Services</a>
        <a href="#showcase">Showcase</a>
        <a href="#why-us">Our Approach</a>
        <a href="#faq">FAQ</a>
      </nav>
      <div style="display:flex;gap:10px;align-items:center;">
        <a href="tel:+447466999421" class="btn btn-outline-dark hide-mobile">07466 999421</a>
        <a href="#quote-form" class="btn btn-primary">Get a Quote</a>
      </div>
    </div>
  </header>

  <main>
    <!-- 1. ARCHITECTURAL HERO SLIDER -->
    <section id="hero" class="hero" aria-roledescription="carousel">
      <div class="hero-slides">
        <div class="hero-slide active"><img src="https://images.pexels.com/photos/11295836/pexels-photo-11295836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Architectural living room with mounted TV" /></div>
        <div class="hero-slide"><img src="https://images.pexels.com/photos/8146216/pexels-photo-8146216.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Minimalist room with wooden wall shelving" loading="lazy" /></div>
        <div class="hero-slide"><img src="https://images.pexels.com/photos/8146204/pexels-photo-8146204.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Bright interior with fitted wooden cabinetry" loading="lazy" /></div>
        <div class="hero-slide"><img src="https://images.pexels.com/photos/7745933/pexels-photo-7745933.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Warm interior storage and architectural finish" loading="lazy" /></div>
        <div class="hero-scrim"></div>
      </div>

      <div class="container hero-inner">
        <div>
          <div class="stagger-1" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <span style="border:1px solid rgba(196,125,59,0.65);background:rgba(26,26,26,0.75);padding:5px 12px;border-radius:999px;font-size:12px;">London &amp; Greater London &middot; Direct with Roberson</span>
            <span class="placeholder-tag">Stock Photo Placeholder</span>
          </div>
          <h1 class="stagger-2">Architectural precision for your London home, in one tidy visit.</h1>
          <p class="hero-sub stagger-3">Bespoke TV wall mounting, floating shelving, and furniture assembly &mdash; plus doors, painting, and minor repairs. Work directly with Roberson, combining interior-design judgement with multi-trade craft.</p>
          <div class="cta-row stagger-4">
            <a href="#quote-form" class="btn btn-primary">Get a Quote &rarr;</a>
            <a href="tel:+447466999421" class="btn btn-outline-light">+44 7466 999421</a>
            <a href="https://api.whatsapp.com/send?phone=447466999421&text=Hi%20Roberson%2C%20I%20would%20like%20a%20handyman%20quote%20in%20London." target="_blank" rel="noopener noreferrer" class="btn btn-outline-light">WhatsApp Photos</a>
          </div>

          <div class="slide-meta">
            <div>
              <div id="slideEyebrow" style="font-size:11px;text-transform:uppercase;letter-spacing:0.14em;color:#E5B88B;font-weight:700;">01 / 04 &mdash; TV Mounting</div>
              <div id="slideTitle" class="font-display" style="font-size:23px;font-weight:500;margin-top:4px;">Flush wall &amp; media panel mounting at true seated eye level</div>
            </div>
            <div style="display:flex;gap:8px;flex-shrink:0;">
              <button type="button" class="slide-arrow" id="prevSlide" aria-label="Previous slide">&lsaquo;</button>
              <button type="button" class="slide-arrow" id="nextSlide" aria-label="Next slide">&rsaquo;</button>
            </div>
          </div>

          <div class="slide-tabs">
            <button type="button" class="slide-tab active" data-idx="0"><strong>01</strong><br />TV Mounting</button>
            <button type="button" class="slide-tab" data-idx="1"><strong>02</strong><br />Bespoke Shelving</button>
            <button type="button" class="slide-tab" data-idx="2"><strong>03</strong><br />Assembly</button>
            <button type="button" class="slide-tab" data-idx="3"><strong>04</strong><br />Finishing &amp; Repairs</button>
          </div>
        </div>

        <div class="quote-card" id="quote-form">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <span class="eyebrow" style="margin:0;">Upfront Estimate &middot; 3 Fields</span>
            <span class="placeholder-tag">GBP Rating Placeholder</span>
          </div>
          <h2 style="font-size:30px;margin-bottom:4px;">Request your fixed estimate</h2>
          <p style="font-size:14px;color:var(--muted);margin-bottom:18px;">Deal directly with Roberson &mdash; clear pricing before tools come out, zero membership fees.</p>
          <form id="hdQuoteForm" novalidate>
            <div class="field">
              <label for="name">1. Your Name</label>
              <input id="name" type="text" required placeholder="e.g., Claire Bennett" />
            </div>
            <div class="field">
              <label for="contact">2. Phone / WhatsApp &amp; London Postcode</label>
              <input id="contact" type="text" required placeholder="e.g., 07700 900123 · SW11" />
            </div>
            <div class="field">
              <label for="jobs">3. What needs doing?</label>
              <textarea id="jobs" rows="3" required placeholder="e.g., Mount 55-inch TV on brick wall, fit 2 oak shelves, assemble wardrobe"></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">Get a Quote</button>
            <p style="font-size:12px;color:var(--muted);margin-top:10px;">Have photos? Submit to open a pre-filled WhatsApp chat with Roberson in one tap.</p>
          </form>
          <div id="formSuccess" style="display:none;margin-top:14px;padding:14px;border-radius:8px;background:#ECFDF3;border:1px solid #BBF7D0;color:#166534;font-size:13px;"></div>
        </div>
      </div>
    </section>

    <!-- 2. SERVICES -->
    <section id="services">
      <div class="container">
        <div class="eyebrow">Core Services &middot; London</div>
        <h2>TV mounting, bespoke shelving &amp; precision assembly</h2>
        <p class="lead">Services verified from Handyman Designer's London profile. <span class="placeholder-tag">Owner to confirm exact £ rates</span></p>
        <div class="grid-3">
          <div class="card reveal">
            <div class="font-display" style="font-size:24px;color:#9A5B20;margin-bottom:8px;">01</div>
            <h3 class="font-display" style="font-size:24px;margin-bottom:8px;">TV Mounting</h3>
            <p style="font-size:14px;color:#4A4742;">Flush, tilt, or full-motion bracket fitting on brick, stud, or wood panels at seated eye level with tidy cable routing.</p>
          </div>
          <div class="card reveal">
            <div class="font-display" style="font-size:24px;color:#9A5B20;margin-bottom:8px;">02</div>
            <h3 class="font-display" style="font-size:24px;margin-bottom:8px;">Bespoke Shelving &amp; Art</h3>
            <p style="font-size:14px;color:#4A4742;">Architectural floating shelves, alcove shelves, heavy mirrors, and gallery walls spaced cleanly for your room.</p>
          </div>
          <div class="card reveal">
            <div class="font-display" style="font-size:24px;color:#9A5B20;margin-bottom:8px;">03</div>
            <h3 class="font-display" style="font-size:24px;margin-bottom:8px;">Furniture Assembly</h3>
            <p style="font-size:14px;color:#4A4742;">Solid flat-pack assembly, door alignment, safety wall anchoring, and practical room ergonomics.</p>
          </div>
          <div class="card reveal">
            <div class="font-display" style="font-size:24px;color:#9A5B20;margin-bottom:8px;">04</div>
            <h3 class="font-display" style="font-size:24px;margin-bottom:8px;">Doors, Windows &amp; Hardware</h3>
            <p style="font-size:14px;color:#4A4742;">Lock, hinge, and window lubrication and alignment so doors and latches close smoothly.</p>
          </div>
          <div class="card reveal">
            <div class="font-display" style="font-size:24px;color:#9A5B20;margin-bottom:8px;">05</div>
            <h3 class="font-display" style="font-size:24px;margin-bottom:8px;">Interior Painting &amp; Prep</h3>
            <p style="font-size:14px;color:#4A4742;">Careful scraping, patching, surface preparation, and clean-edged wall refreshes.</p>
          </div>
          <div class="card reveal">
            <div class="font-display" style="font-size:24px;color:#9A5B20;margin-bottom:8px;">06</div>
            <h3 class="font-display" style="font-size:24px;margin-bottom:8px;">Minor Plumbing &amp; Electrics</h3>
            <p style="font-size:14px;color:#4A4742;">Everyday non-notifiable tap, leak, sealant, and like-for-like light or socket swaps.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. SHOWCASE -->
    <section id="showcase" class="section-stone">
      <div class="container">
        <div class="eyebrow">Craft Showcase</div>
        <h2>Before &amp; after interior focus <span class="placeholder-tag">Stock Photo Placeholders</span></h2>
        <p class="lead">Replace these placeholder photographs with Roberson's real London project shots before launching paid ads.</p>
        <div class="grid-3">
          <div class="card card-light reveal" style="padding:0;overflow:hidden;">
            <img src="https://images.pexels.com/photos/11295836/pexels-photo-11295836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="TV mounting showcase" loading="lazy" style="height:210px;width:100%;object-fit:cover;" />
            <div style="padding:20px;">
              <h3 class="font-display" style="font-size:22px;margin-bottom:6px;">Living Room Media Wall</h3>
              <p style="font-size:13px;color:var(--muted);">Before: Bare masonry &amp; trailing cables. After: Level bracket mount &amp; centred console.</p>
            </div>
          </div>
          <div class="card card-light reveal" style="padding:0;overflow:hidden;">
            <img src="https://images.pexels.com/photos/16128122/pexels-photo-16128122.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Bespoke shelving showcase" loading="lazy" style="height:210px;width:100%;object-fit:cover;" />
            <div style="padding:20px;">
              <h3 class="font-display" style="font-size:22px;margin-bottom:6px;">Precision Wall Shelving</h3>
              <p style="font-size:13px;color:var(--muted);">Before: Unused wall space. After: Levelled timber shelves anchored cleanly to studs.</p>
            </div>
          </div>
          <div class="card card-light reveal" style="padding:0;overflow:hidden;">
            <img src="https://images.pexels.com/photos/6633402/pexels-photo-6633402.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Furniture assembly showcase" loading="lazy" style="height:210px;width:100%;object-fit:cover;" />
            <div style="padding:20px;">
              <h3 class="font-display" style="font-size:22px;margin-bottom:6px;">Cabinetry Assembly</h3>
              <p style="font-size:13px;color:var(--muted);">Before: Flat-pack cartons. After: Plumb, level cabinetry with tuned doors.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. SOCIAL PROOF PLACEHOLDER & FAQ -->
    <section id="why-us">
      <div class="container grid-2">
        <div class="card reveal">
          <div class="eyebrow">Social Proof <span class="placeholder-tag">Placeholder</span></div>
          <h2 style="font-size:30px;">Verified London Client Reviews</h2>
          <p style="font-size:14px;color:var(--muted);margin-bottom:14px;">Replace with real Google Business Profile or Instagram client quotes before launch.</p>
          <p style="font-size:14px;font-style:italic;color:#4A4742;margin-bottom:10px;">"[Insert real London quote on TV mounting &amp; tidy finish]" &mdash; [Client, Postcode]</p>
          <p style="font-size:14px;font-style:italic;color:#4A4742;">"[Insert real quote on upfront pricing &amp; punctuality]" &mdash; [Client, Postcode]</p>
        </div>
        <div class="card reveal" id="faq">
          <div class="eyebrow">FAQ</div>
          <h2 style="font-size:30px;">Questions before booking</h2>
          <div class="faq-item open" style="margin-top:14px;">
            <button type="button" class="faq-btn" aria-expanded="true">Are there hidden call-out or Congestion fees? <span>+</span></button>
            <div class="faq-panel"><span class="placeholder-tag">Owner to confirm</span> Exact rates will be added once confirmed by Roberson. Parking, Congestion, and materials are always agreed upfront.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-btn" aria-expanded="false">Can I bundle multiple jobs into one visit? <span>+</span></button>
            <div class="faq-panel">Yes. Send your full list and photos on WhatsApp for one combined estimate.</div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container grid-2" style="align-items:center;">
      <div>
        <div class="eyebrow" style="color:var(--accent);">Book Direct in London</div>
        <h2 style="color:#FAF9F6;">Ready to transform your flat?</h2>
        <p style="color:rgba(250,249,246,0.75);margin-bottom:20px;">Send photos on WhatsApp or submit your 3-field request for an upfront estimate.</p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;">
          <a href="#quote-form" class="btn btn-primary">Get a Quote</a>
          <a href="tel:+447466999421" class="btn btn-outline-light">Call +44 7466 999421</a>
        </div>
      </div>
      <div style="background:rgba(250,249,246,0.05);border:1px solid rgba(250,249,246,0.15);border-radius:10px;padding:20px;">
        <p><strong>Business:</strong> Handyman Designer (Roberson)</p>
        <p><strong>Service Area:</strong> London &amp; Greater London, UK</p>
        <p><strong>Phone / WhatsApp:</strong> <a href="tel:+447466999421">+44 7466 999421</a></p>
        <p><strong>Email:</strong> <a href="mailto:handymandesigner@gmail.com">handymandesigner@gmail.com</a></p>
        <p><strong>Instagram:</strong> <a href="https://www.instagram.com/handymandesigner/" target="_blank" rel="noopener noreferrer">@handymandesigner</a></p>
        <p><strong>Hours:</strong> <span class="placeholder-tag">Unknown &mdash; Owner to confirm</span></p>
      </div>
    </div>
  </footer>

  <div class="sticky-mobile">
    <a href="tel:+447466999421" class="btn btn-outline-dark">Call Now</a>
    <a href="#quote-form" class="btn btn-primary">Get a Quote</a>
  </div>

  <script>
    (function() {
      var slides = document.querySelectorAll('.hero-slide');
      var tabs = document.querySelectorAll('.slide-tab');
      var eyebrow = document.getElementById('slideEyebrow');
      var title = document.getElementById('slideTitle');
      var meta = [
        { num: '01 / 04', tag: 'TV Mounting', title: 'Flush wall & media panel mounting at true seated eye level' },
        { num: '02 / 04', tag: 'Bespoke Shelving', title: 'Floating shelves, alcove units & gallery walls balanced to your room' },
        { num: '03 / 04', tag: 'Assembly', title: 'Precision flat-pack assembly, wall anchoring & ergonomic placement' },
        { num: '04 / 04', tag: 'Finishing & Repairs', title: 'Doors, hardware, painting & minor plumbing or electrics in one visit' }
      ];
      var current = 0;
      function setSlide(idx) {
        current = (idx + slides.length) % slides.length;
        slides.forEach(function(s, i) { s.classList.toggle('active', i === current); });
        tabs.forEach(function(t, i) { t.classList.toggle('active', i === current); });
        eyebrow.textContent = meta[current].num + ' — ' + meta[current].tag;
        title.textContent = meta[current].title;
      }
      document.getElementById('prevSlide').addEventListener('click', function() { setSlide(current - 1); });
      document.getElementById('nextSlide').addEventListener('click', function() { setSlide(current + 1); });
      tabs.forEach(function(t) { t.addEventListener('click', function() { setSlide(Number(t.getAttribute('data-idx'))); }); });
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setInterval(function() { setSlide(current + 1); }, 5500);
      }

      var reveals = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function(entries) {
          entries.forEach(function(e) {
            if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
          });
        }, { threshold: 0.12 });
        reveals.forEach(function(el) { obs.observe(el); });
      } else {
        reveals.forEach(function(el) { el.classList.add('visible'); });
      }
    })();

    document.querySelectorAll('.faq-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var item = btn.parentElement;
        var isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });

    document.getElementById('hdQuoteForm').addEventListener('submit', function(e) {
      e.preventDefault();
      var name = document.getElementById('name').value.trim();
      var contact = document.getElementById('contact').value.trim();
      var jobs = document.getElementById('jobs').value.trim();
      if (!name || !contact || !jobs) { alert('Please fill in your name, contact/postcode, and job list.'); return; }
      var msg = encodeURIComponent('Hi Roberson, my name is ' + name + ' (' + contact + '). Jobs needed: ' + jobs);
      var box = document.getElementById('formSuccess');
      box.style.display = 'block';
      box.innerHTML = '<strong>Quote ready!</strong> <a href="https://api.whatsapp.com/send?phone=447466999421&text=' + msg + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Open in WhatsApp &rarr;</a>';
    });
  </script>
</body>
</html>`;
}
