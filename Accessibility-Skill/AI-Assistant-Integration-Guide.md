# WCAG 2.2 Accessibility Skill - AI Assistant Integration Guide

## Overview

This WCAG 2.2 Accessibility Skill Package is designed to work seamlessly with:
- **Claude Code** (Anthropic)
- **Amazon Q** (AWS)
- **ChatGPT** (OpenAI)
- **GitHub Copilot** (Microsoft)
- **Any LLM-based coding assistant**

The package provides three complementary documents:
1. **SKILL.md** - Complete WCAG 2.2 reference with code examples
2. **WCAG-2.2-Quick-Reference.md** - One-page checklists and snippets
3. **Testing-Guide-WCAG-2.2.md** - Testing procedures and automation

---

## How AI Assistants Use This Skill

### Trigger Detection

AI assistants recognize accessibility-related requests and consult this skill when you ask:

```
"Make this form accessible to WCAG 2.2 Level AA"
"Fix the accessibility issues in this code"
"Add proper ARIA labels to this component"
"Audit this website for accessibility compliance"
"Create an accessible dropdown menu"
"Implement keyboard navigation"
"Add focus indicators to buttons"
"Generate alt text for these images"
"Make this modal keyboard accessible"
"Check color contrast on this design"
"Test this form with a screen reader"
"Create accessible React components"
```

### How Assistants Process Requests

1. **Parse Request** → Identify accessibility need
2. **Consult Skill** → Look up relevant WCAG criteria
3. **Retrieve Examples** → Find code patterns from SKILL.md
4. **Generate Solution** → Create accessible code
5. **Validate** → Check against criteria from Quick Reference
6. **Provide Testing Steps** → Reference Testing Guide

---

## Usage Examples by AI Assistant

### Example 1: Claude Code

**Your Request:**
```
"Create an accessible React form component with:
- Email and password inputs
- Validation and error messages
- Keyboard navigation support
- WCAG 2.2 Level AA compliance"
```

**Claude Code Process:**
1. Consults SKILL.md → "Forms & Error Prevention" section
2. Finds React form example
3. Checks Quick Reference for checklist items
4. Generates component with:
   - Proper `<label>` elements
   - `aria-describedby` for error messages
   - `aria-invalid` states
   - Focus management
   - Error handling

**Generated Output:**
```typescript
import React, { useState } from 'react'

export function AccessibleForm() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  
  // Form component with all accessibility features
  // (See SKILL.md "Example 2: Accessible Form")
}
```

---

### Example 2: Amazon Q

**Your Request:**
```
"Review this code for accessibility issues and provide a report:

<button onclick="delete()">
  <i class="fa fa-trash"></i>
</button>"
```

**Amazon Q Process:**
1. Identifies accessibility issues
2. Consults Testing Guide → "Common Issues & Fixes"
3. References SKILL.md → "ARIA Usage" section
4. Generates audit report:

```
ACCESSIBILITY AUDIT

Issue #1: Icon Button Without Label
Status: CRITICAL
WCAG Criterion: 4.1.2 Name, Role, Value

Problem:
  Button has no accessible name
  Screen readers announce: "Button" (not helpful)

Solution:
  <button 
    aria-label="Delete item"
    onclick="delete()"
  >
    <i class="fa fa-trash" aria-hidden="true"></i>
  </button>

Verification:
  ✓ NVDA announces: "Delete item, button"
  ✓ Passes 4.1.2 criterion
```

---

### Example 3: ChatGPT/GPT-4

**Your Request:**
```
"Explain how to make a dropdown menu keyboard accessible.
Provide code examples that follow WCAG 2.2 standards."
```

**ChatGPT Process:**
1. Consults SKILL.md → "Keyboard Access" section
2. References Example #3: "Accessible Navigation"
3. Finds keyboard handling patterns
4. Provides comprehensive explanation with:
   - HTML structure
   - Keyboard event handlers
   - ARIA attributes
   - Testing steps

**Generated Explanation:**
```markdown
## Keyboard Accessible Dropdown

A dropdown menu must support:
1. **Tab**: Move to menu button
2. **Enter/Space**: Open menu
3. **Arrow keys**: Navigate options
4. **Escape**: Close menu
5. **Enter**: Select option

### HTML Structure
[Shows semantic HTML with proper ARIA]

### Keyboard Handling
[Shows React component with event handlers]

### Testing
[References Testing Guide procedures]
```

---

## Integrating with Your Project

### Step 1: Add Skill to Your AI Assistant

#### For Claude Code:
1. Save SKILL.md to your project
2. Add to `.claude` or `.ai` config:
```yaml
skills:
  - wcag-2.2-accessibility: ./SKILL.md
```
3. Claude Code will automatically reference it

#### For Amazon Q:
1. Upload SKILL.md to your knowledge base
2. Tag with: `accessibility, wcag-2.2, a11y, frontend`
3. Amazon Q consults it for accessibility queries

#### For ChatGPT/GPT-4:
1. Use **GPT-4 with File Upload** (if available)
2. Attach SKILL.md to conversation
3. Reference in prompts: "Using the WCAG skill..."

---

## Effective Prompts for AI Assistants

### Prompt Template 1: Component Creation
```
"Create an accessible [COMPONENT] that:
1. Follows WCAG 2.2 Level AA standards
2. Works with keyboard navigation
3. Supports screen readers
4. Has clear focus indicators
5. [Specific requirement]

Use the WCAG 2.2 accessibility skill for guidance."
```

**Example:**
```
"Create an accessible modal dialog that:
1. Follows WCAG 2.2 Level AA
2. Traps focus inside modal
3. Announces title to screen readers
4. Closes on Escape key
5. Returns focus to trigger button

Use the WCAG 2.2 accessibility skill."
```

---

### Prompt Template 2: Code Audit
```
"Audit this code for WCAG 2.2 Level AA compliance:

[PASTE CODE]

Check against:
- Keyboard navigation
- Focus indicators
- ARIA attributes
- Color contrast
- Semantic HTML

Provide:
1. Issues found (by severity)
2. Code fixes
3. Test procedures"
```

**Example:**
```
"Audit this React component for accessibility:

export function Header() {
  return (
    <header style={{backgroundColor: '#999'}}>
      <span style={{color: '#CCC'}}>Company Logo</span>
      <nav style={{display: 'flex', gap: '20px'}}>
        <a href="/">Home</a>
        <a href="/about">About</a>
      </nav>
    </header>
  )
}

Check WCAG 2.2 Level AA compliance."
```

---

### Prompt Template 3: Testing & Validation
```
"Create a testing plan for this [COMPONENT]:

[PASTE CODE]

Include:
1. Automated tests (axe DevTools, Lighthouse)
2. Manual keyboard testing steps
3. Screen reader testing checklist
4. WCAG success criteria mapping

Reference the WCAG 2.2 Testing Guide."
```

---

### Prompt Template 4: Learning & Explanation
```
"Explain [ACCESSIBILITY TOPIC] according to WCAG 2.2:

Topic: [e.g., 'Focus management in modal dialogs']

Cover:
1. What it is and why it matters
2. WCAG criterion and level (A/AA/AAA)
3. HTML/CSS/JS implementation
4. Common mistakes
5. Testing procedures"
```

---

## Best Practices for AI-Assisted Accessibility

### ✅ DO:
```
✓ Use specific WCAG criteria numbers in prompts
  "Fix 4.1.2 Name, Role, Value issues"

✓ Reference skill documents by name
  "Per the WCAG-2.2-Quick-Reference checklist..."

✓ Include code context in requests
  "For this React form component..."

✓ Ask for testing procedures
  "Include WCAG 2.2 compliance tests"

✓ Request explanations
  "Why is aria-label needed here?"

✓ Validate the output
  "Check this matches 1.4.3 Contrast criteria"
```

### ❌ DON'T:
```
✗ Vague requests
  "Make this accessible" (too broad)

✗ Rely solely on AI (always test manually)
  AI catches ~70% of issues; humans catch the rest

✗ Skip the Testing Guide
  Automated tools alone find only 40% of issues

✗ Ignore screen reader testing
  Real accessibility requires real user testing

✗ Use this skill in isolation
  Combine with automated tools and manual testing

✗ Assume one fix works everywhere
  Context matters (mobile, screen readers, etc.)
```

---

## Common Use Cases & Recommended Approach

### Use Case 1: Building New Component
```
1. Request: "Create accessible dropdown following WCAG 2.2"
   → AI consults SKILL.md Example 3

2. Review: Check generated code
   → Reference Quick Reference checklist

3. Test: Use steps from Testing Guide
   → Verify with axe DevTools + keyboard test

4. Iterate: Ask AI to fix issues
   → Reference specific WCAG criteria
```

### Use Case 2: Fixing Existing Code
```
1. Paste code
2. Request: "Fix accessibility issues per WCAG 2.2 AA"
3. AI runs audit against skill
4. Review changes
5. Test using Testing Guide procedures
```

### Use Case 3: Learning Accessibility
```
1. Ask: "Explain [topic] per WCAG 2.2 skill"
2. AI explains + provides examples
3. Review SKILL.md original section for depth
4. Test understanding by implementing
5. Refer to Testing Guide for validation
```

### Use Case 4: Compliance Audit
```
1. Upload website/component code
2. Request: "Generate WCAG 2.2 Level AA compliance report"
3. AI uses Testing Guide methodology
4. Review detailed findings
5. Create remediation plan
6. Re-test after fixes
```

---

## Skill Component Reference

### SKILL.md Contents
```
├─ Overview & Context
│  ├─ Why Accessibility Matters
│  └─ WCAG 2.2 Pillars (POUR)
│
├─ Instructions (Main Content)
│  ├─ 1. PERCEIVABLE
│  │  ├─ Text Alternatives
│  │  ├─ Captions & Descriptions
│  │  ├─ Color Contrast
│  │  └─ Resizable Text
│  │
│  ├─ 2. OPERABLE
│  │  ├─ Keyboard Access
│  │  ├─ Keyboard Shortcuts
│  │  ├─ Focus Visible
│  │  └─ Focus Traps
│  │
│  ├─ 3. UNDERSTANDABLE
│  │  ├─ Readability & Language
│  │  ├─ Forms & Error Prevention
│  │  └─ Consistent Navigation
│  │
│  └─ 4. ROBUST
│     ├─ Valid HTML & Semantic Markup
│     ├─ ARIA (Accessible Rich Internet Applications)
│     └─ Screen Reader Testing
│
├─ Examples (4 Complete Examples)
│  ├─ Accessible Card Component (React + Tailwind)
│  ├─ Accessible Form (React with Validation)
│  ├─ Accessible Navigation (React with Keyboard Support)
│  └─ Accessible Data Table (React)
│
└─ Resources & Checklists
```

### Quick Reference Contents
```
├─ Perceivable Checklist
│  ├─ Images & Icons (alt text)
│  ├─ Video & Audio (captions)
│  ├─ Color & Contrast (ratios)
│  └─ Resizable & Responsive
│
├─ Operable Checklist
│  ├─ Keyboard Access (Tab order)
│  ├─ Focus Visible (indicators)
│  ├─ No Keyboard Traps
│  ├─ Skip Links
│
├─ Understandable Checklist
│  ├─ Page Language
│  ├─ Headings & Structure
│  ├─ Form Labels
│  ├─ Link Text
│  └─ Error Prevention
│
├─ Robust Checklist
│  ├─ Valid HTML
│  ├─ Semantic HTML
│  └─ ARIA Usage
│
├─ WCAG 2.2 Criteria (50 items for Level AA)
├─ Common Issues & Fixes
└─ Resources & Tools
```

### Testing Guide Contents
```
├─ Testing Strategy (3 layers)
│  ├─ Automated (5-10 min)
│  ├─ Manual (30-45 min)
│  └─ User Testing (1-2 hours)
│
├─ Layer 1: Automated Tools
│  ├─ Chrome Lighthouse
│  ├─ axe DevTools
│  ├─ WAVE Extension
│  └─ WebAIM Tools
│
├─ Layer 2: Manual Testing
│  ├─ Keyboard Navigation
│  ├─ Focus Indicators
│  ├─ Color Contrast
│  ├─ Forms
│  ├─ Headings
│  ├─ Links
│  ├─ Images
│  ├─ Color as Sole Indicator
│  ├─ Text Resize
│  └─ Motion/Animation
│
├─ Layer 3: Screen Reader Testing
│  ├─ NVDA (Windows)
│  ├─ VoiceOver (Mac/iOS)
│  └─ TalkBack (Android)
│
└─ Audit Report Templates & Common Fixes
```

---

## Integration Checklist

### Before Using This Skill
```
☐ Download all 3 files (SKILL.md, Quick Reference, Testing Guide)
☐ Store in accessible location (project folder or knowledge base)
☐ Review SKILL.md overview section
☐ Bookmark Quick Reference for quick lookups
☐ Keep Testing Guide handy for validation
```

### When Using with AI Assistants
```
☐ Reference skill in your prompts
☐ Provide specific code context
☐ Ask for WCAG criterion references
☐ Request testing procedures
☐ Validate output with Quick Reference
☐ Test using Testing Guide steps
```

### Post-Implementation
```
☐ Run automated tests (axe, Lighthouse)
☐ Perform manual keyboard testing
☐ Test with screen reader (if significant component)
☐ Document accessibility decisions
☐ Add to future component requirements
```

---

## Prompt Examples by Framework

### React + TypeScript
```
"Create an accessible React component using WCAG 2.2 skill:
- TypeScript types for props
- Full accessibility attributes
- Keyboard event handling
- Screen reader support
- Tailwind CSS styling

Component: [Name]"
```

### Angular
```
"Build an accessible Angular component per WCAG 2.2:
- Proper HTML semantics
- Angular accessibility features
- Keyboard support
- ARIA handling
- ngIf accessible hiding

Component: [Name]"
```

### Vue.js
```
"Create an accessible Vue 3 component following WCAG 2.2:
- Composition API
- Proper ARIA directives
- Keyboard events
- Focus management
- TypeScript support

Component: [Name]"
```

### Plain JavaScript/HTML
```
"Build an accessible HTML/CSS/JS component using WCAG 2.2:
- Semantic HTML5
- Vanilla JavaScript
- CSS accessibility features
- Focus management
- Screen reader compatible

Component: [Name]"
```

---

## Success Metrics

### Component-Level
```
✓ Passes axe DevTools (0 violations)
✓ Lighthouse accessibility: 95+/100
✓ Keyboard navigable (no traps)
✓ Focus visible at all times
✓ Screen reader announces correctly
```

### Project-Level
```
✓ WCAG 2.2 Level AA compliance
✓ <50 automated accessibility violations
✓ <10 manual testing issues
✓ All critical fixes resolved
✓ Documented accessibility decisions
```

### Team-Level
```
✓ Team understands WCAG principles
✓ Components built accessible by default
✓ Review process includes accessibility
✓ Testing includes screen reader validation
✓ Documentation reflects accessibility decisions
```

---

## Troubleshooting

### "AI says my code is accessible but axe DevTools finds issues"
```
This is normal. AI catches ~70%, tools catch ~40%.
Combine approaches:
1. Use AI for code generation
2. Run automated tools for validation
3. Do manual testing for edge cases
4. Test with screen readers for final validation
```

### "I don't know what to ask the AI"
```
Use the prompts in this guide as templates.
Modify them for your specific component:
- Replace [COMPONENT] with your component name
- Add specific requirements
- Reference relevant WCAG criteria from Quick Reference
```

### "The AI-generated code doesn't match my style"
```
Ask for adjustments:
"Refactor to use [your framework/library]:
- Use [CSS approach]
- Follow [naming convention]
- Style with [CSS solution]
But keep all accessibility features"
```

### "Testing shows issues the AI didn't mention"
```
This means:
1. Screen reader testing needed (beyond automated checks)
2. Real user context required
3. Specific implementation details matter
4. Always combine AI + automated tools + manual testing
```

---

## Quick Start: 5-Minute Setup

```
Step 1: Save Files (2 min)
  - SKILL.md
  - WCAG-2.2-Quick-Reference.md
  - Testing-Guide-WCAG-2.2.md

Step 2: Bookmark Resources (1 min)
  - WebAIM Contrast Checker
  - axe DevTools extension
  - W3C Validator

Step 3: Test with AI (2 min)
  "Create an accessible button following WCAG 2.2"
  
✓ Ready to build accessible components!
```

---

## Summary

**This WCAG 2.2 Skill Package enables:**

1. ✅ **Faster Development** - AI generates accessible code in minutes
2. ✅ **Better Learning** - Understand WCAG principles through examples
3. ✅ **Quality Assurance** - Built-in testing procedures
4. ✅ **Compliance** - WCAG 2.2 Level AA standard from the start
5. ✅ **Consistency** - Same patterns across projects

**Combined with:**
- Automated tools (axe, Lighthouse)
- Manual testing (keyboard, focus)
- Screen reader validation (NVDA, VoiceOver)
- Expert knowledge (this skill)

**You get:** Professional-grade accessible web applications.

---

## Next Steps

1. **Now:** Review SKILL.md overview
2. **Today:** Bookmark WCAG-2.2-Quick-Reference.md
3. **This Week:** Try first prompt with AI assistant
4. **This Month:** Build 2-3 accessible components
5. **Ongoing:** Test with automated tools + screen readers

**Your goal:** Make accessibility automatic in your development process. This skill is your guide! 🎯

---

For questions or updates, reference:
- **WCAG 2.2 Spec:** https://www.w3.org/WAI/WCAG22/quickref/
- **MDN Accessibility:** https://developer.mozilla.org/en-US/docs/Web/Accessibility
- **WebAIM:** https://webaim.org/

Happy building! 🚀
