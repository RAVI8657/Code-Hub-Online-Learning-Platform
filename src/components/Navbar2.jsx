import { useState } from "react";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import {motion, AnimatePresence} from 'framer-motion'
import { Link } from "react-router-dom";

const NavbarMenu = [
  { id: 1, title: "Home", path: "/" },
  { id: 2, title: "Services", path: "/service" },
  { id: 3, title: "About Us", path: "/about" },
  { id: 4, title: "Our Team", path: "/our" },
  { id: 5, title: "Contact Us", path: "/cont" },
];

const Navbar2 = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-20">
      <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
          className="container py-10 flex justify-between items-center">
        {/* Logo section */}
        <div>
          <h1 className="font-bold text-5xl">CoDE-HuB</h1>
        </div>

        {/* Desktop Menu section (Hidden on mobile, visible on large screens) */}
        <div className="hidden lg:block">
          <ul className="flex items-center gap-2">
            {NavbarMenu.map((menu) => (
              <li key={menu.id}>
                <Link
                  to={menu.path}
                  className="inline-block py-2 px-3 hover:text-secondary relative group"
                >
                  {menu.title}
                </Link>
              </li>
            ))}
            {/* Desktop Sign In Button */}
        <div className="hidden lg:block">
          <button className="primary-btn">
            <Link to="/login">Sign in</Link>
          </button>
        </div>
          </ul>
        </div>

        {/* Mobile Hamburger Icon (Visible only on mobile/tablet) */}
        <div className="lg:hidden cursor-pointer" onClick={() => setOpen(!open)}>
          {open ? (
            <IoMdClose className="text-4xl" />
          ) : (
            <IoMdMenu className="text-4xl" />
          )}
        </div>
      </motion.div>

      {/* Mobile Animated Menu Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="container py-10 flex justify-between items-center"
          >
            <ul className="flex flex-col gap-2">
              {NavbarMenu.map((menu) => (
                <li key={menu.id}>
                  <Link
                    to={menu.path}
                    onClick={() => setOpen(false)}
                    className="text-lg font-medium block py-2"
                  >
                    {menu.title}
                  </Link>
                </li>
              ))}
              <div className="lg:block">
          <button className="primary-btn">
            <Link to="/login">Sign in</Link>
          </button>
        </div>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar2;

// absolute  left-0 w-full my-7 bg-secondary shadow-lg py-6 px-6 -translate-x-1/2 top-1/2 lg:hidden rounded-b-2xl