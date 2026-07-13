export function calcRisk(loanAmount, annualIncome, monthlyDebt, creditScore) {
  const mi = annualIncome / 12;
  const dti = parseFloat(((monthlyDebt + loanAmount / 60) / mi * 100).toFixed(1));
  const lti = parseFloat((loanAmount / annualIncome).toFixed(2));
  let s = 100;
  if (dti > 50) s -= 40; else if (dti > 40) s -= 25; else if (dti > 30) s -= 10;
  if (lti > 0.8) s -= 30; else if (lti > 0.5) s -= 15; else if (lti > 0.3) s -= 5;
  if (creditScore && creditScore.includes('Excellent')) s += 10;
  else if (creditScore && creditScore.includes('Fair')) s -= 15;
  else if (creditScore && creditScore.includes('Poor')) s -= 30;
  s = Math.max(0, Math.min(100, s));
  return { score: s, tier: s >= 70 ? 'Low' : s >= 45 ? 'Medium' : 'High', dti, lti };
}
export const riskColor = t => t === 'Low' ? 'var(--green)' : t === 'Medium' ? 'var(--amber)' : 'var(--red)';
export const fmt = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
export const fmtDate = d => new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
