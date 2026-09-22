# TechXcellence Portal

Rebuild the website for "TechXcellence 2026" with a high-tech, highly interactive UI and an embedded Google Form registration flow.

---

### 🏛️ BRANDING & COLLEGE HEADER

Display the official college header prominently at the top of the hero section:

- **Institution Name:** AMRUTHA INSTITUTE OF ENGINEERING AND MANAGEMENT SCIENCES

- **Location Subtext:** BIDADI, BENGALURU - 562109

- **Accreditation Banner:** "Recognized & Approved by Govt of Karnataka, AICTE and UGC, New Delhi | Accredited by NAAC with B++"

- **Event Header:** "PRESENTS TECHXCELLENCE 2026 — NATIONAL LEVEL 24-HOUR HACKATHON"

---

### ✨ INTERACTIVE "MAGIC" SENSORY EFFECTS

Add dynamic hover and touch interactions across the site:

1. **Interactive Cursor/Touch Particles:** When the user moves their mouse, touches, or drags on the screen, generate subtle glowing orange/cyan neon energy particles that trace their movement.

2. **Glassmorphism Motion Cards:** Card components (About, Themes, Schedule, Registration) should feature a subtle 3D tilt/parallax effect on hover with an ambient glowing border.

3. **Smooth Scroll & Reveal Animations:** Fade in and slide up each section gracefully as the user scrolls down the page.

---

### 🎨 SECTION ARCHITECTURE

1. **HERO SECTION:**

   - Bold headline: "TechXcellence 2026" with animated gradient text.

   - Subtitle: "BRINGING TOGETHER INNOVATORS TO TACKLE REAL CHALLENGES."

   - Interactive 3D Live Countdown Timer (Days, Hours, Minutes, Seconds).

   - Primary Call-To-Action: Smooth scroll button to `#register`.

2. **ABOUT SECTION:**

   - Interactive dual cards for "Our Vision" and "Our Mission" with glowing neon outlines on hover.

3. **THEMES SECTION (4 TRACKS):**

   - 🌾 **Agriculture:** Smart farming, crop yield analytics, IoT monitoring, and rural access tech.

   - 📚 **Education:** Accessible EdTech, AI learning tools, gamified platforms, and skill building.

   - 🏥 **Healthcare:** Remote diagnostics, emergency response systems, and automated patient monitoring.

   - 🏙️ **Smart Cities:** Urban traffic management, automated waste management, and clean energy IoT.

4. **RULES & GUIDELINES:**

   - Expandable accordion dropdowns covering General Rules, Submission Guidelines, and Judging Criteria.

5. **REGISTRATION SECTION (`#register`):**

   - Section Title: "Register Your Team"

   - Subtitle: "Fill out the form below. Payment screenshots and details are automatically processed securely via Google Drive and Google Sheets."

   - Embedded Google Form Container:

     - Embed the Google Form directly using an iframe inside a styled glassmorphic dark container card (Width: 100%, Height: 800px or auto-fit, Border: 1px solid rgba(255,255,255,0.1), Border-Radius: 16px).

     - Google Form URL: "YOUR_GOOGLE_FORM_EMBED_URL_HERE"

6. **CONTACT SECTION & FOOTER:**

   - Email, phone support, and social links.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/aa9a95cd-7099-42f1-9811-9d50eafc6112).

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
