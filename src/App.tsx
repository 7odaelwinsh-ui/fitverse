import { createContext, useContext, useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { BrowserRouter, Link, NavLink, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity, Apple, ArrowDownRight, ArrowRight, ArrowUpRight, Award, BarChart3, Check,
  CalendarDays, CheckCircle2, ChevronDown, CircleHelp, Clock3, Dumbbell, Footprints,
  HeartPulse, LockKeyhole, Mail, Menu, Moon, Play, Search, ShieldCheck, Sparkles,
  Target, Timer, Utensils, X, Zap, Droplets, Sun, RotateCcw,
  Info, MoveUpRight,
} from 'lucide-react';
import { categories, exercises, type DemoKind, type Exercise } from './data/exercises';
import { supplements } from './data/supplements';

export type Theme = 'women' | 'men';
type ThemeContextValue = { theme: Theme; setTheme: (theme: Theme) => void; toggleTheme: () => void };
const ThemeContext = createContext<ThemeContextValue | null>(null);
const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('ThemeProvider is missing');
  return context;
};

const pageLinks = [
  { to: '/dashboard', label: 'Home' }, { to: '/workouts', label: 'Workouts' },
  { to: '/plans', label: 'Training Plans' }, { to: '/nutrition', label: 'Nutrition' },
  { to: '/supplements', label: 'Supplements' }, { to: '/progress', label: 'Progress' },
];

function Wordmark({ light = false }: { light?: boolean }) {
  return <span className={`wordmark${light ? ' wordmark-light' : ''}`} aria-label="FITVERSE">FITVERSE<span className="wordmark-dot">.</span></span>;
}

function ThemeControl() {
  const { theme, setTheme } = useTheme();
  return <div className="theme-control" aria-label="Choose your visual experience">
    <button type="button" className={theme === 'women' ? 'theme-choice active' : 'theme-choice'} onClick={() => setTheme('women')} aria-pressed={theme === 'women'}><span className="theme-orb women-orb" />Women</button>
    <button type="button" className={theme === 'men' ? 'theme-choice active' : 'theme-choice'} onClick={() => setTheme('men')} aria-pressed={theme === 'men'}><span className="theme-orb men-orb" />Men</button>
  </div>;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);
  return null;
}

function Landing() {
  const { setTheme } = useTheme();
  return <main className="landing-screen">
    <div className="landing-grain" aria-hidden="true" />
    <section className="landing-side landing-women">
      <img className="landing-photo women-photo" src="/manus-storage/public/async-images/9Hi4R2mX9T4FBX9VKo5GBk/image-1.webp" alt="Athlete in a softly lit training studio" />
      <div className="side-shade" />
      <div className="landing-side-label"><span className="eyebrow">YOUR MOVEMENT, YOUR WAY</span><h2>Women</h2><p>Build strength on your own terms.</p></div>
      <Link className="entry-button entry-women" to="/dashboard" onClick={() => setTheme('women')}>Explore women <ArrowDownRight size={17} /></Link>
      <span className="side-index">01 / 02</span>
    </section>
    <section className="landing-center">
      <div className="landing-nav"><Link to="/auth/login">Log in</Link><Link to="/auth/signup" className="landing-signup">Create account <ArrowUpRight size={13} /></Link></div>
      <div className="landing-center-content">
        <div className="brand-symbol"><span /><span /><span /></div>
        <span className="eyebrow center-eyebrow">A UNIFIED TRAINING UNIVERSE</span>
        <h1><Wordmark /></h1>
        <p className="landing-tagline">Find your rhythm.<br /><em>Make it yours.</em></p>
        <span className="landing-divider" />
        <p className="landing-note">Training, recovery and everyday wellbeing—shaped around the way you move.</p>
        <div className="landing-theme-hint"><span className="hint-line" />Choose your experience<span className="hint-line" /></div>
        <ThemeControl />
      </div>
      <div className="landing-center-bottom"><span>MOVE WITH INTENTION</span><span>FITVERSE · 2026</span></div>
    </section>
    <section className="landing-side landing-men">
      <img className="landing-photo men-photo" src="/manus-storage/public/async-images/9Hi4R2mX9T4FBX9VKo5GBk/image-2.webp" alt="Athlete in a cyan-lit training studio" />
      <div className="side-shade" />
      <div className="landing-side-label"><span className="eyebrow">PRECISION MEETS PURPOSE</span><h2>Men</h2><p>Build a practice that moves you forward.</p></div>
      <Link className="entry-button entry-men" to="/dashboard" onClick={() => setTheme('men')}>Explore men <ArrowDownRight size={17} /></Link>
      <span className="side-index">02 / 02</span>
    </section>
  </main>;
}

function SiteLayout() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();
  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    localStorage.setItem('fitverse-workout-search', searchText);
    navigate('/workouts');
    setSearchOpen(false);
    setMobileOpen(false);
  };
  return <div className="site-shell">
    <header className="site-header">
      <Link to="/dashboard" className="brand-link"><span className="brand-mark"><span /><span /><span /></span><Wordmark /></Link>
      <nav className={`primary-nav${mobileOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
        {pageLinks.map(item => <NavLink key={item.to} to={item.to} onClick={() => setMobileOpen(false)} className={({ isActive }) => isActive ? 'nav-link is-active' : 'nav-link'}>{item.label}</NavLink>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button search-trigger" type="button" aria-label="Search workouts" onClick={() => setSearchOpen(v => !v)}><Search size={17} /></button>
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'women' ? 'men' : 'women'} theme`} title={`Switch to ${theme === 'women' ? 'men' : 'women'} theme`}><span className="toggle-spark">✳</span><span>{theme === 'women' ? 'MEN' : 'WOMEN'} MODE</span></button>
        <Link className="header-login" to="/auth/login">Log in</Link>
        <Link className="button button-small header-join" to="/auth/signup">Join FITVERSE <ArrowUpRight size={13} /></Link>
        <button type="button" className="icon-button mobile-trigger" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMobileOpen(v => !v)}>{mobileOpen ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
      <AnimatePresence>
        {searchOpen && <motion.form className="search-popover" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} onSubmit={submitSearch}>
          <Search size={17} /><input autoFocus value={searchText} onChange={e => setSearchText(e.target.value)} placeholder="Search exercises, muscle groups…" aria-label="Search exercises" /><button className="button button-small" type="submit">Search</button>
        </motion.form>}
      </AnimatePresence>
    </header>
    <main className="app-main"><Outlet /></main>
    <footer className="site-footer"><Link to="/dashboard"><Wordmark /></Link><span>Train with care. Rest without guilt.</span><div><Link to="/nutrition">Health notes</Link><Link to="/auth/signup">Create account</Link><span>© FITVERSE · Prototype</span></div></footer>
  </div>;
}

function PageIntro({ kicker, title, text, aside }: { kicker: string; title: ReactNode; text: string; aside?: ReactNode }) {
  return <div className="page-intro"><div><span className="eyebrow">{kicker}</span><h1>{title}</h1><p>{text}</p></div>{aside}</div>;
}

function MiniLabel({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return <span className="mini-label">{icon}{children}</span>;
}

function Dashboard() {
  const { theme } = useTheme();
  const [energy, setEnergy] = useState('');
  const statItems = [
    { label: 'Sessions this week', value: '03', unit: 'of 04 planned', icon: <Dumbbell size={18} />, delta: 'On your pace' },
    { label: 'Active minutes', value: '128', unit: 'min · this week', icon: <Timer size={18} />, delta: 'Across 3 days' },
    { label: 'Recovery check-in', value: 'Good', unit: 'Keep listening in', icon: <HeartPulse size={18} />, delta: 'Rest is training' },
  ];
  return <div className="page-wrap">
    <PageIntro kicker="MONDAY · YOUR SPACE" title={<>Good energy,<br /><em>Mahmoud.</em></>} text="A steady week is built one choice at a time. Here's a gentle place to begin." aside={<div className="theme-indicator"><span className="status-dot" />{theme === 'women' ? 'WOMEN' : 'MEN'} EXPERIENCE <span className="tiny-divider" /> SAMPLE PROFILE</div>} />
    <div className="sample-notice"><Info size={15} /><span>This is a sample dashboard. Your activity is not connected to an account or saved to a server.</span></div>
    <section className="stat-grid" aria-label="Weekly overview">{statItems.map(item => <article className="stat-card" key={item.label}><div className="stat-top"><MiniLabel icon={item.icon}>{item.label}</MiniLabel><span className="stat-icon">{item.icon}</span></div><div className="stat-value">{item.value}<small>{item.unit}</small></div><div className="stat-foot"><span className="positive-mark"><Check size={12} /></span>{item.delta}</div></article>)}</section>
    <div className="dashboard-grid">
      <section className="panel week-panel"><div className="panel-heading"><div><span className="eyebrow">YOUR WEEK</span><h2>Movement, made manageable.</h2></div><Link className="text-link" to="/plans">Open planner <ArrowRight size={14} /></Link></div>
        <div className="week-days">{['M','T','W','T','F','S','S'].map((day, i) => <div className={`day-cell${[0,2,4].includes(i) ? ' day-done' : ''}`} key={`${day}${i}`}><span>{day}</span><div className="day-dot">{[0,2,4].includes(i) ? <Check size={12} /> : i === 6 ? <Moon size={12} /> : <span />}</div><small>{[0,2,4].includes(i) ? ['Strength','Walk','Core'][[0,2,4].indexOf(i)] : i === 6 ? 'Rest' : 'Open'}</small></div>)}</div>
        <div className="week-note"><span className="note-accent" />Three sessions done. Choose an easy day or take the rest you need.</div>
      </section>
      <section className="panel recovery-panel"><div className="panel-heading"><div><span className="eyebrow">A SMALL CHECK-IN</span><h2>How are you feeling?</h2></div><span className="subtle-circle"><HeartPulse size={16} /></span></div><p>Effort is information. Give yourself permission to adjust.</p><div className="energy-options">{['Low', 'Steady', 'High'].map(item => <button type="button" key={item} className={energy === item ? 'energy-selected' : ''} aria-pressed={energy === item} onClick={() => setEnergy(item)}>{item}{energy === item ? ' · noted' : ''}</button>)}</div><small className="muted">{energy ? `Check-in: ${energy.toLowerCase()} · preview only` : 'This check-in is only shown in this preview.'}</small></section>
    </div>
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">SELECTED FOR YOU</span><h2>Start where you are.</h2></div><Link className="text-link" to="/workouts">Explore movement <ArrowRight size={14} /></Link></div>
      <div className="recommend-grid">{exercises.slice(0, 3).map((exercise, index) => <Link key={exercise.id} to="/workouts" className={`recommend-card recommend-${index}`}><div className="recommend-number">0{index + 1}</div><span className="eyebrow">{exercise.category.toUpperCase()} · {exercise.duration}</span><h3>{exercise.name}</h3><p>{exercise.description}</p><span className="round-arrow"><ArrowUpRight size={16} /></span></Link>)}</div>
    </section>
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">QUICK ACCESS</span><h2>Your whole practice, one step away.</h2></div></div><div className="quick-access-grid">{[
      { to: '/workouts', label: 'Exercise library', icon: <Activity size={17} /> }, { to: '/plans', label: 'Training planner', icon: <CalendarDays size={17} /> },
      { to: '/nutrition', label: 'Health & nutrition', icon: <Utensils size={17} /> }, { to: '/supplements', label: 'Supplement center', icon: <ShieldCheck size={17} /> },
      { to: '/progress', label: 'Progress tracker', icon: <BarChart3 size={17} /> },
    ].map(item => <Link key={item.to} to={item.to} className="quick-access-link"><span>{item.icon}</span>{item.label}<ArrowUpRight size={13} /></Link>)}</div></section>
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">FEATURED TRAINING PROGRAMS</span><h2>Choose a steady next step.</h2></div><Link className="text-link" to="/plans">Customize a week <ArrowRight size={14} /></Link></div><div className="program-grid">{[
      { label: '04 WEEKS · BEGINNER', title: 'Strength foundations', text: 'A measured introduction to foundational strength patterns.', icon: <Dumbbell size={18} /> },
      { label: '03 WEEKS · ALL LEVELS', title: 'Mobility reset', text: 'Short, low-pressure sessions for comfortable range of motion.', icon: <MoveUpRight size={18} /> },
      { label: '03 WEEKS · BEGINNER', title: 'Energy & rhythm', text: 'A gradual, adaptable mix of walking and recovery days.', icon: <Footprints size={18} /> },
    ].map(program => <Link to="/plans" className="program-card" key={program.title}><span className="program-icon">{program.icon}</span><span className="eyebrow">{program.label}</span><h3>{program.title}</h3><p>{program.text}</p><ArrowUpRight size={14} className="program-arrow" /></Link>)}</div></section>
    <section className="feature-strip"><div className="feature-symbol"><Sparkles size={21} /></div><div><span className="eyebrow">A PLAN THAT FITS REAL LIFE</span><h2>Consistency is a practice, not a streak.</h2><p>Build a flexible weekly rhythm—with space for rest days and life as it happens.</p></div><Link className="button button-outline" to="/plans">Shape your week <ArrowRight size={15} /></Link></section>
  </div>;
}

function ExerciseCard({ exercise, onOpen }: { exercise: Exercise; onOpen: (exercise: Exercise) => void }) {
  return <button type="button" className="exercise-card" onClick={() => onOpen(exercise)}>
    <div className={`exercise-art art-${exercise.demo}`}><span className="art-orbit" /><span className="art-icon"><Activity size={24} /></span><span className="art-play"><Play size={11} fill="currentColor" /></span><span className="art-time"><Clock3 size={12} />{exercise.duration}</span></div>
    <div className="exercise-card-body"><div className="card-meta"><span className="category-pill">{exercise.category}</span><span>{exercise.difficulty}</span></div><h3>{exercise.name}</h3><p>{exercise.description}</p><div className="exercise-card-foot"><span>{exercise.muscles.slice(0, 2).join(' · ')}</span><span className="card-arrow"><ArrowUpRight size={15} /></span></div></div>
  </button>;
}

const demoMotion: Record<DemoKind, { x?: number[]; y?: number[]; rotate?: number[]; scale?: number[] }> = {
  squat: { y: [0, 13, 0] }, row: { x: [0, -12, 0], y: [0, -4, 0] }, press: { y: [0, -12, 0] }, walk: { x: [-12, 12, -12], rotate: [-5, 5, -5] },
  core: { rotate: [-10, 10, -10] }, plank: { y: [0, -3, 0], scale: [1, 1.03, 1] }, stretch: { x: [-5, 5, -5] }, yoga: { y: [2, -9, 2], rotate: [-3, 3, -3] },
  pilates: { y: [0, -7, 0] }, circuit: { x: [-7, 7, -7], y: [0, -7, 0] },
};

function ExerciseDetail({ exercise, onClose }: { exercise: Exercise; onClose: () => void }) {
  const phases = ['Set up', 'Move with control', 'Reset & breathe'];
  return <div className="modal-backdrop" onMouseDown={onClose} role="presentation"><motion.section className="detail-modal" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} onMouseDown={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${exercise.name} details`}>
    <button type="button" className="modal-close icon-button" onClick={onClose} aria-label="Close exercise details"><X size={18} /></button>
    <div className="detail-hero"><div className={`detail-demo art-${exercise.demo}`}><span className="demo-ring" /><motion.div className="demo-figure" animate={demoMotion[exercise.demo]} transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}><Activity size={49} strokeWidth={1.5} /></motion.div><span className="demo-loop"><Play size={12} fill="currentColor" /> MOTION GUIDE</span></div><div className="detail-title"><span className="category-pill">{exercise.category}</span><h2>{exercise.name}</h2><p>{exercise.description}</p><div className="detail-facts"><span><Clock3 size={14} />{exercise.duration}</span><span><Award size={14} />{exercise.difficulty}</span><span><Dumbbell size={14} />{exercise.equipment}</span></div></div></div>
    <div className="detail-body"><div><h3>How to move</h3><ol className="instruction-list">{exercise.instructions.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span>{step}</li>)}</ol><div className="coach-phases">{phases.map((phase, i) => <div key={phase} className="coach-phase"><span>0{i + 1}</span>{phase}</div>)}</div></div><aside className="detail-aside"><div><MiniLabel icon={<Target size={14} />}>TARGETS</MiniLabel><p>{exercise.muscles.join(' · ')}</p></div><div><MiniLabel icon={<Dumbbell size={14} />}>EQUIPMENT</MiniLabel><p>{exercise.equipment}</p></div><div><MiniLabel icon={<Info size={14} />}>COMMON MISTAKES</MiniLabel><ul>{exercise.mistakes.map(item => <li key={item}>{item}</li>)}</ul></div><div className="safety-note"><ShieldCheck size={16} /><p><b>Move safely.</b> {exercise.safety}</p></div></aside></div>
    <div className="detail-bottom"><span><Info size={14} />Movement guide is illustrative; it is not individualized coaching.</span><strong>{exercise.prescription}</strong></div>
  </motion.section></div>;
}

function Workouts() {
  const [query, setQuery] = useState(() => localStorage.getItem('fitverse-workout-search') ?? '');
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  const [selected, setSelected] = useState<Exercise | null>(null);
  const filtered = useMemo(() => exercises.filter(item => (category === 'All' || item.category === category) && `${item.name} ${item.description} ${item.muscles.join(' ')}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  return <div className="page-wrap">
    <PageIntro kicker="MOVE WITH INTENTION" title={<>The movement<br /><em>library.</em></>} text="Clear, adaptable movement guides for strength, mobility and everyday energy." aside={<div className="library-badge"><span>{exercises.length}</span><small>COACHING<br />GUIDES</small><Dumbbell size={20} /></div>} />
    <div className="sample-notice"><Info size={15} /><span>Sample demonstrations are animated coaching cues, not diagnostic or individualized instruction.</span></div>
    <div className="library-tools"><div className="library-search"><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Try “core” or “glutes”" aria-label="Search exercises" />{query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X size={14} /></button>}</div><span className="result-count">{filtered.length} MOVEMENT{filtered.length === 1 ? '' : 'S'}</span></div>
    <div className="category-filter" role="group" aria-label="Filter by exercise category">{categories.map(item => <button type="button" key={item} className={category === item ? 'filter-pill selected' : 'filter-pill'} onClick={() => setCategory(item)}>{item}</button>)}</div>
    {filtered.length ? <div className="exercise-grid">{filtered.map(item => <ExerciseCard key={item.id} exercise={item} onOpen={setSelected} />)}</div> : <div className="empty-state"><Search size={24} /><h2>No movement found</h2><p>Try another keyword or choose a different category.</p><button className="text-link" onClick={() => { setQuery(''); setCategory('All'); }} type="button">Reset filters <RotateCcw size={14} /></button></div>}
    <AnimatePresence>{selected && <ExerciseDetail exercise={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
  </div>;
}

function Plans() {
  const [level, setLevel] = useState('Beginner');
  const [goal, setGoal] = useState('Build strength');
  const [days, setDays] = useState(['Mon', 'Wed', 'Fri']);
  const [equipment, setEquipment] = useState(['Dumbbells', 'Mat']);
  const [saved, setSaved] = useState(false);
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const equipmentOptions = ['Bodyweight', 'Dumbbells', 'Bands', 'Mat'];
  const toggleItem = (item: string, list: string[], setList: (next: string[]) => void) => setList(list.includes(item) ? list.filter(x => x !== item) : [...list, item]);
  return <div className="page-wrap">
    <PageIntro kicker="BUILD A RHYTHM" title={<>A plan that leaves<br /><em>room to breathe.</em></>} text="Shape a sample training week around your goals, experience and equipment. Rest days belong in the plan." aside={<div className="planner-mark"><CalendarDays size={21} /><span>YOUR WEEK, YOUR WAY</span></div>} />
    <div className="sample-notice"><Info size={15} /><span>Planner changes stay in this browser preview. Nothing is saved to a profile or server.</span></div>
    <div className="planner-layout"><section className="panel plan-builder"><div className="panel-heading"><div><span className="eyebrow">01 / YOUR PREFERENCES</span><h2>What works for you?</h2></div><Sparkles size={18} /></div>
      <label className="form-label">Training level<select value={level} onChange={e => { setLevel(e.target.value); setSaved(false); }}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select><ChevronDown size={15} /></label>
      <label className="form-label">Your focus<select value={goal} onChange={e => { setGoal(e.target.value); setSaved(false); }}><option>Build strength</option><option>Move with ease</option><option>Feel more energized</option><option>Build a steady routine</option></select><ChevronDown size={15} /></label>
      <div className="form-label">Available equipment <span className="muted">(optional)</span></div><div className="chip-group">{equipmentOptions.map(item => <button key={item} type="button" className={equipment.includes(item) ? 'choice-chip chosen' : 'choice-chip'} onClick={() => toggleItem(item, equipment, setEquipment)}>{equipment.includes(item) && <Check size={12} />}{item}</button>)}</div>
      <div className="form-label">Choose training days <span className="muted">Rest days stay open</span></div><div className="weekday-select">{weekdays.map(day => <button type="button" key={day} className={days.includes(day) ? 'weekday chosen-day' : 'weekday'} onClick={() => { toggleItem(day, days, setDays); setSaved(false); }} aria-pressed={days.includes(day)}><span>{day.slice(0, 1)}</span><small>{day}</small></button>)}</div>
      <button className="button plan-generate" type="button" onClick={() => setSaved(true)}>{saved ? <><Check size={16} /> Preferences applied</> : <>Refresh sample week <ArrowRight size={15} /></>}</button>
    </section>
    <section className="panel schedule-panel"><div className="panel-heading"><div><span className="eyebrow">02 / THE WEEK AHEAD</span><h2>{saved ? `${level} · ${goal}` : 'A flexible starting point'}</h2></div><span className="week-number">WEEK 01</span></div>
      <div className="schedule-list">{weekdays.map((day, i) => {
        const active = days.includes(day);
        const sessions = ['Strength foundations', 'Mobility reset', 'Full-body circuit', 'Rest & recover', 'Strength foundations', 'Easy walk', 'Rest & recover'];
        const focusSession = goal === 'Move with ease' ? 'Mobility & flexibility' : goal === 'Feel more energized' ? 'Easy cardio & reset' : goal === 'Build a steady routine' ? 'Steady movement session' : sessions[i];
        const selectedSession = active ? (level === 'Advanced' && i % 2 === 0 ? `Progressive ${focusSession.toLowerCase()}` : level === 'Intermediate' && i % 2 === 0 ? `Balanced ${focusSession.toLowerCase()}` : focusSession) : 'Rest & recovery';
        return <div className={`schedule-row${active ? ' scheduled' : ''}`} key={day}><span className="schedule-day">{day}</span><span className="schedule-icon">{active ? <Dumbbell size={15} /> : <Moon size={15} />}</span><span className="schedule-name">{active ? selectedSession : 'Rest day'}</span><span className="schedule-detail">{active ? (i % 2 ? 'Move at your pace' : `${level} · ${equipment.length ? equipment.slice(0, 2).join(' + ') : 'Bodyweight'}`) : 'No workout planned'}</span></div>;
      })}</div>
      <div className="schedule-foot"><ShieldCheck size={16} /><span>Take extra rest when you need it. A schedule is a guide, not an obligation.</span></div>
    </section></div>
    <div className="training-history"><div><span className="eyebrow">TRAINING HISTORY</span><h2>Small efforts add up.</h2><p>Sample log · nothing is stored in an account.</p></div><div className="history-chips"><span><CheckCircle2 size={14} /> Mon · Strength</span><span><CheckCircle2 size={14} /> Wed · Walk</span><span><CheckCircle2 size={14} /> Fri · Core</span></div></div>
  </div>;
}

const faqItems = [
  { q: 'Do I need to track every macro?', a: 'No. Tracking can be useful for some people, but it is optional. Many people prefer consistent meals, a variety of foods and noticing hunger and fullness cues.' },
  { q: 'How much water should I drink?', a: 'Hydration needs vary with body size, activity, climate, health and food intake. Use thirst and context as guides; medical conditions may change fluid needs.' },
  { q: 'Does recovery count as training?', a: 'Recovery supports adaptation. Sleep, rest days, regular meals and adjusting effort when fatigued all belong in a sustainable training routine.' },
];

function Nutrition() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeArticle, setActiveArticle] = useState(-1);
  const articles = [
    { icon: <Utensils size={17} />, label: 'NUTRITION BASICS', title: 'A balanced plate, without the math', desc: 'A practical way to bring variety and satisfaction to everyday meals.' },
    { icon: <Droplets size={17} />, label: 'HYDRATION', title: 'Hydrate with your day in mind', desc: 'Activity, temperature and health all shape what feels right.' },
    { icon: <Moon size={17} />, label: 'RECOVERY', title: 'The quiet value of a good night', desc: 'Sleep and rest are part of how your body restores between sessions.' },
  ];
  return <div className="page-wrap">
    <PageIntro kicker="HEALTH, WITHOUT THE NOISE" title={<>Nourish the whole<br /><em>picture.</em></>} text="Clear, grounded education for food, hydration, recovery and the everyday choices around training." aside={<div className="nutrition-orbit"><Sun size={22} /><span>CARE<br />OVER RULES</span></div>} />
    <div className="sample-notice"><Info size={15} /><span>General education only, not individualized nutrition or medical advice. Needs vary across people and life stages.</span></div>
    <section className="nutrition-hero panel"><div className="nutrition-hero-copy"><span className="eyebrow">A GENTLER FRAMEWORK</span><h2>Food is more than a number.</h2><p>Build meals around variety, nourishment and enjoyment. There is no single perfect way to eat.</p><Link to="/supplements" className="text-link">Explore supplement education <ArrowRight size={14} /></Link></div><div className="nutrition-hero-graphic"><div className="plate-graphic"><span className="plate-half" /><span className="plate-quarter" /><span className="plate-quarter two" /><div className="plate-center"><Utensils size={17} /></div></div><span className="plate-caption">A simple visual, not a prescription.</span></div></section>
    <div className="nutrition-tiles">{[
      { title: 'Macronutrients', tag: 'THE BUILDING BLOCKS', text: 'Carbohydrate, protein and fat each play roles in energy, structure and normal body function.', icon: <Zap size={18} /> },
      { title: 'Micronutrients', tag: 'SMALL, ESSENTIAL', text: 'Vitamins and minerals support many body processes. Needs depend on age, life stage and health.', icon: <Sparkles size={18} /> },
      { title: 'Hydration', tag: 'NOTICE THE CONTEXT', text: 'Thirst, activity, heat and health can all affect fluid needs. Avoid forcing a one-size target.', icon: <Droplets size={18} /> },
    ].map(item => <article className="info-tile" key={item.title}><div className="tile-icon">{item.icon}</div><span className="eyebrow">{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">THE EVERYDAY FOUNDATIONS</span><h2>Recovery is part of the work.</h2></div></div><div className="recovery-grid"><article><Moon size={19} /><span className="eyebrow">SLEEP</span><h3>Make room to restore.</h3><p>A regular wind-down routine can support consistent rest. Seek personalized advice if sleep problems persist.</p></article><article><HeartPulse size={19} /><span className="eyebrow">RECOVERY</span><h3>Adjust, don't push through.</h3><p>Rest days and lighter sessions help make training more adaptable. Pain or unusual symptoms deserve attention.</p></article><article><Apple size={19} /><span className="eyebrow">NOURISHMENT</span><h3>Choose what sustains you.</h3><p>Enjoyment, access, culture and health all belong in a realistic approach to eating.</p></article></div></section>
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">READ & REFLECT</span><h2>Health notes.</h2></div><span className="muted">Short guides for curious minds</span></div><div className="article-grid">{articles.map((item, i) => <article className={`article-card article-${i}`} key={item.title}><div className="article-icon">{item.icon}</div><span className="eyebrow">{item.label}</span><h3>{item.title}</h3><p>{item.desc}</p><button type="button" className="text-link" onClick={() => setActiveArticle(activeArticle === i ? -1 : i)} aria-expanded={activeArticle === i}>Read the overview <ArrowRight size={14} /></button></article>)}</div>{activeArticle >= 0 && <div className="article-readout" aria-live="polite"><span className="eyebrow">{articles[activeArticle].label}</span><h3>{articles[activeArticle].title}</h3><p>{articles[activeArticle].desc} Individual needs, access and preferences vary, so consider this a place to reflect rather than a set of rules.</p></div>}</section>
    <section className="faq-section"><div className="faq-intro"><span className="eyebrow">COMMON QUESTIONS</span><h2>Curious is a good place to start.</h2><p>Every body and every situation is different. When a personal decision matters, a qualified clinician or registered dietitian can help.</p></div><div className="faq-list">{faqItems.map((item, i) => <div className={`faq-item${openFaq === i ? ' faq-open' : ''}`} key={item.q}><button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}><span>{item.q}</span><ChevronDown size={16} /></button>{openFaq === i && <p>{item.a}</p>}</div>)}</div></section>
  </div>;
}

function Progress() {
  const [goal, setGoal] = useState(4);
  const [completed, setCompleted] = useState([true, true, true]);
  const weekly = [2, 3, 2, 3, 4, 3, 3, completed.filter(Boolean).length];
  const max = Math.max(goal, ...weekly);
  const sessions = [
    ['Today · 09:10', 'Strength foundations', '32 min', 'Steady effort'],
    ['Wed · 17:40', 'Brisk walk intervals', '20 min', 'Fresh air'],
    ['Mon · 08:30', 'Core & mobility', '24 min', 'Good reset'],
  ];
  return <div className="page-wrap">
    <PageIntro kicker="NOTICE YOUR PROGRESS" title={<>Progress has<br /><em>many shapes.</em></>} text="Track your consistency, effort and recovery—not how you compare with someone else." aside={<div className="progress-emblem"><BarChart3 size={25} /><span>STEADY<br />OVER EXTREME</span></div>} />
    <div className="sample-notice"><Info size={15} /><span>These charts and session records are sample data. They are not saved or connected to a personal account.</span></div>
    <div className="progress-top-grid"><section className="panel progress-chart-panel"><div className="panel-heading"><div><span className="eyebrow">SESSIONS COMPLETED</span><h2>A rhythm is taking shape.</h2></div><span className="chart-range">LAST 8 WEEKS <ChevronDown size={13} /></span></div><div className="bar-chart" role="img" aria-label="Sample chart showing sessions per week across eight weeks">{weekly.map((v, i) => <div className="chart-column" key={i}><div className="chart-bar-track"><span className={`chart-bar${i === weekly.length - 1 ? ' chart-current' : ''}`} style={{ height: `${(v / max) * 100}%` }}><small>{v}</small></span></div><span className="chart-label">W{i + 1}</span></div>)}</div><div className="chart-legend"><span><i /> Sample weekly sessions</span><span>Consistency, not a score.</span></div></section><section className="panel goal-panel"><div className="panel-heading"><div><span className="eyebrow">A PERSONAL GOAL</span><h2>Make it yours.</h2></div><Target size={19} /></div><label className="goal-input-label">Sessions you'd like to plan for each week<input type="number" min="1" max="7" value={goal} onChange={e => setGoal(Math.max(1, Math.min(7, Number(e.target.value) || 1)))} /></label><div className="goal-progress"><div className="goal-progress-head"><span>Sample week</span><b>{completed.filter(Boolean).length} of {goal}</b></div><div className="goal-track"><span style={{ width: `${Math.min(100, completed.filter(Boolean).length / goal * 100)}%` }} /></div></div><p className="muted">It’s okay to change your goal, pause, or begin again.</p></section></div>
    <section className="section-block activity-history"><div className="section-heading"><div><span className="eyebrow">TRAINING HISTORY</span><h2>Effort worth noticing.</h2></div><Link to="/plans" className="text-link">Open training plan <ArrowRight size={14} /></Link></div><div className="history-table"><div className="history-header"><span>SESSION</span><span>FOCUS</span><span>TIME</span><span>NOTE</span></div>{sessions.map((row, index) => <div className="history-row" key={row[0]}><span><button className={`history-check${completed[index] ? ' completed' : ''}`} type="button" aria-label={`${completed[index] ? 'Mark incomplete' : 'Mark complete'}: ${row[1]}`} aria-pressed={completed[index]} onClick={() => setCompleted(values => values.map((value, i) => i === index ? !value : value))}>{completed[index] && <Check size={11} />}</button>{row[0]}</span><span>{row[1]}</span><span>{row[2]}</span><span className="history-note">{row[3]}</span></div>)}</div></section>
    <div className="gentle-reminder"><HeartPulse size={17} /><p><b>Remember:</b> Rest and missed sessions are a normal part of life. A tracker is a tool for noticing patterns, not judging yourself.</p></div>
  </div>;
}

function AuthPage({ mode }: { mode: 'login' | 'signup' | 'forgot' }) {
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [showTerms, setShowTerms] = useState(false);
  const title = mode === 'signup' ? 'Create your space.' : mode === 'forgot' ? 'A reset starts here.' : 'Good to see you.';
  const submitLabel = mode === 'signup' ? 'Create account' : mode === 'forgot' ? 'Send reset instructions' : 'Log in';
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (mode === 'signup' && form.get('password') !== form.get('confirm')) {
      setFormError('The passwords do not match. Please check both fields.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };
  return <div className="auth-page"><div className="auth-aside"><Link to="/" className="auth-back"><ArrowDownRight size={15} /> Explore FITVERSE</Link><div className="auth-aside-content"><span className="eyebrow">YOUR PRACTICE, YOUR PACE</span><h1>Wellbeing is<br /><em>a way forward.</em></h1><p>A considered approach to movement, recovery and the habits around them.</p><div className="auth-aside-mark"><span /><span /><span /></div></div><span className="auth-side-foot">FITVERSE · MEMBER EXPERIENCE</span></div><div className="auth-main"><div className="auth-card"><Link to="/dashboard" className="auth-brand"><Wordmark /></Link><span className="eyebrow">{mode === 'signup' ? 'START YOUR JOURNEY' : mode === 'forgot' ? 'ACCOUNT SUPPORT' : 'WELCOME BACK'}</span><h2>{submitted && mode === 'forgot' ? 'Check your inbox.' : title}</h2><p className="auth-lede">{submitted && mode === 'forgot' ? 'If accounts were connected, reset instructions would be sent to the address provided.' : mode === 'signup' ? 'Create a profile to shape your training experience.' : mode === 'forgot' ? 'Enter your email address and we’ll explain the next step.' : 'Log in to continue your practice.'}</p>
      {!submitted ? <form className="auth-form" onSubmit={handleSubmit}>
        {mode === 'signup' && <label className="auth-field">Full name<input type="text" name="name" placeholder="Your name" autoComplete="name" required /></label>}
        <label className="auth-field">Email address<span className="field-input"><Mail size={16} /><input type="email" name="email" placeholder="you@example.com" autoComplete="email" required /></span></label>
        {mode !== 'forgot' && <label className="auth-field">Password<span className="field-input"><LockKeyhole size={16} /><input type="password" name="password" minLength={8} placeholder="At least 8 characters" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} required /></span></label>}
        {mode === 'signup' && <label className="auth-field">Confirm password<input type="password" name="confirm" minLength={8} placeholder="Enter your password again" autoComplete="new-password" required /></label>}
        {mode === 'signup' && <div className="auth-extra-row"><label className="auth-field half-field">Date of birth<input type="date" name="dob" required /></label><label className="auth-field half-field">Gender<select name="gender" defaultValue=""><option value="" disabled>Select</option><option>Woman</option><option>Man</option><option>Non-binary</option><option>Prefer not to say</option></select></label></div>}
        {mode === 'login' && <div className="auth-extra-row auth-login-options"><label className="check-label"><input type="checkbox" name="remember" /> Remember me</label><Link to="/auth/forgot-password">Forgot password?</Link></div>}
        {mode === 'signup' && <><label className="check-label terms-check"><input type="checkbox" name="terms" required /> I agree to the <button type="button" className="inline-link" aria-expanded={showTerms} aria-controls="terms-preview" onClick={() => setShowTerms(value => !value)}>terms and conditions</button></label>{showTerms && <p className="terms-preview" id="terms-preview">Sample terms only: this prototype has no account service or data retention. Replace this notice with reviewed legal terms before real sign-up is offered.</p>}</>}
        {formError && <span className="form-error" role="alert">{formError}</span>}
        <button className="button auth-submit" type="submit">{submitLabel} <ArrowRight size={16} /></button>
      </form> : mode === 'forgot' ? <div className="reset-confirm"><span className="reset-icon"><Mail size={20} /></span><p>This prototype does not send emails or confirm account ownership. No account data was stored.</p><Link to="/auth/login" className="button button-outline">Return to log in</Link></div> : <div className="reset-confirm"><span className="reset-icon"><ShieldCheck size={20} /></span><p>This screen is a visual prototype only. No account was created and no information was saved.</p><Link to="/dashboard" className="button button-outline">Explore sample dashboard</Link></div>}
      {!submitted && <p className="auth-switch">{mode === 'signup' ? <>Already have an account? <Link to="/auth/login">Log in</Link></> : mode === 'forgot' ? <Link to="/auth/login">Return to log in</Link> : <>New to FITVERSE? <Link to="/auth/signup">Create an account</Link></>}</p>}
      <div className="auth-prototype-note"><Info size={14} /><span>Prototype notice: these forms do not authenticate users, send reset links or store account details. A real authentication backend is not connected.</span></div>
    </div></div></div>;
}

function SupplementCenter() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(supplements[0].id);
  const active = supplements.find(item => item.id === selected) ?? supplements[0];
  const filtered = supplements.filter(item => `${item.name} ${item.group} ${item.summary}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="page-wrap">
    <PageIntro kicker="EVIDENCE BEFORE HYPE" title={<>Supplements,<br /><em>with context.</em></>} text="Explore what research can—and cannot—tell us. Intake references are not a prescription or a supplement dose." aside={<div className="progress-emblem"><ShieldCheck size={25} /><span>FOOD FIRST<br />EVIDENCE LED</span></div>} />
    <div className="sample-notice"><Info size={15} /><span>Educational information only, based mainly on U.S. NIH Office of Dietary Supplements and National Academies references. It is not personal medical advice.</span></div>
    <section className="section-block supplement-library"><div className="section-heading"><div><span className="eyebrow">NINE TOPICS · SELECT TO EXPLORE</span><h2>Start with a question.</h2></div><label className="supplement-search"><Search size={15} /><input aria-label="Search supplements" placeholder="Search topics" value={query} onChange={event => setQuery(event.target.value)} /></label></div>
      <div className="supplement-layout"><nav className="supplement-list" aria-label="Supplement topics">{filtered.map(item => <button type="button" key={item.id} className={`supplement-choice${active.id === item.id ? ' active' : ''}`} onClick={() => setSelected(item.id)} aria-current={active.id === item.id ? 'true' : undefined}><span><small>{item.group}</small><b>{item.name}</b></span><ArrowRight size={15} /></button>)}{filtered.length === 0 && <p className="supplement-empty">No matching topics. Try a broader search.</p>}</nav>
      <article className="supplement-detail" aria-live="polite"><div className="supplement-detail-head"><span className="category-pill">{active.group}</span><h2>{active.name}</h2><p>{active.summary}</p></div>
        <div className="supplement-detail-grid"><section><h3>What research suggests</h3><p>{active.evidence}</p><h3>Who might consider it</h3><p>{active.uses}</p><h3>Food sources</h3><p>{active.foodSources}</p></section><aside><div className="intake-card"><span className="eyebrow">REFERENCE INTAKE · NOT A DOSE</span><ul>{active.intake.map(value => <li key={value}>{value}</li>)}</ul><p>{active.intakeNote}</p></div><h3>Safety notes</h3><ul className="caution-list">{active.cautions.map(value => <li key={value}>{value}</li>)}</ul><h3>Interactions</h3><p>{active.interactions}</p></aside></div>
        <div className="supplement-sources"><span className="eyebrow">AUTHORITATIVE SOURCES</span>{active.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} <ArrowUpRight size={13} /></a>)}</div>
      </article></div>
    </section>
    <div className="medical-disclaimer"><ShieldCheck size={17} /><p><b>Before using a supplement:</b> Ask a qualified healthcare professional, particularly if you are under 18, pregnant or breastfeeding, have a health condition, or take medication. Needs and risks differ; ULs are not targets, and a clinician may prescribe therapeutic doses for a diagnosed condition.</p></div>
  </div>;
}

function NotFound() {
  return <div className="page-wrap empty-state"><CircleHelp size={28} /><h1>That page isn't in this universe.</h1><p>Return to your dashboard or choose another section.</p><Link to="/dashboard" className="button">Go to home <ArrowRight size={14} /></Link></div>;
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('fitverse-theme') as Theme) || 'women');
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('fitverse-theme', theme); document.documentElement.style.colorScheme = 'dark'; }, [theme]);
  const value = useMemo<ThemeContextValue>(() => ({ theme, setTheme, toggleTheme: () => setTheme(current => current === 'women' ? 'men' : 'women') }), [theme]);
  return <ThemeContext.Provider value={value}><div className="app-root" data-theme={theme}><BrowserRouter><ScrollToTop /><Routes>
    <Route path="/" element={<Landing />} />
    <Route element={<SiteLayout />}>
      <Route path="/dashboard" element={<Dashboard />} /><Route path="/workouts" element={<Workouts />} /><Route path="/plans" element={<Plans />} /><Route path="/nutrition" element={<Nutrition />} /><Route path="/supplements" element={<SupplementCenter />} /><Route path="/progress" element={<Progress />} />
      <Route path="/auth/login" element={<AuthPage mode="login" />} /><Route path="/auth/signup" element={<AuthPage mode="signup" />} /><Route path="/auth/forgot-password" element={<AuthPage mode="forgot" />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes></BrowserRouter></div></ThemeContext.Provider>;
}
