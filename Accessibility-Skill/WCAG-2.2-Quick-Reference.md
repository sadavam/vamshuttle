# WCAG 2.2 Quick Reference Checklist

## One-Page Accessibility Checklist

### ✅ PERCEIVABLE

#### Images & Icons
```
☐ Every image has alt text (or alt="" if decorative)
☐ Alt text describes content, not "image of..."
☐ Icon buttons have aria-label
☐ Decorative images have aria-hidden="true"
☐ Complex images (charts) have long descriptions
```

**Quick Code:**
```html
<!-- Image -->
<img src="chart.jpg" alt="Q4 2024 revenue increased 15% YoY" />

<!-- Icon button -->
<button aria-label="Close menu">✕</button>

<!-- Decorative -->
<img src="decoration.jpg" alt="" aria-hidden="true" />
```

#### Video & Audio
```
☐ Videos have captions (WebVTT format)
☐ Videos have audio description track
☐ Audio has transcript below player
☐ No auto-play with sound
```

**Quick Code:**
```html
<video controls>
  <source src="video.mp4" type="video/mp4" />
  <track kind="captions" src="captions.vtt" />
  <track kind="descriptions" src="descriptions.vtt" />
</video>

<details>
  <summary>Video Transcript</summary>
  <p>Full transcript here...</p>
</details>
```

#### Color & Contrast
```
☐ Text contrast ≥ 4.5:1 (AA standard)
☐ Large text (18pt+) contrast ≥ 3:1
☐ UI components contrast ≥ 3:1
☐ Color not only visual indicator
☐ Don't rely on color alone for meaning
```

**Color Checker:**
```
Test at: https://webaim.org/resources/contrastchecker/

Example ratios:
#000000 on #FFFFFF = 21:1 ✓ (excellent)
#333333 on #FFFFFF = 12.63:1 ✓ (excellent)
#767676 on #FFFFFF = 4.54:1 ✓ (minimum AA)
#999999 on #FFFFFF = 2.55:1 ✗ (fails)
```

#### Resizable & Responsive
```
☐ Use rem/em not px for fonts
☐ Text readable at 200% zoom
☐ No horizontal scroll at 200% zoom
☐ Mobile responsive (viewport meta set correctly)
☐ No fixed text size
```

**Quick Code:**
```css
/* Use relative units */
body { font-size: 16px; } /* Base for 1rem */
h1 { font-size: 2.5rem; } /* Scales with user zoom */

/* Don't disable zoom -->
<meta name="viewport" content="width=device-width, initial-scale=1">

/* Never add maximum-scale=1 or user-scalable=no */
```

---

### ✅ OPERABLE

#### Keyboard Access
```
☐ Tab through page in logical order
☐ No keyboard traps
☐ All buttons work with Enter/Space
☐ All dropdowns work with Arrow keys
☐ Links work with Enter key
```

**Tab Order Test:**
```
Press Tab and Shift+Tab through page.
Should follow logical reading order (top-left to bottom-right).

✓ Correct: Header nav → Main content → Sidebar → Footer
✗ Wrong: Jumps around randomly
```

#### Focus Visible
```
☐ Focus indicator visible (3px+ recommended)
☐ Contrast ratio ≥ 3:1 for focus outline
☐ Focus not hidden on :focus
☐ Focus outline offset 2px minimum
```

**Quick Code:**
```css
/* Always show visible focus */
button:focus-visible {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
}

/* Remove default outline only if providing custom */
button {
  outline-offset: 2px; /* Add space around button */
}

/* High contrast mode support */
@media (prefers-contrast: more) {
  button:focus-visible {
    outline: 4px solid #000;
    outline-offset: 4px;
  }
}
```

#### No Keyboard Traps
```
☐ Can Tab out of all elements
☐ Modals trap focus correctly
☐ Textareas don't trap Tab key
☐ Escape closes modals/dropdowns
```

**Quick Code:**
```typescript
// Modal with focus trap
export function Modal() {
  const firstRef = useRef<HTMLButtonElement>(null)
  const lastRef = useRef<HTMLButtonElement>(null)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeModal()
    }
    
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === firstRef.current) {
        e.preventDefault()
        lastRef.current?.focus()
      } else if (!e.shiftKey && document.activeElement === lastRef.current) {
        e.preventDefault()
        firstRef.current?.focus()
      }
    }
  }

  return (
    <div role="dialog" onKeyDown={handleKeyDown}>
      <button ref={firstRef}>Cancel</button>
      <button ref={lastRef}>Confirm</button>
    </div>
  )
}
```

#### Skip Links
```
☐ Skip link at top of page
☐ Skip link hidden (sr-only) but visible on focus
☐ Links to main content ID
☐ Works on all pages
```

**Quick Code:**
```html
<a href="#main-content" class="sr-only">
  Skip to main content
</a>

<header><!-- Navigation --></header>

<main id="main-content">
  <!-- Page content -->
</main>
```

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.sr-only:focus {
  position: static;
  width: auto;
  height: auto;
  padding: inherit;
  margin: inherit;
  overflow: visible;
  clip: auto;
  white-space: normal;
}
```

---

### ✅ UNDERSTANDABLE

#### Page Language
```
☐ HTML lang attribute set
☐ Lang attribute correct for page content
☐ Different language regions marked
```

**Quick Code:**
```html
<!-- English -->
<html lang="en">

<!-- English (US) -->
<html lang="en-US">

<!-- French -->
<html lang="fr">

<!-- Spanish (Spain) -->
<html lang="es-ES">

<!-- Mark different languages in content -->
<p>
  English text
  <span lang="fr">Texte français</span>
</p>
```

#### Headings & Structure
```
☐ One H1 per page
☐ Heading hierarchy logical (H1 → H2 → H3)
☐ Don't skip heading levels
☐ Headings describe section content
☐ Use headings not styling
```

**Correct Hierarchy:**
```html
<h1>Page Title</h1>

<h2>Section 1</h2>
<h3>Subsection 1.1</h3>
<h3>Subsection 1.2</h3>

<h2>Section 2</h2>
<h3>Subsection 2.1</h3>

<!-- ✗ WRONG - skip from H1 to H3 -->
<h1>Title</h1>
<h3>Content</h3>
```

#### Form Labels
```
☐ Every input has associated label
☐ Label text clear and descriptive
☐ Error messages visible and linked
☐ Required fields marked
☐ Help text associated with input
```

**Quick Code:**
```html
<!-- Associated label -->
<label for="email">Email address</label>
<input id="email" type="email" name="email" />

<!-- Help text -->
<label for="password">Password</label>
<input 
  id="password" 
  type="password" 
  aria-describedby="pwd-hint"
/>
<small id="pwd-hint">Must be 8+ characters</small>

<!-- Error message -->
<input
  type="email"
  aria-invalid="true"
  aria-describedby="email-error"
/>
<span id="email-error" role="alert">
  Please enter a valid email
</span>

<!-- Required field -->
<label for="name">
  Name <span aria-label="required">*</span>
</label>
<input id="name" required />
```

#### Link Text
```
☐ Link text describes destination
☐ Avoid "click here", "read more", "link"
☐ Unique text if same destination appears multiple times
☐ Same text for same destination
```

**Good vs Bad:**

```html
<!-- ✓ Good: Clear purpose -->
<a href="/privacy">Read our privacy policy</a>

<!-- ✗ Bad: Vague -->
<a href="/privacy">Click here</a>

<!-- ✓ Good: Context provided -->
<h3>
  <a href="/blog/post-1">Accessibility tips for beginners</a>
</h3>

<!-- ✓ Good: aria-label for ambiguous cases -->
<a href="/settings" aria-label="User settings">
  <i class="fa fa-gear"></i>
</a>
```

#### Error Prevention & Recovery
```
☐ Forms suggest corrections
☐ Errors listed at top
☐ Errors linked to form fields
☐ Errors announced to screen readers
☐ Successful submission confirmed
```

**Quick Code:**
```html
<!-- Error summary (required for accessibility) -->
<div role="alert" aria-live="assertive">
  <h2>2 errors found:</h2>
  <ul>
    <li><a href="#email-field">Invalid email format</a></li>
    <li><a href="#password-field">Password too short</a></li>
  </ul>
</div>

<!-- Field with error -->
<label for="email-field">Email</label>
<input
  id="email-field"
  type="email"
  aria-invalid="true"
  aria-describedby="email-error"
/>
<span id="email-error" class="error">
  Please enter a valid email address
</span>

<!-- Success message -->
<div role="alert" aria-live="polite">
  ✓ Form submitted successfully
</div>
```

---

### ✅ ROBUST

#### Valid HTML
```
☐ No duplicate IDs
☐ HTML passes W3C validation
☐ Proper nesting of elements
☐ Closing tags where required
☐ No deprecated HTML elements
```

**Validation Tools:**
- W3C HTML Validator: https://validator.w3.org/
- axe DevTools: Browser extension
- Nu HTML Checker: https://html5.validator.nu/

#### Semantic HTML
```
☐ Use <header>, <nav>, <main>, <footer>
☐ Use <article>, <section>, <aside>
☐ Use <button> for buttons (not <div>)
☐ Use <a> for links (not <span>)
☐ Use <strong>, <em> not <b>, <i>
```

**Semantic Replacement Guide:**

```html
<!-- ✓ Semantic -->
<button onclick="save()">Save</button>
<a href="/next">Next page</a>
<strong>Important</strong>
<em>Emphasis</em>
<header><!-- Site header --></header>
<nav><!-- Navigation --></nav>
<main><!-- Main content --></main>
<footer><!-- Footer --></footer>
<article><!-- Article --></article>
<section><!-- Section --></section>
<aside><!-- Sidebar --></aside>

<!-- ✗ Non-semantic -->
<div onclick="save()">Save</div>
<span onclick="goto('/next')">Next page</span>
<b>Important</b>
<i>Emphasis</i>
<div class="header"><!-- Site header --></div>
<div class="nav"><!-- Navigation --></div>
<div class="main"><!-- Main content --></div>
```

#### ARIA Usage
```
☐ Use semantic HTML first
☐ ARIA only for custom components
☐ Roles, properties, states correct
☐ No redundant ARIA
☐ Tested with screen reader
```

**ARIA Cheat Sheet:**

```html
<!-- Role: What element is -->
<div role="tab" aria-selected="true">Tab 1</div>

<!-- Properties: What element has -->
<input aria-required="true" aria-readonly="false" />

<!-- States: Current condition -->
<button aria-expanded="false">Menu</button>

<!-- Relationships: How elements connect -->
<label for="input-id">Label</label>
<input id="input-id" />
<!-- OR -->
<input aria-labelledby="label-id" />
<span id="label-id">Label</span>

<!-- Don't duplicate semantic meaning -->
<!-- ✗ Wrong: button is already a button -->
<div role="button">Click</div>

<!-- ✓ Right: semantic element -->
<button>Click</button>
```

---

## Testing Checklist

### Automated Tools
- [ ] Run axe DevTools (Chrome/Firefox)
- [ ] Run Lighthouse accessibility audit
- [ ] WAVE browser extension check
- [ ] HTML validation (https://validator.w3.org/)

### Keyboard Testing
- [ ] Tab through entire page
- [ ] Shift+Tab backwards navigation
- [ ] No keyboard traps
- [ ] Focus indicator always visible
- [ ] All interactive elements keyboard accessible

### Screen Reader Testing
- [ ] Test with NVDA (Windows)
- [ ] Test with VoiceOver (Mac/iOS)
- [ ] Test with TalkBack (Android)
- [ ] Headings properly structured
- [ ] Form labels announced
- [ ] Errors announced
- [ ] Dynamic content announced (aria-live)

### Color & Contrast
- [ ] Text contrast ≥ 4.5:1 (AA)
- [ ] Test with WAVE
- [ ] Test with WebAIM Contrast Checker
- [ ] Large text (18pt+) ≥ 3:1
- [ ] UI elements ≥ 3:1

### Responsive & Zoom
- [ ] Readable at 200% zoom
- [ ] No horizontal scroll at 200% zoom
- [ ] Mobile responsive
- [ ] Touch targets ≥ 44x44px

### WCAG 2.2 Level AA Criteria (50 items)
```
☐ 1.1.1 Non-text Content (A)
☐ 1.2.1 Audio-only and Video-only (A)
☐ 1.2.2 Captions (Prerecorded) (A)
☐ 1.2.3 Audio Description or Media Alternative (A)
☐ 1.3.1 Info and Relationships (A)
☐ 1.3.2 Meaningful Sequence (A)
☐ 1.3.3 Sensory Characteristics (A)
☐ 1.4.1 Use of Color (A)
☐ 1.4.2 Audio Control (A)
☐ 1.4.3 Contrast (Minimum) (AA)
☐ 1.4.4 Resize Text (AA)
☐ 1.4.5 Images of Text (AA)
☐ 1.4.10 Reflow (AA)
☐ 1.4.11 Non-text Contrast (AA)
☐ 1.4.12 Text Spacing (AA)
☐ 1.4.13 Content on Hover or Focus (AA)
☐ 2.1.1 Keyboard (A)
☐ 2.1.2 No Keyboard Trap (A)
☐ 2.1.4 Character Key Shortcuts (A)
☐ 2.2.1 Timing Adjustable (A)
☐ 2.2.2 Pause, Stop, Hide (A)
☐ 2.3.1 Three Flashes or Below (A)
☐ 2.4.1 Bypass Blocks (A)
☐ 2.4.2 Page Titled (A)
☐ 2.4.3 Focus Order (A)
☐ 2.4.4 Link Purpose (In Context) (A)
☐ 2.4.5 Multiple Ways (AA)
☐ 2.4.6 Headings and Labels (AA)
☐ 2.4.7 Focus Visible (AA)
☐ 2.4.11 Focus Appearance (AA) *NEW*
☐ 2.5.1 Pointer Gestures (A)
☐ 2.5.2 Pointer Cancellation (A)
☐ 2.5.3 Label in Name (A)
☐ 2.5.4 Motion Actuation (A)
☐ 2.5.7 Dragging Movements (AA) *NEW*
☐ 2.5.8 Target Size (Minimum) (AA) *NEW*
☐ 3.1.1 Language of Page (A)
☐ 3.2.1 On Focus (A)
☐ 3.2.2 On Input (A)
☐ 3.2.3 Consistent Navigation (AA)
☐ 3.2.4 Consistent Identification (AA)
☐ 3.3.1 Error Identification (A)
☐ 3.3.2 Labels or Instructions (A)
☐ 3.3.3 Error Suggestion (AA)
☐ 3.3.4 Error Prevention (Legal, Financial, Data) (AA)
☐ 4.1.1 Parsing (A)
☐ 4.1.2 Name, Role, Value (A)
☐ 4.1.3 Status Messages (AA)
```

---

## Common Issues & Fixes

### Issue: Missing Alt Text on Images
```html
<!-- ✗ WRONG -->
<img src="chart.jpg" />

<!-- ✓ RIGHT -->
<img src="chart.jpg" alt="Sales increased 15% in Q4" />
```

### Issue: Button Not Keyboard Accessible
```html
<!-- ✗ WRONG -->
<div onclick="save()">Save</div>

<!-- ✓ RIGHT -->
<button onclick="save()">Save</button>
```

### Issue: Low Color Contrast
```css
/* ✗ WRONG: 2.55:1 ratio */
.text { color: #999999; background: white; }

/* ✓ RIGHT: 4.54:1 ratio */
.text { color: #767676; background: white; }
```

### Issue: Form Input Without Label
```html
<!-- ✗ WRONG -->
<input type="email" placeholder="Email" />

<!-- ✓ RIGHT -->
<label for="email">Email address</label>
<input id="email" type="email" />
```

### Issue: Icon Button Without Label
```html
<!-- ✗ WRONG -->
<button>
  <i class="fa fa-trash"></i>
</button>

<!-- ✓ RIGHT -->
<button aria-label="Delete item">
  <i class="fa fa-trash" aria-hidden="true"></i>
</button>
```

### Issue: Focus Outline Hidden
```css
/* ✗ WRONG -->
button { outline: none; }

/* ✓ RIGHT -->
button { outline: 3px solid #0066cc; outline-offset: 2px; }
button:focus-visible { outline: 3px solid #0066cc; }
```

### Issue: Disabled Text Too Light
```css
/* ✗ WRONG: 1.8:1 ratio */
button:disabled { color: #cccccc; }

/* ✓ RIGHT: 4.54:1 ratio */
button:disabled { color: #767676; }
```

---

## Resources

### Official Standards
- WCAG 2.2: https://www.w3.org/WAI/WCAG22/quickref/
- WebAIM: https://webaim.org/
- W3C WAI: https://www.w3.org/WAI/

### Testing Tools
- **WAVE**: https://wave.webaim.org/ (Visual feedback)
- **axe DevTools**: Chrome/Firefox extension
- **Lighthouse**: Chrome DevTools → Accessibility
- **NVDA**: https://www.nvaccess.org/ (Screen reader)
- **Contrast Checker**: https://webaim.org/resources/contrastchecker/

### Keyboard Codes
```javascript
e.key === 'Enter'      // Return key
e.key === ' '          // Spacebar
e.key === 'Tab'        // Tab
e.key === 'Escape'     // Escape
e.key === 'ArrowUp'    // Up arrow
e.key === 'ArrowDown'  // Down arrow
```

### Accessibility Snippets

**Sr-only (screen reader only):**
```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

**Focus visible:**
```css
button:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 2px;
}
```

**High contrast mode:**
```css
@media (prefers-contrast: more) {
  button {
    border: 2px solid;
  }
}
```

**Reduced motion:**
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Quick Integration with AI Assistants

### For Claude Code:
```
"Make this form accessible to WCAG 2.2 Level AA:
- Add proper labels and error handling
- Ensure keyboard navigation
- Add focus indicators
- Include aria-attributes where needed"
```

### For Amazon Q:
```
"What are the accessibility issues in this code?
Review against WCAG 2.2 AA compliance"
```

### For ChatGPT:
```
"Generate accessible React form component with:
- Form validation
- Error messages
- ARIA attributes
- Keyboard support"
```

---

## Summary

**Remember: Accessibility = Usability for Everyone**

When implementing features, ask:
1. ✓ Can keyboard users access this?
2. ✓ Can screen reader users understand this?
3. ✓ Is the contrast sufficient?
4. ✓ Does it work at 200% zoom?
5. ✓ Is the language clear?

If YES to all 5 → Your feature is likely accessible!
