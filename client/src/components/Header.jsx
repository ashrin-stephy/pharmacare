import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiShoppingBag, FiUser, FiMenu } from 'react-icons/fi';
import { useState } from 'react';

function Header() {
  const [open, setOpen] = useState(false);
  const cart = useSelector((state) => state.cart.items || []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 text-2xl font-semibold text-primary">
          <div className="h-10 w-10 rounded-2xl bg-secondary text-white grid place-items-center">P</div>
          PharmaCare
        </Link>
        <nav className={`absolute left-0 top-full w-full bg-white shadow-md transition-all duration-300 md:static md:w-auto md:shadow-none ${open ? 'block' : 'hidden'}`}>
          <ul className="flex flex-col gap-2 px-6 py-4 md:flex-row md:items-center md:p-0">
            <li><NavLink to="/" className="nav-link">Home</NavLink></li>
            <li><NavLink to="/shop" className="nav-link">Shop</NavLink></li>
            <li><NavLink to="/cart" className="nav-link">Cart</NavLink></li>
            <li><NavLink to="/profile" className="nav-link">Profile</NavLink></li>
          </ul>
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <Link to="/cart" className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-primary hover:text-primary">
            <FiShoppingBag />
            {cart.length} items
          </Link>
          <Link to="/login" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1565c0]">
            <FiUser /> Sign in
          </Link>
        </div>
        <button onClick={() => setOpen((prev) => !prev)} className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-3 text-slate-700 md:hidden">
          <FiMenu size={20} />
        </button>
      </div>
    </header>
  );
}

export default Header;
