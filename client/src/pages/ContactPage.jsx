import { Link } from 'react-router-dom';

function ContactPage() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-8 py-8">
      <div className="rounded-[2rem] bg-white p-8 shadow-soft md:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-secondary">Contact support</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">We’re here to help with orders, prescriptions and delivery questions.</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Reach our care team anytime for prescription help, medicine availability, order tracking, or returns.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Contact details</h2>
          <ul className="mt-6 space-y-4 text-slate-600">
            <li>
              <span className="block font-medium text-slate-900">Phone</span>
              <a href="tel:+918000123456" className="text-primary hover:underline">+91 8000 123 456</a>
            </li>
            <li>
              <span className="block font-medium text-slate-900">Email</span>
              <a href="mailto:support@pharmacare.com" className="text-primary hover:underline">support@pharmacare.com</a>
            </li>
            <li>
              <span className="block font-medium text-slate-900">Address</span>
              <span>123 Wellness Avenue, Bengaluru, Karnataka 560001</span>
            </li>
          </ul>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Support hours</h2>
          <ul className="mt-6 space-y-4 text-slate-600">
            <li>
              <span className="block font-medium text-slate-900">Monday – Friday</span>
              <span>8:00 AM – 10:00 PM</span>
            </li>
            <li>
              <span className="block font-medium text-slate-900">Saturday</span>
              <span>9:00 AM – 8:00 PM</span>
            </li>
            <li>
              <span className="block font-medium text-slate-900">Sunday</span>
              <span>10:00 AM – 6:00 PM</span>
            </li>
          </ul>
          <Link to="/" className="mt-6 inline-flex rounded-full bg-primary px-5 py-3 text-white hover:bg-[#1565c0]">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
