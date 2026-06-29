function Message({ variant = 'info', children }) {
  const colors = {
    info: 'bg-slate-100 text-slate-700',
    success: 'bg-emerald-100 text-emerald-900',
    error: 'bg-rose-100 text-rose-900',
  };
  return <div className={`rounded-3xl px-5 py-4 text-sm font-medium ${colors[variant]}`}>{children}</div>;
}

export default Message;
