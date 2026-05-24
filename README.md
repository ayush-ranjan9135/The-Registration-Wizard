# The Registration Wizard ⚡️

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3068B2?style=for-the-badge&logo=zod&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

Welcome to **The Registration Wizard**! A production-quality, highly interactive, and visually stunning multi-step SaaS onboarding registration platform. The styling is inspired by leading developer interfaces (Clerk, Linear, Stripe, Vercel) and has been handcrafted to deliver an exceptional UI/UX.

---

## 📌 Problem Statement

In modern web development, monolithic registration forms overwhelm users and drastically hurt signup conversions. However, segmenting forms into multiple views introduces several architectural challenges:
1. **State Loss on Unmount:** If a user navigates from Step 1 to Step 2, the browser unmounts Step 1. When the user navigates back to fix a typo, their inputs are cleared unless data is hoisted.
2. **Cross-Step Validation Leakage:** Validating step-by-step inputs using a single, unified form schema fails because fields in subsequent steps (which have not been filled out yet) return validation errors, blocking the user from proceeding past Step 1.
3. **Performance Degradation:** Standard React state updates on every keystroke trigger re-renders across the entire form tree, causing input lag on low-end devices.

---

## 💡 The Solution

This project solves these enterprise form challenges by implementing a modern, lightweight form architecture:
* **Hoisted Form Context:** Utilizes `react-hook-form`'s `<FormProvider>` to maintain the form state in the parent coordinator (`App.tsx`). Form inputs persist naturally when steps mount and unmount.
* **Dynamic Schema Resolver Swapping:** The parent form dynamically swaps the active Zod validation schema matching the active step index. Earlier steps are validated independently of subsequent steps, preventing validation leakage.
* **Isolated keystone Re-renders:** Leverages uncontrolled inputs registered to RHF, restricting updates to the specific input DOM nodes rather than triggering component-tree layout sweeps.

---

## 🏗️ Architecture & Data Flow

Below is the structural map of the wizard showing the data flow, validation schema swaps, and render scopes:

```mermaid
graph TD
    A[App.tsx - Master Coordinator] --> B[Navbar & CustomCursor]
    A --> C[BackgroundGrid & Hero]
    A --> D[FormProvider & useForm Context]
    D --> E[StepPersonalInfo - Step 1]
    D --> F[StepAccountDetails - Step 2]
    D --> G[StepReviewSubmit - Step 3]
    D --> H[SuccessScreen - Final View]
    E -.->|Validate Step 1 fields| Schema1[personalInfoSchema]
    F -.->|Validate Step 2 fields| Schema2[accountDetailsSchema]
    G -->|Clean Payload Submittal| API[console.log clean data]
```

---

## 🔄 Project Flow (Step-by-Step)

### 🌌 1. Landing & Exploration
* **Custom Cursor Follower:** A smooth trailing circle follows the mouse, expanding and glowing cyan when hovering over buttons, milestones, or link tags.
* **Floating Glass Navbar:** Animates a translucent pill shape (`layoutId`) across tabs as you scroll or click to navigate between sections.
* **Cinematic Hero:** Features a diagonal panning grid background, a twinkling star field, a typing adjective loop, and an interactive code preview card.

### 👤 2. Step 1: Personal Info
* **Autofocus Entrance:** The First Name input field focuses automatically on mount.
* **Validation Bounds:** Enforces name length constraints (minimum 2 characters) and legal age boundaries (users must be at least 13 years old).

### 🔒 3. Step 2: Account Details
* **Next Button Lock:** The Continue button is disabled until email syntax, password criteria, and matching credentials pass validation.
* **Live Requirement Checkboxes:** Real-time feedback checklist showing validation rules (uppercase, numbers, symbols, length) scaling and turning green as they are satisfied.
* **Eyeball Toggle:** Show/hide password button changing input types.

### 📝 4. Step 3: Review & Submit
* **Profile Summary:** Displays review cards for captured profile details (with passwords masked).
* **Inline Edit Triggers:** Clicking "Edit" dynamically slides the wizard back to Step 1 or 2 using Framer Motion's direction state.
* **Simulated Network Delay:** Submit triggers a 1.5-second visual loader spinner inside the button to simulate a database write.

### 🎉 5. Success Screen
* **Trace Checkmark:** A custom SVG checkmark and outer ring trace themselves via spring animations.
* **Particle Burst:** A ring of 12 glowing cyan neon particles bursts outward from the checkmark circle.
* **Restart action:** Clean resets the RHF context, clears inputs, and fades back to Step 1.

---

## 🚀 Getting Started

### Installation
1. Clone this repository to your local machine.
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
To launch the Vite development server, run:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build
To verify compiler checks and output optimized production chunks:
```bash
npm run build
```

---

## 🤝 Connect with Me

I am a passionate frontend developer and creative UI/UX designer. Let's connect!

* 🌐 **Portfolio:** [alpha-portfolio-five.vercel.app](https://alpha-portfolio-five.vercel.app/)
* 💼 **LinkedIn:** [linkedin.com/in/ayush-ranjan-9135d3](https://www.linkedin.com/in/ayush-ranjan-9135d3/)
* 🐙 **GitHub:** [github.com/ayush-ranjan9135](https://github.com/ayush-ranjan9135)
* 📸 **Instagram:** [@ayush.__.srivastava](https://www.instagram.com/ayush.__.srivastava?igsh=dW1zdHFjcTZnenV2)
* 🔵 **Facebook:** [facebook.com/share/1AhB4q1WeW/](https://www.facebook.com/share/1AhB4q1WeW/)
