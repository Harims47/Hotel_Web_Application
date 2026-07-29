# DineFlow Project Rules & Customizations

This file outlines workspace rules, coding standards, and behavioral constraints for the DineFlow Restaurant OS platform.

---

## 1. Responsive & Adaptive Design (Mandatory)

All views, tables, panels, visual components, inputs, and layouts must be designed responsively using a mobile-first strategy:

* **Target Breakpoints**: Fully adaptive across:
  * Mobile Phones (`320px` to `640px`)
  * Large Mobile / Tablets Portrait (`640px` to `768px`)
  * Tablets Landscape (`768px` to `1024px`)
  * Laptops (`1024px` to `1440px`)
  * Large Monitors / 4K (`1440px` and above)
* **Adaptive Navigation**:
  * **Desktop**: Fixed sidebar navigation drawer (`w-[300px]`) + Top navigation menu.
  * **Tablets**: Sidebar shrinks, collapses, or acts as a drawer.
  * **Mobile**: Hamburger menu trigger opening a sliding drawer.
* **Component Responsiveness**:
  * KPI metrics cards must stack automatically (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`).
  * Forms must collapse to single-column panels on mobile screens.
  * Lists and tables must adapt into readable cards or support responsive horizontal scroll zones.
  * Dialog boxes, alerts, and modal containers must scale width proportions to match mobile widths.
* **Touch Optimization**:
  * Tap targets must meet mobile conventions (inputs and button triggers must have minimum heights of `h-11` or `h-12` / `44px` minimum).
  * Hover events must degrade gracefully on touch devices.

---

## 2. Technical Stack & Architecture

* **Core**: React 19 + TypeScript + Vite + Tailwind CSS.
* **State Management**: Zustand for auth, settings, and UI flags.
* **Form Validation**: React Hook Form + Zod resolvers.
* **Routing**: React Router DOM (v7/v6), with public/protected route guard wrappers.
* **Animations**: Framer Motion for micro-interactions, fade/slide page transitions, and drawer shifts.
* **Alert Notifications**: Sonner rich toast notifications.
* **Icons**: Lucide React.
* **Theme Colors**:
  * Primary (Warm Orange): `#FC8019`
  * Secondary (Peach Accent): `#FF9F43`
  * Success (Green): `#22C55E`
  * Danger (Red): `#EF4444`
  * Background (Warm Cream): `#FFF8F2`
  * Surface (White): `#FFFFFF`
  * Text (Slate): `#1F2937`
* **Mock Architecture**: Frontend-only project. All storage utilizes `localStorage` via simulated API call files to keep state stores clean of API side-effects.
