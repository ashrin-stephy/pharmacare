import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { updateQuantity, removeItem } from '../redux/slices/cartSlice.js';
import { formatPrice } from '../utils/format.js';

function CartPage() {
  const dispatch = useDispatch();
  const { items, totalPrice } = useSelector((state) => state.cart);

  const changeQuantity = (id, quantity) => {
    if (quantity < 1) return;
    dispatch(updateQuantity({ id, quantity }));
  };

  const removeProduct = (id) => {
    dispatch(removeItem(id));
  };

  return (
    <section className="space-y-8">
      <div className="rounded-[2rem] bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Shopping Cart</h1>
        {!items.length ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-200 p-10 text-center text-slate-600">
            Your cart is empty. <Link to="/shop" className="text-primary hover:underline">Shop now.</Link>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 md:flex md:items-center md:justify-between md:gap-6">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="h-24 w-24 rounded-3xl object-cover" />
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">{item.name}</h2>
                    <p className="text-sm text-slate-600">{item.brand}</p>
                  </div>
                </div>
                <div className="grid gap-3 text-right md:text-left">
                  <div className="flex items-center justify-end gap-2 md:justify-start">
                    <button onClick={() => changeQuantity(item.id, item.quantity - 1)} className="rounded-full border border-slate-300 px-3 py-1">-</button>
                    <span className="min-w-[2rem] text-center text-slate-900">{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.id, item.quantity + 1)} className="rounded-full border border-slate-300 px-3 py-1">+</button>
                  </div>
                  <p className="text-lg font-semibold text-slate-900">{formatPrice(item.price * item.quantity)}</p>
                  <button onClick={() => removeProduct(item.id)} className="text-sm text-rose-600 hover:underline">Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="rounded-[2rem] bg-white p-8 shadow-soft">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-secondary">Order summary</p>
              <h2 className="text-2xl font-semibold text-slate-900">Checkout details</h2>
            </div>
            <p className="text-2xl font-semibold text-slate-900">{formatPrice(totalPrice)}</p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Link to="/checkout" className="rounded-full bg-primary px-6 py-3 text-white hover:bg-[#1565c0]">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </section>
  );
}

export default CartPage;
