import {
  Component,
  createContext,
  type FC,
  type ReactNode,
  Suspense,
  lazy,
  useContext,
  useEffect,
  useId,
  useState,
} from 'react'
import { createPortal } from 'react-dom'

const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

/* —— layout —— */
const RootLayoutDemo: FC = () => (
  <div className="d-shell">
    <div className="d-shell-h">Providers · global nav</div>
    <div className="d-shell-m">
      <div className="d-shell-c" style={{ fontSize: '0.6rem' }}>
        &lt;Outlet /&gt; — page swaps here
      </div>
    </div>
  </div>
)

const ContainerDemo: FC = () => (
  <div style={{ width: '100%', background: 'rgba(48,150,255,0.08)', padding: '0.5rem', borderRadius: 8 }}>
    <div style={{ maxWidth: 140, margin: '0 auto', background: '#fff', padding: '0.35rem', borderRadius: 6, fontSize: '0.65rem', fontFamily: 'var(--font-body)' }}>
      Centered max-width column
    </div>
  </div>
)

const SectionDemo: FC = () => (
  <div>
    <div style={{ padding: '0.4rem', background: '#fff', borderRadius: 8, marginBottom: 6, fontSize: '0.65rem' }}>
      Section A
    </div>
    <div style={{ padding: '0.4rem', background: 'rgba(48,150,255,0.08)', borderRadius: 8, fontSize: '0.65rem' }}>
      Section B
    </div>
  </div>
)

const GridDemo: FC = () => (
  <div className="d-grid-mini">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="d-cell" />
    ))}
  </div>
)

const StackDemo: FC = () => (
  <div className="d-stack-mini">
    <div className="bar" style={{ width: '90%' }} />
    <div className="bar" style={{ width: '70%' }} />
    <div className="bar" style={{ width: '80%' }} />
  </div>
)

const FlexDemo: FC = () => (
  <div className="d-flex-mini">
    <div className="pill" />
    <div className="pill" />
    <div className="pill" />
  </div>
)

const SplitPaneDemo: FC = () => (
  <div className="d-split">
    <div className="a">List</div>
    <div className="b">Detail</div>
  </div>
)

const AppShellDemo: FC = () => (
  <div className="d-shell">
    <div className="d-shell-h">App chrome</div>
    <div className="d-shell-m">
      <div className="d-shell-s">Nav</div>
      <div className="d-shell-c">Main content</div>
    </div>
  </div>
)

/* —— navigation —— */
const HeaderNavbarDemo: FC = () => (
  <div className="d-mini-nav">
    <span>Logo</span>
    <div className="d-row">
      <button type="button" className="d-btn d-btn--ghost" style={{ fontSize: '0.65rem', padding: '0.2rem 0.4rem' }}>
        Rates
      </button>
      <button type="button" className="d-btn d-btn--primary" style={{ fontSize: '0.65rem', padding: '0.2rem 0.4rem' }}>
        Open account
      </button>
    </div>
  </div>
)

const FooterDemo: FC = () => (
  <div className="d-footer-mini">
    <button type="button">Contact</button>
    <button type="button">Privacy</button>
    <button type="button">Terms</button>
    <span>© demo</span>
  </div>
)

const SidebarDemo: FC = () => (
  <div className="d-sidebar-icons">
    <button type="button">Dashboard</button>
    <button type="button">Accounts</button>
    <button type="button">Settings</button>
  </div>
)

const BreadcrumbsDemo: FC = () => {
  const [step, setStep] = useState(2)
  const crumbs = ['Home', 'Savings', 'Fixed rate']
  return (
    <nav className="d-breadcrumb" aria-label="Breadcrumb">
      {crumbs.map((c, i) => (
        <span key={c} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
          {i > 0 ? <span className="d-sep">›</span> : null}
          <button
            type="button"
            aria-current={i === step ? 'page' : undefined}
            onClick={() => setStep(i)}
          >
            {c}
          </button>
        </span>
      ))}
    </nav>
  )
}

const TabsDemo: FC = () => {
  const [tab, setTab] = useState(0)
  const labels = ['Overview', 'Rates', 'FAQ']
  return (
    <div>
      <div className="d-tablist" role="tablist">
        {labels.map((l, i) => (
          <button key={l} type="button" role="tab" aria-selected={tab === i} onClick={() => setTab(i)}>
            {l}
          </button>
        ))}
      </div>
      <div style={{ marginTop: 8, fontSize: '0.65rem', fontFamily: 'var(--font-body)', color: 'var(--raisin-muted)' }}>
        Panel: {labels[tab]}
      </div>
    </div>
  )
}

const PaginationDemo: FC = () => {
  const [page, setPage] = useState(1)
  const max = 5
  return (
    <div className="d-pager">
      <button type="button" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
        Prev
      </button>
      <span>
        Page {page} / {max}
      </span>
      <button type="button" disabled={page >= max} onClick={() => setPage((p) => Math.min(max, p + 1))}>
        Next
      </button>
    </div>
  )
}

const MegaMenuDemo: FC = () => {
  const [open, setOpen] = useState(false)
  return (
    <div className="d-mega">
      <button type="button" className="d-mega-trigger" onClick={() => setOpen((o) => !o)}>
        Products {open ? '▴' : '▾'}
      </button>
      {open ? (
        <div className="d-mega-panel">
          <span>Savings</span>
          <span>Bonds</span>
          <span>ISA</span>
          <span>Notice</span>
        </div>
      ) : null}
    </div>
  )
}

const CommandPaletteDemo: FC = () => {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <div className="d-cmd" onClick={() => setOpen(true)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setOpen(true)} style={{ cursor: 'pointer' }}>
        <span>Search commands…</span>
        <kbd>⌘</kbd>
        <kbd>K</kbd>
      </div>
      {open ? (
        <div style={{ marginTop: 8, padding: '0.35rem', background: '#fff', border: '1px solid var(--raisin-border)', borderRadius: 8, fontSize: '0.65rem' }}>
          <div>Open account</div>
          <div>Go to savings</div>
          <button type="button" className="text-link" style={{ marginTop: 4 }} onClick={() => setOpen(false)}>
            close
          </button>
        </div>
      ) : null}
    </div>
  )
}

/* —— forms —— */
const FormDemo: FC = () => {
  const [sent, setSent] = useState(false)
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <input className="d-input" name="email" placeholder="Email" aria-label="Email" style={{ marginBottom: 6 }} />
      <button type="submit" className="d-btn d-btn--primary" style={{ width: '100%' }}>
        Submit
      </button>
      {sent ? <p style={{ fontSize: '0.65rem', margin: '0.35rem 0 0' }}>Validated &amp; submitted (demo)</p> : null}
    </form>
  )
}

const LabelDemo: FC = () => {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} style={{ fontSize: '0.7rem', fontFamily: 'var(--font-ui)', display: 'block', marginBottom: 4 }}>
        Account name
      </label>
      <input id={id} className="d-input" placeholder="Tap label to focus" />
    </div>
  )
}

const TextFieldDemo: FC = () => (
  <input className="d-input" type="search" placeholder="Search rates…" aria-label="Search" />
)

const TextareaDemo: FC = () => <textarea className="d-textarea" placeholder="Your message…" aria-label="Message" />

const SelectDemo: FC = () => (
  <select className="d-select" aria-label="Term" defaultValue="1y">
    <option value="6m">6 months</option>
    <option value="1y">1 year</option>
    <option value="3y">3 years</option>
  </select>
)

const ComboboxDemo: FC = () => {
  const opts = ['Easy access', 'Notice 90d', 'Fixed 1y', 'Fixed 3y']
  const [q, setQ] = useState('')
  const filtered = opts.filter((o) => o.toLowerCase().includes(q.toLowerCase()))
  return (
    <div>
      <input className="d-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type to filter…" aria-label="Filter accounts" />
      <ul style={{ margin: '6px 0 0', padding: 0, listStyle: 'none', fontSize: '0.65rem', maxHeight: 72, overflow: 'auto' }}>
        {filtered.map((o) => (
          <li key={o} style={{ padding: '0.2rem 0' }}>
            {o}
          </li>
        ))}
      </ul>
    </div>
  )
}

const CheckboxDemo: FC = () => {
  const [a, setA] = useState(false)
  const [b, setB] = useState(true)
  return (
    <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-body)' }}>
      <label style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 6 }}>
        <input type="checkbox" checked={a} onChange={(e) => setA(e.target.checked)} />
        Marketing opt-in
      </label>
      <label style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <input type="checkbox" checked={b} onChange={(e) => setB(e.target.checked)} />
        Accept terms
      </label>
    </div>
  )
}

const RadioGroupDemo: FC = () => {
  const [v, setV] = useState('a')
  return (
    <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-body)' }}>
      {['Personal', 'Business'].map((label, i) => {
        const val = i === 0 ? 'a' : 'b'
        return (
          <label key={label} style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4 }}>
            <input type="radio" name="t" checked={v === val} onChange={() => setV(val)} />
            {label}
          </label>
        )
      })}
    </div>
  )
}

const SwitchDemo: FC = () => {
  const [on, setOn] = useState(false)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.7rem', fontFamily: 'var(--font-ui)' }}>
      <span>Alerts</span>
      <button type="button" className={`d-switch ${on ? 'on' : ''}`} onClick={() => setOn((o) => !o)} aria-pressed={on} />
    </div>
  )
}

const SliderDemo: FC = () => {
  const [v, setV] = useState(40)
  return (
    <div>
      <input className="d-range" type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Amount" />
      <div style={{ fontSize: '0.65rem', marginTop: 4 }}>{v}%</div>
    </div>
  )
}

const DatePickerDemo: FC = () => {
  const [d, setD] = useState<number | null>(12)
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const cells = Array.from({ length: 14 }, (_, i) => i + 8)
  return (
    <div>
      <div className="d-cal">
        {days.map((x, i) => (
          <span key={`dow-${i}`} style={{ opacity: 0.5 }}>
            {x}
          </span>
        ))}
        {cells.map((n) => (
          <button key={n} type="button" className={d === n ? 'picked' : ''} onClick={() => setD(n)}>
            {n}
          </button>
        ))}
      </div>
    </div>
  )
}

const FileUploadDemo: FC = () => {
  const [name, setName] = useState<string | null>(null)
  return (
    <div
      className="d-dropzone"
      onClick={() => setName('statement.pdf')}
      onKeyDown={(e) => e.key === 'Enter' && setName('statement.pdf')}
      role="button"
      tabIndex={0}
    >
      {name ? <>Selected: {name}</> : <>Click to pick a file (demo)</>}
    </div>
  )
}

/* —— actions —— */
const ButtonDemo: FC = () => (
  <div className="d-row">
    <button type="button" className="d-btn d-btn--primary">
      Primary
    </button>
    <button type="button" className="d-btn d-btn--outline">
      Outline
    </button>
    <button type="button" className="d-btn d-btn--ghost">
      Ghost
    </button>
    <button type="button" className="d-btn d-btn--danger">
      Delete
    </button>
  </div>
)

const IconButtonDemo: FC = () => (
  <button type="button" className="d-icon-btn" aria-label="Close dialog">
    ✕
  </button>
)

const ButtonGroupDemo: FC = () => (
  <div className="d-row" style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid var(--raisin-border)' }}>
    <button type="button" className="d-btn d-btn--ghost" style={{ borderRadius: 0, borderRight: '1px solid var(--raisin-border)' }}>
      Bold
    </button>
    <button type="button" className="d-btn d-btn--ghost" style={{ borderRadius: 0, borderRight: '1px solid var(--raisin-border)' }}>
      Italic
    </button>
    <button type="button" className="d-btn d-btn--ghost" style={{ borderRadius: 0 }}>
      Link
    </button>
  </div>
)

const LinkDemo: FC = () => (
  <p style={{ fontSize: '0.75rem', margin: 0, fontFamily: 'var(--font-body)' }}>
    Read our{' '}
    <a href="#layout" onClick={(e) => e.preventDefault()} style={{ color: 'var(--raisin-blue-deep)' }}>
      savings guide
    </a>{' '}
    (in-page or URL navigation).
  </p>
)

const DropdownMenuDemo: FC = () => {
  const [open, setOpen] = useState(false)
  return (
    <div className="d-dd">
      <button type="button" className="d-btn d-btn--outline" onClick={() => setOpen((o) => !o)}>
        Actions ▾
      </button>
      {open ? (
        <div className="d-dd-menu">
          <button type="button" onClick={() => setOpen(false)}>
            Edit
          </button>
          <button type="button" onClick={() => setOpen(false)}>
            Duplicate
          </button>
        </div>
      ) : null}
    </div>
  )
}

const ContextMenuDemo: FC = () => {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <div
        onContextMenu={(e) => {
          e.preventDefault()
          setOpen(true)
        }}
        style={{
          padding: '0.5rem',
          background: 'rgba(48,150,255,0.08)',
          borderRadius: 8,
          fontSize: '0.65rem',
          cursor: 'context-menu',
        }}
      >
        Right-click here
      </div>
      {open ? (
        <div className="d-dd-menu" style={{ position: 'relative', marginTop: 6 }}>
          <button type="button" onClick={() => setOpen(false)}>
            Copy
          </button>
          <button type="button" onClick={() => setOpen(false)}>
            Paste
          </button>
        </div>
      ) : null}
    </div>
  )
}

/* —— data —— */
const CardDemo: FC = () => (
  <div className="d-card-mini">
    <div className="ph" />
    <div className="bd">
      <strong>Fixed 1 year</strong>
      <div style={{ color: 'var(--raisin-muted)' }}>4.60% AER</div>
    </div>
  </div>
)

const TableDemo: FC = () => (
  <table className="d-table-mini">
    <thead>
      <tr>
        <th>Bank</th>
        <th>Rate</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Demo Bank</td>
        <td>4.5%</td>
      </tr>
      <tr>
        <td>Sample BS</td>
        <td>4.2%</td>
      </tr>
    </tbody>
  </table>
)

const ListDemo: FC = () => (
  <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.7rem', fontFamily: 'var(--font-body)' }}>
    <li>Easy access</li>
    <li>Notice 35d</li>
    <li>Fixed 2y</li>
  </ul>
)

const AccordionDemo: FC = () => {
  const [open, setOpen] = useState(0)
  return (
    <div className="d-acc">
      {['Who is FSCS?', 'How do I withdraw?'].map((title, i) => (
        <div key={title}>
          <button type="button" onClick={() => setOpen(i)}>
            {open === i ? '▾' : '▸'} {title}
          </button>
          {open === i ? <div className="panel">Answer text would appear here.</div> : null}
        </div>
      ))}
    </div>
  )
}

const TreeDemo: FC = () => {
  const [exp, setExp] = useState(true)
  return (
    <div className="d-tree">
      <button type="button" onClick={() => setExp((e) => !e)}>
        {exp ? '▾' : '▸'} Savings
      </button>
      {exp ? (
        <div style={{ paddingLeft: 14 }}>
          <div>Easy access</div>
          <div>Fixed bonds</div>
        </div>
      ) : null}
    </div>
  )
}

const AvatarDemo: FC = () => (
  <div className="d-row" style={{ alignItems: 'center' }}>
    <div className="d-avatar">KR</div>
    <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-ui)' }}>Kim R.</span>
  </div>
)

const BadgeDemo: FC = () => (
  <div style={{ position: 'relative', display: 'inline-block' }}>
    <span style={{ fontSize: '1.25rem' }}>✉️</span>
    <span
      style={{
        position: 'absolute',
        top: -4,
        right: -6,
        background: '#c62828',
        color: '#fff',
        fontSize: '0.55rem',
        minWidth: 14,
        height: 14,
        borderRadius: 999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-ui)',
      }}
    >
      3
    </span>
  </div>
)

const ChipDemo: FC = () => {
  const [tags, setTags] = useState(['ISA', 'GBP'])
  return (
    <div className="d-row">
      {tags.map((t) => (
        <span key={t} className="d-chip">
          {t}
          <button type="button" aria-label={`Remove ${t}`} onClick={() => setTags(tags.filter((x) => x !== t))}>
            ×
          </button>
        </span>
      ))}
    </div>
  )
}

const StatDemo: FC = () => (
  <div className="d-stat">
    <strong>£12,450</strong>
    <span>Total savings · +2.1% vs last year</span>
  </div>
)

const EmptyStateDemo: FC = () => (
  <div className="d-empty">
    <div style={{ fontSize: '1.25rem', marginBottom: 4 }}>📭</div>
    No accounts yet
    <div>
      <button type="button" className="d-btn d-btn--primary" style={{ marginTop: 8 }}>
        Open your first account
      </button>
    </div>
  </div>
)

const TimelineDemo: FC = () => (
  <ul className="d-timeline">
    <li>Application sent</li>
    <li>Bank reviewed</li>
    <li>Account opened</li>
  </ul>
)

/* —— feedback —— */
const ModalDemo: FC = () => {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button type="button" className="d-btn d-btn--primary" onClick={() => setOpen(true)}>
        Open dialog
      </button>
      {open ? (
        <div className="d-modal-back" role="presentation">
          <div className="d-modal-box" role="dialog" aria-modal="true">
            <strong>Confirm transfer</strong>
            <p style={{ margin: '0.35rem 0' }}>This action cannot be undone.</p>
            <button type="button" className="d-btn d-btn--primary" onClick={() => setOpen(false)}>
              OK
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

const DrawerDemo: FC = () => {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ minHeight: 100, position: 'relative' }}>
      <button type="button" className="d-btn d-btn--outline" onClick={() => setOpen(true)}>
        Filters
      </button>
      {open ? (
        <>
          <div
            className="d-modal-back"
            style={{ background: 'rgba(2,25,61,0.15)', zIndex: 5 }}
            onClick={() => setOpen(false)}
            role="presentation"
          />
          <div className="d-drawer">
            <strong>Filters</strong>
            <p style={{ fontSize: '0.65rem' }}>Drawer content…</p>
            <button type="button" className="d-btn d-btn--primary" style={{ marginTop: 8 }} onClick={() => setOpen(false)}>
              Apply
            </button>
          </div>
        </>
      ) : null}
    </div>
  )
}

const ToastDemo: FC = () => {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (!show) return
    const t = setTimeout(() => setShow(false), 2200)
    return () => clearTimeout(t)
  }, [show])
  return (
    <div style={{ position: 'relative', minHeight: 72 }}>
      <button type="button" className="d-btn d-btn--outline" onClick={() => setShow(true)}>
        Save
      </button>
      {show ? <div className="d-toast">Saved</div> : null}
    </div>
  )
}

const AlertDemo: FC = () => (
  <div className="d-alert">Rates may change. FSCS limits apply.</div>
)

const TooltipDemo: FC = () => {
  const [hover, setHover] = useState(false)
  return (
    <div className="d-tip-host">
      <button type="button" className="d-btn d-btn--ghost" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
        Net AER
      </button>
      {hover ? <div className="d-tooltip">Interest after tax</div> : null}
    </div>
  )
}

const PopoverDemo: FC = () => {
  const [open, setOpen] = useState(false)
  return (
    <div className="d-tip-host" style={{ position: 'relative' }}>
      <button type="button" className="d-btn d-btn--outline" onClick={() => setOpen((o) => !o)}>
        Details
      </button>
      {open ? (
        <div className="d-pop">
          <label style={{ display: 'block', marginBottom: 4 }}>Amount</label>
          <input className="d-input" style={{ marginBottom: 6 }} />
          <button type="button" className="d-btn d-btn--primary" style={{ width: '100%' }} onClick={() => setOpen(false)}>
            Apply
          </button>
        </div>
      ) : null}
    </div>
  )
}

const ProgressDemo: FC = () => {
  const [pct, setPct] = useState(35)
  return (
    <div>
      <div className="d-progress">
        <i style={{ width: `${pct}%` }} />
      </div>
      <button type="button" className="d-btn d-btn--ghost" style={{ marginTop: 6, fontSize: '0.65rem' }} onClick={() => setPct((p) => (p >= 100 ? 20 : p + 20))}>
        Advance step
      </button>
    </div>
  )
}

const SpinnerDemo: FC = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <div className="d-spinner" role="status" aria-label="Loading" />
    <span style={{ fontSize: '0.65rem', color: 'var(--raisin-muted)' }}>Loading rates…</span>
  </div>
)

const SkeletonDemo: FC = () => (
  <div>
    <div className="d-skel" style={{ height: 12, width: '70%', marginBottom: 8 }} />
    <div className="d-skel" style={{ height: 12, width: '50%' }} />
  </div>
)

/* —— media —— */
const ImageDemo: FC = () => (
  <div>
    <div className="d-img-ph" role="img" aria-label="Placeholder landscape" />
    <div style={{ fontSize: '0.6rem', marginTop: 4, color: 'var(--raisin-muted)' }}>alt + responsive srcset in real use</div>
  </div>
)

const CarouselDemo: FC = () => {
  const [i, setI] = useState(0)
  const slides = ['Slide A', 'Slide B', 'Slide C']
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % slides.length), 2400)
    return () => clearInterval(id)
  }, [slides.length])
  return (
    <div className="d-carousel">
      {slides[i]}
      <div className="dots">
        {slides.map((_, j) => (
          <button key={j} type="button" className={j === i ? 'on' : ''} onClick={() => setI(j)} aria-label={`Go to ${j + 1}`} />
        ))}
      </div>
    </div>
  )
}

const LightboxDemo: FC = () => {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button type="button" onClick={() => setOpen(true)} style={{ border: 'none', padding: 0, background: 'none', cursor: 'pointer' }}>
        <div className="d-img-ph" style={{ height: 40 }} />
      </button>
      {open ? (
        <div className="d-modal-back" onClick={() => setOpen(false)} role="presentation">
          <div className="d-modal-box" style={{ maxWidth: '90%' }} onClick={(e) => e.stopPropagation()} role="dialog">
            <div className="d-img-ph" style={{ height: 80 }} />
            <button type="button" className="d-btn d-btn--ghost" style={{ marginTop: 8 }} onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

const VideoDemo: FC = () => {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="d-video">
      <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying((p) => !p)}>
        {playing ? '❚❚' : '▶'}
      </button>
    </div>
  )
}

/* —— React patterns —— */
const FragmentDemo: FC = () => (
  <div className="d-frag-vis">
    <div className="box">A</div>
    <div className="box">B</div>
    <span style={{ color: 'var(--raisin-muted)', fontSize: '0.6rem' }}>&lt;Fragment&gt; — no extra wrapper</span>
  </div>
)

const PortalDemo: FC = () => {
  const [on, setOn] = useState(false)
  const [slot, setSlot] = useState<HTMLDivElement | null>(null)
  return (
    <div>
      <button type="button" className="d-btn d-btn--outline" onClick={() => setOn((o) => !o)}>
        Render into slot
      </button>
      <div ref={setSlot} className="d-portal-target" style={{ marginTop: 8 }}>
        {!on && 'Empty slot'}
      </div>
      {on && slot
        ? createPortal(
            <span style={{ color: 'var(--raisin-blue-deep)', fontWeight: 600 }}>Portaled content</span>,
            slot,
          )
        : null}
    </div>
  )
}

const LazyLoaded = lazy(async () => {
  await delay(700)
  return { default: () => <span style={{ fontSize: '0.7rem' }}>Content ready</span> }
})

const SuspenseDemo: FC = () => {
  const [show, setShow] = useState(false)
  return (
    <div className="d-suspense">
      <button type="button" className="d-btn d-btn--primary" onClick={() => setShow(true)}>
        Lazy load
      </button>
      {show ? (
        <Suspense fallback={<div className="d-spinner" style={{ marginTop: 8 }} />}>
          <LazyLoaded />
        </Suspense>
      ) : null}
    </div>
  )
}

class ErrorTrigger extends Component<{ blow: boolean }> {
  render(): ReactNode {
    if (this.props.blow) throw new Error('demo')
    return null
  }
}

class ErrorBoundaryDemo extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false }

  static getDerivedStateFromError() {
    return { bad: true }
  }

  render() {
    if (this.state.bad) {
      return <div className="d-fallback">Fallback UI · error caught</div>
    }
    return this.props.children
  }
}

const ErrorBoundarySample: FC = () => {
  const [crash, setCrash] = useState(false)
  return (
    <ErrorBoundaryDemo>
      <button type="button" className="d-btn d-btn--danger" onClick={() => setCrash(true)}>
        Trigger error
      </button>
      <ErrorTrigger blow={crash} />
    </ErrorBoundaryDemo>
  )
}

const ThemeCtx = createContext<'light' | 'dark'>('light')

const ContextProviderDemo: FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  return (
    <ThemeCtx.Provider value={theme}>
      <div className="d-ctx-row">
        <button type="button" className="d-btn d-btn--outline" onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
          Toggle theme
        </button>
        <ThemeBadge />
      </div>
    </ThemeCtx.Provider>
  )
}

const ThemeBadge: FC = () => {
  const t = useContext(ThemeCtx)
  return (
    <span
      className="d-ctx-badge"
      style={{
        background: t === 'dark' ? '#02193d' : '#fff',
        color: t === 'dark' ? '#fff' : '#02193d',
        border: '1px solid var(--raisin-border)',
      }}
    >
      {t}
    </span>
  )
}

const CompoundDemo: FC = () => {
  const [tab, setTab] = useState(0)
  return (
    <div className="d-compound">
      <div className="d-tablist" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 0} onClick={() => setTab(0)}>
          Tab
        </button>
        <button type="button" role="tab" aria-selected={tab === 1} onClick={() => setTab(1)}>
          Panel
        </button>
      </div>
      <div style={{ padding: '0.45rem', fontSize: '0.65rem', background: '#fff' }}>Shared state: panel {tab}</div>
    </div>
  )
}

const SlotChildrenDemo: FC = () => (
  <div className="d-slot">
    <strong>Card layout</strong>
    <div style={{ marginTop: 6, padding: 8, background: '#fff', borderRadius: 6, border: '1px dashed var(--raisin-border)' }}>children slot</div>
  </div>
)

export const SAMPLE_REGISTRY: Record<string, FC> = {
  'root-layout': RootLayoutDemo,
  container: ContainerDemo,
  section: SectionDemo,
  grid: GridDemo,
  stack: StackDemo,
  flex: FlexDemo,
  'split-pane': SplitPaneDemo,
  'app-shell': AppShellDemo,
  'header-navbar': HeaderNavbarDemo,
  footer: FooterDemo,
  sidebar: SidebarDemo,
  breadcrumbs: BreadcrumbsDemo,
  tabs: TabsDemo,
  pagination: PaginationDemo,
  'mega-menu': MegaMenuDemo,
  'command-palette': CommandPaletteDemo,
  form: FormDemo,
  label: LabelDemo,
  'text-field': TextFieldDemo,
  textarea: TextareaDemo,
  select: SelectDemo,
  combobox: ComboboxDemo,
  checkbox: CheckboxDemo,
  'radio-group': RadioGroupDemo,
  switch: SwitchDemo,
  slider: SliderDemo,
  'date-picker': DatePickerDemo,
  'file-upload': FileUploadDemo,
  button: ButtonDemo,
  'icon-button': IconButtonDemo,
  'button-group': ButtonGroupDemo,
  link: LinkDemo,
  'dropdown-menu': DropdownMenuDemo,
  'context-menu': ContextMenuDemo,
  card: CardDemo,
  table: TableDemo,
  list: ListDemo,
  accordion: AccordionDemo,
  tree: TreeDemo,
  avatar: AvatarDemo,
  badge: BadgeDemo,
  chip: ChipDemo,
  stat: StatDemo,
  'empty-state': EmptyStateDemo,
  timeline: TimelineDemo,
  modal: ModalDemo,
  drawer: DrawerDemo,
  toast: ToastDemo,
  alert: AlertDemo,
  tooltip: TooltipDemo,
  popover: PopoverDemo,
  progress: ProgressDemo,
  spinner: SpinnerDemo,
  skeleton: SkeletonDemo,
  image: ImageDemo,
  carousel: CarouselDemo,
  lightbox: LightboxDemo,
  video: VideoDemo,
  fragment: FragmentDemo,
  portal: PortalDemo,
  suspense: SuspenseDemo,
  'error-boundary': ErrorBoundarySample,
  'context-provider': ContextProviderDemo,
  'compound-components': CompoundDemo,
  'slot-children': SlotChildrenDemo,
}
