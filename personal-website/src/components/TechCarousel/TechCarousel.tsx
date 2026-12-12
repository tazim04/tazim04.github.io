import { useReducedMotion } from "framer-motion";
import { useState } from "react";
import Marquee from "react-fast-marquee";
import "./TechCarousel.css";

const icons = [
  "./icons/carousel/javascript.png",
  "./icons/carousel/typescript.png",
  "./icons/carousel/python.png",
  "./icons/carousel/java.png",
  "./icons/carousel/kotlin.png",
  "./icons/carousel/spring.png",
  "./icons/carousel/nextjs.png",
  "./icons/carousel/react.png",
  "./icons/carousel/angular.png",
  "./icons/carousel/node.png",
  "./icons/github.png",
];

const TechCarousel = () => {
  const reducedMotion = useReducedMotion();
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);

  return (
    <div className="md:w-[95%] w-full md:mx-auto overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_12%,_black_88%,transparent_100%)]">
      <Marquee
        play={!reducedMotion}
        gradient={false}
        speed={50} // Adjust the speed as needed
        pauseOnHover={true} // Pauses on hover
      >
        {icons.map((icon) => (
          <div
            key={icon}
            className="flex-shrink-0 mx-6 md:mx-14 py-1"
            onMouseEnter={() => setHoveredIcon(icon)}
            onMouseLeave={() => setHoveredIcon(null)}
          >
            <img
              src={icon}
              alt={icon.split("/").pop()?.replace(".png", "") ?? "Technology"}
              className={`md:h-24 h-14 transition-all ease-in-out hover:-translate-y-1 ${
                icon === "/icons/github.png" ? "invert" : ""
              } ${
                hoveredIcon && hoveredIcon !== icon
                  ? "blur-[2px] opacity-90"
                  : ""
              }`}
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default TechCarousel;
