import '../styles/header.css';

const refreshIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10" />
    <polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
  </svg>
);

const bellIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

export default function Header({ title = 'Business Intelligence', subtitle = 'Real-time overview of your platform.' }) {
  return (
    <header className="header">
      <div className="header__left">
        <h1 className="header__title">{title}</h1>
        <p className="header__subtitle">{subtitle}</p>
      </div>
      <div className="header__right">
        <span className="header__live">
          <span className="header__live-dot" />
          Live
        </span>
        <button type="button" className="header__icon-btn" aria-label="Refresh">
          {refreshIcon}
        </button>
        <button type="button" className="header__icon-btn" aria-label="Notifications">
          {bellIcon}
        </button>
        <div className="header__avatar">A</div>
      </div>
    </header>
  );
}
