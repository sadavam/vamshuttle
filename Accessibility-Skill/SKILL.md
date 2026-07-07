---
name: wcag-2.2-accessibility
description: Master WCAG 2.2 accessibility standards for building inclusive web applications with HTML, CSS, JavaScript, React, and Bootstrap/Tailwind
usage: When implementing accessible web components, fixing accessibility issues, auditing websites for compliance, creating accessible patterns, or building inclusive user interfaces
version: "2.2.0"
author: Accessibility Standards Guide
license: MIT
keywords:
  - accessibility
  - wcag-2.2
  - a11y
  - inclusive-design
  - aria
  - semantic-html
  - keyboard-navigation
  - screen-reader
tags:
  - accessibility
  - standards
  - compliance
  - frontend
  - inclusive-design
---

# WCAG 2.2 Accessibility Skill

## Overview

WCAG 2.2 (Web Content Accessibility Guidelines) are the official accessibility standards for making web content accessible to people with disabilities. This skill teaches you to implement accessible web applications following the four core principles: **Perceivable, Operable, Understandable, and Robust (POUR)**.

**Compliance Levels:**
- **Level A**: Basic accessibility (minimum)
- **Level AA**: Enhanced accessibility (recommended for most sites)
- **Level AAA**: Advanced accessibility (aspirational)

---

## Trigger

Use this skill when:

- Building form inputs, buttons, or interactive components
- Creating navigation menus, modals, or dropdowns
- Working with images, videos, or multimedia content
- Fixing color contrast issues or keyboard navigation problems
- Implementing focus management or dynamic content updates
- Auditing existing websites for accessibility compliance
- Choosing between HTML semantic elements
- Adding ARIA attributes or roles
- Debugging screen reader issues
- Designing accessible color schemes
- Creating accessible data tables or lists
- Building keyboard-only interfaces
- Implementing skip links or landmark regions
- Managing focus traps in modals

---

## Context

### Why Accessibility Matters

**Legal**: WCAG compliance is legally required in many jurisdictions (ADA in US, AODA in Canada, EN 301 549 in EU)

**Business**: ~15-20% of the global population has disabilities; accessibility expands your market

**Ethics**: Building inclusive web is a moral imperative; accessibility benefits everyone (subtitles help in noisy environments, keyboard nav helps when mouse breaks, etc.)

**SEO**: Accessible websites rank better in search engines

### The WCAG 2.2 Pillars (POUR)

```
PERCEIVABLE         OPERABLE           UNDERSTANDABLE      ROBUST
├─ Text alternatives ├─ Keyboard access ├─ Readable text    ├─ Valid HTML
├─ Media captions    ├─ Keyboard traps  ├─ Predictable      ├─ ARIA compliance
├─ Color contrast    ├─ Focus visible   ├─ Error prevention ├─ Backwards compat
├─ Resizable text    ├─ Timing control  ├─ Consistent nav   └─ Parser success
└─ Sensory features  └─ Motion/seizure  └─ Help available
```

---

## Instructions

### 1. PERCEIVABLE: Information Must Be Perceivable to All Users

#### 1.1: Text Alternatives (Images, Icons)

**Rule**: Every non-text element must have a text equivalent.

**HTML (Correct):**
```html
<!-- Image with meaningful alt text -->
<img 
  src="/icons/success.svg" 
  alt="Payment successful - order #12345 confirmed"
  width="64"
  height="64"
/>

<!-- Icon button with aria-label -->
<button 
  aria-label="Close menu"
  class="close-btn"
>
  <svg aria-hidden="true"><!-- SVG content --></svg>
</button>

<!-- Decorative image (hidden from screen readers) -->
<img 
  src="/decorative-banner.jpg" 
  alt=""
  aria-hidden="true"
/>

<!-- Complex image (infographic) - use long description -->
<img 
  src="/sales-chart.jpg" 
  alt="Q4 Sales by Region"
  usemap="#sales-map"
/>
<map id="sales-map" name="sales-map">
  <!-- Or provide detailed description below image -->
</map>
<details>
  <summary>Q4 Sales Breakdown</summary>
  <p>North: $50K, South: $35K, East: $45K, West: $40K</p>
</details>
```

**React (Correct):**
```typescript
// Image component with alt text
export function ProductImage({ src, alt }: Props) {
  return (
    <img 
      src={src} 
      alt={alt} 
      loading="lazy"
    />
  )
}

// Icon button wrapper
export function IconButton({ 
  ariaLabel, 
  icon: Icon, 
  onClick 
}: Props) {
  return (
    <button 
      aria-label={ariaLabel}
      className="icon-btn"
      onClick={onClick}
    >
      <Icon aria-hidden="true" />
    </button>
  )
}

// SVG with title (screen reader text)
export function SuccessIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24">
      <title>Success indicator</title>
      <path d="..." />
    </svg>
  )
}
```

**Common Mistakes:**
```html
<!-- ❌ BAD: No alt text -->
<img src="icon.svg" />

<!-- ❌ BAD: Redundant alt text (says "image of") -->
<img src="logo.png" alt="image of company logo" />

<!-- ❌ BAD: Icon without label -->
<button>
  <i class="fas fa-trash"></i>
</button>

<!-- ❌ BAD: Empty alt (for important content) -->
<img src="important-data.jpg" alt="" />
```

---

#### 1.2: Captions & Audio Descriptions

**Rule**: Audio and video must have captions and transcripts.

**HTML (Correct):**
```html
<!-- Video with captions (WCAG AA requirement) -->
<video width="640" height="360" controls>
  <source src="training-video.mp4" type="video/mp4" />
  <track 
    kind="captions" 
    src="training-video-captions.vtt" 
    srclang="en"
    label="English"
  />
  <track 
    kind="descriptions" 
    src="training-video-descriptions.vtt" 
    srclang="en"
    label="Audio descriptions"
  />
  Your browser does not support HTML5 video.
</video>

<!-- Audio transcript (below player) -->
<audio controls>
  <source src="podcast.mp3" type="audio/mpeg" />
</audio>

<details>
  <summary>Podcast Transcript</summary>
  <p>Full transcript of audio content...</p>
</details>
```

**WebVTT Caption Format:**
```
WEBVTT

00:00:00.000 --> 00:00:05.000
Speaker: Welcome to the accessibility tutorial

00:00:05.000 --> 00:00:10.000
[Keyboard sounds]
User types on keyboard
```

**Common Mistakes:**
```html
<!-- ❌ BAD: No captions -->
<video src="important-content.mp4" controls />

<!-- ❌ BAD: Auto-play (accessibility issue) -->
<video autoplay src="video.mp4" controls />

<!-- ❌ BAD: No transcript for audio -->
<audio src="podcast.mp3" controls />
```

---

#### 1.3: Color Contrast

**Rule**: Text must have minimum 4.5:1 contrast ratio (AA); large text 3:1 (WCAG 2.2)

**Correct Contrast Ratios:**
```
✓ Black (#000000) on white (#FFFFFF):  21:1 (excellent)
✓ Dark gray (#333333) on white:        12.63:1 (excellent)
✓ #555555 on white:                    7.44:1 (excellent)
✓ #666666 on white:                    6.85:1 (good)
✓ #767676 on white:                    4.54:1 (minimum AA)

✗ Light gray (#CCCCCC) on white:       1.48:1 (fail)
✗ Gray (#999999) on white:             2.55:1 (fail)
```

**CSS (Correct):**
```css
/* Primary text: high contrast */
body {
  color: #1a1a1a; /* Dark gray/black */
  background-color: #ffffff;
  /* Contrast ratio: 18.5:1 ✓ */
}

/* Secondary text: still 4.5:1 minimum */
.text-secondary {
  color: #595959;
  background-color: #ffffff;
  /* Contrast ratio: 5.7:1 ✓ */
}

/* Placeholder text: often too light */
input::placeholder {
  color: #767676; /* 4.54:1 on white ✓ */
  opacity: 1; /* Important: don't reduce opacity */
}

/* Focus states: must be visible and high contrast */
button:focus-visible {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
}

/* Hover/disabled states: still readable */
button:disabled {
  color: #767676; /* Maintain contrast */
  background-color: #f0f0f0;
  cursor: not-allowed;
}

/* Error messages: don't rely on red alone */
.error {
  color: #c41e3a; /* Red: 7.1:1 on white ✓ */
  border-left: 4px solid #c41e3a; /* Add visual indicator */
}
```

**Tailwind CSS (Correct):**
```jsx
// ✓ Good contrast
<p className="text-gray-900 bg-white">High contrast text</p>

// ✓ Focus visible (Tailwind v3+)
<button className="focus:outline-blue-600 focus:outline-2 focus:outline-offset-2">
  Click me
</button>

// ✓ Don't use opacity for semantic colors
<span className="text-red-600">Error message</span>

// ❌ Bad: too light
<p className="text-gray-400 bg-white">Insufficient contrast</p>
```

**Testing Tools:**
- Chrome DevTools: Inspect element → Color picker → Contrast ratio
- WebAIM Contrast Checker: https://webaim.org/resources/contrastchecker/
- WAVE Browser Extension: Color contrast report
- axe DevTools: Automated contrast audits

---

#### 1.4: Resizable Text & Responsive Design

**Rule**: Users must be able to resize text up to 200% without loss of functionality.

**CSS (Correct):**
```css
/* Use relative units (rem, em) not fixed pixels */
body {
  font-size: 16px; /* Base for 1rem = 16px */
}

h1 { font-size: 2.5rem; } /* Scales with user zoom */
p { font-size: 1rem; }
button { font-size: 1rem; }

/* Support browser zoom - never disable */
/* ✓ CORRECT - don't add this! */

/* ❌ BAD - disables user zoom */
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">

/* ✓ CORRECT */
<meta name="viewport" content="width=device-width, initial-scale=1">

/* Responsive design with breakpoints */
@media (max-width: 768px) {
  h1 { font-size: 1.75rem; }
  p { font-size: 0.9rem; }
}

/* Line height and spacing */
body {
  line-height: 1.5; /* Minimum 1.5 for readability */
  letter-spacing: 0.02em; /* Help with spacing perception */
}

/* Don't justify text (creates uneven gaps) */
p {
  text-align: left; /* ✓ Better than justify */
}
```

**React (Correct):**
```typescript
export function ResponsiveText() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold">
        Scales on all devices
      </h1>
      <p className="text-base md:text-lg leading-relaxed">
        Readable with good line height
      </p>
    </div>
  )
}
```

---

### 2. OPERABLE: Interfaces Must Be Operable via Keyboard

#### 2.1: Keyboard Access

**Rule**: All functionality must be available via keyboard (no mouse required).

**HTML (Correct):**
```html
<!-- Native semantic elements are keyboard accessible by default -->
<button>Click me</button>
<a href="/page">Link</a>
<input type="text" />
<select>
  <option>Option 1</option>
</select>

<!-- Tab order: follows HTML order by default -->
<!-- ✓ CORRECT: natural tab order -->
<form>
  <input name="email" /> <!-- Tab 1 -->
  <input name="password" /> <!-- Tab 2 -->
  <button>Submit</button> <!-- Tab 3 -->
</form>

<!-- ❌ BAD: don't override tab order with tabindex -->
<div tabindex="5">First</div>
<div tabindex="1">Second</div>
<div tabindex="3">Third</div>

<!-- ✓ CORRECT: use semantic elements in logical order -->
<nav>
  <a href="/">Home</a>
  <a href="/about">About</a>
  <a href="/contact">Contact</a>
</nav>

<!-- Skip link (jump to main content) -->
<body>
  <a href="#main-content" class="sr-only">
    Skip to main content
  </a>
  
  <header>
    <!-- Navigation -->
  </header>
  
  <main id="main-content">
    <!-- Page content -->
  </main>
</body>
```

**CSS for Focus Indicator (WCAG 2.4.11):**
```css
/* Remove default outline only if you provide a better one */
button {
  /* ✓ Provide visible focus */
  outline: 3px solid #0066cc;
  outline-offset: 2px;
}

/* ❌ NEVER do this without replacement */
button {
  outline: none; /* FAIL - no visible focus */
}

/* Focus visible: only show when keyboard is used */
button:focus-visible {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
}

button:focus:not(:focus-visible) {
  outline: none; /* Hide for mouse users */
}

/* High contrast mode support (Windows) */
@media (prefers-contrast: more) {
  button:focus-visible {
    outline: 4px solid #000;
    outline-offset: 4px;
  }
}
```

**React Keyboard Handling:**
```typescript
export function SearchInput() {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.currentTarget.blur(); // Close on Escape
    }
    if (e.key === 'Enter') {
      performSearch(); // Submit on Enter
    }
  }

  return (
    <input
      type="text"
      placeholder="Search..."
      onKeyDown={handleKeyDown}
      aria-label="Search products"
    />
  )
}

// Dropdown with keyboard nav
export function Dropdown() {
  const [open, setOpen] = React.useState(false)
  const [selectedIndex, setSelectedIndex] = React.useState(0)

  const items = ['Option 1', 'Option 2', 'Option 3']

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedIndex((i) => (i + 1) % items.length)
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedIndex((i) => (i - 1 + items.length) % items.length)
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        selectItem(items[selectedIndex])
        break
      case 'Escape':
        setOpen(false)
        break
    }
  }

  return (
    <div 
      role="listbox"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {items.map((item, i) => (
        <div
          key={item}
          role="option"
          aria-selected={i === selectedIndex}
          className={i === selectedIndex ? 'selected' : ''}
        >
          {item}
        </div>
      ))}
    </div>
  )
}
```

**Common Mistakes:**
```html
<!-- ❌ BAD: Using divs for buttons -->
<div onclick="doSomething()">Click me</div>

<!-- ✓ CORRECT -->
<button onclick="doSomething()">Click me</button>

<!-- ❌ BAD: Keyboard trap (can't escape) -->
<textarea onkeydown="if(e.key==='Tab') e.preventDefault()">
  Text with trapped Tab
</textarea>

<!-- ✓ CORRECT -->
<textarea>Text that accepts Tab input</textarea>
```

---

#### 2.2: Keyboard Shortcuts

**Rule**: If you implement keyboard shortcuts, provide alternatives and don't trap focus.

**Correct Implementation:**
```html
<!-- Document keyboard shortcuts -->
<button aria-label="Open keyboard shortcuts help">?</button>

<dialog id="shortcuts-help" aria-labelledby="shortcuts-title">
  <h2 id="shortcuts-title">Keyboard Shortcuts</h2>
  <ul>
    <li><kbd>Ctrl</kbd> + <kbd>K</kbd> - Open search</li>
    <li><kbd>Ctrl</kbd> + <kbd>S</kbd> - Save</li>
    <li><kbd>/</kbd> - Jump to search</li>
    <li><kbd>Esc</kbd> - Close dialog</li>
  </ul>
</dialog>
```

---

#### 2.3: Focus Visible (WCAG 2.4.7)

**Rule**: Keyboard focus must be clearly visible at all times.

**Tailwind CSS (Correct):**
```jsx
// ✓ Built-in focus visibility
<button className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
  Click
</button>

// ✓ Or custom CSS
<button className="focus:outline-2 focus:outline-blue-600 focus:outline-offset-2">
  Click
</button>

// ✓ React component wrapper
export function AccessibleButton({ children, ...props }) {
  return (
    <button
      {...props}
      className="px-4 py-2 border border-gray-300 rounded
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600
        hover:bg-gray-100 active:bg-gray-200"
    >
      {children}
    </button>
  )
}
```

---

#### 2.4: Focus Trap in Modals

**Rule**: When a modal opens, focus should be trapped inside it (can't Tab out).

**React Modal (Correct):**
```typescript
export function Modal({ isOpen, onClose, children }: Props) {
  const firstButtonRef = React.useRef<HTMLButtonElement>(null)
  const lastButtonRef = React.useRef<HTMLButtonElement>(null)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return

    if (e.shiftKey) {
      // Shift+Tab on first element → go to last
      if (document.activeElement === firstButtonRef.current) {
        e.preventDefault()
        lastButtonRef.current?.focus()
      }
    } else {
      // Tab on last element → go to first
      if (document.activeElement === lastButtonRef.current) {
        e.preventDefault()
        firstButtonRef.current?.focus()
      }
    }

    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onKeyDown={handleKeyDown}
    >
      <div className="modal-content">
        <h2 id="modal-title">Modal Title</h2>
        {children}
        <button ref={firstButtonRef} onClick={onClose}>
          Cancel
        </button>
        <button ref={lastButtonRef}>
          Confirm
        </button>
      </div>
    </div>
  )
}
```

---

### 3. UNDERSTANDABLE: Content Must Be Clear & Predictable

#### 3.1: Readability & Language

**Rule**: Content must be easy to read and understand.

**HTML/CSS (Correct):**
```html
<!-- Use simple language -->
<p>We process your payment within 3-5 business days.</p>
<!-- ❌ BAD: -->
<p>Payment processing necessitates a 3-5 business day processing period.</p>

<!-- Define acronyms first use -->
<p>
  The <abbr title="World Health Organization">WHO</abbr> 
  recommends regular exercise.
</p>

<!-- Use proper headings hierarchy -->
<h1>Main Page Title</h1>
<h2>Section Title</h2>
<h3>Subsection Title</h3>
<!-- ❌ BAD: Skipping h2, going h1 → h3 -->

<!-- Use lists for related items -->
<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
</ul>

<!-- Use clear link text (not "click here") -->
<a href="/privacy">View our privacy policy</a>
<!-- ❌ BAD: -->
<a href="/privacy">Click here</a>
```

**CSS (Correct):**
```css
body {
  font-size: 16px; /* Readable size */
  line-height: 1.5; /* Good spacing */
  max-width: 80ch; /* Don't exceed 80 chars per line */
  color: #333; /* High contrast */
}

/* Use sans-serif for screen readability */
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Avoid all caps (harder to read) */
h1 {
  text-transform: none; /* ✓ Normal case */
}

/* Avoid justified text (creates gaps) */
p {
  text-align: left;
}
```

---

#### 3.2: Forms & Error Prevention

**Rule**: Forms must be clearly labeled with error prevention and recovery.

**HTML Form (Correct):**
```html
<!-- Properly labeled form fields -->
<form>
  <label for="email">Email address *</label>
  <input
    id="email"
    type="email"
    name="email"
    required
    aria-required="true"
    aria-describedby="email-help"
  />
  <small id="email-help">
    We'll send a confirmation to this email.
  </small>

  <!-- Error display (visible & announced) -->
  <div role="alert" aria-live="assertive">
    <label for="password">Password *</label>
    <input
      id="password"
      type="password"
      name="password"
      required
      aria-invalid="true"
      aria-describedby="password-error"
    />
    <span id="password-error" style="color: #c41e3a;">
      Password must be at least 8 characters
    </span>
  </div>

  <!-- Optional fields clearly marked -->
  <label for="company">Company (optional)</label>
  <input id="company" type="text" name="company" />

  <!-- Clear submit button -->
  <button type="submit">Create Account</button>
</form>
```

**React Form with Validation:**
```typescript
export function SignUpForm() {
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [touched, setTouched] = React.useState<Record<string, boolean>>({})

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}

    // Validation
    if (!email) newErrors.email = 'Email is required'
    if (password.length < 8) newErrors.password = 'Password must be 8+ chars'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      // Focus first error field
      const firstErrorField = Object.keys(newErrors)[0]
      document.getElementById(firstErrorField)?.focus()
      return
    }

    // Submit form
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email">
          Email address <span aria-label="required">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => handleBlur('email')}
          aria-invalid={touched.email && !!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {touched.email && errors.email && (
          <span
            id="email-error"
            role="alert"
            style={{ color: '#c41e3a' }}
          >
            {errors.email}
          </span>
        )}
      </div>

      <button type="submit">Sign Up</button>
    </form>
  )
}
```

---

#### 3.3: Consistent Navigation & Behavior

**Rule**: Navigation should be consistent and predictable across pages.

**Correct Pattern:**
```html
<!-- Consistent header on every page -->
<header>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
</header>

<!-- Consistent footer -->
<footer>
  <nav>
    <a href="/privacy">Privacy</a>
    <a href="/terms">Terms</a>
  </nav>
</footer>

<!-- Consistent heading levels -->
<h1>Page Title</h1>
<h2>Section 1</h2>
<h2>Section 2</h2>

<!-- Links open in same window (predictable) -->
<a href="/page">Next page</a>

<!-- Only use target="_blank" when necessary and warn users -->
<a href="/external" target="_blank" rel="noopener noreferrer">
  External site (opens in new window)
</a>
```

---

### 4. ROBUST: Code Must Work with Assistive Technologies

#### 4.1: Valid HTML & Semantic Markup

**Rule**: Use valid HTML with semantic elements (not divs for everything).

**Correct HTML Structure:**
```html
<!-- Semantic landmarks -->
<header>
  <nav>Home / About / Contact</nav>
</header>

<main>
  <article>
    <h1>Article Title</h1>
    <p>Content...</p>
  </article>
  
  <aside>
    Related links...
  </aside>
</main>

<footer>
  Copyright info...
</footer>

<!-- Semantic text elements -->
<strong>Important text</strong> <!-- Semantic emphasis -->
<b>Bold text</b> <!-- Not semantic -->

<em>Emphasized text</em> <!-- Semantic emphasis -->
<i>Italic text</i> <!-- Not semantic -->

<!-- Proper button vs link -->
<button>Submit form</button> <!-- Performs action -->
<a href="/next">Go to next page</a> <!-- Navigates -->

<!-- ❌ BAD: Divs everywhere -->
<div class="header">
  <div class="nav">
    <div class="nav-item"><a href="/">Home</a></div>
  </div>
</div>
```

**HTML Validation:**
```
Tools:
- W3C HTML Validator: https://validator.w3.org/
- axe DevTools: Automated HTML checks
- WAVE: Visual HTML feedback
```

---

#### 4.2: ARIA (Accessible Rich Internet Applications)

**Rule**: Use ARIA only when semantic HTML doesn't exist. When in doubt, use semantic HTML.

**ARIA Attributes Cheat Sheet:**

```html
<!-- aria-label: Label for elements without visible text -->
<button aria-label="Close menu">
  <i class="fa fa-times"></i>
</button>

<!-- aria-labelledby: Link element to heading -->
<dialog id="confirm-dialog" aria-labelledby="dialog-title">
  <h2 id="dialog-title">Confirm action?</h2>
</dialog>

<!-- aria-describedby: Additional description -->
<input
  type="password"
  aria-describedby="pwd-hint"
/>
<small id="pwd-hint">
  Must be 8+ characters with uppercase and number
</small>

<!-- aria-hidden: Hide decorative elements -->
<svg aria-hidden="true"><!-- Decorative icon --></svg>

<!-- role: Define custom component type -->
<div role="tab" aria-selected="true">Tab 1</div>

<!-- aria-selected: Current selected state -->
<li role="option" aria-selected="true">Option 1</li>

<!-- aria-expanded: Show/hide toggle state -->
<button aria-expanded="false" aria-controls="submenu">
  Menu
</button>
<ul id="submenu" hidden>
  <li>Item 1</li>
</ul>

<!-- aria-current: Mark current page in navigation -->
<nav>
  <a href="/">Home</a>
  <a href="/about" aria-current="page">About</a>
</nav>

<!-- aria-live: Announce dynamic updates -->
<div aria-live="polite" aria-atomic="true">
  3 items added to cart
</div>

<!-- aria-required: Mark required form fields -->
<input type="email" aria-required="true" required />

<!-- aria-invalid: Mark form errors -->
<input
  type="email"
  aria-invalid="true"
  aria-describedby="error-msg"
/>
<span id="error-msg">Invalid email format</span>
```

**When to Use ARIA:**

```html
<!-- ✓ Use ARIA: Custom widget needs role -->
<div role="tab" aria-selected="false">Tab 2</div>

<!-- ✗ Don't use ARIA: Semantic element exists -->
<!-- WRONG: -->
<div role="button" onclick="handleClick()">Click</div>
<!-- RIGHT: -->
<button onclick="handleClick()">Click</button>

<!-- ✗ Don't overuse ARIA -->
<!-- WRONG: -->
<span 
  role="checkbox" 
  aria-checked="true"
  onclick="toggle()"
  tabindex="0"
>
  Option
</span>
<!-- RIGHT: -->
<input type="checkbox" />

<!-- ✓ ARIA for complex widgets -->
<div role="combobox" aria-expanded="false">
  <!-- Custom searchable dropdown -->
</div>
```

---

#### 4.3: Screen Reader Testing

**Rule**: Test with actual screen readers, not just automated tools.

**Screen Readers to Test:**
- **Windows**: NVDA (free), JAWS (paid)
- **macOS**: VoiceOver (built-in)
- **iOS**: VoiceOver (built-in)
- **Android**: TalkBack (built-in)
- **Browser**: ChromeVox (Chrome extension)

**Testing Checklist:**
```
☑ All page content is readable without visuals
☑ Form labels are associated with inputs
☑ Error messages are announced
☑ Button purposes are clear
☑ Links have meaningful text
☑ Images have alt text
☑ Videos have captions
☑ Dynamic updates are announced (aria-live)
☑ Modal focus is trapped
☑ Headings create proper document outline
```

**VoiceOver Testing (Mac):**
```
Enable: Cmd + F5
Web rotor: VO + U
Read all: VO + A
Next element: VO + Right Arrow
Previous element: VO + Left Arrow
Interact: VO + Down Arrow
Click: VO + Space
```

---

### 5. WCAG 2.2 Success Criteria Quick Reference

#### Level A (Minimum - 25 criteria)
- 1.1.1 Non-text Content (Alt text)
- 1.3.1 Info and Relationships (Semantic structure)
- 2.1.1 Keyboard (Keyboard accessible)
- 2.4.1 Bypass Blocks (Skip links)
- 3.1.1 Language of Page (HTML lang attribute)
- 4.1.1 Parsing (Valid HTML)

#### Level AA (Recommended - 50 criteria)
- 1.4.3 Contrast (Minimum) - 4.5:1
- 1.4.4 Resize Text - Readable at 200%
- 1.4.11 Non-text Contrast - 3:1 for UI elements
- 2.4.3 Focus Order - Logical Tab order
- 2.4.7 Focus Visible - Clear focus indicator
- 3.2.4 Consistent Identification - Consistent components
- 4.1.2 Name, Role, Value - Proper ARIA/semantic

#### Level AAA (Advanced - 78 criteria)
- 1.4.6 Contrast (Enhanced) - 7:1
- 1.4.9 Images of Text - Avoid text in images
- 2.5.5 Target Size - Min 44x44px clickable area

---

## Examples

### Example 1: Accessible Card Component

**React + Tailwind:**
```typescript
interface CardProps {
  title: string
  description: string
  imageUrl: string
  imageAlt: string
  href: string
}

export function AccessibleCard({
  title,
  description,
  imageUrl,
  imageAlt,
  href,
}: CardProps) {
  return (
    <article className="border border-gray-200 rounded-lg overflow-hidden
      shadow-sm hover:shadow-md transition-shadow
      focus-within:ring-2 focus-within:ring-blue-600">
      
      {/* Image with proper alt text */}
      <img
        src={imageUrl}
        alt={imageAlt}
        width={400}
        height={300}
        loading="lazy"
      />
      
      {/* Content with semantic structure */}
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {title}
        </h2>
        
        <p className="text-gray-700 mb-4">
          {description}
        </p>
        
        {/* Link with clear purpose */}
        <a
          href={href}
          className="inline-block px-4 py-2 bg-blue-600 text-white rounded
            font-medium transition-colors
            hover:bg-blue-700 focus-visible:outline-2 
            focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          aria-label={`Learn more about ${title}`}
        >
          Learn more
        </a>
      </div>
    </article>
  )
}
```

---

### Example 2: Accessible Form

**React:**
```typescript
export function ContactForm() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [submitted, setSubmitted] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      // Announce error to screen readers
      document.getElementById('form-errors')?.focus()
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
      }
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div
        role="alert"
        className="p-4 bg-green-50 border border-green-200 rounded-lg
          text-green-800"
      >
        <h2 className="font-bold mb-2">Message sent successfully!</h2>
        <p>Thank you for contacting us. We'll get back to you soon.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {Object.keys(errors).length > 0 && (
        <div
          id="form-errors"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          className="p-4 mb-6 bg-red-50 border border-red-200 rounded-lg"
          tabIndex={-1}
        >
          <h2 className="font-bold text-red-800 mb-2">
            {Object.keys(errors).length} error(s) found:
          </h2>
          <ul className="text-red-700 space-y-1">
            {Object.entries(errors).map(([field, error]) => (
              <li key={field}>
                <a
                  href={`#${field}`}
                  className="underline hover:no-underline"
                >
                  {error}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mb-6">
        <label htmlFor="name" className="block font-medium text-gray-900 mb-2">
          Name <span aria-label="required">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg
            focus:outline-none focus:ring-2 focus:ring-blue-600
            aria-invalid:border-red-600"
        />
        {errors.name && (
          <span id="name-error" className="text-red-600 text-sm mt-1 block">
            {errors.name}
          </span>
        )}
      </div>

      <div className="mb-6">
        <label htmlFor="email" className="block font-medium text-gray-900 mb-2">
          Email <span aria-label="required">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg
            focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        {errors.email && (
          <span id="email-error" className="text-red-600 text-sm mt-1 block">
            {errors.email}
          </span>
        )}
      </div>

      <div className="mb-6">
        <label htmlFor="message" className="block font-medium text-gray-900 mb-2">
          Message <span aria-label="required">*</span>
        </label>
        <textarea
          id="message"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          rows={5}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg
            focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        {errors.message && (
          <span id="message-error" className="text-red-600 text-sm mt-1 block">
            {errors.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg
          hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed
          focus-visible:outline-2 focus-visible:outline-offset-2
          focus-visible:outline-blue-800"
      >
        {loading ? 'Sending...' : 'Send message'}
      </button>
    </form>
  )
}
```

---

### Example 3: Accessible Navigation with Keyboard Support

**React:**
```typescript
export function AccessibleNavigation() {
  const [openMenu, setOpenMenu] = React.useState<string | null>(null)
  const menuRef = React.useRef<HTMLDivElement>(null)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setOpenMenu(null)
    }

    // Arrow key navigation
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const menuItems = menuRef.current?.querySelectorAll('a')
      if (!menuItems) return

      const currentIndex = Array.from(menuItems).findIndex(
        (item) => item === document.activeElement
      )

      const nextIndex =
        e.key === 'ArrowDown'
          ? (currentIndex + 1) % menuItems.length
          : (currentIndex - 1 + menuItems.length) % menuItems.length

      ;(menuItems[nextIndex] as HTMLAnchorElement).focus()
    }
  }

  return (
    <nav
      className="bg-white border-b border-gray-200"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4">
        <ul className="flex gap-1">
          {[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/products' },
            { label: 'About', href: '/about' },
          ].map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="block px-4 py-3 text-gray-900 hover:bg-gray-100
                  focus-visible:outline-2 focus-visible:outline-offset-2
                  focus-visible:outline-blue-600"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
```

---

### Example 4: Accessible Data Table

**React:**
```typescript
interface TableData {
  id: string
  name: string
  email: string
  status: 'active' | 'inactive'
}

export function AccessibleTable({ data }: { data: TableData[] }) {
  return (
    <div className="overflow-x-auto">
      <table
        className="w-full border-collapse border border-gray-300"
        role="table"
        aria-label="User list"
        aria-describedby="table-description"
      >
        {/* Table caption for context */}
        <caption id="table-description" className="sr-only">
          A list of users with their email and status
        </caption>

        <thead className="bg-gray-100">
          <tr>
            <th
              scope="col"
              className="border border-gray-300 px-4 py-2 text-left
                font-bold text-gray-900"
            >
              Name
            </th>
            <th
              scope="col"
              className="border border-gray-300 px-4 py-2 text-left
                font-bold text-gray-900"
            >
              Email
            </th>
            <th
              scope="col"
              className="border border-gray-300 px-4 py-2 text-left
                font-bold text-gray-900"
            >
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              <td className="border border-gray-300 px-4 py-2">
                {row.name}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                <a href={`mailto:${row.email}`}>{row.email}</a>
              </td>
              <td className="border border-gray-300 px-4 py-2">
                <span
                  className={`px-2 py-1 rounded font-medium ${
                    row.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                  aria-label={`Status: ${row.status}`}
                >
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```

---

## Resources

### Testing Tools
- **WAVE**: https://wave.webaim.org/ (Visual feedback)
- **axe DevTools**: Browser extension for automated audits
- **Lighthouse**: Built-in Chrome DevTools
- **NVDA**: Free screen reader for Windows
- **VoiceOver**: Built-in macOS screen reader
- **WebAIM Contrast Checker**: https://webaim.org/resources/contrastchecker/

### Learning
- **WCAG 2.2 Guidelines**: https://www.w3.org/WAI/WCAG22/quickref/
- **MDN Accessibility**: https://developer.mozilla.org/en-US/docs/Web/Accessibility
- **A11ycasts**: YouTube playlist on accessibility
- **WebAIM Articles**: https://webaim.org/articles/

### Design Systems
- **WAI-ARIA Authoring Practices**: https://www.w3.org/WAI/ARIA/apg/
- **Inclusive Components**: https://inclusive-components.design/
- **Accessibility Guidelines**: https://www.a11y-101.com/

### Frameworks/Libraries
- **Headless UI**: Accessible component library for React/Vue
- **Reach UI**: Accessible React component primitives
- **Radix UI**: Unstyled, accessible component library
- **aria-query**: ARIA role reference

---

## Summary: The Accessibility Checklist

### Before Launch - WCAG 2.2 Level AA Minimum

**Perceivable:**
- [ ] All images have descriptive alt text
- [ ] Videos have captions and transcripts
- [ ] Text contrast is 4.5:1 or higher
- [ ] Content is readable at 200% zoom
- [ ] Color is not the only visual indicator

**Operable:**
- [ ] All functionality works with keyboard
- [ ] Focus indicator is clearly visible
- [ ] No keyboard traps
- [ ] Links have clear purposes
- [ ] No flashing content (>3 times/second)

**Understandable:**
- [ ] Language is clear and simple
- [ ] Forms have clear labels
- [ ] Error messages are helpful
- [ ] Navigation is consistent
- [ ] No unexpected context changes

**Robust:**
- [ ] HTML is valid
- [ ] ARIA is used correctly (if at all)
- [ ] Works with multiple screen readers
- [ ] Semantic elements used properly
- [ ] No deprecated code

---

## Trigger Checklist

Use this skill when you encounter:

- "How do I add alt text to images?"
- "User can't navigate with keyboard"
- "Color contrast failing"
- "ARIA-label vs aria-labelledby difference"
- "Form labels not associated with inputs"
- "Focus getting stuck in modal"
- "Screen reader not announcing content"
- "Need to make PDF accessible"
- "Icon buttons aren't labeled"
- "Need WCAG compliance report"
- "Dropdown menu not keyboard accessible"
- "Need to test with screen reader"
- "Disabled button contrast issue"
- "Heading structure is confusing"

---

## Final Thoughts

Accessibility isn't about creating two versions of your website. It's about building **one excellent website that works for everyone**, regardless of ability, device, or connection speed.

Every accessibility feature you implement benefits users in unexpected ways:
- Alt text helps search engines AND users with slow connections
- Captions help users in quiet environments AND non-native speakers
- Keyboard navigation helps users with motor disabilities AND power users
- Clear language helps users with cognitive disabilities AND all users

**Start with semantic HTML, add ARIA only when needed, test with real users and assistive tech, and you'll build accessible products naturally.**

Good luck! 🎯
