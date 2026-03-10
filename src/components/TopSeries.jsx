import '../styles/top-series.css';

const eyeIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const defaultItems = [
  { rank: 1, name: 'Dil Ka Rishta', genre: 'Drama', views: '2.4M' },
  { rank: 2, name: 'Raaz-e-Mohabbat', genre: 'Romance', views: '1.8M' },
  { rank: 3, name: 'Zindagi Gulzar Hai', genre: 'Classic', views: '1.2M' },
];

export default function TopSeries({ items = defaultItems, title = 'Top Series', subtitle = 'Most watched this week' }) {
  return (
    <div className="top-series">
      <div className="top-series__header">
        <h3 className="top-series__title">{title}</h3>
        <p className="top-series__subtitle">{subtitle}</p>
      </div>
      <ul className="top-series__list">
        {items.map((item) => (
          <li key={item.name} className="top-series-item">
            <span className={`top-series-item__rank top-series-item__rank--${item.rank}`}>
              {item.rank}
            </span>
            <div className="top-series-item__info">
              <div className="top-series-item__name">{item.name}</div>
              <div className="top-series-item__genre">{item.genre}</div>
            </div>
            <span className="top-series-item__views">
              {eyeIcon}
              ◎ {item.views}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
