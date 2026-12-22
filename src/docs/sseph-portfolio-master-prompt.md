# SSEPH — Personal Portfolio Website
## Master Prompt / Product & Design Specification

### ROLE

You are an expert **Design Engineer, UI/UX Designer, Frontend Developer, Product Designer, and Creative Developer**.

Design and build a premium, highly polished personal portfolio for **Joseph Seimien Mienwipia**, professionally known online as **sseph**.

This is **not** a generic developer portfolio.

The portfolio should communicate that Joseph operates at the intersection of:

> **UI/UX Design × Frontend Development × Modern AI-Assisted Workflows**

## Primary Positioning

# **Design Engineer**

Supporting descriptor:

**UI/UX Designer · Frontend Developer**

The experience should feel modern, editorial, intentional, interactive, technically confident, and highly usable for recruiters, collaborators, and potential clients.

---

# 1. CORE PORTFOLIO CONCEPT

The website is a **five-section snap-scrolling portfolio experience**.

Users should feel like they are moving through distinct chapters rather than scrolling through one long, traditional webpage.

## Section Architecture

```text
01 — HOME
02 — ABOUT ME
03 — SKILLS & EDUCATION
04 — PROJECTS
05 — CONTACT
```

Use smooth **scroll snapping** between sections.

Each major section should generally occupy approximately one viewport height on desktop.

On smaller screens, sections may expand naturally when content requires additional vertical space, but the chapter-based snap-scroll experience should remain intact.

The active section must always be clearly identifiable.

---

# 2. VISUAL DIRECTION

The visual direction should feel like a modern editorial portfolio and creative developer website.

The design must feel:

- Minimal
- Premium
- Bold
- Editorial
- Spacious
- Modern
- Technical
- Human
- Intentional

Avoid:

- Generic SaaS dashboards
- Glassmorphism overload
- Excessive gradients
- Heavy card-based layouts
- Random floating blobs
- Excessive animations
- Generic developer portfolio templates
- Neon cyberpunk aesthetics
- Dark themes

---

# 3. COLOR SYSTEM

## Primary Theme

Use a **light theme**.

### Core Colors

```text
Background:        #FFFFFF
Primary Text:      Near-black / charcoal
Secondary Text:    Medium gray
Muted Text:        Light gray
Borders:           Soft neutral gray
Surface Gray:      Very light gray
Accent:            Modern blue
```

Suggested accent direction:

```text
Accent Blue:       #2563EB
Accent Hover:      Slightly darker blue
Accent Soft:       Very light blue tint
```

Use blue intentionally for:

- Active navigation
- Important interactions
- Links
- Selected states
- Small highlights
- Key typography emphasis
- Hover states

Do not overuse the accent color.

The overall visual language should remain:

> **White + Black + Gray + Blue Accent**

---

# 4. TYPOGRAPHY

Use a modern, highly legible sans-serif typography system.

Typography should create strong visual hierarchy.

## Hierarchy

```text
DISPLAY / HERO
Very large
Bold
Tight tracking

SECTION TITLES
Large
Bold

BODY
Comfortable reading size
Generous line-height

METADATA / LABELS
Small
Restrained editorial styling
```

Avoid overly playful typography.

Create personality through:

- Scale
- Whitespace
- Alignment
- Composition
- Motion
- Editorial hierarchy

---

# 5. BRAND / WORDMARK

The personal brand name is:

# **sseph**

Place `sseph` at the **top-left** of the website.

This should be a simple typographic wordmark.

Do not create a complex logo.

The wordmark should feel:

- Clean
- Recognizable
- Minimal
- Slightly technical
- Personal

Clicking `sseph` should return the user to:

```text
01 — HOME
```

---

# 6. DESKTOP NAVIGATION

Maintain a distinctive **vertical page locator on the right side of the screen**.

Example:

```text
01
HOME

02
ABOUT

03
SKILLS

04
PROJECTS

05
CONTACT
```

The navigation should:

- Remain visible while navigating
- Clearly indicate the active section
- Use blue for the active state
- Use muted gray for inactive states
- Allow direct navigation to any section
- Update automatically while scrolling
- Feel subtle and editorial

Do not make it visually heavy.

The page locator should become part of the portfolio's visual identity.

---

# 7. MOBILE NAVIGATION

The mobile layout must **not simply be a compressed desktop layout**.

Design it intentionally for smaller screens.

## Mobile Header

Top-left:

```text
sseph
```

Top-right:

```text
01 / 05
```

Also include a clean hamburger menu.

When opened, reveal:

```text
01 HOME
02 ABOUT
03 SKILLS & EDUCATION
04 PROJECTS
05 CONTACT
```

The active section should be clearly highlighted.

The mobile navigation overlay should feel clean, minimal, and editorial.

Avoid traditional heavy navigation drawers.

---

# SECTION 01 — HOME

## Purpose

The Home section immediately communicates:

- Who Joseph is
- What he does
- His personality
- His Design Engineer positioning
- His core professional links

The section should be visually powerful without becoming cluttered.

---

## Hero Statement

The primary hero statement must be:

# **what's good.?**

Preserve the lowercase styling and punctuation.

This should be the dominant visual element.

---

## Hero Summary

Do **not** use:

- Bullet points
- Checkmarks
- Multiple stacked statements

The introduction should be one short, natural paragraph.

Use this content direction:

> I'm Joseph Seimien Mienwipia, a Design Engineer based in Kigali, Rwanda, working across UI/UX design and frontend development. I turn ideas into thoughtful interfaces and functional digital experiences using modern frontend tools and AI-assisted workflows.

The wording may be refined for flow, but keep it concise.

Do not place a long biography on the Home section.

The deeper story belongs in the About section.

---

## Hero CTAs

Include:

### GitHub

Destination:

```text
https://github.com/Seimien
```

### LinkedIn

Use the portfolio owner's LinkedIn destination.

### Resume

Use:

```text
View Resume
```

or:

```text
Resume ↗
```

The resume interaction should allow visitors to view the resume and access downloading functionality.

Create clear hierarchy between:

- Primary action
- Secondary actions

Do not make all buttons look like identical oversized SaaS buttons.

---

## Home Visual Accent

Use subtle supporting visual elements such as:

- Blue dotted patterns
- Editorial grids
- Fine lines
- Small geometric accents
- Soft blue shapes or subtle glow

Decorative elements must not compete with the hero statement.

---

# HOME SKILLS MARQUEE

At the bottom of the Home viewport, create a horizontal **skills and tools marquee**.

This is a major part of the Home composition.

## Rules

The marquee must:

- Stay inside a dedicated horizontal strip
- Have a top border
- Have a bottom border
- Use a soft gray background
- Use muted or grayscale icons
- Avoid colorful technology logos
- Feel subtle rather than promotional
- Scroll continuously and smoothly on desktop

Each item should use:

```text
[ grayscale icon ] Tool Name
```

## Tools

Use:

```text
Figma
Magic Patterns
React
JavaScript
TypeScript
Tailwind CSS
Claude
Codex
v0
Firebase
GitHub
Docker
Vercel
```

Use recognizable icons where available.

All icons must remain visually muted and monochrome.

---

## Mobile Marquee Requirements

On mobile:

- Keep the marquee to **one horizontal line**
- Do not stack tools
- Do not create multiple rows
- Do not let the marquee consume excessive vertical space
- Keep the hero composition compact enough to fit naturally within the screen

The marquee may animate horizontally.

Users should understand that additional tools continue beyond the visible area.

---

# SECTION 02 — ABOUT ME

## Purpose

This section provides deeper personal and professional context.

The tone should be:

> **Modern + Personal + Confident + Professional**

Do not copy the resume directly onto the portfolio.

Introduce Joseph as:

- A Computer Science and Software Engineering student
- An emerging Design Engineer
- A UI/UX Designer
- A Frontend Developer
- Someone interested in building practical digital products
- Someone who combines thoughtful user experience with technical implementation
- Someone who actively uses modern AI-assisted workflows

The section should communicate a product-first mindset.

## Messaging Direction

Use this as tone guidance:

> I enjoy taking ideas from rough concepts to polished, functional experiences. My work sits between design and engineering — thinking through how something should look, feel, work, and ultimately be built.

This is direction, not mandatory final copy.

---

## About Layout

Avoid a large centered block of text.

Use an editorial composition such as:

```text
ABOUT ME

Large personal statement / philosophy

Supporting biography

Key identity metadata:
Based in Kigali, Rwanda
Computer Science / Software Engineering
Expected Graduation: 2027
```

Do not overcrowd the section.

This section should feel like a pause between the bold Home section and the more technical Skills section.

---

# SECTION 03 — SKILLS & EDUCATION

Organize the section using this exact conceptual progression:

# **UI/UX → FRONTEND → OTHERS**

This should visually communicate:

> **Design it → Build it → Ship it**

---

# 03A — UI/UX

## Major Tools

```text
Figma
Magic Patterns
```

## Supporting Capabilities

```text
UI Design
UX Thinking
Wireframing
Prototyping
Responsive Design
```

---

# 03B — FRONTEND

## Languages

```text
JavaScript
TypeScript
```

## Frameworks & Styling

```text
React
Tailwind CSS
```

## AI-Assisted Development Workflow

```text
Claude
Codex
v0
```

Present AI tools confidently as part of a modern development workflow.

Do not frame them as gimmicks.

---

# 03C — OTHERS

```text
Firebase
GitHub
Docker
Vercel
```

---

# Skills Presentation

Do not create a generic grid of technology cards.

Use a more intentional editorial presentation, such as:

- Large tool names
- Structured rows
- Numbered categories
- Icon and name combinations
- Horizontal systems
- Subtle hover interactions

Technology icons should remain visually restrained.

The section should feel designed rather than copied from a resume.

---

# EDUCATION

## University

```text
University of Lay Adventists Kigali (UNILAK)

Bachelor of Science in Computer Science
Software Engineering Department

Expected Graduation: August 2027
```

## Previous Education

```text
ArcelorMittal Liberia High School

Graduated: October 2023
```

---

# CERTIFICATIONS

Include:

```text
Computer Hardware Basics
Cisco Networking Academy — 2025
```

```text
IT Support Technician
Cisco Networking Academy — 2026
```

---

# GOOGLE DRIVE CREDENTIALS CTA

The Google Drive button belongs **only inside the Skills & Education section**.

Do not place it inside the Home marquee.

Button label:

# **View Credentials →**

Supporting microcopy:

> Certificates, academic documents & additional credentials.

Use a configurable placeholder:

```text
GOOGLE_DRIVE_URL
```

---

# SECTION 04 — PROJECTS

## Critical Rule

Display **exactly three projects**.

Do not add a fourth project.

The real projects and screenshots are not yet available.

Create a flexible placeholder architecture.

The projects are:

```text
P1
P2
P3
```

These placeholders must be easy to replace later with real project data.

---

# PROJECT INFORMATION STRUCTURE

Each project should contain:

```text
Project Number
Project Name

Short Description

Role

Technology Stack

Optional Links:
Live Project
GitHub
```

Example placeholder:

```text
P1

PROJECT TITLE

Brief project description goes here.

ROLE
Design Engineer

STACK
React · TypeScript · Tailwind CSS

[ Live Project ↗ ] [ GitHub ↗ ]
```

Do not invent:

- Fake companies
- Fake project results
- Fake statistics
- Fake clients
- Fake achievements

Use placeholders until actual project information is supplied.

---

# PROJECT VISUAL REFERENCE GALLERY

Each project must contain **exactly five screenshot/image containers**.

The image system is:

```text
01 / 05
02 / 05
03 / 05
04 / 05
05 / 05
```

Structure:

```text
P1
├── Project Information
└── Visual Gallery
    ├── 01 / 05
    ├── 02 / 05
    ├── 03 / 05
    ├── 04 / 05
    └── 05 / 05
```

Repeat the exact structure for:

```text
P2
P3
```

---

# Gallery Behavior

Only one primary screenshot should be prominently displayed at a time.

Include:

- Current image indicator
- Previous control
- Next control
- Optional progress indicator or thumbnails
- Smooth transitions

Example:

```text
←     02 / 05     →
```

## Desktop

Support:

- Arrow controls
- Clickable navigation
- Keyboard accessibility

## Mobile

Support:

- Swipe gestures
- Touch-friendly controls
- Clear image counter

Maintain stable image aspect ratios so that real screenshots can later replace the placeholders without breaking the layout.

Use tasteful placeholders such as:

```text
PROJECT VISUAL
01 / 05
```

Do not use random stock images.

---

# Project Navigation

Users should clearly understand that there are three projects:

```text
P1 / 03
P2 / 03
P3 / 03
```

Consider subtle navigation:

```text
01 — P1
02 — P2
03 — P3
```

The selected project should feel like the current chapter.

Do not make this section look like a generic carousel.

---

# SECTION 05 — CONTACT + FOOTER

The final section combines:

- Contact invitation
- Functional contact form
- Social links
- Footer

It should feel like a natural conclusion to the portfolio.

---

# Contact Headline

Use a conversational and confident tone.

Preferred direction:

# **let's make something good.**

Alternative:

# **got an idea.?**

Choose the option that best fits the final composition.

---

# Contact Form

Include:

```text
Name
Email
Subject
Message
```

CTA:

```text
Send Message →
```

The form should be clean and minimal.

Avoid heavy card containers.

Use:

- Fine borders
- Underlines where appropriate
- Clear focus states
- Blue accent interactions

The implementation should support a configurable contact handling solution.

---

# SOCIAL LINKS

Include:

```text
WhatsApp
Facebook
Email
Instagram
GitHub
LinkedIn
```

Present these as elegant text links and/or minimal icons.

Do not create oversized colorful social media buttons.

---

# FOOTER

Include:

```text
sseph
```

```text
Designed & built by Joseph Seimien Mienwipia
```

Use a dynamic current year.

Example:

```text
© CURRENT_YEAR sseph. All rights reserved.
```

---

# RESPONSIVE REQUIREMENTS

The portfolio must be intentionally responsive across:

```text
Desktop
Laptop
Tablet
Mobile
```

Do not simply scale down desktop layouts.

## Mobile Priorities

- Preserve editorial hierarchy
- Keep `sseph` at top-left
- Show section counter at top-right
- Keep navigation accessible
- Keep the hero summary short
- Ensure CTAs remain touch-friendly
- Keep the skills marquee on one line
- Avoid excessive vertical content in the hero
- Make project galleries swipe-friendly
- Make the contact form easy to complete
- Preserve generous spacing without wasting screen space

---

# INTERACTION DESIGN

Use subtle, premium motion.

Recommended:

- Smooth section transitions
- Scroll snapping
- Navigation state transitions
- Button hover states
- Underline animations
- Gallery transitions
- Subtle text reveals
- Small opacity and transform changes

Avoid:

- Excessive parallax
- Constant bouncing
- Overly dramatic entrance animations
- Slow animations that delay access to content
- Scroll-jacking that fights natural scrolling

Motion should enhance the experience, not distract from it.

---

# ACCESSIBILITY

Ensure:

- Strong text contrast
- Keyboard-accessible navigation
- Visible focus states
- Accessible button labels
- Semantic HTML
- Proper form labels
- Meaningful image alt text
- Reduced-motion support
- Navigation that works without hover

The portfolio should remain highly usable while being visually creative.

---

# IMPLEMENTATION ARCHITECTURE

Use a clean, maintainable component structure.

Suggested architecture:

```text
components/
├── Header
├── SectionLocator
├── MobileNavigation
├── Hero
├── SkillsMarquee
├── About
├── Skills
├── Education
├── CredentialsCTA
├── Projects
│   ├── ProjectContainer
│   └── ProjectGallery
├── Contact
└── Footer
```

Project data must be easily replaceable.

Conceptual data structure:

```js
const projects = [
  {
    id: "P1",
    title: "Project Title",
    description: "Placeholder",
    role: "Design Engineer",
    stack: [],
    liveUrl: "",
    githubUrl: "",
    images: [null, null, null, null, null]
  },
  {
    id: "P2",
    title: "Project Title",
    description: "Placeholder",
    role: "Design Engineer",
    stack: [],
    liveUrl: "",
    githubUrl: "",
    images: [null, null, null, null, null]
  },
  {
    id: "P3",
    title: "Project Title",
    description: "Placeholder",
    role: "Design Engineer",
    stack: [],
    liveUrl: "",
    githubUrl: "",
    images: [null, null, null, null, null]
  }
];
```

There must be exactly:

```text
3 Projects
5 Visual Containers Per Project
```

Do not hard-code each project gallery separately.

---

# CONTENT RULES

Keep the portfolio aligned with the following professional positioning:

```text
Design Engineer
UI/UX Designer
Frontend Developer
```

Relevant professional background includes experience designing and developing digital solutions, including freelance work for SHARPEN Jobs & Skills, as well as projects such as SkillMart and LIFT SaaS.

Use the actual resume as the source of truth for:

- Education
- Experience
- Certifications
- Professional background

Do not fabricate:

- Companies
- Projects
- Clients
- Metrics
- Awards
- Experience
- Certifications
- Technologies not explicitly approved

Where project information or screenshots are unavailable, preserve the `P1`, `P2`, and `P3` placeholder architecture.

---

# DESIGN QUALITY BAR

The final result should feel like the portfolio of someone who:

- Understands visual hierarchy
- Understands UX
- Can build interfaces
- Uses modern development workflows
- Understands responsive behavior
- Pays attention to detail
- Thinks about products, not just pages

The portfolio itself must become a portfolio piece.

Every section should feel intentionally composed.

---

# FINAL DESIGN PRINCIPLE

The entire experience should communicate:

> **I can think through the experience, design the interface, and help bring the product to life.**

The portfolio must visually demonstrate the identity of a **Design Engineer**, rather than simply stating the title.

---

# FINAL BUILD CHECKLIST

- [ ] Light theme
- [ ] Modern blue accent
- [ ] `sseph` positioned top-left
- [ ] Large `what's good.?` hero
- [ ] Short paragraph summary with no bullet points
- [ ] GitHub CTA
- [ ] LinkedIn CTA
- [ ] Resume view/download CTA
- [ ] Desktop vertical page locator on the right
- [ ] Five snap-scroll sections
- [ ] Mobile section counter
- [ ] Mobile hamburger navigation
- [ ] Home skills marquee
- [ ] Marquee has top and bottom borders
- [ ] Marquee background is light gray
- [ ] Skill logos are grayscale and muted
- [ ] Mobile marquee remains one horizontal line
- [ ] UI/UX → Frontend → Others organization
- [ ] Figma included
- [ ] Magic Patterns included
- [ ] JavaScript included
- [ ] TypeScript included
- [ ] React included
- [ ] Tailwind CSS included
- [ ] Claude included
- [ ] Codex included
- [ ] v0 included
- [ ] Firebase included
- [ ] GitHub included
- [ ] Docker included
- [ ] Vercel included
- [ ] Education included
- [ ] Certifications included
- [ ] Google Drive credentials CTA in Skills & Education only
- [ ] Exactly 3 project containers
- [ ] P1 placeholder
- [ ] P2 placeholder
- [ ] P3 placeholder
- [ ] Exactly 5 visual containers per project
- [ ] Screenshot counter from `01 / 05` through `05 / 05`
- [ ] Swipe-friendly mobile galleries
- [ ] Contact form
- [ ] WhatsApp
- [ ] Facebook
- [ ] Email
- [ ] Instagram
- [ ] GitHub in footer
- [ ] LinkedIn in footer
- [ ] Responsive desktop, tablet, and mobile layouts
- [ ] Smooth but restrained motion
- [ ] Accessible interactions
- [ ] No generic portfolio-template appearance
- [ ] No fabricated project information
- [ ] No colorful technology logos in the marquee
- [ ] No Google Drive CTA inside the Home marquee
- [ ] No bullet-point hero summary

---

# FINAL INSTRUCTION

Do not simplify this into a generic one-page developer portfolio.

Create a **high-quality, editorial, responsive, five-chapter portfolio experience** where the design itself demonstrates the portfolio owner's ability to work across:

> **UI/UX Design × Frontend Development × Modern AI-Assisted Workflows**

The final product should feel polished enough to present to recruiters, hiring managers, clients, designers, developers, and potential collaborators.
