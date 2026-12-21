# Design Guidelines for David Ubah's Portfolio Website

## Design Approach

**Reference-Based Approach** drawing inspiration from modern developer portfolios like those of Stripe engineers, Linear team members, and Vercel showcases. This portfolio requires a professional yet contemporary aesthetic that demonstrates technical sophistication while maintaining approachability.

## Core Design Principles

- **Technical Credibility**: Clean, precise layouts that reflect engineering expertise
- **Visual Hierarchy**: Strong typographic contrast to guide attention through experience and achievements
- **Purposeful Motion**: Minimal, smooth transitions that enhance rather than distract
- **Professional Warmth**: Approachable design that balances corporate polish with personal brand

## Typography System

**Primary Font**: Inter or Geist (Google Fonts) for all text
- Hero Headline: 4xl to 6xl weight-700, tracking-tight
- Section Headers: 3xl to 4xl weight-600
- Subsection Titles: xl to 2xl weight-600
- Body Text: base to lg weight-400, leading-relaxed
- Technical Labels/Tags: sm weight-500, uppercase tracking-wide
- Meta Information: sm weight-400

## Layout & Spacing

**Container Strategy**:
- Full-width sections with inner max-w-6xl centering
- Content sections: max-w-5xl for optimal reading
- Consistent horizontal padding: px-6 mobile, px-8 desktop

**Vertical Rhythm**: 
- Core spacing units: 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 mobile, py-24 desktop
- Component spacing: gap-6 to gap-12 based on density
- Generous whitespace between major sections (mb-24 to mb-32)

## Page Structure & Sections

### 1. Hero Section (Full viewport ~90vh)
Large professional headshot or abstract tech imagery as background with subtle overlay
- Name and title prominently displayed (text-6xl)
- Two-line professional summary
- Primary CTA: "View Projects" and secondary "Download Resume"
- AWS certification badges displayed as trust indicators
- Contact links (email, phone, GitHub) in header navigation
- Buttons over image background: use backdrop-blur-md with semi-transparent background

### 2. About/Introduction Section
Two-column layout (desktop): Left - extended bio paragraph, Right - key highlights grid
- Professional summary expanding on experience
- 2x2 grid of key stats (Years Experience, Companies Worked, AWS Certs, Projects Deployed)
- Each stat in a card with large number and descriptive label

### 3. Experience Timeline
Vertical timeline layout with alternating content
- Each position card contains: Company logo placeholder, dates, role title, 3-4 key bullet achievements, technology tag cloud
- Timeline connector line running through center
- Cards: rounded-xl with subtle border, p-8 spacing
- Technology tags: small pills with rounded-full, px-3 py-1

### 4. Featured Projects Showcase
Three-column grid (desktop), single column (mobile)
- Project cards with: Representative image/screenshot placeholder, project title, technology stack tags, brief description, dual CTAs ("View Live" + "GitHub")
- Highlight: Send SAT Scores, KeyBank App, Personal Portfolio
- Cards have hover lift effect (translate-y-1 transition)
- Image aspect ratio: 16:9 within card

### 5. Technical Skills Matrix
Four-column grid organizing skills by category
- Categories: Frontend, Backend, AWS/Cloud, DevOps & Tools
- Each category card: Category header, bulleted skill list with proficiency indicators
- Skills presented as simple list items, not tags, for better readability
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-4

### 6. Certifications & Education
Two-column layout
- Left: AWS certification cards with badge graphics, credential IDs, dates
- Right: Education details (Kean University, degree, honors, years)
- Certification cards: border-2, rounded-lg, p-6

### 7. Contact/CTA Section
Centered single column
- Large heading encouraging connection
- Email and phone displayed prominently
- GitHub profile link
- Secondary CTA to download resume
- Social proof element: "Currently: Senior Software Engineer at KeyBank"

### 8. Footer
Three-column layout (desktop)
- Column 1: Name and brief tagline
- Column 2: Quick links (About, Experience, Projects, Contact)
- Column 3: Social links and email
- Copyright and "Built with [technologies]" note

## Component Design Patterns

**Navigation (Fixed Header)**:
- Logo/Name on left, navigation links center, "Download Resume" CTA right
- Transparent initially, solid background on scroll
- Mobile: Hamburger menu with slide-out drawer

**Cards**:
- Consistent rounded-xl borders
- Subtle shadow: shadow-sm default, shadow-md on hover
- Internal padding: p-6 to p-8
- Transition all properties smoothly

**Buttons**:
- Primary: Bold weight, rounded-lg, px-6 py-3
- Secondary: Outlined variant with same sizing
- Text links: Underline on hover with smooth transition

**Tags/Pills**:
- Technology tags: rounded-full, px-3 py-1.5, text-sm
- Grouped with gap-2, flex-wrap

**Timeline Connector**:
- Vertical line: 2px width, running through section
- Dots at each position: rounded-full, 12px diameter

## Images & Visual Assets

### Hero Section
Large background image: Professional portrait or abstract technology-themed imagery (server room, code on screens, or minimal geometric tech pattern). Dimensions: 1920x1080. Applied with subtle overlay for text readability.

### Project Cards
Screenshot or mockup images for each featured project:
- Send SAT Scores app interface
- KeyBank mobile app screens
- Personal portfolio GitHub profile view
Aspect ratio: 16:9, positioned at top of each card

### Company/Education Logos
Placeholder spaces for: KeyBank, US Tech Solutions, College Board, Revature, Kean University logos (60x60px)

### AWS Certification Badges
Official AWS badge graphics for Developer Associate and Solutions Architect Associate certifications (120x120px)

## Accessibility Standards
- WCAG AA compliance throughout (reflecting resume experience with WCAG/IT50.07)
- Semantic HTML structure with proper heading hierarchy
- Sufficient contrast ratios for all text
- Keyboard navigable interface
- Screen reader friendly labels for all interactive elements
- Focus states clearly visible on all interactive components

## Responsive Breakpoints
- Mobile: base (< 640px)
- Tablet: md (640px - 1024px)
- Desktop: lg (1024px+)

All multi-column layouts collapse to single column on mobile with appropriate spacing adjustments.