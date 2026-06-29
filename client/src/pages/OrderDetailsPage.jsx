import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getOrder, cancelOrder } from '../services/orderService.js';
import Loader from '../components/Loader.jsx';
import { formatPrice } from '../utils/format.js';

function OrderDetailsPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [canceling, setCanceling] = useState(false);

  const getEstimatedDelivery = () => {
    if (!order?.createdAt) return null;
    const created = new Date(order.createdAt);
    const estimate = new Date(created);
    estimate.setDate(created.getDate() + 5);
    return estimate;
  };

  const deliveryLabel = () => {
    if (order.status === 'Delivered') {
      return `Delivered on ${new Date(order.deliveredAt).toLocaleDateString()}`;
    }
    if (order.status === 'Cancelled') {
      return `Cancelled on ${new Date(order.cancelledAt).toLocaleDateString()}`;
    }
    return `Estimated delivery by ${getEstimatedDelivery()?.toLocaleDateString()}`;
  };

  useEffect(() => {
    const loadOrder = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getOrder(id);
        setOrder(data.order || data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Unable to load order details');
      } finally {
        setLoading(false);
      }
    };

    if (id) loadOrder();
  }, [id]);

  const handleCancelOrder = async () => {
    if (!order) return;
    if (!window.confirm('Are you sure you want to cancel this order?')) return;

    setCanceling(true);
    try {
      const data = await cancelOrder(id);
      setOrder(data.order || data);
      toast.success('Order cancelled successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Unable to cancel order');
    } finally {
      setCanceling(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <section className="mx-auto max-w-4xl rounded-[2rem] bg-white p-10 shadow-soft"><p className="text-center text-rose-600">{error}</p></section>;
  if (!order) return <section className="mx-auto max-w-4xl rounded-[2rem] bg-white p-10 shadow-soft"><p className="text-center text-slate-600">Order not found.</p></section>;

  return (
    <section className="mx-auto max-w-5xl space-y-10 rounded-[2rem] bg-white p-10 shadow-soft">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Order details</h1>
          <p className="mt-2 text-slate-600">Order ID: <span className="font-semibold text-slate-900">{order._id}</span></p>
        </div>
        <Link to="/profile" className="inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-[#1565c0]">
          Back to profile
        </Link>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-6 rounded-[2rem] bg-slate-50 p-8">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Shipping information</h2>
                <p className="mt-2 text-sm text-slate-500">{deliveryLabel()}</p>
              </div>
              {order.status !== 'Cancelled' && order.status !== 'Delivered' && order.status !== 'Returned' && (
                <button
                  type="button"
                  onClick={handleCancelOrder}
                  disabled={canceling}
                  className={`rounded-full px-4 py-2 text-sm font-semibold text-white ${canceling ? 'bg-slate-400' : 'bg-rose-600 hover:bg-rose-700'}`}
                >
                  {canceling ? 'Cancelling...' : 'Cancel order'}
                </button>
              )}
            </div>
            <div className="mt-4 space-y-2 text-slate-600">
              <p>{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.address}</p>
              <p>{order.shippingAddress.city}{order.shippingAddress.state ? `, ${order.shippingAddress.state}` : ''} {order.shippingAddress.postalCode}</p>
              <p>{order.shippingAddress.country || 'India'}</p>
              <p>{order.shippingAddress.phone}</p>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Payment & status</h2>
            <div className="mt-4 space-y-2 text-slate-600">
              <p>Method: <span className="font-semibold text-slate-900">{order.paymentMethod}</span></p>
              <p>Status: <span className="font-semibold text-slate-900">{order.status}</span></p>
              <p>Placed: <span className="font-semibold text-slate-900">{new Date(order.createdAt).toLocaleString()}</span></p>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Order items</h2>
            <div className="mt-6 space-y-4">
              {order.orderItems.map((item) => (
                <div key={item.medicine || item._id} className="grid gap-4 rounded-3xl border border-slate-200 p-4 sm:grid-cols-[120px_1fr_120px]">
                  <img src={item.image} alt={item.name} className="h-24 w-full rounded-3xl object-cover" />
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-600">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right text-slate-900">
                    <p className="text-sm">{formatPrice(item.price)}</p>
                    <p className="mt-2 text-base font-semibold">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-6 rounded-[2rem] bg-slate-50 p-8">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>
            <div className="mt-6 space-y-3 text-slate-600">
              <div className="flex items-center justify-between"><span>Items</span><span>{formatPrice(order.itemsPrice)}</span></div>
              <div className="flex items-center justify-between"><span>Tax</span><span>{formatPrice(order.taxPrice)}</span></div>
              <div className="flex items-center justify-between"><span>Shipping</span><span>{formatPrice(order.shippingPrice)}</span></div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-slate-900"><span className="font-semibold">Total</span><span className="font-semibold">{formatPrice(order.totalPrice)}</span></div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default OrderDetailsPage;
