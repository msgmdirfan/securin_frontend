export const getTheme = (temp) => {
    if (temp === undefined || temp === null) return 'from-neutral-900 to-neutral-800';
    if (temp > 35) return 'from-orange-500 to-rose-600';
    if (temp > 25) return 'from-amber-400 to-orange-500';
    if (temp > 15) return 'from-sky-400 to-indigo-600';
    return 'from-indigo-900 to-slate-800';
  };