import { riskColor } from '../utils/risk';
export function StatusBadge({ status }) {
  if (status === 'Approved') return <span className="badge badge-green">Approved</span>;
  if (status === 'Rejected') return <span className="badge badge-red">Rejected</span>;
  return <span className="badge badge-amber">Under Review</span>;
}
export function RiskBadge({ tier }) {
  if (tier === 'Low') return <span className="badge badge-green">Low Risk</span>;
  if (tier === 'High') return <span className="badge badge-red">High Risk</span>;
  return <span className="badge badge-amber">Medium Risk</span>;
}
export function RiskCircle({ score, tier }) {
  return (
    <div className="risk-circle" style={{ borderColor: riskColor(tier) }}>
      <div className="risk-score-num" style={{ color: riskColor(tier) }}>{score}</div>
      <div className="risk-score-lbl" style={{ color: riskColor(tier) }}>score</div>
    </div>
  );
}
