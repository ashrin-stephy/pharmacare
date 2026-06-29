import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">PharmaCare</h3>
            <p className="mt-3 max-w-sm text-slate-600">Premium online pharmacy experience with fast delivery, prescription support, and health care insights.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-slate-900">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link to="/shop">Shop Medicines</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
              <li><Link to="/profile">My Account</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-slate-900">Support</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-6 text-sm text-slate-500">© {new Date().getFullYear()} PharmaCare. All rights reserved.</div>
      </div>
    </footer>
  );
}

export default Footer;
