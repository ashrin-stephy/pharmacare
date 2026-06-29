import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { formatPrice } from '../utils/format.js';
import { createOrder } from '../services/orderService.js';
import { clearCart } from '../redux/slices/cartSlice.js';

function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalPrice } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const [shippingAddress, setShippingAddress] = useState({ fullName: '', address: '', city: '', postalCode: '', phone: '' });
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setShippingAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handleConfirmOrder = async () => {
    if (!user) {
      toast.error('Please login before placing an order');
      navigate('/login');
      return;
    }

    if (!items.length) {
      toast.error('Your cart is empty');
      return;
    }

    if (!shippingAddress.fullName || !shippingAddress.address || !shippingAddress.city || !shippingAddress.postalCode || !shippingAddress.phone) {
      setError('Please complete the shipping address form.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const orderItems = items.map((item) => ({
        medicine: item.id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      }));

      const taxPrice = Number((totalPrice * 0.18).toFixed(2));
      const shippingPrice = totalPrice > 500 ? 0 : 50;
      const totalOrderPrice = Number((totalPrice + taxPrice + shippingPrice).toFixed(2));

      const createdOrder = await createOrder({
        orderItems,
        shippingAddress,
        billingAddress: shippingAddress,
        paymentMethod,
        itemsPrice: totalPrice,
        taxPrice,
        shippingPrice,
        totalPrice: totalOrderPrice,
      });

      dispatch(clearCart());
      toast.success('Order placed successfully');
      navigate(`/order/${createdOrder._id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Could not place order');
      toast.error(err.response?.data?.message || 'Could not place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-10 rounded-[2rem] bg-white p-8 shadow-soft">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Checkout</h1>
        <p className="mt-3 text-slate-600">Complete your order with secure payment and delivery details.</p>
      </div>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 rounded-[2rem] bg-slate-50 p-8">
          <div className="space-y-4 rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Shipping address</h2>
            {error && <p className="text-sm text-rose-600">{error}</p>}
            {!user && (
              <p className="text-sm text-slate-600">Please <Link to="/login" className="text-primary hover:underline">login</Link> to complete your order.</p>
            )}
            <form className="grid gap-4">
              <input
                placeholder="Full name"
                value={shippingAddress.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                className="rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none"
              />
              <input
                placeholder="Address"
                value={shippingAddress.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className="rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="City"
                  value={shippingAddress.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  className="rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none"
                />
                <input
                  placeholder="Postal code"
                  value={shippingAddress.postalCode}
                  onChange={(e) => handleChange('postalCode', e.target.value)}
                  className="rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none"
                />
              </div>
              <input
                placeholder="Phone"
                value={shippingAddress.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none"
              />
            </form>
          </div>
          <div className="space-y-4 rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Payment method</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 rounded-3xl border border-slate-200 px-4 py-4">
                <input type="radio" name="payment" value="razorpay" checked={paymentMethod === 'razorpay'} onChange={() => setPaymentMethod('razorpay')} />
                Razorpay
              </label>
              <label className="flex items-center gap-3 rounded-3xl border border-slate-200 px-4 py-4">
                <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                Cash on Delivery
              </label>
            </div>
            {paymentMethod === 'razorpay' && (
              <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-center">
                <p className="mb-4 text-sm text-slate-700">Scan this QR code with your UPI app to pay online.</p>
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
                    `UPI://pay?pa=pharmacare@upi&pn=PharmaCare&am=${totalPrice.toFixed(2)}&cu=INR`
                  )}`}
                  alt="Razorpay QR code"
                  className="mx-auto h-56 w-56 rounded-3xl border border-slate-200 bg-white p-2"
                />
                <p className="mt-4 text-sm text-slate-600">UPI ID: <span className="font-semibold text-slate-900">pharmacare@upi</span></p>
                <p className="text-xs text-slate-500">After payment, click Confirm order to complete your purchase.</p>
              </div>
            )}
          </div>
        </div>
        <aside className="space-y-6 rounded-[2rem] bg-white p-8 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>
          <div className="space-y-4 rounded-3xl bg-slate-50 p-6">
            <div className="flex items-center justify-between text-slate-600"> <span>Subtotal</span> <span>{formatPrice(totalPrice)}</span></div>
            <div className="flex items-center justify-between text-slate-600"> <span>GST</span> <span>{formatPrice(totalPrice * 0.18)}</span></div>
            <div className="flex items-center justify-between text-slate-900"> <span className="font-semibold">Total</span> <span className="font-semibold">{formatPrice(totalPrice * 1.18)}</span></div>
          </div>
          <button
            type="button"
            onClick={handleConfirmOrder}
            disabled={loading}
            className={`w-full rounded-full px-6 py-4 text-white ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-primary hover:bg-[#1565c0]'}`}
          >
            {loading ? 'Placing order...' : 'Confirm order'}
          </button>
        </aside>
      </div>
    </section>
  );
}

export default CheckoutPage;
