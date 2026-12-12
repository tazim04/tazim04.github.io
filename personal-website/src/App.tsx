import "./App.css";
import Typewriter from "typewriter-effect";
import { useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import NavBar from "./components/NavBar/NavBar";
import Socials from "./components/Socials/Socials";
import MouseGlow from "./components/MouseGlow";
import TechCarousel from "./components/TechCarousel/TechCarousel";
import { Button } from "@headlessui/react";
import About from "./sections/About/About";
import Experience from "./sections/Experience/Experience";
import Projects from "./sections/Projects/Projects";
import { useRef } from "react";
import Footer from "./components/Footer/Footer";

type Section = "home" | "about" | "experience" | "projects"; // Section union

function App() {
  const reducedMotion = useReducedMotion();

  const { ref: aboutRef, inView: isAboutInView } = useInView({
    triggerOnce: true,
    threshold: 0,
    rootMargin: "0px 0px -100px 0px",
    fallbackInView: true,
  });

  const { ref: expRef, inView: isExpInView } = useInView({
    triggerOnce: true,
    threshold: 0,
    rootMargin: "0px 0px -100px 0px",
    fallbackInView: true,
  });

  const { ref: projRef, inView: isProjInView } = useInView({
    triggerOnce: true,
    threshold: 0,
    rootMargin: "0px 0px -100px 0px",
    fallbackInView: true,
  });

  // Separate refs for scrolling
  const aboutScrollRef = useRef<HTMLElement | null>(null);
  const expScrollRef = useRef<HTMLElement | null>(null);
  const projScrollRef = useRef<HTMLElement | null>(null);

  const handleNavClick = (section: Section) => {
    // add offset for better positioning on scroll
    const scrollWithOffset = (
      ref: React.RefObject<HTMLElement | null>,
      offset: number = 0
    ) => {
      if (ref.current) {
        const topPosition = ref.current.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: topPosition, behavior: reducedMotion ? "auto" : "smooth" });
      }
    };

    switch (section) {
      case "about":
        scrollWithOffset(aboutScrollRef, 110);
        break;
      case "experience":
        scrollWithOffset(expScrollRef, 110);
        break;
      case "projects":
        scrollWithOffset(projScrollRef, 110);
        break;
      default:
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    // debug-screens -> use this class to check tailwind screen size
    <div className="text-gray-200 font-robotoMono">
      <div className="hidden md:block">
        <Socials />
      </div>
      <MouseGlow />
      <NavBar handleNavClick={handleNavClick} />

      {/* Main content centered below */}
      <section className="min-h-[calc(100svh-5rem)] md:min-h-screen flex flex-col justify-center items-center pt-12 pb-16 md:pt-0 md:pb-0 md:-mt-10">
        <div className="hero-backdrop text-left px-6 md:px-0 w-full md:w-auto max-w-4xl">
          <p className="text-sm md:text-lg mb-2 md:mb-5">Hi, my name is</p>
          <h1 className="text-[clamp(2rem,9vw,3rem)] md:text-7xl font-bold mb-5 md:mb-7 text-rose-500">
            {reducedMotion ? "Tazim Khan." : (
              <Typewriter options={{
                strings: ["Tazim Khan."], autoStart: true, cursor: "_",
                deleteSpeed: Infinity, loop: true, delay: 100,
              }} />
            )}
          </h1>
          <p className="text-gray-300 text-sm md:text-base">
            I'm a Software Engineering student at the{" "}
            <span className="text-rose-500">University of Ottawa</span>.
          </p>
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_3rem] sm:flex sm:flex-wrap items-stretch gap-2 sm:gap-4 mt-8 md:mt-10">
            <Button
              className="resume inline-flex items-center justify-center whitespace-nowrap text-sm sm:text-base px-2 sm:px-4 h-12 md:h-16 sm:w-36 md:w-44 bg-rose-600 rounded-sm transition-all ease-in-out hover:rounded-[1.5rem] active:translate-y-1"
              as="a"
              href="/TazimKhan_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </Button>
            <Button
              className="projects inline-flex items-center justify-center whitespace-nowrap text-sm sm:text-base px-2 sm:px-4 h-12 md:h-16 sm:w-36 md:w-44 border-2 border-blue-500 text-blue-300 rounded-sm transition-all ease-in-out hover:rounded-[1.5rem] active:translate-y-1"
              onClick={() => handleNavClick("projects")}
            >
              Projects
            </Button>
            <Button
              as="a"
              href="https://github.com/tazim04"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="github flex items-center justify-center p-2 h-12 w-12 md:h-16 md:w-16 shrink-0 border-2 border-gray-400 rounded-sm transition-all ease-in-out hover:rounded-[1.5rem] active:translate-y-1"
            >
              <img
                src="./icons/github.png"
                alt="GitHub"
                className="w-8 md:w-11"
              />
            </Button>
          </div>
        </div>
        <div className="hero-backdrop hero-carousel-backdrop w-full md:mt-16 mt-14">
          <TechCarousel />
        </div>
      </section>

      <div className="overflow-x-hidden">
        <section
          ref={(node) => {
            aboutRef(node);
            aboutScrollRef.current = node;
          }}
          className={`section-reveal flex justify-center transition-all ease-in-out duration-500 ${
            isAboutInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 md:-translate-x-10"
          }`}
        >
          <About />
        </section>
        <section
          ref={(node) => {
            expRef(node);
            expScrollRef.current = node;
          }}
          className={`section-reveal flex justify-center transition-all ease-in-out duration-500 mt-20 ${
            isExpInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-x-10"
          }`}
        >
          <Experience />
        </section>

        <section
          ref={(node) => {
            projRef(node);
            projScrollRef.current = node;
          }}
          className={`section-reveal flex justify-center transition-all ease-in-out duration-500 mt-20 ${
            isProjInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-x-10"
          }`}
        >
          <Projects />
        </section>
      </div>
      <Footer />
    </div>
  );
}

export default App;
