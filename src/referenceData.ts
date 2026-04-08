export type ComponentEntry = {
  name: string
  explanation: string
  note?: string
  /** Key into the interactive sample registry */
  sampleId: string
  /** Short behavior note shown when you tap “What happens…” */
  interactHint: string
}

export type Category = {
  id: string
  title: string
  blurb: string
  items: ComponentEntry[]
}

export const categories: Category[] = [
  {
    id: 'layout',
    title: 'Layout & structure',
    blurb: 'How pages are framed, spaced, and split into regions.',
    items: [
      {
        name: 'Root layout',
        explanation:
          'Top-level wrapper around routes—sets global chrome, providers, and outlet for child pages.',
        sampleId: 'root-layout',
        interactHint:
          'The shell (nav, theme providers) stays mounted; only the inner “page” region swaps when the route changes.',
      },
      {
        name: 'Container',
        explanation:
          'Max-width wrapper that keeps content readable on large screens (often with horizontal padding).',
        sampleId: 'container',
        interactHint:
          'Content stays centered with a max width so line length stays comfortable on wide monitors.',
      },
      {
        name: 'Section',
        explanation:
          'Semantic block of page content, usually with vertical spacing and sometimes a background.',
        sampleId: 'section',
        interactHint:
          'Each section groups related content and can have its own spacing, background, or anchor id.',
      },
      {
        name: 'Grid',
        explanation:
          'CSS Grid–based layout for rows and columns; ideal for card galleries and dashboards.',
        sampleId: 'grid',
        interactHint:
          'Items snap to a column/row template; resize the window and columns reflow automatically.',
      },
      {
        name: 'Stack',
        explanation:
          'Vertical or horizontal spacing between children with consistent gap (flex column/row pattern).',
        sampleId: 'stack',
        interactHint:
          'Gap is uniform between siblings—no manual margin on every child.',
      },
      {
        name: 'Flex / Flexbox',
        explanation:
          'One-dimensional layout for aligning items, wrapping lines, and distributing space.',
        sampleId: 'flex',
        interactHint:
          'Use flex for a single row or column: alignment, wrapping, and space-between are one-dimensional.',
      },
      {
        name: 'Split pane',
        explanation:
          'Two resizable regions side by side (e.g. list + detail). Often built with panels or split views.',
        sampleId: 'split-pane',
        interactHint:
          'Common pattern: list on the left, detail on the right; a drag handle changes the split ratio.',
      },
      {
        name: 'App shell',
        explanation:
          'Persistent frame (nav + main area) that loads inner views without replacing the whole page.',
        sampleId: 'app-shell',
        interactHint:
          'Header and sidebar stay fixed; only the main pane updates—faster and preserves UI state.',
      },
    ],
  },
  {
    id: 'navigation',
    title: 'Navigation',
    blurb: 'Moving between sections, pages, and views.',
    items: [
      {
        name: 'Header / Navbar',
        explanation:
          'Top bar with logo, primary links, and key actions; often sticky on scroll.',
        sampleId: 'header-navbar',
        interactHint:
          'Primary navigation and global actions stay visible at the top as you scroll.',
      },
      {
        name: 'Footer',
        explanation:
          'Bottom site-wide links, legal, and secondary navigation.',
        sampleId: 'footer',
        interactHint:
          'Secondary links and legal copy repeat on every page for discoverability.',
      },
      {
        name: 'Sidebar',
        explanation:
          'Vertical navigation, common in apps and docs; can collapse to icons on small screens.',
        sampleId: 'sidebar',
        interactHint:
          'Vertical links scale to many items; often collapses to icons on narrow viewports.',
      },
      {
        name: 'Breadcrumbs',
        explanation:
          'Hierarchy trail (Home › Category › Page) so users know where they are.',
        sampleId: 'breadcrumbs',
        interactHint:
          'Tap a segment to jump “up” the hierarchy; the last crumb is the current page.',
      },
      {
        name: 'Tabs',
        explanation:
          'Switch related views in place without full navigation; keeps context.',
        sampleId: 'tabs',
        interactHint:
          'Selecting a tab swaps the panel below without leaving the screen or losing parent context.',
      },
      {
        name: 'Pagination',
        explanation:
          'Numbered or next/prev controls for long lists split across pages.',
        sampleId: 'pagination',
        interactHint:
          'Moves through fixed-size chunks of a long dataset; page numbers or next/prev load the next slice.',
      },
      {
        name: 'Mega menu',
        explanation:
          'Large dropdown with grouped links or promos—common on marketing sites.',
        sampleId: 'mega-menu',
        interactHint:
          'Opens a wide panel with grouped links—more than a simple list—often on hover or click.',
      },
      {
        name: 'Command palette',
        explanation:
          'Keyboard-first overlay (often ⌘K) to jump to actions or pages quickly.',
        note: 'Popular in Notion-style apps',
        sampleId: 'command-palette',
        interactHint:
          'Opens a modal field: type to filter commands or routes instead of clicking through menus.',
      },
    ],
  },
  {
    id: 'forms',
    title: 'Forms & input',
    blurb: 'Collecting and validating user data.',
    items: [
      {
        name: 'Form',
        explanation:
          'Groups fields with submit handling, validation, and accessible labeling.',
        sampleId: 'form',
        interactHint:
          'Submit gathers values, runs validation, and can POST or call an API in one coordinated flow.',
      },
      {
        name: 'Label',
        explanation:
          'Associates text with a control; clicking the label focuses the input.',
        sampleId: 'label',
        interactHint:
          'Clicking the label text moves focus to the linked field—bigger hit target for accessibility.',
      },
      {
        name: 'Text field / Input',
        explanation:
          'Single-line text entry; variants include search, password, and email types.',
        sampleId: 'text-field',
        interactHint:
          'Captures a single line; type="password" masks characters; type="search" may add a clear button.',
      },
      {
        name: 'Textarea',
        explanation: 'Multi-line text for messages, notes, or descriptions.',
        sampleId: 'textarea',
        interactHint:
          'Allows line breaks and longer content than a single-line input.',
      },
      {
        name: 'Select',
        explanation:
          'Native or custom dropdown to pick one option from a list.',
        sampleId: 'select',
        interactHint:
          'Choose one option from a list; native selects differ from custom combobox styling.',
      },
      {
        name: 'Combobox',
        explanation:
          'Searchable select: type to filter options—best for long lists.',
        note: 'e.g. Radix Combobox, Headless UI',
        sampleId: 'combobox',
        interactHint:
          'Typing filters the list—ideal when there are too many options to scroll.',
      },
      {
        name: 'Checkbox',
        explanation: 'Toggle one or many independent options on or off.',
        sampleId: 'checkbox',
        interactHint:
          'Each box is independent; use many for multi-select, one for “agree to terms”.',
      },
      {
        name: 'Radio group',
        explanation:
          'Choose exactly one option from a set; options are mutually exclusive.',
        sampleId: 'radio-group',
        interactHint:
          'Only one radio in the group can be selected at a time.',
      },
      {
        name: 'Switch / Toggle',
        explanation:
          'Binary on/off control, often for settings (similar to checkbox but different affordance).',
        sampleId: 'switch',
        interactHint:
          'Immediate on/off—often used for settings where the change applies right away.',
      },
      {
        name: 'Slider / Range',
        explanation:
          'Pick a numeric value by dragging along a track (volume, price range).',
        sampleId: 'slider',
        interactHint:
          'Drag updates a numeric value continuously—good for ranges and media controls.',
      },
      {
        name: 'Date picker',
        explanation:
          'Calendar UI for choosing a date or range; handles localization.',
        sampleId: 'date-picker',
        interactHint:
          'Picking a day sets a structured date value (with optional range and locale formatting).',
      },
      {
        name: 'File upload',
        explanation:
          'Drag-and-drop or button to attach files, often with progress and previews.',
        sampleId: 'file-upload',
        interactHint:
          'Selects files from disk or drop zone; you can show progress while uploading.',
      },
    ],
  },
  {
    id: 'actions',
    title: 'Actions & menus',
    blurb: 'Triggers, choices, and command surfaces.',
    items: [
      {
        name: 'Button',
        explanation:
          'Primary UI for actions—variants: primary, secondary, ghost, destructive.',
        sampleId: 'button',
        interactHint:
          'Fires an action in the app (submit, save). Different styles signal priority and risk.',
      },
      {
        name: 'Icon button',
        explanation:
          'Compact action with only an icon; needs an accessible name (aria-label).',
        sampleId: 'icon-button',
        interactHint:
          'Same as a button but icon-only—screen readers need a text label via aria-label.',
      },
      {
        name: 'Button group',
        explanation:
          'Related actions visually joined; common for toolbars and editors.',
        sampleId: 'button-group',
        interactHint:
          'Groups related actions with shared edges—often used in toolbars and editors.',
      },
      {
        name: 'Link',
        explanation:
          'Navigation to another URL or in-page anchor; distinct from buttons semantically.',
        sampleId: 'link',
        interactHint:
          'Navigates or scrolls to a URL/anchor; use buttons for actions that change app state without navigation.',
      },
      {
        name: 'Dropdown menu',
        explanation:
          'List of actions or links opened from a trigger; closes on selection or outside click.',
        sampleId: 'dropdown-menu',
        interactHint:
          'Opens a list from a trigger; choosing an item runs an action and usually closes the menu.',
      },
      {
        name: 'Context menu',
        explanation:
          'Right-click (or long-press) menu for contextual actions on an element.',
        sampleId: 'context-menu',
        interactHint:
          'Actions apply to the thing you clicked—open via right-click or long-press on touch.',
      },
    ],
  },
  {
    id: 'data',
    title: 'Data display',
    blurb: 'Showing structured content and status.',
    items: [
      {
        name: 'Card',
        explanation:
          'Bounded container for a unit of content—image, title, meta, and actions.',
        sampleId: 'card',
        interactHint:
          'Groups one item’s summary: media, title, metadata, and optional actions in one tile.',
      },
      {
        name: 'Table / Data grid',
        explanation:
          'Rows and columns for tabular data; grids add sorting, filtering, and virtualization.',
        sampleId: 'table',
        interactHint:
          'Aligns data in columns; grids add sorting, resizing, and huge lists via virtualization.',
      },
      {
        name: 'List',
        explanation:
          'Vertical stack of items; virtual list renders only visible rows for performance.',
        sampleId: 'list',
        interactHint:
          'Renders a sequence of rows; virtual lists recycle DOM nodes for long feeds.',
      },
      {
        name: 'Accordion',
        explanation:
          'Expand/collapse sections to save space while keeping headings visible.',
        sampleId: 'accordion',
        interactHint:
          'Click a header to expand one panel; often only one section open at a time.',
      },
      {
        name: 'Tree',
        explanation:
          'Hierarchical expandable nodes—folders, org charts, nested categories.',
        sampleId: 'tree',
        interactHint:
          'Expand/collapse nodes to reveal children—common for files and nested categories.',
      },
      {
        name: 'Avatar',
        explanation:
          'User or entity image/initials, often in circles with size variants.',
        sampleId: 'avatar',
        interactHint:
          'Represents a person or entity—image or initials in a circular frame.',
      },
      {
        name: 'Badge',
        explanation:
          'Small label for counts or status on an icon or tab (e.g. unread).',
        sampleId: 'badge',
        interactHint:
          'Overlays a count or dot on an icon/tab to signal new activity.',
      },
      {
        name: 'Chip / Tag',
        explanation:
          'Compact removable or selectable label—filters, recipients, topics.',
        sampleId: 'chip',
        interactHint:
          'Compact token—often removable (×) or toggled as a filter pill.',
      },
      {
        name: 'Stat / KPI block',
        explanation:
          'Highlighted number with label and trend—dashboards and landing pages.',
        sampleId: 'stat',
        interactHint:
          'Surfaces one headline metric with context (label, delta, or trend).',
      },
      {
        name: 'Empty state',
        explanation:
          'Placeholder when there is no data yet, with guidance and a call to action.',
        sampleId: 'empty-state',
        interactHint:
          'When there’s nothing to show, explains why and offers a clear next step.',
      },
      {
        name: 'Timeline',
        explanation:
          'Chronological list of events with connectors—activity feeds, shipping steps.',
        sampleId: 'timeline',
        interactHint:
          'Events ordered in time with a vertical line—great for history and progress.',
      },
    ],
  },
  {
    id: 'feedback',
    title: 'Feedback & overlay',
    blurb: 'Attention, progress, and layered UI.',
    items: [
      {
        name: 'Modal / Dialog',
        explanation:
          'Focus-trapped overlay for critical flows; blocks the page behind until dismissed.',
        sampleId: 'modal',
        interactHint:
          'Blocks background interaction until the user confirms or cancels—focus stays inside.',
      },
      {
        name: 'Drawer / Sheet',
        explanation:
          'Panel sliding from an edge; good for filters, carts, or mobile menus.',
        sampleId: 'drawer',
        interactHint:
          'Slides in from an edge over the page—common for filters and mobile nav.',
      },
      {
        name: 'Toast / Snackbar',
        explanation:
          'Brief non-blocking message that auto-dismisses—success, errors, undo.',
        sampleId: 'toast',
        interactHint:
          'Short message appears and fades; doesn’t block the whole page (unlike a modal).',
      },
      {
        name: 'Alert / Callout',
        explanation:
          'Persistent inline message for warnings, tips, or errors within the layout.',
        sampleId: 'alert',
        interactHint:
          'Stays on the page until dismissed—used for important inline notices.',
      },
      {
        name: 'Tooltip',
        explanation:
          'Short hint on hover/focus; keep content minimal for accessibility.',
        sampleId: 'tooltip',
        interactHint:
          'Appears on hover/focus with extra context; keep text short for screen readers.',
      },
      {
        name: 'Popover',
        explanation:
          'Richer floating content than a tooltip—forms, previews, extra actions.',
        sampleId: 'popover',
        interactHint:
          'Like a tooltip but can hold buttons and forms; usually click-triggered.',
      },
      {
        name: 'Progress',
        explanation:
          'Bar or steps showing completion of a task or multi-step flow.',
        sampleId: 'progress',
        interactHint:
          'Shows how far a task has advanced—determinate bar or stepped wizard.',
      },
      {
        name: 'Spinner / Loader',
        explanation:
          'Indeterminate wait state while content or actions are loading.',
        sampleId: 'spinner',
        interactHint:
          'Indicates “working…” when duration is unknown—pair with accessible status text.',
      },
      {
        name: 'Skeleton',
        explanation:
          'Placeholder shapes that mimic layout while real content streams in.',
        sampleId: 'skeleton',
        interactHint:
          'Animated placeholders reduce layout jump when real content replaces them.',
      },
    ],
  },
  {
    id: 'media',
    title: 'Media',
    blurb: 'Images, motion, and galleries.',
    items: [
      {
        name: 'Image',
        explanation:
          'Responsive picture with srcset, lazy loading, and alt text for accessibility.',
        sampleId: 'image',
        interactHint:
          'Serves appropriate resolution and lazy-loads; alt describes meaning for assistive tech.',
      },
      {
        name: 'Carousel / Slider',
        explanation:
          'Swipeable or button-driven sequence of slides—hero banners, testimonials.',
        sampleId: 'carousel',
        interactHint:
          'Cycles through slides; dots or arrows move focus between panels.',
      },
      {
        name: 'Lightbox',
        explanation:
          'Enlarged media overlay, often with zoom and keyboard navigation.',
        sampleId: 'lightbox',
        interactHint:
          'Opens media full-screen or large overlay; dimmed backdrop focuses attention.',
      },
      {
        name: 'Video player',
        explanation:
          'Controls for play, volume, captions, and fullscreen; consider native vs embedded.',
        sampleId: 'video',
        interactHint:
          'Play/pause and timeline control playback; captions and fullscreen are standard.',
      },
    ],
  },
  {
    id: 'react',
    title: 'React-specific patterns',
    blurb: 'Names you will hear in React code reviews and docs.',
    items: [
      {
        name: 'Fragment',
        explanation:
          'Groups children without an extra DOM node (`<>...</>` or `<Fragment>`).',
        sampleId: 'fragment',
        interactHint:
          'Returns multiple siblings without wrapping them in a div—avoids invalid markup.',
      },
      {
        name: 'Portal',
        explanation:
          'Renders children into another part of the DOM—modals, tooltips, toasts.',
        sampleId: 'portal',
        interactHint:
          'Renders UI elsewhere in the DOM (e.g. document.body) while keeping React context.',
      },
      {
        name: 'Suspense',
        explanation:
          'Shows fallback UI while lazy-loaded components or async boundaries resolve.',
        sampleId: 'suspense',
        interactHint:
          'Shows a fallback (spinner) until async content or lazy imports are ready.',
      },
      {
        name: 'Error boundary',
        explanation:
          'Class component (or library) that catches render errors and shows a fallback UI.',
        sampleId: 'error-boundary',
        interactHint:
          'Catches render errors in children and shows a fallback instead of a white screen.',
      },
      {
        name: 'Context provider',
        explanation:
          'Supplies values to the tree without prop drilling—theme, auth, locale.',
        sampleId: 'context-provider',
        interactHint:
          'Descendants read shared values (theme, user) without passing props at every level.',
      },
      {
        name: 'Compound components',
        explanation:
          'Related subcomponents (e.g. Tabs + Tab + Panel) that share implicit state.',
        note: 'Pattern name, not a single tag',
        sampleId: 'compound-components',
        interactHint:
          'Parent and children coordinate through context—flexible API, shared state.',
      },
      {
        name: 'Slot / children pattern',
        explanation:
          'Composable API where parents render `children` or named render props in placeholders.',
        sampleId: 'slot-children',
        interactHint:
          'Parent defines layout; `children` or render props fill the “slots”.',
      },
    ],
  },
]
