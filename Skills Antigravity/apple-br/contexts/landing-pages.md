# Landing Page Guidelines: Apple (BR)

## Overall Structure & Flow

An Apple-style landing page is characterized by large, full-bleed imagery, generous whitespace, and a clear hierarchy that focuses entirely on the product/service being presented. The structure must feel breathable, airy, and high-end.

1. **Global Navigation**
   - Translucent bar (`backdrop-filter: blur(20px)`)
   - Centered logo or left-aligned with right-aligned menu
   - Minimalist links, no excessive drop-downs

2. **The Hero Section**
   - Full viewport height (often 100vh on mobile, very large on desktop)
   - Typically features a product, front and center
   - **Text Alignment**: Top-center (most common) or perfectly left-aligned with a lot of breathing room on the right
   - **Headline**: Massive (`48px` to `64px+`), negative letter-spacing, bold
   - **CTA**: Small, rounded pill button below the subheadline or a text link with a chevron (`>`)

3. **Feature Grids (The "Bento Box")**
   - Use a masonry-style layout with varied card sizes
   - **Card Styling**: Pure white (`#ffffff`) or pure black (`#000000`) on a light gray (`#f5f5f7`) background
   - **Corner Radius**: Very soft corners (`18px` to `28px`)
   - Inside cards: Tight, highly legible text often paired with partial off-bleed images

4. **Product Grids / Comparison**
   - Symmetrical columns
   - Each column features: Icon/Small Image -> Product Name -> Short Description -> "A partir de R$..." -> Buy CTA
   - Stick to center alignment inside columns

## Dos and Don'ts

### DO

- Use extremely high quality, studio-style imagery with natural lighting or crisp renders.
- Maximize whitespace (often `80px` to `120px` margins between sections).
- Keep text extremely concise. "Less text, more meaning."
- Ensure typography hierarchy is visually obvious instantly.
- Use smooth fading or slide-up animations for sections arriving into view.

### DON'T

- Don't clutter the UI with heavy borders. Use white-space to separate elements.
- Don't use more than 3 colors across the layout (Text, Background, Accent).
- Avoid drop-shadows that look "dirty" or pixelated; use very large, diffuse blurs for depth.
- Do not let text run across the entire screen width; constrain text widths for readability (max-width around 600px).
