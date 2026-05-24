# Developer Prompt Log: The Registration Wizard 📝

This file collects the practical, naturally-written prompts I used (or planned to use) when pair-programming with AI to solve specific architectural, animation, and form validation challenges in this project. They are grouped by feature category.

---

## 🧠 React Hook Form & Zod Architecture

### 1. Swapping Resolvers Dynamically (The Core Solution)
> **Context:** *I wanted to keep all form state in App.tsx but avoid validation errors in Step 1 about empty email/password fields in Step 2.*
>
> **Prompt:**
> "Hey! I'm building a 3-step SaaS registration wizard in React using Vite, TypeScript, and React Hook Form. I want to keep the entire form state in the parent App.tsx so data is naturally persistent when navigating back and forth. 
> 
> However, my Zod validation schema requires email and password (Step 2), which are blank when the user is completing Step 1 (Personal Info). If I pass the combined schema resolver to `useForm` at the top level, Step 1 triggers errors because email/password are empty. 
> 
> What is the cleanest, most intermediate-friendly way to swap Zod validation schemas dynamically based on my active step state inside `useForm`? Show me how to configure the `resolver` dynamically without spawning separate forms or breaking TypeScript types."

### 2. Custom Age Validation Refinements
> **Context:** *Needed to ensure kids under 13 cannot register, but checking dates accurately across leap years in Javascript can be tricky.*
>
> **Prompt:**
> "I have a date picker field called `dob` (date of birth) in my Zod schema. I need to write a validation rule that ensures:
> 1. The input is a valid date structure.
> 2. The date is in the past (users can't select future dates).
> 3. The user is at least 13 years old (COPPA compliance check).
> 
> How do I write a custom `.refine()` rule in Zod that handles the age calculations cleanly without relying on external libraries like moment or date-fns? Explain the date comparison math so it's easy to read."

---

## ✨ Animations & Framer Motion Transitions

### 1. Slide-in Step Transitions on X-Axis
> **Context:** *Making step transitions look like a sliding slider, rather than simple fades.*
>
> **Prompt:**
> "I'm using Framer Motion's `AnimatePresence` to transition between my form steps inside a glassmorphism card. Currently, I'm just using a simple fade-in. I want the step to feel like it's sliding in from the right when the user goes forward, and sliding in from the left when the user clicks 'Back'.
> 
> Can you show me how to implement dynamic x-axis sliding transitions? How do I pass the direction state (forward vs backward) to Framer Motion so it knows which way to slide? Keep the cubic-bezier easing smooth and premium, resembling Linear's dashboard."

### 2. Hand-Drawn SVG Success Checkmark
> **Context:** *Animating a vector SVG checkmark to draw itself instead of importing a static icon.*
>
> **Prompt:**
> "I want to build a highly polished success screen when the registration is submitted. I want a custom green circle and checkmark SVG that 'draws' itself on the screen using Framer Motion's `pathLength` property. 
> 
> Could you provide a clean SVG code structure and show me how to apply `motion.circle` and `motion.path` with spring animations so it looks like it's being drawn by hand? Make sure it has a subtle glowing drop shadow behind it."

---

## 🛠️ Styling & Validation Troubleshooting

### 1. Forcing Dark Mode Date Pickers
> **Context:** *Fixing browser default white backgrounds in date pickers in dark mode.*
>
> **Prompt:**
> "I'm using Tailwind CSS for a dark mode layout (`bg-zinc-950`). However, my `<input type="date" />` displays a standard white calendar dropdown on Chrome and Edge, which ruins the glassmorphism aesthetic. 
> 
> How can I style the native HTML5 date picker using Tailwind or base CSS so that it respects dark mode? Specifically, how do I target the internal calendar icon and calendar picker picker-panel so it matches a zinc-800 background and zinc-200 text?"

### 2. Auto-Focusing first form fields
> **Context:** *Ensuring inputs automatically focus without throwing ref errors in forwardRef inputs.*
>
> **Prompt:**
> "I have a custom `Input` component that wraps an HTML `<input>` using `React.forwardRef`. In Step 1, when the wizard mounts, I want to automatically focus on the 'First Name' input field. 
> 
> I tried setting an `autoFocus` property, but it's causing race conditions during the Framer Motion page entrance animation. Can you show me how to combine a React `useRef` with the `react-hook-form` registered ref to trigger a clean `.focus()` inside a `useEffect` after the transition completes?"
