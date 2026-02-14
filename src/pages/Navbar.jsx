import React, {useState} from "react";
import {Link} from "react-router-dom";
import Logo3D from "../components/Logo3D";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    {label: "Home", to: "/"},
    {label: "About", to: "/about"},
    {label: "Projects", to: "/projects"},
    {label: "Contact", to: "/contact"},
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:grid md:grid-cols-3">
        <div className="flex items-center gap-2 md:order-none">
          <Logo3D />
          <span className="text-lg font-bold">For-dev.</span>
        </div>

        <ul className="hidden list-none items-center justify-center gap-6 text-sm font-medium text-gray-300 md:flex">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                className="nav-link relative inline-block transition-colors hover:text-white"
                to={item.to}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="order-last flex items-center justify-end md:hidden">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-3 py-2 text-sm font-medium"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black px-6 pt-20 pb-8 md:hidden pointer-events-auto">
          <ul className="flex flex-col items-start gap-4 text-base font-semibold">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  className="nav-link relative inline-block text-gray-200 transition-colors hover:text-white w-full py-2"
                  to={item.to}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <style>{`
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, #C9C5C5, #7A7A7A);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }
        .nav-link:hover::after,
        .nav-link:focus-visible::after {
          transform: scaleX(1);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
