import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10">
          <div className="col-span-2 md:col-span-5 space-y-3">
            <img
              src="/images/logo.png"
              alt="FP Technologies — For The People Technologies"
              className="h-12 sm:h-14 w-auto object-contain object-left"
            />
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              Technology for people. Solutions for everyday life.
            </p>
            <p className="text-xs text-zinc-400">
              FP Technologies (Pty) Ltd &middot; Reg. No. K2026972824
            </p>
          </div>

          <div className="col-span-1 md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Navigation</h3>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Our Products</Link></li>
              <li><Link to="/approach" className="hover:text-white transition-colors">Our Approach</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Products</h3>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li><Link to="/products/place4u" className="hover:text-white transition-colors">Place4U</Link></li>
              <li><Link to="/products/safetyride" className="hover:text-white transition-colors">SafetyRide</Link></li>
              <li><Link to="/products/localtender" className="hover:text-white transition-colors">LocalTender</Link></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Legal</h3>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li><Link to="/contact" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
          <p>&copy; 2026 FP Technologies (Pty) Ltd. All rights reserved.</p>
          <p>Registered in South Africa</p>
        </div>
      </div>
    </footer>
  );
}
