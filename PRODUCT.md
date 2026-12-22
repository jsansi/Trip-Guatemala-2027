# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
delegated: static HTML/CSS/JS without build step (index.html + manifest + service worker), hosted free on GitHub Pages. Chosen because Jaime edits by asking Claude Code, it costs $0, and it works offline once installed. Same approach as the Colombia trip page (jsansi/Trip-Colombia-2026), improved.

## Users
A group of friends and family from El Salvador (final group of 6: Jaime, Ariel, Angel, Nicole, Jenny, Milton) planning and taking a road trip to Guatemala, Lake Atitlán, 14–18 Jan 2027. They open the page on their phones: weeks before to plan and decide, and during the trip on the road, on boats and in villages with weak signal. Not technical users.

## Product Purpose
One link everyone in the group shares on WhatsApp to know the plan, decide together and solve problems on the spot: itinerary, border and driving logistics, where to go, eat (with approximate prices) and dance, safety and clothing, GTQ ⇄ USD conversion, a shared-expenses tally, group votes and emergency contacts. Success: nobody has to ask "what's next / how much is this / where do we meet" in the group chat.

## Positioning
Made for this exact group and route: one borrowed SUV for everyone, leaving Thursday 14 afternoon, overnight near La Aurora airport, collecting Ariel there Friday 15 at 5:50 am, relaxed pace. Not a generic travel guide.

## Operating Context
- Mobile first, often one-handed, outdoors, intermittent signal: must work offline after first visit.
- Trip still in planning: dates fixed (14–18 Jan 2027), lake lodging, Thursday night lodging, driver and Ariel return flight not confirmed. Page must show pending items clearly and be easy to update.
- "Ask the AI" is a free button that opens ChatGPT, Gemini or Claude with the trip context prefilled; no API keys, no cost.
- Expenses and votes are stored per phone (localStorage) and shared as text over WhatsApp; there is no server.

## Capabilities and Constraints
- Public page: publish first names, dates, towns, flight numbers. Never publish addresses, phone numbers of travelers, plates, booking codes, passport data or health/food info. Sensitive material lives in `privado/` (gitignored).
- Zero spend on construction or running.
- Never invent prices, reviews or data: unknown values read "Dato no disponible"; approximate prices are labeled as approximate with their source date.
- Spanish (El Salvador) throughout.

## Brand Commitments
None beyond the Colombia page's precedent: warm, friendly, personal tone among friends.

## Evidence on Hand
No photos of the group or lodging yet. No confirmed bookings. Facts about places, prices and border rules must come from research with dates.

## Product Principles
1. The answer in two taps, offline.
2. Honest about what is pending or approximate.
3. Built for the group, not for tourists in general.
4. Calm pace: the plan never rushes.
