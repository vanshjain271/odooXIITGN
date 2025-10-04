# Expense Management System - Design Guidelines

## Design Approach

**Selected System:** Carbon Design System  
**Justification:** Carbon is purpose-built for enterprise, data-heavy applications requiring complex workflows, extensive tables, and multi-level user interactions - perfectly aligned with an expense management system's needs.

**Key Design Principles:**
- Clarity over decoration - prioritize information hierarchy and task completion
- Consistent patterns - reusable components across all role dashboards
- Data-first presentation - optimize for scanning, reading, and decision-making
- Progressive disclosure - reveal complexity only when needed

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 220 90% 56% (Blue - actions, CTAs, interactive elements)
- Background: 0 0% 100% (Pure white - main canvas)
- Surface: 220 14% 96% (Light gray - cards, elevated surfaces)
- Text Primary: 220 13% 18% (Nearly black for body text)
- Text Secondary: 220 9% 46% (Medium gray for labels, metadata)
- Success: 142 76% 36% (Green - approved status)
- Warning: 45 100% 51% (Amber - pending status)
- Danger: 0 84% 60% (Red - rejected status, destructive actions)
- Border: 220 13% 91% (Subtle dividers)

**Dark Mode:**
- Primary: 220 90% 56% (Same blue - maintains brand consistency)
- Background: 220 13% 18% (Deep charcoal)
- Surface: 220 13% 25% (Elevated charcoal)
- Text Primary: 0 0% 98% (Near white)
- Text Secondary: 220 9% 66% (Light gray)
- Success/Warning/Danger: Same hues, adjusted lightness for dark backgrounds
- Border: 220 13% 32% (Subtle dividers on dark)

### B. Typography

**Font Families:**
- Primary: 'IBM Plex Sans' (system font via CDN) - all UI elements
- Monospace: 'IBM Plex Mono' (for numerical data, amounts, IDs)

**Type Scale:**
- Display (Dashboard titles): text-3xl font-semibold
- Headings (Section titles): text-xl font-semibold
- Subheadings (Card titles): text-lg font-medium
- Body (Primary content): text-base font-normal
- Caption (Metadata, labels): text-sm font-normal
- Helper text: text-xs font-normal

### C. Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 6, and 8** consistently
- Micro spacing (related items): gap-2, p-2
- Standard spacing (component padding): p-4, gap-4
- Section spacing (between cards): gap-6, mb-6
- Major sections: py-8, mt-8

**Container Strategy:**
- Full-width app layout with fixed sidebar
- Main content: max-w-7xl mx-auto px-6
- Dashboard cards: Full width within container
- Forms: max-w-2xl for optimal readability

### D. Component Library

**Navigation:**
- Fixed sidebar (240px) with role-based menu items
- Collapsible on mobile (hamburger)
- Active state: Primary color background with white text
- User profile dropdown in top-right header

**Data Display:**
- Tables: Striped rows (subtle Surface color), hover state with slight background lift
- Status badges: Pill-shaped with role-specific colors (Draft: gray, Waiting: amber, Approved: green, Rejected: red)
- Currency display: Monospace font, align-right in tables
- Converted amounts: Show original → converted with subtle arrow

**Forms:**
- Input fields: Border-2 with focus ring in Primary color
- File upload: Drag-drop zone with dashed border, icon-centric
- Select dropdowns: Native styled with Carbon patterns
- Date pickers: Calendar overlay with range selection support
- Validation: Inline error messages in Danger color below fields

**Cards & Containers:**
- Expense cards: Surface background, 1px border, subtle shadow, p-6
- Approval cards: Include avatar, timestamp, converted amount display
- Stat cards (admin dashboard): Icon + number + label, grid layout

**Buttons:**
- Primary: Solid Primary color, white text, px-6 py-2
- Secondary: Border-2 Primary color, Primary text
- Danger: Solid Danger color for reject/delete actions
- Ghost: Text-only for tertiary actions

**OCR Receipt Upload:**
- Prominent drop zone with camera icon
- Preview area showing uploaded receipt
- Auto-extracted fields highlighted with animation
- Manual override option clearly visible

**Approval Workflow UI:**
- Sequential: Vertical stepper with connecting lines, numbered steps
- Percentage: Progress bar showing threshold (e.g., "2 of 3 approvers")
- Specific: Highlighted approver card with distinctive border
- Hybrid: Combined visualization with collapsible rule details

---

## Dashboard-Specific Guidelines

### Employee Dashboard
- Primary action: "Submit Expense" button - top-right, prominent
- Expense list: Table with columns (Date, Description, Amount, Converted Amount, Status, Actions)
- Quick filters: Tabs for All/Draft/Pending/Approved/Rejected
- Recent submissions: First 5 expenses in card format above table

### Manager Dashboard
- Two-column layout: Pending queue (left, 60%) + Summary stats (right, 40%)
- Approval cards: Receipt thumbnail, expense details, approve/reject buttons inline
- Converted amount: Prominently displayed with original amount as secondary
- Comment textarea: Collapsible, appears on reject action

### Admin Dashboard
- Grid layout (3 columns on desktop): Users, Rules, Company Stats
- User management: Table with role badges, inline edit capability
- Approval rule builder: Drag-drop interface for sequential rules, percentage threshold input, specific approver selector with avatar chips
- Company settings: Form-based with country selector triggering currency auto-fill

---

## Interactions & Micro-interactions

- **Minimal animations:** Subtle fade-ins for modals (150ms), smooth state transitions
- **Loading states:** Skeleton screens for tables, spinner for actions
- **Feedback:** Toast notifications (top-right) for success/error - 4s duration
- **Hover states:** Lift effect (shadow increase) on cards, underline on text links

---

## Images

**Hero Section:** Not applicable - this is a utility dashboard application, not a marketing site. All screens are functional dashboards.

**Icons:** Use Carbon Design icons via CDN for consistency (receipt, currency, user, check, close, drag-handle, calendar icons throughout)

**Avatars:** Circular 32px for user indicators in approval flows, 24px in tables

**Receipt Previews:** Thumbnail 80×80px in approval cards, expandable modal for full view

---

## Responsive Behavior

- Desktop (1024px+): Full sidebar, multi-column layouts
- Tablet (768-1023px): Collapsed sidebar (icon-only), 2-column grids become single
- Mobile (<768px): Bottom navigation, stacked cards, horizontal scroll for tables with sticky first column