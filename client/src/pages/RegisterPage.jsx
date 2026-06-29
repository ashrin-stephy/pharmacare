import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { authRequest, authSuccess, authFail } from '../redux/slices/authSlice.js';
import { register as registerUser } from '../services/authService.js';
import { toast } from 'react-toastify';

function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    dispatch(authRequest());
    try {
      const response = await registerUser(data);
      dispatch(authSuccess({ token: response.token, user: response.user }));
      toast.success('Registration successful. You are now logged in.');
      navigate('/');
    } catch (error) {
      dispatch(authFail(error.message));
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <section className="mx-auto max-w-2xl space-y-8 rounded-[2rem] bg-white p-10 shadow-soft">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Create your account</h1>
        <p className="mt-3 text-slate-600">Register to order medicines, upload prescriptions and manage your health profile.</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
        <input type="text" placeholder="Full name" {...register('name', { required: true })} className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none" />
        <input type="email" placeholder="Email address" {...register('email', { required: true })} className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none" />
        <input type="password" placeholder="Password" {...register('password', { required: true })} className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none" />
        <button type="submit" className="rounded-full bg-primary px-6 py-4 text-white hover:bg-[#1565c0]">Create account</button>
      </form>
      <div className="text-center text-sm text-slate-600">
        Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
      </div>
    </section>
  );
}

export default RegisterPage;
