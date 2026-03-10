import { StatCardsRow } from '../components/StatCard';
import RevenueTrend from '../components/RevenueTrend';
import TopSeries from '../components/TopSeries';
import '../styles/dashboard-page.css';

const statItems = [
  {
    label: 'TOTAL EARNINGS',
    value: '€42,850',
    footer: '▲ +12.4% this month',
    footerVariant: 'success',
    icon: 'euro',
  },
  {
    label: 'ACTIVE VIP USERS',
    value: '8,420',
    footer: '▲ +340 this week',
    footerVariant: 'success',
    icon: 'users',
  },
  {
    label: 'TOTAL WATCH TIME',
    value: '1.2M Mins',
    footer: '▲ +18% engagement',
    footerVariant: 'success',
    icon: 'clock',
  },
  {
    label: 'OPEN TICKETS',
    value: '12',
    footer: '▼ 3 urgent',
    footerVariant: 'danger',
    icon: 'ticket',
  },
];

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <StatCardsRow items={statItems} />
      <div className="dashboard-page__grid">
        <div className="dashboard-page__chart">
          <RevenueTrend />
        </div>
        <div className="dashboard-page__series">
          <TopSeries />
        </div>
      </div>
    </div>
  );
}
