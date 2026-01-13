# Portfolio Website Design Guidelines

## Design Approach
**Reference-Based Approach** drawing inspiration from leading portfolio platforms: Behance, Dribbble, and modern portfolio sites like Bruno Simon and Brittany Chiang. Focus on showcasing work immediately with bold, confident presentation.

## Layout Strategy
**Creative Alternative to Traditional Hero**: Lead with an immersive project showcase - a curated masonry grid or full-width featured project that immediately demonstrates capability. No generic centered hero section.

### Core Sections
1. **Immediate Work Display** - Featured projects grid (asymmetric layout)
2. **About Section** - Brief introduction with personality
3. **Skills/Expertise** - Visual representation of competencies
4. **Project Gallery** - Case studies with rich previews
5. **Contact/CTA** - Clear next steps for opportunities

## Typography System
- **Headings**: Modern sans-serif (Inter/Outfit) - Bold weights (700-800) for impact
- **Body**: Clean sans-serif (Inter) - Regular (400) and Medium (500)
- **Accent**: Optional monospace for project metadata
- **Scale**: text-5xl/6xl for main titles, text-xl/2xl for section headers, text-base/lg for body

## Spacing System
Tailwind units: **4, 8, 12, 16, 24** (p-4, gap-8, py-12, mb-16, pt-24)
- Section padding: py-16 to py-24
- Component spacing: gap-8 to gap-12
- Grid gaps: gap-6 to gap-8

## Component Library

### Navigation
Fixed header with blur backdrop, logo left, navigation center/right, minimal design

### Project Cards
- Large image previews with hover reveal effects
- Project title overlays with subtle backdrop
- Tags/categories for filtering
- Varied card sizes for visual interest

### About Component
Split layout: image/avatar + bio text, skills visualization (progress bars or icon grid)

### Contact Section
Two-column: contact form + information (email, social links, availability status)

### Footer
Minimal: social links, copyright, back-to-top link

## Images

**Hero/Featured Section**:
- **Main showcase image**: Full-width featured project screenshot or creative hero image (1920x1080 recommended)
- Position: Top of page, spanning viewport width
- Treatment: Subtle overlay gradient for text readability

**Project Gallery**:
- **Project thumbnails**: High-quality screenshots (1200x800)
- **Case study images**: Multiple images per project showing details
- Position: Grid layout with varying sizes
- Treatment: Clean presentation, subtle shadows on hover

**About Section**:
- **Profile image**: Professional/creative portrait (600x600 square)
- Position: Left side of about section
- Treatment: Optional shape variation (rounded, circle, or editorial crop)

## Animations
**Minimal & Purposeful**:
- Smooth scroll behavior
- Project card hover: subtle scale (1.02) + shadow depth change
- Page load: staggered fade-in for project grid (delay: 100ms between items)
- NO parallax, NO complex scroll-triggered animations

## Accessibility
- High contrast text on images with backdrop overlays
- Keyboard navigation for project filtering
- Focus states on all interactive elements
- Semantic HTML structure

## Unique Design Elements
- **Asymmetric grid** for projects (Pinterest/masonry style)
- **Hover previews** showing project details
- **Filtering system** for project categories
- **Availability indicator** (Open to opportunities/Currently working)
- **Project stats** (role, year, technologies) in monospace font

**Design Personality**: Bold, confident, modern - balancing creativity with professionalism for academic/professional audiences.