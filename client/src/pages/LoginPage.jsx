import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { authRequest, authSuccess, authFail } from '../redux/slices/authSlice.js';
import { login } from '../services/authService.js';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    dispatch(authRequest());
    try {
      const response = await login(data);
      dispatch(authSuccess(response));
      toast.success('Login successful');
      navigate('/');
    } catch (error) {
      dispatch(authFail(error.message));
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <section className="mx-auto max-w-2xl space-y-8 rounded-[2rem] bg-white p-10 shadow-soft">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Welcome back</h1>
        <p className="mt-3 text-slate-600">Sign in to access your orders, wishlist and pharmacy care dashboard.</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
        <input type="email" placeholder="Email address" {...register('email', { required: true })} className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none" />
        <input type="password" placeholder="Password" {...register('password', { required: true })} className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none" />
        <button type="submit" className="rounded-full bg-primary px-6 py-4 text-white hover:bg-[#1565c0]">Sign in</button>
      </form>
      <div className="text-center text-sm text-slate-600">
        Don’t have an account? <Link to="/register" className="text-primary hover:underline">Create one</Link>
      </div>
    </section>
  );
}

export default LoginPage;
