import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { addItem } from '../redux/slices/cartSlice.js';
import { formatPrice, getDiscount } from '../utils/format.js';

function MedicineCard({ medicine }) {
  const dispatch = useDispatch();
  const discount = getDiscount(medicine.price, medicine.discountPrice);
  const imageUrl = medicine.image?.url || medicine.image || 'https://images.unsplash.com/photo-1580281657521-5b5b5f90c27b?auto=format&fit=crop&w=800&q=80';

  const handleAddToCart = () => {
    dispatch(addItem({
      id: medicine._id,
      name: medicine.name,
      brand: medicine.brand,
      price: medicine.discountPrice || medicine.price,
      image: medicine.image?.url || 'https://images.unsplash.com/photo-1580281657521-5b5b5f90c27b?auto=format&fit=crop&w=800&q=80',
      quantity: 1,
    }));
    toast.success('Added to cart');
  };

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/medicine/${medicine._id}`} className="block p-5">
        <img src={imageUrl} alt={medicine.name} className="h-56 w-full rounded-3xl object-cover transition duration-300 group-hover:scale-[1.02]" />
        <div className="mt-5">
          <h3 className="text-lg font-semibold text-slate-900">{medicine.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{medicine.brand}</p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <div>
              <p className="text-base font-semibold text-slate-900">{formatPrice(medicine.discountPrice || medicine.price)}</p>
              {medicine.discountPrice && <p className="text-sm text-slate-500 line-through">{formatPrice(medicine.price)}</p>}
            </div>
            {discount > 0 && <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-white">{discount}% OFF</span>}
          </div>
        </div>
      </Link>
      <div className="border-t border-slate-200 p-5 pt-4">
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1565c0]"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default MedicineCard;
