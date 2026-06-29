function AdminDashboardPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-10 rounded-[2rem] bg-white p-10 shadow-soft">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Admin dashboard</h1>
        <p className="mt-3 text-slate-600">Manage medicines, orders, customers, coupons and inventory insights.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {['Total Sales', 'Orders', 'Customers', 'Medicines'].map((label) => (
          <div key={label} className="rounded-[2rem] bg-slate-50 p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.24em] text-secondary">{label}</p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">0</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AdminDashboardPage;
