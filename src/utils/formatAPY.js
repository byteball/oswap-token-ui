const MAX_PLAIN_APY = 9999;

export const formatAPY = (apy) => {
  const value = Number(apy);

  if (value === Infinity) return "∞";

  return value > MAX_PLAIN_APY ? `${value.toExponential(2)}%` : `${value.toLocaleString()}%`;
};
