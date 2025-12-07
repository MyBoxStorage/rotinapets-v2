# Design Guidelines: Rotina Pets

## Design Approach
**User-Specified Design System** - Following the detailed specifications provided for a wellness-focused pet care platform with calming, accessible aesthetics.

---

## Color Palette

### Primary Colors
- **Background:** White (#FFFFFF) or Light Gray (#F5F5F5)
- **Headers & Calm Elements:** Light Blue (#ADD8E6)
- **Wellness & Pet CTAs:** Soft Green (#90EE90)
- **Primary CTAs & Accents:** Orange (#FFA500)
- **Secondary Text:** Neutral Gray (#808080)

### Section-Specific Colors
- **Dog Pages:** Warm tones - Brown/Beige (#D2B48C)
- **Cat Pages:** Cool tones - Gray/Blue (#A9A9A9 / #87CEEB)

### Accessibility
- Maintain minimum 4.5:1 contrast ratio for all text-background combinations

---

## Typography

### Font Family
**Roboto** (Google Fonts) - Sans-serif throughout

### Type Scale
- **H1 Headings:** 32px, Bold weight
- **H2 Headings:** 24px, Semi-bold weight
- **Body Paragraphs:** 16px, Regular weight
- **Emphasis:** Use italic for highlights and subtle callouts

---

## Layout System

### Spacing
- **Consistent padding:** 20px for section spacing
- **Ample whitespace:** Minimalist approach without clutter
- **Grid system:** Flexible/responsive grid (Bootstrap-style)

### Page Structure
- **Fixed top menu** with "Rotina Pets" logo (text or simple calendar+pet icon)
- **Two-column layout:** Main content area + sidebar for related links
- **Responsive breakpoints** for mobile, tablet, desktop

---

## Component Library

### Navigation
- Fixed header with horizontal menu
- Logo left-aligned
- Navigation links right-aligned
- Mobile: Hamburger menu

### Forms & Interactive Elements
- Checklists for daily tasks
- Calendar integration (FullCalendar style)
- Diary/notes input fields with templates
- Multi-pet registration forms (name, age, breed, photo upload)
- Health trackers with visual graphs
- Quiz forms with personalized results

### Cards & Content Blocks
- Article cards for blog posts
- Feature cards for tips sections
- Before/after gallery cards with motivational images
- Step-by-step guide cards with image thumbnails

### Icons
- Font Awesome icons for calendars, checklists, pets, wellness symbols
- Simple, recognizable iconography

### Buttons
- Primary: Orange background (#FFA500) for main CTAs
- Secondary: Soft Green (#90EE90) for pet/wellness actions
- Tertiary: Light Blue (#ADD8E6) for informational links
- Buttons over images: Blurred background treatment

---

## Images

### Hero Sections
**Large hero image** on homepage featuring person with happy pet in organized home environment (conveying wellness + routine). Alt text: "Person managing daily routine with their pet"

### Content Images
- **Adestramento pages:** Step-by-step training photos (dogs sitting, cats using scratchers)
- **Dicas Gerais:** Wellness lifestyle images (meditation, exercise, nutrition)
- **Gallery:** Before/after motivational transformations
- **Blog:** Featured article thumbnails
- **All images:** Optimized <100KB, descriptive alt texts, warm natural lighting

### Multimedia
- Embedded YouTube videos for training guides (max 2 minutes)
- Video thumbnails with play button overlays

---

## Page-Specific Guidelines

### Dashboard (Rotina Control)
- Calendar widget prominently displayed
- Checklist sidebar with completion checkboxes
- Daily notes section with template prompts
- Visual progress indicators

### Adestramento Pages (Dogs & Cats)
- Split into clear sections: Commands, Socialization, Health Tracking
- Step-by-step guides with numbered cards
- Breed/age-specific customization forms
- Health calendar with vaccination reminders
- Behavior diary with date entries

### Dicas Gerais (General Tips)
- Article grid layout (3 columns desktop, 1 mobile)
- Category filters (Mental, Physical, Productivity)
- Quiz integration with result pages
- Newsletter signup form in sidebar

### Blog
- Featured post hero with large image
- Article grid below with thumbnails
- Category tags and search bar
- Comment section integration area

### Multi-Pet Management
- Pet profile cards with photo, name, details
- Unified routine timeline showing all pets' schedules
- Toggle between individual and combined views

---

## Interaction Patterns
- Minimal animations, focus on usability
- Form validation with inline feedback
- Loading states for calendar/tracker updates
- Hover states for cards and links (subtle lift or border change)

---

## Responsive Behavior
- **Mobile:** Single column, stacked layout, collapsible sidebar
- **Tablet:** Two-column where appropriate, maintained sidebar
- **Desktop:** Full multi-column layouts, fixed sidebar