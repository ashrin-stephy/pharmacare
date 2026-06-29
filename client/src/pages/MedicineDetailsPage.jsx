import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { addItem } from '../redux/slices/cartSlice.js';
import { fetchMedicine } from '../services/medicineService.js';
import Loader from '../components/Loader.jsx';
import { formatPrice, getDiscount } from '../utils/format.js';

function MedicineDetailsPage() {
  const { id } = useParams();
  const [medicine, setMedicine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  useEffect(() => {
    const loadMedicine = async () => {
      setLoading(true);
      const data = await fetchMedicine(id);
      setMedicine(data.medicine);
      setLoading(false);
    };
    loadMedicine();
  }, [id]);

  const handleAddToCart = () => {
    if (!medicine) return;
    dispatch(addItem({
      id: medicine._id,
      name: medicine.name,
      brand: medicine.brand,
      price: medicine.discountPrice || medicine.price,
      image: medicine.image?.url,
      quantity,
    }));
    toast.success('Added to cart');
  };

  if (loading) return <Loader />;
  if (!medicine) return <div className="rounded-3xl bg-white p-8 text-center text-slate-700">Medicine not found.</div>;

  const discount = getDiscount(medicine.price, medicine.discountPrice);
  const imageUrl = medicine.image?.url || medicine.image || 'https://images.unsplash.com/photo-1580281657521-5b5b5f90c27b?auto=format&fit=crop&w=800&q=80';

  return (
    <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-8 rounded-[2rem] bg-white p-8 shadow-soft">
        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <img src={imageUrl} alt={medicine.name} className="h-full w-full rounded-[2rem] object-cover" />
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.24em] text-secondary">{medicine.category}</p>
            <h1 className="text-3xl font-semibold text-slate-900">{medicine.name}</h1>
            <p className="text-sm text-slate-600">{medicine.description}</p>
            <div className="flex items-center gap-4">
              <p className="text-3xl font-semibold text-slate-900">{formatPrice(medicine.discountPrice || medicine.price)}</p>
              {medicine.discountPrice && <p className="text-sm text-slate-500 line-through">{formatPrice(medicine.price)}</p>}
              {discount > 0 && <span className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-white">{discount}% OFF</span>}
            </div>
            <div className="grid gap-2 rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
              <p><span className="font-semibold text-slate-900">Brand:</span> {medicine.brand}</p>
              <p><span className="font-semibold text-slate-900">Manufacturer:</span> {medicine.manufacturer}</p>
              <p><span className="font-semibold text-slate-900">Strength:</span> {medicine.strength}</p>
              <p><span className="font-semibold text-slate-900">Dosage Form:</span> {medicine.dosageForm}</p>
              <p><span className="font-semibold text-slate-900">Prescription required:</span> {medicine.prescriptionRequired ? 'Yes' : 'No'}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 rounded-[2rem] bg-slate-50 p-8">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Uses</h2>
            <p className="mt-2 text-slate-600">{medicine.uses}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Benefits</h2>
            <p className="mt-2 text-slate-600">{medicine.benefits}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900">Side Effects</h3>
              <p className="mt-3 text-slate-600">{medicine.sideEffects}</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900">Precautions</h3>
              <p className="mt-3 text-slate-600">{medicine.precautions}</p>
            </div>
          </div>
        </div>
      </div>

      <aside className="space-y-6 rounded-[2rem] bg-white p-8 shadow-soft">
        <div className="rounded-[1.75rem] bg-slate-50 p-6">
          <h2 className="text-lg font-semibold text-slate-900">Add to cart</h2>
          <p className="mt-3 text-slate-600">Fast checkout and delivery options for eligible orders.</p>
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setQuantity((qty) => Math.max(1, qty - 1))}
              className="rounded-full border border-slate-300 px-3 py-2"
            >
              -
            </button>
            <span className="min-w-[2rem] text-center text-lg font-semibold text-slate-900">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((qty) => qty + 1)}
              className="rounded-full border border-slate-300 px-3 py-2"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="mt-6 w-full rounded-full bg-primary px-5 py-3 text-white hover:bg-[#1565c0]"
          >
            Add to Cart
          </button>
        </div>
        <div className="rounded-[1.75rem] bg-slate-50 p-6">
          <h3 className="text-lg font-semibold text-slate-900">Stock status</h3>
          <p className="mt-2 text-slate-600">{medicine.availableQuantity > 0 ? 'In stock' : 'Out of stock'}</p>
        </div>
        <div className="rounded-[1.75rem] bg-slate-50 p-6">
          <h3 className="text-lg font-semibold text-slate-900">Frequently bought together</h3>
          <p className="mt-2 text-slate-600">Select related products for package savings.</p>
        </div>
      </aside>
    </section>
  );
}

export default MedicineDetailsPage;
