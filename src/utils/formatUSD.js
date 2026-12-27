// Shows cents only for amounts below $100
export const formatUSD = (amount) => {
  const value = Number(amount) || 0;

  if (value > 0 && value < 0.01) return "<$0.01";

  const digits = value > 0 && value < 100 ? 2 : 0;

  return `$${value.toLocaleString(undefined, { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
};
