# Frontend Rules

These instructions apply to all files in this repository.

## Typography

- All user-visible text must have a computed font size of at least `14px` (`0.875rem`).
- All user-visible text must use a font weight of at least `500` (`medium`).
- Do not introduce smaller or lighter text through component styles, utility classes, inline styles, responsive variants, or inherited styles.
- When editing existing UI, preserve these minimums and correct violations in the code being changed.

## Icons and Unicode Presentation

- Use SVG icons (such as `src/components/SiteIcon.vue`) or CSS shapes for interface symbols. Never use Unicode characters as icons in buttons, links, navigation, cards, or generated CSS content.
- This includes directional arrows, check marks, stars, hearts, phone/mail symbols, warning/info symbols, and decorative shapes. Some have emoji variants that iOS or other platforms may select through font fallback.
- Audit literal characters, HTML entities, JavaScript Unicode escapes, CSS escapes, and dynamically rendered icon values when changing UI. `SiteNavbar` topbar item `icon` values must be supported `SiteIcon` names, not Unicode glyphs.
- SVG icons must use explicit dimensions and `currentColor`. Hide decorative icons from assistive technology with `aria-hidden="true"`; give icon-only controls accessible labels.
- Preserve ordinary punctuation and meaningful text symbols. For an emoji-capable symbol required as text (such as the copyright sign), append the Unicode text presentation selector U+FE0E where supported. Do not rely on variation selectors, font stacks, or `font-variant-emoji` as the sole fix for UI icons; SVG avoids emoji font substitution entirely.
- Intentional emoji are allowed only when explicitly requested. Check mobile rendering, including iOS Safari when available, after introducing or changing symbols.

## Animation

- Use GSAP for all frontend animations you add or modify, including transitions and scroll-driven effects.
- Use GSAP to animate both expansion and collapse in FAQs, accordions, and all other collapsible sections. Keep the panel mounted until the collapse animation finishes, and handle rapid toggles without visible jumps.
- Render all FAQ items collapsed by default.
- Allow at most one question to be expanded at a time per FAQ section. When opening another question, use GSAP to smoothly collapse the previously open answer as the new answer expands.
- Prefer animating `transform` and `opacity`. Avoid per-frame layout reads and writes, and clean up GSAP animations and scroll triggers when their Vue component unmounts.
- Profile new or changed animations in browser performance tools on desktop and mobile. Use CPU throttling if a mobile device is unavailable. Compare frame timing during the affected interaction before and after the change, and fix reproducible frame drops or stutter caused by the animation before completing the work.

## Galleries and Lightboxes

- Every gallery image must be interactive and open in a lightbox when clicked.
- Use GSAP to animate the lightbox smoothly every time it opens or closes. Keep the lightbox mounted and the page scroll locked until the closing animation finishes.
- Implement lightboxes as Vue components and render them into `body` with `<Teleport to="body">` so ancestor stacking contexts cannot constrain them.
- The lightbox must sit above every other interface element. Use the maximum practical z-index: `z-index: 2147483647`.
- Add `data-lenis-prevent` to the fixed lightbox overlay container. Apply the same attribute to all other fixed overlay containers, including modals, drawers, and sheets.
- Pair every fixed overlay with the Vue `useLockScroll()` composable from `src/composables/useLockScroll.ts`. The composable must call `lenis.stop()` and set `document.body.style.overflow = 'hidden'` while the overlay is open, then call `lenis.start()` and restore the previous body overflow value when it closes or the component unmounts.
- Keep `data-lenis-prevent` on the scrollable overlay container because Lenis checks that attribute before its stopped state. This allows native scrolling inside the overlay while keeping the page locked.

## Mobile Responsiveness

When asked to improve a section's overall visuals or layout, treat its mobile presentation as a distinct design task rather than a compressed desktop layout.

- Use mobile-first styles and content-driven breakpoints. Prefer fluid sizing, CSS Grid/Flexbox, container queries where appropriate, and `dvh`/`svh` instead of `vh` for viewport-height layouts.
- Set hero sections to `height: 100dvh` on mobile and desktop. Apply `max-height: 1000px` on desktop only.
- On mobile, center hero content horizontally and vertically within the section and center-align the text. Stack hero CTA buttons vertically and make each button span the full width of the content container.
- When a contact section includes a form, center its submit button horizontally within the form on mobile.
- Keep the main content centered within the viewport using balanced inline padding and suitable width constraints. This does not require center-aligning all text.
- Verify at common narrow widths that content never clips, overlaps, causes accidental page-level horizontal overflow, or touches the viewport edges.
- Shorten or summarize long copy on mobile when it improves clarity. Preserve its meaning and keep the full version on larger screens when useful.
- Hide decorative, redundant, or secondary elements on mobile when they create clutter. Do not hide content or controls required to understand or use the interface.
- A mobile section may use a substantially different composition, ordering, or layout from its desktop version when that produces a clearer result. Preserve accessible DOM order.
- Do not automatically stack every item vertically. For short groups of roughly 3-4 items, consider a horizontal scroll rail when it makes better use of the viewport.
- A horizontal scroll rail should reveal part of the next item as a visual affordance. Give the first item intentional left inset, the last item matching right inset, and every item consistent spacing.
- Horizontal rails must use touch-friendly scrolling and must not make the entire page overflow horizontally.
- Hide the scrollbar on initial render for horizontally scrollable section content on mobile. Keep the content scrollable by touch and keyboard.
- Interactive controls must retain a minimum `44px by 44px` touch target.

## Navigation Links

- Use `href="#"` as the default for desktop and mobile navigation links without a specified destination.

## Mobile Navigation Sheet

- On mobile, replace the desktop navigation with an accessible burger button that opens a full-viewport navigation sheet.
- Animate every opening and closing of the mobile navigation sheet with GSAP. Keep the sheet mounted and the page scroll locked until the closing animation finishes.
- Implement the sheet as a Vue component rendered with `<Teleport to="body">`. Follow the fixed-overlay, maximum z-index, `data-lenis-prevent`, and `useLockScroll()` rules above.
- Structure the sheet with exactly three parent regions: `header`, `navlinks`, and `footer`. Use a `100dvh` layout with rows sized `auto minmax(0, 1fr) auto` and prevent the sheet itself from scrolling.
- Keep the header fixed at the top of the sheet. It must contain only the site logo and an accessible close (`X`) button.
- Keep the footer fixed at the bottom of the sheet. Move relevant top-bar content such as contact or address information into it. If no such content exists, leave the footer empty; do not invent filler content.
- Place all navigation links in the middle `navlinks` region. Only this region may become vertically scrollable when its content exceeds the available height. Use a Vue-compatible scroll-area component, such as the shadcn-vue ScrollArea, or native `overflow-y: auto` with equivalent behavior.
- Desktop dropdown navigation must become accessible accordions inside the mobile sheet. Accordion triggers must expose their expanded state and support keyboard interaction.
- Opening an accordion may increase only the scrollable navlinks content. It must never move the header or footer from their positions.
- The burger and close buttons must have accessible labels and meet the minimum touch-target rule.
