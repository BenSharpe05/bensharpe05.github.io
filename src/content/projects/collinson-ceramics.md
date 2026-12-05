---
title: Order-reading AI
outcome: Reads supplier orders from email into the staff's planning app
year: 2025
type: Client
order: 1
status: live
stat:
  value: ~10 hrs
  label: of admin saved a week
preview:
  kind: po
  caption: "Reads each order and flags what it isn't sure about."
client:
  name: Collinson Ceramics
  about: an independent tile business (SME) in Edinburgh
stats:
  - { value: "~10 hrs", label: "of admin saved every week" }
  - { value: "15+", label: "staff use it every day" }
  - { value: "~30", label: "orders read every week" }
intro: "Reads the orders suppliers email in and puts them into the app staff plan deliveries with."
leadTitle: How an order flows through it
tags: [Power Platform, Azure Document Intelligence, Power Automate, Dataverse]
role:
  title: Contract AI Solutions Consultant
  summary: "Summer contract, working one to one with the owner of Collinson Ceramics."
  points:
    - { title: "Where I started", text: "Rather than arriving with a fixed idea, I sat down with the owner to learn how the business runs. Together we picked the job where AI would save the most time." }
    - { title: "Owning it", text: "As the only technical person in the company, I owned the whole project: working out what was needed, designing it, building it and getting staff using it." }
    - { title: "Every week", text: "Each week the owner saw a working version, told me what wasn't right, and we agreed the next step. Problems surfaced early, while they were still cheap to fix." }
    - { title: "Learning fast", text: "Microsoft's Power Platform won on cost and room to grow, even though I'd never used it. Learning it on the go became part of the job." }
  skills: [Requirements gathering, Client communication, Solution design, Learning on the job]
build:
  items:
    - { label: "Reading", text: "A custom Azure Document Intelligence model, which I trained on the layouts of the business's own supplier orders, reads each PDF. It's on its fifth version." }
    - { label: "Safety check", text: "Every field comes back with a confidence score. Anything under 90% isn't trusted: the row is flagged in the app for a person to check against the PDF." }
    - { label: "The pipeline", text: "A Power Automate flow runs when an order email is forwarded: it sends the PDF to the model, skips any PO number already in the database, writes one row per tile line to Dataverse, attaches the PDF and files the email." }
    - { label: "Dates and emails", text: "Further flows work out arrival dates from each haulier's lead time (counting working days only) and email the customer when their order is confirmed or arrives." }
    - { label: "The app", text: "A Power Apps canvas app, embedded in Microsoft Teams where staff already work, for planning loads and checking flagged rows." }
    - { label: "Usage", text: "127 orders were read in the 28 days to 1 December 2026, about 30 a week." }
demo:
  kind: po-ai
  title: See it work
  caption: "A sample purchase order. Press Extract to watch the AI read it."
---
