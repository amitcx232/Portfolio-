# Portfolio Website Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern portfolio sites like Brittany Chiang's portfolio, Awwwards winners, and creative agency showcases. Focus on bold typography, immersive project showcases, and smooth interactions that demonstrate technical skill while maintaining usability.

**Key Principles**: 
- Progressive disclosure through scroll-driven narrative
- Visual hierarchy emphasizing work over decoration
- Sophisticated restraint with purposeful whitespace
- Technical credibility through polished execution

## Core Design Elements

### A. Typography

**Primary Font**: 'Inter' or 'DM Sans' (sans-serif, modern, technical)
**Accent Font**: 'Space Grotesk' or 'Outfit' (for headlines, distinctive character)

**Type Scale**:
- Hero Headline: text-6xl to text-8xl, font-bold (96-128px desktop)
- Section Headers: text-4xl to text-5xl, font-bold (48-64px)
- Subsection Titles: text-2xl to text-3xl, font-semibold (24-36px)
- Body Large: text-lg to text-xl (18-20px)
- Body Default: text-base (16px)
- Small Text: text-sm (14px)

### B. Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 8, 12, 16, 20, 24, 32
- Section padding: py-24 to py-32 (desktop), py-16 to py-20 (mobile)
- Component spacing: gap-8 to gap-12 for grids
- Content margins: mb-8 for headings, mb-4 for paragraphs
- Container: max-w-7xl with px-6 to px-8

**Grid Strategy**:
- Projects: 2-column grid (md:grid-cols-2) with staggered layout
- Skills: 3-4 column grid (md:grid-cols-3 lg:grid-cols-4)
- Single column for About/Contact sections with max-w-4xl

### C. Component Library

**Navigation**:
Sticky header with glass-morphism effect (backdrop-blur-md, subtle background), logo/name on left, navigation links on right, mobile hamburger menu. Include scroll-spy functionality highlighting active section.

**Hero Section**:
Large, immersive hero spanning 80-90vh with full-width background image (professional workspace, creative tools, or abstract geometric design). Large typographic treatment with name/title, brief tagline, and prominent CTA button. Use backdrop-blur on elements over image for readability.

**About Section**:
Single-column layout with professional headshot (circular, w-48 to w-64), multi-paragraph bio, quick facts/timeline cards in horizontal layout, secondary CTA for resume/contact.

**Projects Section** (Primary showcase):
2-column masonry-style grid with project cards featuring:
- Large project thumbnail/preview (16:9 aspect ratio)
- Project title and category tag
- Brief description (2-3 lines)
- Technology stack badges
- View Project/GitHub links
Alternate card orientations for visual interest.

**Skills Section**:
3-4 column grid displaying skill categories (Frontend, Backend, Tools, Design). Each skill includes icon and proficiency indicator (not percentage bars - use simple visual markers).

**Contact Section**:
Centered layout with large heading, email address, social media icon links (LinkedIn, GitHub, Twitter), optional contact form with name/email/message fields. Include subtle decorative elements.

**Footer**:
Minimal footer with copyright, quick links to sections, social icons repeated.

### D. Animations & Interactions

**Minimal Animation Philosophy**: 
- Smooth scroll behavior (scroll-behavior: smooth)
- Fade-in on scroll for sections (opacity and translateY)
- Hover scale on project cards (scale-105 transition)
- Navigation link underline animations
- NO complex scroll-triggered animations
- NO parallax effects
- Focus on polish over spectacle

## Images

**Hero Background**: Full-width, high-quality image depicting a modern workspace, creative setup, or abstract gradient/geometric design. Should be professional and aspirational. Dimensions: 1920x1080 minimum.

**Project Thumbnails**: 6-8 project preview images showcasing diverse work (web apps, design mockups, code screenshots). Each at 800x450px minimum, 16:9 ratio.

**Profile Photo**: Professional headshot, circular crop, 400x400px minimum.

**Decorative Elements**: Subtle geometric shapes or gradient orbs as background accents in About/Contact sections (optional, use sparingly).

## Responsive Behavior

**Breakpoints**:
- Mobile: Single column layouts, stacked navigation menu, reduced padding (py-12)
- Tablet (md): 2-column project grid, horizontal navigation
- Desktop (lg): Full 4-column skills grid, optimal spacing (py-32)

**Critical Adjustments**:
- Hero text: Reduce from text-8xl to text-5xl on mobile
- Navigation: Hamburger menu below md breakpoint
- Projects: Single column on mobile, 2-column on tablet+
- Maintain readable line lengths (max-w-prose for text content)

## Technical Excellence Indicators

- Implement intersection observer for scroll-spy navigation
- Ensure all interactive elements have proper focus states
- Optimize images with lazy loading
- Smooth scroll polyfill for browser compatibility
- Semantic HTML5 structure throughout

This design creates a sophisticated, modern portfolio that demonstrates both technical ability and design sensibility through execution rather than over-decoration.