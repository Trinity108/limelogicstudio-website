#!/usr/bin/env python3
"""Build /blog/ index + 3 article pages for limelogicstudio.com from the vault sources.
Usage: build_blog.py <source_dir> <site_root>"""
import html, json, math, re, sys
from pathlib import Path
import markdown

SRC = Path(sys.argv[1])
SITE = Path(sys.argv[2])
ORIGIN = "https://limelogicstudio.com"
WA = "https://wa.me/18687053555"
CAL = "https://cal.com/limelogicstudio/discovery-call"
CSSV = "20261214b"
PUBLISHED = "2026-12-14"
PUBLISHED_HUMAN = "14 Dec 2026"

ARTICLES = [
    dict(file="01-google-maps-trinidad.md", slug="google-maps-business-trinidad", img="google-maps-hero", og="google-maps-hero-og.jpg", ogw=1200, ogh=630,
         alt="A shopper's phone shows a Google Maps near me search full of rival shop pins, while the small Trinidad shop right beside them is missing from the map.",
         summary="Your Google listing is free. Here's how to add or claim it, verify it and fill it in so customers can find you.",
         cta_h="Free Google check on WhatsApp", cta_p="Send us your business name. We look at your listing and tell you what's missing."),
    dict(file="02-website-cost-trinidad-2027.md", slug="website-cost-trinidad-2027", img="website-cost-hero", og="website-cost-hero-og.jpg", ogw=1200, ogh=630,
         alt="Website prices in Trinidad, in TTD: Fix Kit TT$950, 5 sections TT$8,000 to 12,000, 8 sections TT$13,000 to 18,000, 10 sections with animations TT$20,000 to 28,000.",
         summary="Real website prices in TTD: what moves the number, what's included and what you pay after launch.",
         cta_h="Which size fits your business?", cta_p="Tell us what your business does on WhatsApp and we'll tell you, free."),
    dict(file="03-carnival-2027-plan.md", slug="carnival-2027-business-plan", img="carnival-2027-hero", og="carnival-2027-hero.jpg", ogw=1600, ogh=900,
         alt="A customer at a Trinidad Carnival supply shop counter, with a countdown to Carnival Monday and Tuesday, 8 and 9 February 2027, so the shop can plan before the rush.",
         summary="Carnival is 8 and 9 February. A dated plan to get found, get booked and keep customers after Ash Wednesday.",
         cta_h="Get ready before Carnival", cta_p="Send us your business name on WhatsApp for a free check of your Google listing and social pages."),
]

PLACEHOLDER = '''<figure class="shot-placeholder" role="img" aria-label="Screenshot placeholder: {label}">
  <span class="shot-tag">Screenshot to come</span>
  <span>{label}</span>
</figure>'''

GMAPS_SHOTS = {
    "## The details that bring in calls and WhatsApps": "Google Business Profile sign-up screen (LimeLogic Studio profile, personal details blurred)",
    "## Proof: we did ours first": "Edit profile panel with the hours section and the WhatsApp link field open",
    "## Your Google listing checklist": "The finished LimeLogic Studio profile on Google Maps",
}

e = html.escape


def front_matter(text):
    fm = {}
    block = text.split("\n---\n", 1)[0].lstrip("-\n")
    for line in block.splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            fm[k.strip()] = v.strip()
    return fm


def body_of(text):
    start = text.index("# Evidence card")
    start = text.index("\n---\n", start) + len("\n---\n")
    end = text.index("\n---\n\n# Images")
    return text[start:end].strip()


def read_minutes(md):
    words = len(re.findall(r"\w+", md))
    return max(1, math.ceil(words / 200))


def link_whatsapp(md):
    md = md.replace("https://wa.me/18687053555", f"[wa.me/18687053555]({WA})")
    md = md.replace("+1 (868) 705-3555", f"[+1 (868) 705-3555]({WA})")
    md = re.sub(r"(business name) on WhatsApp", rf"\1 [on WhatsApp]({WA})", md)
    return md


def split_faq(md):
    head, faq = md.split("## Questions people ask", 1)
    pairs = re.findall(r"\*\*(.+?)\*\*\n(.+?)(?=\n\n|\Z)", faq.strip(), re.S)
    return head, [(q.strip(), a.strip()) for q, a in pairs]


def md_to_html(md):
    out = markdown.markdown(md, extensions=["tables", "sane_lists"])
    out = re.sub(r"<ul>\n<li>\[ \] ", '<ul class="checklist">\n<li>', out)
    out = out.replace("<li>[ ] ", "<li>")
    out = out.replace("<table>", '<div class="table-wrap"><table>').replace("</table>", "</table></div>")
    out = re.sub(r'<a href="(https?://[^"]+)">', r'<a href="\1" target="_blank" rel="noopener">', out)
    return out


def inline(md):
    return markdown.markdown(md).removeprefix("<p>").removesuffix("</p>")


def head(title, desc, canonical, og_img, ogw, ogh, og_alt, og_type, jsonld):
    ld = "\n".join(f'<script type="application/ld+json">\n{json.dumps(j, indent=2, ensure_ascii=False)}\n</script>' for j in jsonld)
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}" />
<link rel="canonical" href="{canonical}" />
<meta name="robots" content="index, follow" />
<meta property="og:site_name" content="LimeLogic Studio" />
<meta property="og:title" content="{e(title)}" />
<meta property="og:description" content="{e(desc)}" />
<meta property="og:type" content="{og_type}" />
<meta property="og:url" content="{canonical}" />
<meta property="og:image" content="{og_img}" />
<meta property="og:image:width" content="{ogw}" />
<meta property="og:image:height" content="{ogh}" />
<meta property="og:image:alt" content="{e(og_alt)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{e(title)}" />
<meta name="twitter:description" content="{e(desc)}" />
<meta name="twitter:image" content="{og_img}" />
<meta name="twitter:image:alt" content="{e(og_alt)}" />
<meta name="theme-color" content="#1A1A1A" />
<link rel="icon" type="image/x-icon" href="/assets/images/favicon.ico" />
<link rel="icon" type="image/png" sizes="192x192" href="/assets/images/favicon-192.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/assets/images/apple-touch-icon.png" />
<link rel="preload" href="/assets/fonts/ClashDisplay-Variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/DMSans-Variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/style.css?v=20261211" />
<link rel="stylesheet" href="/css/blog.css?v={CSSV}" />
{ld}
</head>
<body class="blog">
<a class="skip-link" href="#main-content">Skip to content</a>
<!-- Same nav markup and classes as the homepage (css/style.css). -->
<nav class="nav" aria-label="Main">
  <a class="brand" href="/">
    <img class="logo-mark" src="/assets/images/logo-symbol.png" alt="LimeLogic symbol" />
    LimeLogic<span style="color:var(--muted);font-weight:500;margin-left:6px">Studio</span>
  </a>
  <ul class="nav-links">
    <li><a href="/#work">Work</a></li>
    <li><a href="/#services">Services</a></li>
    <li><a href="/#proof">Proof</a></li>
    <li><a href="/blog/" class="is-current"{' aria-current="page"' if og_type == 'website' else ''}>Blog</a></li>
    <li><a href="/#contact">Contact</a></li>
  </ul>
  <a class="cta nav-cta" href="{CAL}" target="_blank" rel="noopener">Book a Call &#8594;</a>
  <button class="hamburger" id="hamburger" aria-label="Menu" aria-expanded="false" aria-controls="mobileMenu">
    <span></span><span></span><span></span>
  </button>
</nav>
'''


# Same footer markup and classes as the homepage, without the contact form (it lives on the homepage).
FOOTER = f'''<footer class="footer">
  <h2 class="wordmark">
    We Got<br>the <em>Juice<span class="dot"></span></em>
  </h2>

  <div class="contact-block">
    <div class="contact-lede">
      <div class="eyebrow" style="margin-bottom:16px">
        <span class="dot"></span>
        <span>/ CONTACT</span>
        <span class="rule"></span>
      </div>
      <h3>Start a <em>project.</em></h3>
      <p>We review every brief personally and reply within one working day. Tell us what you&#8217;re building and what good looks like.</p>
      <div class="cta-block-btns" style="justify-content:flex-start;margin:0 0 28px">
        <a class="btn btn-lime" href="{WA}" target="_blank" rel="noopener">WhatsApp Us &#8594;</a>
        <a class="btn btn-ghost" href="/#contact">Send a brief</a>
      </div>
      <div class="meta">
        <div><b>Email.</b> <a href="mailto:hello@limelogicstudio.com">hello@limelogicstudio.com</a></div>
        <div><b>Studio.</b> Port of Spain, Trinidad &amp; Tobago</div>
        <div><b>Hours.</b> Mon&#8211;Fri &#183; 9:00&#8211;18:00 AST</div>
        <div><b>WhatsApp.</b> <a href="{WA}" target="_blank" rel="noopener">705-3555</a></div>
      </div>
      <div class="free-tools">
        <span class="free-tools-label">Free tools</span>
        <a href="https://limelogic-ai-audit.pages.dev" target="_blank" rel="noopener">Caribbean Business AI Audit &#8594;</a>
        <a href="https://hooks.limelogicstudio.com" target="_blank" rel="noopener">Trini Hook Generator &#8594;</a>
        <a href="/google/">Can customers find you on Google? &#8594;</a>
      </div>
      <nav class="social-links" aria-label="LimeLogic Studio on social media">
        <a href="https://www.instagram.com/limelogicstudio" target="_blank" rel="noopener">Instagram</a>
        <a href="https://www.facebook.com/limelogicstudio" target="_blank" rel="noopener">Facebook</a>
        <a href="https://www.tiktok.com/@limelogicstudio" target="_blank" rel="noopener">TikTok</a>
        <a href="https://www.youtube.com/@limelogicstudio" target="_blank" rel="noopener">YouTube</a>
        <a href="https://share.google/BtRUfwvGhcZmtEXvt" target="_blank" rel="noopener">Google</a>
      </nav>
    </div>
  </div>

  <div class="legal">
    <span>&#169; 2026 LimeLogic Media Lab</span>
    <span>Made in T&amp;T &#183; Deployed on Cloudflare</span>
    <span>
      <a href="/blog/" style="color:inherit;text-decoration:none">Blog</a>
      &#183;
      <a href="/privacy.html" style="color:inherit;text-decoration:none">Privacy</a>
      &#183;
      <a href="/terms.html" style="color:inherit;text-decoration:none">Terms</a>
    </span>
  </div>
</footer>

<!-- Mobile menu: same markup as the homepage, a direct child of body. -->
<div class="mobile-menu" id="mobileMenu">
  <div class="mm-inner">
    <ul>
      <li style="transition-delay:0ms"><a href="/#work"><span class="mm-num">01</span><span class="mm-label">Work</span><span class="mm-arrow">&#8594;</span></a></li>
      <li style="transition-delay:60ms"><a href="/#services"><span class="mm-num">02</span><span class="mm-label">Services</span><span class="mm-arrow">&#8594;</span></a></li>
      <li style="transition-delay:120ms"><a href="/#proof"><span class="mm-num">03</span><span class="mm-label">Proof</span><span class="mm-arrow">&#8594;</span></a></li>
      <li style="transition-delay:180ms"><a href="/#process"><span class="mm-num">04</span><span class="mm-label">Process</span><span class="mm-arrow">&#8594;</span></a></li>
      <li style="transition-delay:240ms"><a href="/blog/"><span class="mm-num">05</span><span class="mm-label">Blog</span><span class="mm-arrow">&#8594;</span></a></li>
      <li style="transition-delay:300ms"><a href="/#contact"><span class="mm-num">06</span><span class="mm-label">Contact</span><span class="mm-arrow">&#8594;</span></a></li>
    </ul>
    <div class="mm-foot">
      <a class="cta" href="{CAL}" target="_blank" rel="noopener" style="background:var(--lime);color:#0A0A0A">Book a Discovery Call &#8594;</a>
      <div class="mm-meta">
        <a href="mailto:hello@limelogicstudio.com">hello@limelogicstudio.com</a>
        <span>Port of Spain &#183; TT</span>
      </div>
    </div>
  </div>
</div>
<script src="/js/blog.js?v={CSSV}" defer></script>
</body>
</html>
'''

PUBLISHER = {"@type": "Organization", "name": "LimeLogic Studio", "url": ORIGIN + "/",
             "logo": {"@type": "ImageObject", "url": ORIGIN + "/assets/images/logo-symbol.png"}}
AUTHOR = {"@type": "Person", "name": "Peter Sandy", "url": ORIGIN + "/"}


def picture(a, eager):
    load = 'fetchpriority="high" loading="eager"' if eager else 'loading="lazy"'
    return (f'<picture><source srcset="/assets/images/blog/{a["img"]}.webp" type="image/webp" />'
            f'<img src="/assets/images/blog/{a["img"]}.jpg" width="1600" height="900" alt="{e(a["alt"])}" {load} decoding="async" /></picture>')


def build_article(a, others):
    text = (SRC / a["file"]).read_text()
    fm = front_matter(text)
    body = body_of(text)
    h1 = re.search(r"^# (.+)$", body, re.M).group(1).strip()
    body = re.sub(r"^# .+\n+\*By Peter Sandy.+\*\n", "", body, count=1, flags=re.M).strip()
    author_note = re.search(r"^\*(Peter Sandy runs.+)\*$", body, re.M).group(1)
    body = re.sub(r"\n*^\*Peter Sandy runs.+\*$", "", body, flags=re.M).strip()
    a["minutes"] = read_minutes(body)
    a["h1"] = h1

    body = link_whatsapp(body)
    # Banned word ("cheap") in source copy; build-only swap, flagged in the handoff for Peter.
    body = body.replace("There's a cheaper first step.", "There's a smaller first step.")
    if a["slug"] == "carnival-2027-business-plan":
        body = body.replace("(Our guide to getting on Google Maps shows you how.)",
                            "([Our guide to getting on Google Maps](/blog/google-maps-business-trinidad/) shows you how.)")
        assert "/blog/google-maps-business-trinidad/" in body
    if a["slug"] == "website-cost-trinidad-2027":
        body = body.replace("Start with the **Fix Kit, TT$950**.",
                            "Start with the **[Fix Kit, TT$950](https://start.limelogicstudio.com/fix)**.")
        assert "start.limelogicstudio.com/fix" in body
    if a["slug"] == "google-maps-business-trinidad":
        for heading, label in GMAPS_SHOTS.items():
            assert heading in body, heading
            body = body.replace(heading, PLACEHOLDER.format(label=e(label)) + "\n\n" + heading, 1)

    main_md, faqs = split_faq(body)
    assert faqs, a["file"]
    url = f'{ORIGIN}/blog/{a["slug"]}/'
    hero_url = f'{ORIGIN}/assets/images/blog/{a["img"]}.jpg'
    ld = [
        {"@context": "https://schema.org", "@type": "BlogPosting", "headline": h1, "description": fm["meta_description"],
         "image": [hero_url], "author": AUTHOR, "publisher": PUBLISHER, "datePublished": PUBLISHED, "dateModified": PUBLISHED,
         "mainEntityOfPage": {"@type": "WebPage", "@id": url}, "inLanguage": "en-TT"},
        {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", ans)}} for q, ans in faqs]},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": ORIGIN + "/"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": ORIGIN + "/blog/"},
            {"@type": "ListItem", "position": 3, "name": h1, "item": url}]},
    ]
    og_img = f'{ORIGIN}/assets/images/blog/{a["og"]}'
    faq_html = "\n".join(f'<div class="faq-item"><h3>{e(q)}</h3><p>{inline(ans)}</p></div>' for q, ans in faqs)
    more = "\n".join(f'<li><a href="/blog/{o["slug"]}/">{e(o["h1"] if "h1" in o else o["slug"])}</a></li>' for o in others)
    page = head(fm["seo_title"], fm["meta_description"], url, og_img, a["ogw"], a["ogh"], a["alt"], "article", ld)
    page += f'''
<main id="main-content" class="post">
  <article>
    <header class="post-head">
      <nav class="eyebrow crumbs" aria-label="Breadcrumb">
        <span class="dot"></span>
        <a href="/">Home</a><span aria-hidden="true">/</span><a href="/blog/" class="idx">Blog</a>
        <span class="rule"></span>
      </nav>
      <h1 class="h-section">{e(h1)}</h1>
      <p class="case-meta byline"><span class="case-client">By Peter Sandy, LimeLogic Studio</span><span>Last checked <time datetime="{fm["last_checked"]}">15 December 2026</time></span><span>{a["minutes"]} min read</span></p>
    </header>
    <figure class="case-media post-hero">{picture(a, True)}</figure>
    <div class="prose">
{md_to_html(main_md)}
      <h2 id="questions">Questions people ask</h2>
      <div class="faq">
{faq_html}
      </div>
      <p class="author-note">{e(author_note)}</p>
    </div>
  </article>
  <aside class="cta-block" aria-label="Talk to us on WhatsApp">
    <div class="cta-inner">
      <p class="cta-block-text">{e(a["cta_h"])}</p>
      <p class="cta-sub">{e(a["cta_p"])} Drop us a message and we go reach back.</p>
      <div class="cta-block-btns">
        <a class="btn btn-lime" href="{WA}" target="_blank" rel="noopener">WhatsApp Us &#8594;</a>
        <a class="btn btn-ghost" href="{CAL}" target="_blank" rel="noopener">Book a Discovery Call</a>
      </div>
    </div>
  </aside>
  <nav class="more" aria-label="More from the blog">
    <div class="eyebrow"><span class="dot"></span><span>/ MORE FROM THE BLOG</span><span class="rule"></span></div>
    <ul>
{more}
    </ul>
  </nav>
</main>
'''
    page += FOOTER
    out = SITE / "blog" / a["slug"] / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page)
    return out


def build_index():
    url = ORIGIN + "/blog/"
    desc = "Straight answers for Trinidad and Tobago business owners: getting on Google Maps, what a website costs and how to plan for Carnival 2027."
    ld = [
        {"@context": "https://schema.org", "@type": "Blog", "name": "LimeLogic Studio Blog", "url": url, "publisher": PUBLISHER,
         "blogPost": [{"@type": "BlogPosting", "headline": a["h1"], "url": f'{url}{a["slug"]}/', "datePublished": PUBLISHED, "author": AUTHOR} for a in ARTICLES]},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": ORIGIN + "/"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": url}]},
    ]
    cards = "\n".join(f'''    <li>
      <article class="work-tile blog-tile">
        <a class="blog-tile-hit" href="/blog/{a["slug"]}/">
          <div class="work-tile-media">{picture(a, i == 0)}</div>
          <div class="work-tile-body">
            <p class="case-meta"><span class="case-client"><time datetime="{PUBLISHED}">{PUBLISHED_HUMAN}</time></span><span>{a["minutes"]} min read</span></p>
            <h2>{e(a["h1"])}</h2>
            <p>{e(a["summary"])}</p>
            <span class="work-tile-link">Read the guide &#8594;</span>
          </div>
        </a>
      </article>
    </li>''' for i, a in enumerate(ARTICLES))
    page = head("LimeLogic Studio Blog | Guides for Trinidad and Tobago Businesses", desc, url,
                f'{ORIGIN}/assets/images/og-image.jpg', 1200, 630, "LimeLogic Studio", "website", ld)
    page += f'''
<main id="main-content" class="blog-index">
  <header class="index-head">
    <div class="eyebrow"><span class="dot"></span><span class="idx">Blog</span><span>/ GUIDES FOR T&amp;T BUSINESS</span><span class="rule"></span></div>
    <h1 class="h-display">LimeLogic Studio <em>Blog.</em></h1>
    <p class="lede">Straight answers for Trinidad and Tobago business owners: how to get found, what things cost and what to do next.</p>
  </header>
  <ul class="cards">
{cards}
  </ul>
  <aside class="cta-block" aria-label="Talk to us on WhatsApp">
    <div class="cta-inner">
      <p class="cta-block-text">Got a question about your business?</p>
      <p class="cta-sub">Send it to us on WhatsApp. Drop us a message and we go reach back.</p>
      <div class="cta-block-btns">
        <a class="btn btn-lime" href="{WA}" target="_blank" rel="noopener">WhatsApp Us &#8594;</a>
        <a class="btn btn-ghost" href="{CAL}" target="_blank" rel="noopener">Book a Discovery Call</a>
      </div>
    </div>
  </aside>
</main>
'''
    page += FOOTER
    out = SITE / "blog" / "index.html"
    out.write_text(page)
    return out


# Two passes so "More from the blog" can use every article's real H1.
for a in ARTICLES:
    t = (SRC / a["file"]).read_text()
    a["h1"] = re.search(r"^# (.+)$", body_of(t), re.M).group(1).strip()
for a in ARTICLES:
    print(build_article(a, [o for o in ARTICLES if o is not a]))
print(build_index())
