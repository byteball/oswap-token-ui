const MAX_DISPLAYED_APY = 9999;

export const formatAPY = (apy) => (Number(apy) > MAX_DISPLAYED_APY ? `>${MAX_DISPLAYED_APY}%` : `${Number(apy).toLocaleString()}%`);
