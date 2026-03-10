import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import '../styles/revenue-trend.css';

const data = [
  { day: 'Mon', value: 4200 },
  { day: 'Tue', value: 5800 },
  { day: 'Wed', value: 3100 },
  { day: 'Thu', value: 8900 },
  { day: 'Fri', value: 7200 },
  { day: 'Sat', value: 10500 },
  { day: 'Sun', value: 9800 },
];

const formatY = (v) => `€${(v / 1000).toFixed(0)}K`;

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 'var(--radius-md)',
      padding: '8px 12px',
      fontSize: '0.85rem',
    }}>
      {payload[0].payload.day}: {formatY(payload[0].value)}
    </div>
  );
}

export default function RevenueTrend() {
  return (
    <div className="revenue-trend">
      <div className="revenue-trend__header">
        <div className="revenue-trend__title-wrap">
          <h3 className="revenue-trend__title">Revenue Trend</h3>
          <p className="revenue-trend__subtitle">Order history - this week</p>
        </div>
        <span className="revenue-trend__period">7 Days</span>
      </div>
      <div className="revenue-trend__chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} />
            <YAxis tickFormatter={formatY} axisLine={false} tickLine={false} width={40} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--accent)"
              strokeWidth={2}
              fill="url(#revenueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
