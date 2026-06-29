import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import MedicineCard from '../components/MedicineCard.jsx';
import Loader from '../components/Loader.jsx';
import Message from '../components/Message.jsx';
import { fetchMedicines, fetchCategories } from '../services/medicineService.js';

function ShopPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [categories, setCategories] = useState([]);
  const [medicines, setMedicines] = useState([]);

  const handleSearch = () => {
    const query = search.trim();
    if (query) {
      navigate(`/shop?search=${encodeURIComponent(query)}`);
    } else {
      navigate('/shop');
    }
  };
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadShop = async () => {
      try {
        setLoading(true);
        setError(null);
        const categoryData = await fetchCategories();
        const params = {
          category: searchParams.get('category') || '',
          search: searchParams.get('search') || '',
          sort: searchParams.get('sort') || 'newest',
          page: 1,
        };
        const data = await fetchMedicines(params);
        setCategories(categoryData.categories.slice(0, 12));
        setMedicines(data.medicines);
        setSearch(searchParams.get('search') || '');
      } catch (err) {
        setError(err.message || 'Unable to load medicines');
      } finally {
        setLoading(false);
      }
    };
    loadShop();
  }, [searchParams]);

  return (
    <section className="space-y-10">
      <div className="rounded-[2rem] bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Shop medicines</h1>
        <p className="mt-3 text-slate-600">Search by category, brand and symptoms to find the right medicine for your needs.</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-6 rounded-[2rem] bg-white p-8 shadow-soft">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Search</h2>
            <div className="mt-4 flex gap-2">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                type="search"
                placeholder="Search by name, brand or symptoms"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-primary"
              />
              <button
                type="button"
                onClick={() => handleSearch()}
                className="rounded-3xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-[#1565c0]"
              >
                Search
              </button>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Categories</h2>
            <div className="mt-5 grid gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => navigate(`/shop?category=${encodeURIComponent(category)}&search=${encodeURIComponent(search)}&sort=${searchParams.get('sort') || 'newest'}`)}
                  className="w-full rounded-3xl border border-slate-200 px-4 py-3 text-left text-sm text-slate-700 transition hover:border-primary hover:text-primary"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="space-y-6">
          {error && <Message variant="error">{error}</Message>}
          {loading ? (
            <Loader />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {medicines.length ? medicines.map((medicine) => <MedicineCard key={medicine._id} medicine={medicine} />) : <Message>No medicines found.</Message>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ShopPage;
