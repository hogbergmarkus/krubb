# Krubb – Project Specification

## Project Overview

Bygg en modern, lokal webbapp för middagsförslag kallad **Middagsbanken**. Appen sparar maträtter, tillåter filtrering/sökning, och har en "Slumpa middag"-funktion som huvudattraktion.
Allt UI och alla texter ska vara på **svenska**.

---

## Tech Stack

- **Frontend:** React + Vite (TypeScript)
- **Styling:** Tailwind CSS (skrivs direkt i komponenterna)
- **State / Storage:** `localStorage` (via custom React hooks, inga externa databas-bibliotek)
- **Routing:** React Router v6

---

## Design System

- **Tema:** Dark mode (Standard/Enda läget). Minimalistiskt och rent.
- **Bakgrund:** Slate (`bg-slate-900`)
- **Kort / Ytor:** Ljusare slate (`bg-slate-800`)
- **Primär / Accent:** Lila (`bg-violet-600`, hover: `bg-violet-500`)
- **Text:** Vit primärtext, `slate-400` för sekundär text.
- **Former:** Mjuka hörn (`rounded-xl` för kort, `rounded-full` för knappar/pills).
- **Navigation:** Enkel Bottom Navigation Bar med ikoner (Hem, Maträtter, Kategorier).

---

## Data Model (localStorage)

Appen ska hantera två listor i localStorage: `dishes` och `categories`.

**Dish (Maträtt):**

- `id`: string (UUID eller genererad sträng)
- `title`: string
- `categoryIds`: string[] (referenser till kategorier)

**Category (Kategori):**

- `id`: string
- `name`: string

**Initial Seed Data:**
_Appen ska förfyllas med följande data vid första uppstarten om localStorage är tom, för att underlätta testning._

- **Kategorier:** Fisk, Fläsk, Nötkött, Husman, Pasta, Vegetariskt, Kyckling
- **Maträtter:**
  - _Köttbullar med potatismos_ (Kategorier: Husman, Nötkött, Fläsk)
  - _Korv stroganoff med ris_ (Kategorier: Husman, Fläsk)
  - _Spaghetti Bolognese_ (Kategorier: Pasta, Nötkött)
  - _Tacos_ (Kategorier: Nötkött)
  - _Pannkakor_ (Kategorier: Husman, Vegetariskt)
  - _Lax i ugn med potatis_ (Kategorier: Fisk)
  - _Kycklingcurry_ (Kategorier: Kyckling)

---

## Features & Screens

### 1. Hem (`/`)

- Hero-sektion med texten **"Krubb"**.
- Kategori-pills (multi-select) för att filtrera vad man är sugen på.
- Stor, dominant lila knapp: **"Vad ska vi äta? 🎲"**
- **Resultat-modal:** När man klickar på knappen slumpas en rätt fram baserat på valda filter. Visar rättens namn stort, dess kategorier, samt knapparna "Slumpa igen 🎲" och "Stäng".

### 2. Maträtter (`/ratter`)

- Sökfält i toppen (filtrerar listan i realtid).
- Lista med alla sparade rätter.
- FAB (Floating Action Button) med ett `+` för att lägga till ny rätt.
- **Lägg till / Redigera Modal:** Formulär för namn (text) och kategorier (checkboxar/pills). Möjlighet att spara, samt (i redigeringsläge) en röd knapp för att "Ta bort rätt" (med bekräftelse).

### 3. Kategorier (`/kategorier`)

- Lista med alla kategorier.
- Klicka för att byta namn.
- Knapp för att ta bort kategori (med bekräftelse, särskilt om rätter använder den).
- Formulär/knapp i botten för att lägga till en ny kategori.

---

## UX & Behavior Rules

1. **Empty States:** Varje vy måste ha en trevlig svensk text om den är tom (t.ex. "Här var det tomt! Lägg till din första maträtt.").
2. **Bekräftelser:** Att ta bort data måste kräva ett extra klick (Confirm-dialog).
3. **Responsivt:** Byggd "Mobile-first". Centrerad på desktop med maxbredd (ca 480px) så den känns som en mobilapp.
4. **Inga inloggningar:** Appen är helt lokal och kräver ingen backend eller autentisering.

---

## Instruktioner för AI (Kodgenerering)

- Generera hela projektet baserat på ovanstående specifikation.
- Skapa alla nödvändiga komponenter och hooks i ett svep (eller logiska block om det blir för mycket text).
- Använd modern React (Functional components, hooks).
- Ge mig instruktioner för hur jag startar projektet (`npm create vite@latest`, installation av tailwind, etc) och var filerna ska ligga.
