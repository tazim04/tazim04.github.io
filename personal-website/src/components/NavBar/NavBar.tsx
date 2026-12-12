import { useEffect, useState } from "react";
import "./NavBar.css";

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import Hamburger from "hamburger-react";
import Socials from "../Socials/Socials";

type NavBarProps = {
  handleNavClick: (
    section: "home" | "about" | "experience" | "projects"
  ) => void;
};

const NavBar: React.FC<NavBarProps> = ({ handleNavClick }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => { if (desktop.matches) setIsOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const navigate = (section: "about" | "experience" | "projects") => {
    setIsOpen(false);
    handleNavClick(section);
  };

  return (
    <>
      <nav className="text-white bg-[#0f172a] z-10 sticky top-0 w-full px-8 py-2 md:px-16 md:py-5 font-robotoMono">
        <div className="">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0 cursor-pointer text-rose-600 transition-all ease-in-out hover:text-pink-500 bg-gradient-to-r from-pink-500 via-red-500 to-rose-500 bg-clip-text text-transparent glow-text">
              <button
                className="text-xl font-bold rounded-sm"
                onClick={() => handleNavClick("home")}
              >
                Tazim Khan
              </button>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-4">
              <button
                onClick={() => handleNavClick("about")}
                className="px-3 py-2 rounded-md text-sm font-medium transition-all ease-in-out hover:bg-gray-700"
              >
                <span className="text-rose-600 glow-text">00. </span>About
              </button>
              <button
                onClick={() => handleNavClick("experience")}
                className="px-3 py-2 rounded-md text-sm font-medium transition-all ease-in-out hover:bg-gray-700"
              >
                <span className="text-rose-600 glow-text">01. </span>Experience
              </button>
              <button
                onClick={() => handleNavClick("projects")}
                className="px-3 py-2 rounded-md text-sm font-medium transition-all ease-in-out hover:bg-gray-700"
              >
                <span className="text-rose-600 glow-text">02. </span>Projects
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex md:hidden fixed right-4 top-4 z-20">
        <Hamburger label="Open navigation" toggled={false} toggle={() => setIsOpen(true)} size={25} />
      </div>

      <Dialog open={isOpen} onClose={setIsOpen} className="fixed inset-0 z-[100] font-robotoMono text-gray-200">
        <DialogBackdrop transition className="fixed inset-0 bg-slate-950/65 transition-opacity duration-200 data-[closed]:opacity-0 motion-reduce:transition-none" />
        <div className="fixed inset-0 flex justify-end">
          <DialogPanel transition className="relative flex h-[100dvh] w-[min(22rem,88vw)] flex-col overflow-y-auto overscroll-contain border-l border-slate-700/60 bg-[#182442] shadow-2xl transition duration-200 ease-out data-[closed]:translate-x-full motion-reduce:transition-none">
            <div className="flex shrink-0 items-center justify-between px-5 pt-4 pb-5">
              <DialogTitle className="text-sm text-slate-400">Navigation</DialogTitle>
              <Hamburger label="Close navigation" toggled={true} toggle={() => setIsOpen(false)} size={25} />
            </div>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3 px-5">
              {(["about", "experience", "projects"] as const).map((section, index) => (
                <button key={section} onClick={() => navigate(section)} className="min-h-12 rounded-lg px-4 py-3 text-left text-base transition-colors hover:bg-white/5 active:bg-white/10">
                  <span className="text-rose-500 glow-text">0{index}. </span>
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </nav>
            <div className="mt-auto px-5 pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <Socials inline />
            </div>
          </DialogPanel>
        </div>
      </Dialog>

    </>
  );
};

export default NavBar;
