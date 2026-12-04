# boAt Vibe Finder

Build a single-page, mobile -first and desktop-supporting landing page for boAt (boAt Lifestyle), India's audio and wearables brand, at the URL https://www.boat-lifestyle.com . This is a general brand landing page, not a single-product page. Use React and Tailwind, clean semantic HTML, fast loading, fully responsive (360px phone to 1440px desktop). The page must feel like boAt: young, bold, energetic, a bit rebellious, but clean. Not fancy: no heavy animation, no parallax, no 3D, no carousels that auto-play.
BRAND AND LOGO
Use the official boAt logo file I will upload (downloaded from boat-lifestyle.com). Place it exactly as given in the header and footer. Do not redraw it, recolour it, stretch it, or invent a new logo. If no logo file is attached, use a plain text wordmark "boAt" (lowercase b-o, capital A, lowercase t) in bold black and leave a clear TODO comment to swap in the logo.
Tagline to use once in the hero or footer: "Plug Into Nirvana". Call customers "boAtheads" in friendly copy, sparingly.
Always write the brand as boAt (never BoAt, BOAT or Boat).

DESIGN LANGUAGE
Colours: boAt red as the accent (sample the exact red from the logo, about #E31E26), near-black #0B0B0B, white #FFFFFF, light grey #F4F4F5 for alternate sections. Red only for buttons, small highlights, price tags and key icons. Do not use gradients or neon.
Typography: Poppins (or Montserrat) bold/extra-bold for headings, Inter for body text. Tight, confident headings, generous white space, body text 16px or larger with good contrast.
Shapes: rounded corners (12 to 16px) on cards, pill-shaped buttons, thin light borders, soft shadow only on hover.
Buttons: primary = solid boAt red with white text; secondary = black outline. All buttons link out to the real boAt pages on https://www.boat-lifestyle.com (open in a new tab with rel="noopener").
Layout rhythm: alternate white and light-grey sections, max content width 1200px, consistent 80px vertical spacing on desktop and 48px on mobile.
Tone of copy: short, punchy, conversational, Indian-youth friendly. No jargon walls.
U can play with the design, i dont want the landing page looking exactly like that of boAt's but something interesting. we can have the background as elegant black maybe accordingly change accent colours.

IMAGES
Use high-quality, real-looking lifestyle photos (people wearing earbuds on a commute, working out, studying, a party with a speaker, a smartwatch on a wrist). Use well-known free sources (Unsplash) and no watermarks. No stock images that show other brands' logos.
Product cards must show product photos. Use clearly named placeholder images (for example earbuds-placeholder.webp) that I will replace with the real product images from https://www.boat-lifestyle.com. Do not generate fake product renders.
Every image needs descriptive alt text written for people first, with the keyword only where it fits naturally (example: "boAt Airdopes earbuds in a charging case"). Lazy-load every image below the fold, use width and height attributes, prefer WebP.  Alt text also should be provided.

HEADING RULES (very important, do not break)
The page must contain exactly 1 H1, exactly 3 H2s and exactly 2 H3s (both H3s sit under the first H2). Do not use any other h1 to h6 tags anywhere, including the footer and the FAQ.
All other titles (card titles, small labels, FAQ questions, footer headings) must use styled p, div, strong or button elements, not heading tags.

The heading and FAQs are as follows:
H1: boAt Earbuds, Headphones & Smartwatches: The Official India Store

H2: Shop boAt Airdopes & Earbuds by Budget

H3 (under this H2): Best boAt Earbuds Under ₹1500

H3 (under this H2): boAt Noise Cancelling Earbuds for Calls and Commutes

H2: Headphones, Speakers, Neckbands & Smartwatches

H2: Original boAt Products, Reviews & FAQs

FAQs:
Q1. What are boAt Airdopes?

boAt Airdopes are boAt's true wireless (TWS) earbuds, with no wire between the buds or to your phone. The range runs from everyday budget pairs to models with noise cancellation, long playback and call mics. You can browse the full range on boat-lifestyle.com.

Source: People also ask for "airdopes".

Q2. Are boAt earbuds good or bad?

boAt earbuds are budget-friendly true wireless earbuds made for everyday music, calls and gaming. Online opinions are mixed: many buyers praise the value, battery and calling features, while some report sound or connectivity issues on certain models. Check a model's ratings and buy from the official site for warranty cover.

Source: People also ask for "boat earbuds".

Q3. Which is better, boAt or Noise?

It depends on what you need, not the brand name. Compare two models at the same budget on playback time, call mic quality, noise cancellation and warranty, then pick the one with the features you will use daily. boAt's product pages list these specs side by side.

Source: People also ask for "boat earbuds review".

Q4. Which is best, ENC or ANC?

ANC (active noise cancellation) reduces the outside noise you hear, which suits commutes and travel. ENC (environmental noise cancellation) cleans up your voice on calls by cutting background noise at the mic, and boAt's ENx technology is aimed at call clarity. Pick ANC for music in noisy places, ENC-style mics if you take many calls.

Source: People also ask for "best noise cancelling earbuds".

Q5. Which boAt earbuds are best?

It depends on your priority. For long playback, boAt lists Airdopes 311 Pro at up to 50 hours and Airdopes 141 at 42 hours, and Airdopes 800 has 4 mics with AI ENx for calls. Check each product page for the current price and specs before you choose.

Add all of this in a neat manner and also make it interesting i dont want it like a plain page with text and images, make it interactive.

PAGE STRUCTURE (in this order)
Sticky header: boAt logo on the left; links on the right: Earbuds, Headphones, Speakers, Smartwatches, Reviews, FAQ (smooth scroll to sections); red button "Shop on boAt" linking to https://www.boat-lifestyle.com. On mobile, collapse into a simple hamburger menu.
Hero (white or black background, your choice, keep it high contrast):
H1 exactly: "boAt Earbuds, Headphones & Smartwatches: The Official India Store"
Sub-copy (one sentence): "From everyday boAt Airdopes to bass-heavy headphones and calling smartwatches, find the boAt that fits your budget and your vibe."
Two buttons: "Shop Earbuds" (primary) and "Find a Store Near Me" (secondary).
Right side: one large lifestyle image or a clean product collage.
Small trust chips under the buttons: "Official boAt website", "Warranty & support", "Easy returns" (these exist as pages on boat-lifestyle.com).
Shop by category strip: six cards with icon or photo and a label (label text in p tags): True Wireless Earbuds, Headphones, Neckbands, Bluetooth Speakers, Smartwatches, Soundbars. Each links to the matching category on boat-lifestyle.com.
Section A, id="earbuds", H2: "Shop boAt Airdopes & Earbuds by Budget"
Directly under the H2, an answer-first paragraph of 40 to 60 words: "boAt Airdopes are the brand's true wireless earbuds, built for everyday music, calls and gaming. You can compare boAt earbuds by budget below, from entry-level pairs to noise cancelling models, and check the latest boAt earbuds price on the official website before you buy."
Budget filter pills (simple tabs, no page reload): Under ₹1,000 | Under ₹1,500 | Under ₹2,000.
Product cards grid (4 to 6 cards): photo, product name, one key feature, price in red as "From ₹[PRICE]" and a "View on boAt" link. I will fill the real names and prices from the website, so build the card as a reusable component with props and sample data labelled TODO.
H3: "Best boAt Earbuds Under ₹1500" followed by 2 short sentences and 3 bullet points on what to look for (playback time, mic quality for calls, water resistance). Link: "See all boAt earbuds".
H3: "boAt Noise Cancelling Earbuds for Calls and Commutes" followed by 2 short sentences on ANC (active noise cancellation) and ENx mic tech, written plainly, with a link to the ANC earbuds on the website.
Section B, id="explore", H2: "Headphones, Speakers, Neckbands & Smartwatches"
Answer-first paragraph of 40 to 60 words: "Beyond Airdopes, boAt makes wireless headphones, Bluetooth speakers, neckbands and smartwatches for gym sessions, travel and home listening. Use the quick guide below to pick the right boAt product by how you listen and what you want to spend."
Four large tiles (use p for tile titles): Headphones (include "boAt headphones" naturally), Bluetooth Speakers (include "boAt Bluetooth speaker"), Neckbands (include "boAt neckband"), Smartwatches (include "boAt smartwatch under 2000"). Each tile: 1-line benefit, "From ₹[PRICE]" and a link.
A small comparison table (real HTML table, scrolls sideways on mobile): rows = Earbuds, Headphones, Neckbands, Speakers, Smartwatches; columns = Best for, Typical use, Where to start. Keep each cell under 8 words.
Section C, id="trust", H2: "Original boAt Products, Reviews & FAQs"
Answer-first paragraph of 40 to 60 words: "To get an original boAt product with warranty, buy from the official boAt website or an authorised boAt store. The official site lists genuine boAt earbuds, headphones and smartwatches with verified reviews, warranty details and service centre information."
Trust row of 4 small cards (p tags): "Buy from the official site", "Warranty & Support", "Return Policy", "Service Centers". Link each to the matching page on boat-lifestyle.com.
"Reviews" block: show only star rating and review count lines that I paste in from the product pages (component with TODO data). Do not invent customer quotes or ratings.
Store block: short text "Looking for a boAt offline store near you? Check authorised stores and service centres." with a button to the store and service centre page on boat-lifestyle.com.
FAQ accordion with 5 items (questions as styled p or button, not headings). I have pasted the questions and answers above. Answers must be visible in the HTML even when collapsed (do not remove them from the DOM).
Final call-to-action band: black background, white text "Ready to Plug Into Nirvana?" (p tag), a red button "Shop on the official boAt website".
Footer: boAt logo; link groups (labels in p tags): Shop (True Wireless Earbuds, Headphones, Wireless Speakers, Home Audio, Smart Watches), Help (Track Your Order, Warranty & Support, Return Policy, Service Centers), Company (About boAt, News). Bottom line: "© 2026 Imagine Marketing Limited. All Rights Reserved." and a small note "Student SEO exercise page, not the official boAt site."
The footer section must have all of these as links and an about page link also, we will build the about page later. Along with all the social proofs of boAt linked properly use their small logos and put them neatly designed in the footer section:

Instagram: https://www.instagram.com/boat.nirvana/
Facebook: https://www.facebook.com/boat.lifestyle
X: https://x.com/RockWithboAt
Youtube: https://youtube.com/@boat-lifestyle?si=rqjvNa_aAZfsM8NZ
LinkedIn: https://www.linkedin.com/company/boat-lifestyle/


SEO REQUIREMENTS
Title tag (exactly): boAt Earbuds, Headphones & Smartwatches | Official Store
Meta description (exactly): Shop original boAt Airdopes, headphones, speakers & smartwatches on the official site. Compare earbuds under ₹1500, ANC picks & prices.
Add canonical tag, lang="en-IN", Open Graph and Twitter card tags using the same title and description, and a descriptive og:image placeholder.
Use semantic landmarks: header, nav, main, section, footer. Use descriptive internal anchor text (for example "boAt earbuds under 1500", not "click here").
Use these keywords naturally, once or twice each across the page, never stuffed: boat earbuds, boat earbuds under 1500, boat noise cancelling earbuds, boat smartwatch under 2000, boat earbuds review, boat original earbuds, boat official website, boat offline store near me. Also weave in these brand-less category terms, as normal sentences: tws earbuds, airdopes, best bluetooth earphones, wireless headphones, wireless headphones with mic, best bluetooth speaker, buy bluetooth speaker online. Use boAt headphones, boAt Bluetooth speakers, boAt neckbands and boAt earbuds price only as ordinary product words. Write them as natural sentences with correct capitalisation (boAt).
Add JSON-LD structured data in the head: Organization (name boAt, url https://www.boat-lifestyle.com, logo), WebPage, and FAQPage 
Core Web Vitals friendly: no layout shift, system font fallback, minimal JavaScript, compressed images.
Also make sure to use these keywords somewhere throughout the pages, do not do keywords stuffing but make use of them:
tws earbuds

best bluetooth earphones

wireless headphones

best bluetooth speaker

airdopes

boat earbuds

boat official website

boat original earbuds

boat offline store near me

boat earbuds under 1500

boat noise cancelling earbuds

boat smartwatch under 2000

boat earbuds review

wireless headphones with mic

buy bluetooth speaker online

GEO (AI SEARCH) REQUIREMENTS
Keep the answer-first 40 to 60 word paragraph directly under each H2, written as a standalone, factual, quotable statement.
Add a "Quick facts" box near the top of Section C with 5 short factual lines (brand name, product categories, where to buy, warranty and support, store finder). Facts must come only from boat-lifestyle.com.
Show a visible "Last updated: [date]" line near the footer.
Keep the FAQ answers in plain visible text, 2 to 3 lines each, one clear answer per question.
Use consistent entity names (boAt, boAt Airdopes, boat-lifestyle.com) every time. Attribute any claim to its source (for example: "India's No.1 Personal Audio Brand (2020 to 2024), Redseer report, as stated on boAt's website"). Do not invent statistics, awards, reviews or prices.
Also take care of the schema use one type of schema.

ACCESSIBILITY
Colour contrast AA or better, visible focus states, keyboard-friendly accordion and menu, alt text on all images, buttons with clear text labels.

OUTPUT
A clean component structure (Header, Hero, CategoryStrip, EarbudsSection, ExploreSection, TrustSection, FaqAccordion, CtaBand, Footer) and one data file for product cards and FAQs so I can edit content easily. Add TODO comments wherever real data must be pasted.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/07a11548-003c-4195-9c2d-e40a6301cf42).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
