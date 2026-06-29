import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { fetchMedicines, fetchCategories } from '../services/medicineService.js';
import MedicineCard from '../components/MedicineCard.jsx';
import Loader from '../components/Loader.jsx';

function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const categoryData = await fetchCategories();
      const medicineData = await fetchMedicines({ sort: 'popular', page: 1 });
      setCategories(categoryData.categories.slice(0, 8));
      setFeatured(medicineData.medicines.slice(0, 8));
      setLoading(false);
    };
    loadData();
  }, []);

  return (
    <section className="space-y-16">
      <div className="grid gap-10 rounded-[2rem] bg-white px-6 py-14 shadow-soft md:grid-cols-[1.2fr_0.8fr] md:px-16">
        <div className="space-y-6">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl text-4xl font-semibold text-slate-900 sm:text-5xl">
            Trusted online pharmacy for health, wellness and daily care.
          </motion.h1>
          <p className="max-w-xl text-slate-600">Browse verified medicines, upload prescriptions, track orders and get fast delivery across India with PharmaCare.</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link to="/shop" className="rounded-full bg-primary px-6 py-3 text-white shadow hover:bg-[#1565c0]">
              Browse Medicines
            </Link>
            <Link to="/contact" className="rounded-full border border-slate-200 px-6 py-3 text-slate-700 hover:border-primary hover:text-primary">
              Contact Support
            </Link>
          </div>
        </div>
        <div className="grid gap-4 rounded-[2rem] bg-gradient-to-br from-[#E3F2FD] to-[#E0F7FA] p-6">
          <div className="rounded-[1.75rem] bg-white p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-primary">Search medicines</h2>
            <div className="mt-4 grid gap-3 rounded-3xl bg-slate-50 p-4">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (search.trim() ? navigate(`/shop?search=${encodeURIComponent(search.trim())}`) : navigate('/shop'))}
                placeholder="Search by name, brand or symptoms"
                className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary"
              />
              <button
                type="button"
                onClick={() => {
                  if (search.trim()) {
                    navigate(`/shop?search=${encodeURIComponent(search.trim())}`);
                  } else {
                    navigate('/shop');
                  }
                }}
                className="rounded-3xl bg-secondary px-4 py-3 text-sm font-semibold text-white"
              >
                Explore Catalog
              </button>
            </div>
          </div>
          <div className="grid gap-4 rounded-[1.75rem] bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <p className="text-slate-600">Daily offers</p>
              <span className="rounded-full bg-secondary/10 px-3 py-1 text-sm text-secondary">Save up to 25%</span>
            </div>
            <p className="text-3xl font-semibold text-slate-900">Healthcare essentials with instant delivery.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-10">
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-secondary">Shop by category</p>
              <h2 className="text-3xl font-semibold text-slate-900">Popular categories</h2>
            </div>
            <Link to="/shop" className="text-sm font-medium text-primary hover:underline">View all</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link key={category} to={`/shop?category=${encodeURIComponent(category)}`} className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-soft transition hover:-translate-y-1">
                <p className="text-xl font-semibold text-slate-900">{category}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-secondary">Trending now</p>
              <h2 className="text-3xl font-semibold text-slate-900">Featured medicines</h2>
            </div>
            <Link to="/shop" className="text-sm font-medium text-primary hover:underline">Shop all</Link>
          </div>
          {loading ? (
            <Loader />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((medicine) => <MedicineCard key={medicine._id} medicine={medicine} />)}
            </div>
          )}
        </section>

        <section className="grid gap-6 rounded-[2rem] bg-white p-8 shadow-soft md:grid-cols-2 lg:p-12">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.24em] text-secondary">Health tips</p>
            <h2 className="text-3xl font-semibold text-slate-900">Daily wellness tips for better routines</h2>
            <p className="text-slate-600">Stay hydrated, prioritize sleep and book medicine deliveries on time with a trusted pharmacy partner.</p>
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-white hover:bg-[#1565c0]">Read health blogs</Link>
          </div>
          <div className="grid gap-4 rounded-[2rem] bg-[#E8F8F7] p-6">
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <h3 className="font-semibold text-slate-900">Best selling products</h3>
              <p className="mt-2 text-sm text-slate-600">Trusted medicines with fast delivery ratings across India.</p>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <h3 className="font-semibold text-slate-900">Customer reviews</h3>
              <p className="mt-2 text-sm text-slate-600">Highly rated pharmacy service and prescription handling.</p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

export default HomePage;
