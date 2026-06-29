import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getOrders } from '../services/orderService.js';
import Loader from '../components/Loader.jsx';
import { formatPrice } from '../utils/format.js';

function ProfilePage() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [ordersError, setOrdersError] = useState('');
  const authUser = useSelector((state) => state.auth.user);

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      setUser(authUser);
      setLoading(false);
    };
    loadProfile();
  }, [authUser]);

  useEffect(() => {
    const loadOrders = async () => {
      if (!authUser) return;
      setLoadingOrders(true);
      setOrdersError('');

      try {
        const data = await getOrders();
        setOrders(data.orders || data);
      } catch (error) {
        setOrdersError(error.response?.data?.message || error.message || 'Unable to load orders');
      } finally {
        setLoadingOrders(false);
      }
    };

    loadOrders();
  }, [authUser]);

  const getStatusClasses = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Cancelled':
        return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'Shipped':
        return 'bg-sky-100 text-sky-700 border-sky-200';
      case 'Packed':
        return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      case 'Confirmed':
        return 'bg-lime-100 text-lime-700 border-lime-200';
      default:
        return 'bg-amber-100 text-amber-700 border-amber-200';
    }
  };

  if (loading) return <Loader />;

  return (
    <section className="mx-auto max-w-3xl space-y-10 rounded-[2rem] bg-white p-10 shadow-soft">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">My profile</h1>
        <p className="mt-3 text-slate-600">View account details, order history and saved addresses.</p>
      </div>
      <div className="grid gap-6 rounded-[2rem] bg-slate-50 p-8">
        <div className="grid gap-4 rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Account details</h2>
          <p className="text-slate-600">Name: {user?.name}</p>
          <p className="text-slate-600">Email: {user?.email}</p>
          <p className="text-slate-600">Role: {user?.role}</p>
          <p className="text-slate-600">Verified: {user?.verified ? 'Yes' : 'No'}</p>
        </div>

        <div className="grid gap-4 rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Order history</h2>
            <span className="text-sm text-slate-500">{orders.length} orders</span>
          </div>
          {loadingOrders ? (
            <Loader />
          ) : ordersError ? (
            <p className="text-sm text-rose-600">{ordersError}</p>
          ) : orders.length === 0 ? (
            <p className="text-sm text-slate-600">No orders yet. Place an order to see it here.</p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className={`rounded-3xl border p-4 ${order.status === 'Cancelled' ? 'border-rose-200 bg-rose-50' : 'border-slate-200 bg-white'}`}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm text-slate-500">Order ID: {order._id}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className={`rounded-full border px-3 py-1 text-sm font-semibold ${getStatusClasses(order.status)}`}>
                          {order.status}
                        </span>
                        <p className="text-sm text-slate-600">Placed: {new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Items: {order.orderItems.length}</p>
                      <p className="text-base font-semibold text-slate-900">{formatPrice(order.totalPrice)}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-sm text-slate-600">
                      {order.status === 'Cancelled' ? `Cancelled on ${new Date(order.cancelledAt || order.createdAt).toLocaleDateString()}` : null}
                    </div>
                    <Link to={`/order/${order._id}`} className="inline-flex rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-[#1565c0]">
                      View details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProfilePage;
