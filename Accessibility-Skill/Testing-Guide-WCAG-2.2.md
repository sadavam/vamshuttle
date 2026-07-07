# WCAG 2.2 Testing Guide: Complete Procedures & Tools

## Testing Strategy Overview

### Three-Layer Approach
1. **Automated Testing** (fast, catches 30-40% of issues)
2. **Manual Testing** (thorough, catches 60-70% of issues)
3. **User Testing** (real-world validation, catches remaining issues)

**Time Investment:**
- Automated: 5-10 minutes
- Manual: 30-45 minutes
- User testing: 1-2 hours

---

## Layer 1: Automated Testing (5-10 minutes)

### 1.1 Chrome DevTools Lighthouse

**Steps:**
1. Open any page
2. Press `F12` → "Lighthouse" tab
3. Click "Analyze page load"
4. Review "Accessibility" section
5. Click each issue for detailed guidance

**What It Checks:**
- Background/text contrast
- Missing alt text
- Missing form labels
- Color contrast
- Focus indicators

**What It DOESN'T Check:**
- Keyboard navigation (manual test needed)
- Screen reader compatibility (manual test needed)
- Logical tab order (manual test needed)
- Color not sole indicator (manual test needed)

**Acceptance Criteria:**
- Score ≥ 80/100 (good starting point, not sufficient alone)
- 0 critical contrast errors
- 0 missing alt text issues

---

### 1.2 Browser Extensions

#### axe DevTools (Recommended)
**Install:** Chrome/Firefox/Edge

**Steps:**
1. Open DevTools
2. Click "axe DevTools" tab
3. Scan page
4. Review violations (with severity)
5. Click issue → Fix details provided

**Best For:**
- Quick full-page scans
- Detailed violation explanations
- Testing specific components

**Severity Levels:**
- 🔴 **Critical**: Major compliance failure
- 🟠 **Serious**: Will fail accessibility audit
- 🟡 **Minor**: Best practice improvement
- 🔵 **Best Practice**: Enhancement

**Sample Report:**
```
Critical Issues (must fix):
- Image missing alternative text (5 images)
- Form inputs missing labels (3 inputs)
- Contrast less than 4.5:1 (2 text elements)

Serious Issues (will fail audit):
- Empty buttons (1 button)
- Missing page language
```

#### WAVE Browser Extension
**Install:** Chrome/Firefox

**Steps:**
1. Open page with WAVE icon
2. Click WAVE icon
3. View results overlay
4. Review color-coded elements
5. Click elements for explanations

**Color Coding:**
- 🟢 Green = Accessible elements
- 🔴 Red = Errors
- 🟡 Yellow = Warnings
- 🔵 Blue = Structural elements
- 🟣 Purple = ARIA regions

**Best For:**
- Visual feedback
- Understanding page structure
- Seeing issues overlaid on page

---

### 1.3 WebAIM Tools

#### Contrast Checker
**Link:** https://webaim.org/resources/contrastchecker/

**Steps:**
1. Copy foreground color (text) hex
2. Copy background color hex
3. Paste into tool
4. View contrast ratio
5. See pass/fail for AA and AAA

**Example:**
```
Text color: #767676
Background: #FFFFFF
Ratio: 4.54:1

✓ Level AA (4.5:1 required)
✗ Level AAA (7:1 required)
```

#### WCAG Color Contrast Analyzer
**Tool:** Color Blindness Simulator

**Steps:**
1. Take screenshot of page
2. Upload to WebAIM
3. See how it looks to colorblind users
4. Identify reliance on color alone

---

### 1.4 Validation Tools

#### HTML Validator
**Link:** https://validator.w3.org/ or https://html5.validator.nu/

**Steps:**
1. Paste URL or HTML
2. Click "Validate"
3. Review errors and warnings
4. Fix any invalid HTML

**Common Errors:**
```
✗ Duplicate IDs
✗ Unclosed tags
✗ Invalid nesting (e.g., <p> inside <h1>)
✗ Deprecated elements
✗ Invalid attributes
```

---

## Layer 2: Manual Testing (30-45 minutes)

### 2.1 Keyboard Navigation Testing

**Test Every Interactive Element with Keyboard Only (No Mouse)**

#### Procedure:
```
1. Start at top of page
2. Press Tab to move forward through elements
3. Press Shift+Tab to move backward
4. Press Enter to activate buttons/links
5. Press Space for checkboxes/radio buttons
6. Press Escape to close modals/dropdowns
7. Use Arrow keys for dropdowns/menus
```

#### Checklist:
```
☐ Can reach every interactive element with Tab
☐ Tab order is logical (left-to-right, top-to-bottom)
☐ No keyboard traps (can always Tab out)
☐ Focus indicator visible at all times
☐ Focus indicator has ≥ 3:1 contrast ratio
☐ Skip links work (usually first Tab stop)
☐ Can submit forms with keyboard only
☐ Can interact with all dropdowns/modals
☐ Can access and use all buttons
☐ Escape closes modals (if applicable)
```

#### Expected Results:
- Focus indicator appears before each interactive element
- Logical tab order (not random jumping)
- All buttons/links can be activated with Enter/Space
- No page elements remain inaccessible

---

### 2.2 Focus Indicator Testing

**Verify Focus Is Clearly Visible**

#### Procedure:
1. Press Tab to focus first element
2. Observe focus indicator:
   - Is it visible?
   - Does it have sufficient contrast?
   - Is it the right color (not too light)?
   - Is it surrounded by space (outline-offset)?

#### Acceptable Focus Indicators:
```
✓ 3px outline in contrasting color
✓ 4px border highlight
✓ Background color change (if ≥ 3:1 contrast)
✓ Glow effect (if clearly visible)

✗ 1-2px thin outline (too subtle)
✗ Same color as background (invisible)
✗ Opacity change only (too subtle)
✗ Color change only (not enough contrast)
```

#### Code Fix:
```css
button:focus-visible {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
}

/* Not good enough: */
button:focus-visible {
  outline: 1px solid #666; /* Too thin */
  box-shadow: 0 0 2px #0066cc; /* Too subtle */
}
```

---

### 2.3 Color Contrast Manual Verification

**Verify Text Readable Without Relying on Color**

#### Procedure:
1. Open Chrome DevTools
2. Inspect text element
3. Click color picker next to `color` property
4. Note foreground color hex
5. Note background color hex
6. Visit WebAIM Contrast Checker
7. Paste colors
8. Verify ≥ 4.5:1 for normal text (AA standard)

#### Text Size Rules:
```
Regular text (< 18pt):
  - AA requires 4.5:1
  - AAA requires 7:1

Large text (≥ 18pt OR 14pt bold):
  - AA requires 3:1
  - AAA requires 4.5:1
```

#### Checklist:
```
☐ Body text ≥ 4.5:1 contrast
☐ All text (except decorative) ≥ 4.5:1
☐ Links distinguishable from regular text
☐ Form labels ≥ 4.5:1 contrast
☐ Error messages ≥ 4.5:1
☐ Disabled buttons still readable
☐ Placeholder text ≥ 4.5:1
☐ Icon buttons have visible focus
☐ Buttons distinguishable from page background
```

#### Fixing Low Contrast:

```css
/* ✗ Problem: gray on white = 2.55:1 */
.text { color: #999999; }

/* ✓ Solution: darker gray = 4.54:1 */
.text { color: #767676; }

/* Better: */ 
.text { color: #555555; } /* 7.44:1 */
```

---

### 2.4 Form Testing

**Verify All Form Elements Are Properly Labeled and Accessible**

#### Procedure:
1. Open form
2. Press Tab to first input
3. Verify label is associated
4. Note if label is visible
5. Try to submit with errors
6. Verify errors are announced
7. Verify error messages are linked to fields

#### Checklist:
```
☐ Every input has associated <label>
☐ Labels are visible (not placeholder-only)
☐ Required fields marked (*) and with aria-required
☐ Help text visible near input
☐ Form can be submitted via keyboard
☐ Errors appear before inputs
☐ Error messages visible and announced
☐ Errors linked to inputs via aria-describedby
☐ Form indicates which fields have errors
☐ Error messages explain how to fix
☐ Successful submission confirmed
```

#### Good Form HTML:
```html
<form>
  <!-- Required field with label -->
  <label for="email">
    Email <span aria-label="required">*</span>
  </label>
  <input
    id="email"
    type="email"
    required
    aria-required="true"
    aria-describedby="email-help"
  />
  <small id="email-help">
    We'll send a confirmation email
  </small>

  <!-- Error display -->
  <label for="password">Password</label>
  <input
    id="password"
    type="password"
    aria-invalid="true"
    aria-describedby="password-error"
  />
  <span id="password-error" role="alert">
    Password must be 8+ characters
  </span>

  <button type="submit">Sign Up</button>
</form>
```

---

### 2.5 Heading Structure Testing

**Verify Logical Heading Hierarchy**

#### Procedure:
1. Open browser console
2. Run: `document.querySelectorAll('h1,h2,h3,h4,h5,h6')`
3. Review all headings in order
4. Verify logical hierarchy

#### Expected Hierarchy:
```
✓ Correct:
  <h1>Page Title</h1>
    <h2>Section 1</h2>
      <h3>Subsection</h3>
    <h2>Section 2</h2>

✗ Wrong:
  <h1>Page Title</h1>
    <h3>Subsection (skipped h2!)</h3>
  <h2>Section</h2>
```

#### Checklist:
```
☐ Exactly one H1 per page
☐ No skipped heading levels
☐ Heading hierarchy logical
☐ Headings describe content
☐ No headings used for styling
☐ Multiple H2s under H1
```

#### Chrome Extension for Viewing Headings:
**Install:** "Headings Map" extension
1. Click extension icon
2. See heading hierarchy
3. Verify structure visually

---

### 2.6 Link Text Testing

**Verify Links Have Clear, Descriptive Text**

#### Procedure:
1. Scan page for all links
2. For each link, ask: "Does text describe destination?"

#### Good Link Text:
```
✓ "Read our accessibility guide"
✓ "Privacy policy"
✓ "Learn more about sustainability"
✓ aria-label="Delete item" (for icon buttons)

✗ "Click here"
✗ "Read more"
✗ "Link"
✗ "Button"
✗ "Learn more" (if used multiple times without context)
```

#### Checklist:
```
☐ All link text is descriptive
☐ No "click here" links
☐ No "link" or "button" as link text
☐ Icon links have aria-labels
☐ Same link has same text everywhere
```

---

### 2.7 Image Alt Text Testing

**Verify All Images Have Appropriate Alt Text**

#### Procedure:
1. Open DevTools Inspector
2. Find all `<img>` tags
3. Check alt attribute
4. Verify alt text describes image

#### Good Alt Text:
```
✓ <img alt="Woman using laptop at desk" src="..." />
✓ <img alt="Company logo" src="..." />
✓ <img alt="" aria-hidden="true" src="decorative.jpg" />
✓ Details: Q1 revenue up 15%, Q2 up 20%, Q3 up 12%

✗ <img alt="image" src="..." />
✗ <img alt="logo.jpg" src="..." />
✗ <img alt="pic" src="..." />
✗ <img src="important-chart.jpg" /> (no alt)
```

#### Checklist:
```
☐ Every image has alt attribute
☐ Alt text describes content (not "image of")
☐ Decorative images have alt=""
☐ Decorative images have aria-hidden="true"
☐ Complex images (charts) have long descriptions
☐ Alt text is concise (< 125 characters)
☐ Icon images have meaningful alt text
```

---

### 2.8 Color as Sole Indicator

**Verify Color Is Not the Only Visual Indicator**

#### Procedure:
1. Take screenshot
2. Convert to grayscale (Inspect → Rendering → Emulate CSS media feature prefers-color-scheme)
3. Review page
4. Can you still understand all information?

#### Checklist:
```
☐ Form inputs show errors with text + color
☐ Required fields marked with * and color
☐ Links not only colored (have underline or icon)
☐ Charts/graphs have patterns not just color
☐ Data tables use text labels not color alone
☐ Status indicators have text (not just colored dot)
```

#### Good Pattern:
```html
<!-- ✗ Color alone (fails) -->
<input style="border-color: red;" />

<!-- ✓ Color + text indicator -->
<div style="border: 2px solid red;">
  <span style="color: red;">⚠ Error</span>
</div>

<!-- ✓ Color + icon -->
<span style="color: red;">✗ Invalid</span>

<!-- ✓ Color + pattern -->
<input style="border: 2px dashed red;" />
```

---

### 2.9 Text Resize Testing (WCAG 2.4.4)

**Verify Page Readable at 200% Zoom**

#### Procedure:
1. Open page
2. Press Ctrl++ (or Cmd++) 3 times (= 200% zoom)
3. Verify:
   - All text readable
   - No horizontal scrollbar needed
   - All elements visible
   - Buttons/links clickable

#### Checklist:
```
☐ Text readable at 200% zoom
☐ No horizontal scroll at 200%
☐ Buttons still clickable at 200%
☐ Layout adapts responsively
☐ Form labels remain with inputs
☐ Images scale appropriately
```

#### CSS to Avoid:
```css
/* ✗ Fixed font size (doesn't scale) */
body { font-size: 14px; }

/* ✓ Relative units (scales with zoom) */
body { font-size: 1rem; }
```

---

### 2.10 Motion & Animation Testing

**Verify Animations Don't Cause Issues**

#### Procedure:
1. Look for animations on page
2. Verify:
   - No flashing > 3 times/second
   - Animations can be paused
   - Option to disable animations

#### CSS for Reduced Motion:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

#### Checklist:
```
☐ No content flashes > 3 times/second
☐ Animations don't prevent interaction
☐ Page works without animations
☐ Respects prefers-reduced-motion preference
☐ Auto-playing content has pause button
```

---

## Layer 3: Screen Reader Testing (15-20 minutes)

### 3.1 Using NVDA (Windows - Free)

**Installation:**
1. Download: https://www.nvaccess.org/
2. Install and restart computer
3. Press Ctrl+Alt+N to start

**Basic Commands:**
```
Insert+↓      = Continuous read from current position
Insert+Home   = Read current line
Insert+↑      = Read previous line
Insert+F7     = Open Elements List (show headings, links, buttons)
Insert+U      = Open Elements List
d             = Jump to next landmark
Tab           = Next focusable element
Shift+Tab     = Previous focusable element
Escape        = Exit Forms Mode
```

**Testing Procedure:**
1. Start NVDA (Ctrl+Alt+N)
2. Press Insert+↓ to read from top
3. Tab through interactive elements
4. Listen for:
   - Button purposes are clear
   - Form labels announced
   - Errors announced
   - Links are descriptive
5. Open Elements List (Insert+F7) to verify:
   - All headings present
   - Logical heading hierarchy
   - All links accessible
   - All buttons labeled

---

### 3.2 Using VoiceOver (Mac/iOS - Free)

**Enable on Mac:**
1. System Preferences → Accessibility → VoiceOver
2. Check "Enable VoiceOver"

**Basic Commands:**
```
VO = Control + Option

VO + Right Arrow    = Next item
VO + Left Arrow     = Previous item
VO + U              = Web rotor (headings, links, buttons)
VO + A              = Read all from current position
VO + Down Arrow     = Read current item
Space               = Interact/Click
Tab                 = Next focusable element
Escape              = Exit interaction
```

**Testing Procedure:**
Similar to NVDA above.

---

### 3.3 Using TalkBack (Android - Free)

**Enable:**
1. Settings → Accessibility → TalkBack
2. Toggle on

**Basic Gestures:**
```
Swipe right        = Next item
Swipe left         = Previous item
Tap twice          = Activate item
Swipe up then down = Read all from current
```

---

### 3.4 Screen Reader Testing Checklist

```
☐ Page content is readable in logical order
☐ Headings structure makes sense when reading
☐ Links have clear, descriptive text
☐ Form labels are announced with inputs
☐ Form errors are announced
☐ Buttons have clear purposes
☐ Images have alt text announced
☐ Decorative images not announced
☐ Page landmarks (header, nav, main, footer) identified
☐ Dynamic content updates announced (aria-live)
☐ Modal dialog announces title and role
☐ Dropdown menus navigable with arrow keys
☐ Skip links work (usually first announcement)
```

---

## Full Testing Template

### Pre-Testing Checklist
```
☐ Environment: Fresh browser, no cached versions
☐ Browser: Chrome, Firefox, Safari, Edge (test latest versions)
☐ Extensions: Only a/e DevTools and WAVE
☐ Resolution: Test 1920x1080, mobile (375px)
☐ Screen reader: NVDA or VoiceOver ready
☐ Page: All main pages tested (homepage, contact, etc.)
```

### Testing Execution Log

**Page:** [URL]
**Date:** [Date]
**Tester:** [Name]

#### Automated Tests
```
Tool              | Result          | Issues Found | Severity
------------------|-----------------|--------------|----------
Chrome Lighthouse | 85/100          | 2 contrast   | Medium
axe DevTools      | 3 violations    | Low contrast | Serious
WAVE              | 1 error, 2 warn | Missing alt  | Critical
HTML Validator    | Valid           | None         | N/A
```

#### Manual Tests
```
Test Category          | Pass/Fail | Issues
----------------------|-----------|------------------
Keyboard Navigation    | ✓ Pass    | Tab order OK
Focus Indicator        | ✓ Pass    | Blue outline visible
Color Contrast         | ✗ Fail    | Footer links too light
Form Labels            | ✓ Pass    | All properly labeled
Heading Structure      | ✓ Pass    | H1→H2→H3 correct
Link Text              | ✓ Pass    | Descriptive
Image Alt Text         | ✗ Fail    | 3 images missing alt
Text Resize (200%)     | ✓ Pass    | Readable at 200%
Motion/Animation       | ✓ Pass    | Respects prefers-reduce
Color as Indicator     | ✓ Pass    | Errors show text too
```

#### Screen Reader Test
```
Reader: NVDA Windows
Issues Found:
- Footer navigation not announced as landmark
- Dynamic error messages announced correctly ✓
- Form validation messages clear ✓
- Dropdown menu navigable ✓
```

#### Summary
```
Critical Issues (MUST fix): 2
- Form inputs missing labels
- Images missing alt text

Serious Issues (fix soon): 1
- Contrast ratios below 4.5:1

Minor Issues (enhancement): 2
- Heading hierarchy could be improved
```

---

## Accessibility Audit Report Template

### Template for AI Assistant Generated Reports

```markdown
# Accessibility Audit Report
**URL:** [website.com]
**Date:** [Date]
**WCAG Target:** Level AA
**Current Compliance:** [%]

## Executive Summary
[2-3 sentence overview of accessibility status]

## Critical Issues (Must Fix - 0/0)
[List critical issues blocking compliance]

## Serious Issues (Fix Soon - 0/0)
[List serious issues preventing AA compliance]

## Minor Issues (Consider Fixing - 0/0)
[List best practice improvements]

## Detailed Findings

### 1. Perceivable
- ✓/✗ Text Alternatives: [Details]
- ✓/✗ Color Contrast: [Details]
- ✓/✗ Resizable Text: [Details]

### 2. Operable
- ✓/✗ Keyboard Access: [Details]
- ✓/✗ Focus Visible: [Details]
- ✓/✗ No Keyboard Trap: [Details]

### 3. Understandable
- ✓/✗ Form Labels: [Details]
- ✓/✗ Error Messages: [Details]
- ✓/✗ Heading Structure: [Details]

### 4. Robust
- ✓/✗ Valid HTML: [Details]
- ✓/✗ ARIA Usage: [Details]
- ✓/✗ Semantic Markup: [Details]

## Recommendations
1. [Fix #1 with code example]
2. [Fix #2 with code example]
3. [Fix #3 with code example]

## Next Steps
- Implement critical fixes (Target: 1 week)
- Implement serious fixes (Target: 2 weeks)
- Consider minor improvements
- Retest after fixes
```

---

## Common Test Failures & Fixes

### Failure #1: Missing Alt Text on Images
```
ISSUE: Images missing alt attribute
WCAG: 1.1.1 Non-text Content

BEFORE:
<img src="chart.jpg" />

AFTER:
<img src="chart.jpg" alt="Q4 Sales by Region: North 50K, South 35K" />

TEST: Inspect image, verify alt attribute populated
```

### Failure #2: Low Color Contrast
```
ISSUE: Text color #999999 on white background = 2.55:1
WCAG: 1.4.3 Contrast (Minimum)

BEFORE:
<span style="color: #999999;">Secondary text</span>

AFTER:
<span style="color: #767676;">Secondary text</span>
/* Now 4.54:1 ratio */

TEST: WebAIM Contrast Checker confirms ≥ 4.5:1
```

### Failure #3: Form Input Missing Label
```
ISSUE: Input without associated label
WCAG: 3.3.2 Labels or Instructions

BEFORE:
<input type="email" placeholder="Enter email" />

AFTER:
<label for="email">Email address</label>
<input id="email" type="email" />

TEST: NVDA announces label when input focused
```

### Failure #4: Button Without Purpose
```
ISSUE: Icon button without aria-label
WCAG: 4.1.2 Name, Role, Value

BEFORE:
<button>
  <i class="fa fa-trash"></i>
</button>

AFTER:
<button aria-label="Delete item">
  <i class="fa fa-trash" aria-hidden="true"></i>
</button>

TEST: NVDA announces "Delete item, button"
```

### Failure #5: Focus Outline Missing
```
ISSUE: No visible focus indicator
WCAG: 2.4.7 Focus Visible

BEFORE:
button { outline: none; }

AFTER:
button:focus-visible {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
}

TEST: Tab through page, verify blue outline appears
```

---

## Testing Tools Comparison

| Tool | Type | Time | Coverage | Best For |
|------|------|------|----------|----------|
| **Lighthouse** | Automated | 2 min | 40% | Quick scan |
| **axe DevTools** | Automated | 2 min | 45% | Issue details |
| **WAVE** | Automated | 2 min | 35% | Visual feedback |
| **Manual Testing** | Manual | 30 min | 70% | Thorough testing |
| **NVDA** | Screen Reader | 20 min | 80% | Screen reader UX |
| **Expert Review** | Manual | 1-2 hrs | 90%+ | Complete audit |

**Recommended Approach:**
1. Run Lighthouse (2 min)
2. Run axe DevTools (2 min)
3. Manual keyboard testing (10 min)
4. Screen reader testing (15 min)
5. Total time: 29 minutes
6. Coverage: ~75% of issues (sufficient for Level AA)

---

## Compliance Testing Roadmap

### Phase 1: Quick Check (5-10 minutes)
```
✓ Run Lighthouse
✓ Run axe DevTools  
✓ Check for critical errors
```

### Phase 2: Core Testing (30 minutes)
```
✓ Keyboard navigation
✓ Focus indicators
✓ Form labels
✓ Link text
✓ Image alt text
```

### Phase 3: Deep Testing (1 hour)
```
✓ Screen reader testing
✓ Heading hierarchy
✓ Color contrast all elements
✓ Text resize testing
✓ Motion/animation testing
```

### Phase 4: Audit & Documentation (1 hour)
```
✓ Generate audit report
✓ Document findings
✓ Create remediation plan
✓ Prioritize fixes
```

**Total Time for Full Compliance Test: 2.5-3 hours per page**

---

## Quick Testing for AI Assistants

When asking Claude Code, Amazon Q, or ChatGPT to check accessibility:

```
"Run accessibility tests on this code:
1. Automated: Check for HTML validity, ARIA usage, semantic markup
2. Manual: Verify keyboard navigation, focus indicators, form labels
3. WCAG: Check against WCAG 2.2 Level AA criteria
4. Report: List issues by severity with fixes"
```

Expected response will include:
- [ ] Automated findings
- [ ] Manual check recommendations
- [ ] WCAG success criteria mapping
- [ ] Code fixes with before/after

---

## Summary: Testing Checklist

```
AUTOMATED TESTS
☐ Lighthouse accessibility score ≥ 80
☐ axe DevTools: 0 critical, 0 serious violations
☐ WAVE: 0 errors, <5 warnings
☐ HTML: Valid at validator.w3.org
☐ Color contrast: ≥ 4.5:1 (all text)

MANUAL TESTS  
☐ Keyboard navigation: Tab through entire page
☐ Focus indicators: Visible and ≥ 3:1 contrast
☐ Form labels: Associated with all inputs
☐ Link text: Descriptive, no "click here"
☐ Alt text: Every image has appropriate alt
☐ Headings: Logical H1→H2→H3 hierarchy
☐ Errors: Clear messages, linked to fields
☐ Resize: Readable at 200% zoom
☐ Color: Not sole indicator of meaning

SCREEN READER TESTS
☐ NVDA/VO: Page readable top to bottom
☐ Landmarks: Header, nav, main, footer identified
☐ Headings: All present, logical structure
☐ Links: Clear when read alone
☐ Forms: Labels announced with inputs
☐ Errors: Error messages announced
☐ Dynamic: Updates announced (aria-live)

✓ All tests pass → Ready for WCAG 2.2 Level AA compliance!
```

---

**Remember:** Manual testing catches what automated tools miss. Always combine automated testing with real user testing for best results!
