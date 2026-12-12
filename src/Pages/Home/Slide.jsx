import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Slide = () => {
  const slides = [
    {
      image:
        "https://i.ibb.co/jhswQXd/B2-0-SAA-Desktop-Masthead-Shanghai-v3.webp",
      title: "Welcome to World Class",
      description:
        "The warmth of a family dinner with a family you've just met - we know the feeling.",
      button: "Discover More",
    },
    {
      image: "https://i.ibb.co.com/5hfYSY5R/slide-two.avif",
      title: "New Travel Experience",
      description: "The New Business Class. Designed around you.",
      button: "Start Exploring",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Automatic Slide Change
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  // Previous Slide
  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Next Slide
  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative z-0  w-full h-[480px] md:h-[550px] overflow-hidden">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center
            transition-opacity duration-1000 ease-in-out
            ${current === index ? "opacity-100 z-10" : "opacity-0 z-0"}`}
          style={{
            backgroundImage: `url(${slide.image})`,
          }}
        />
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10"></div>

      {/* Slide Content */}
      <div className="relative z-20 h-full flex items-center w-full max-w-7xl mx-auto px-6">
        <div key={current} className="text-white max-w-xl animate-fadeIn">
          <h1 className="text-2xl md:text-5xl font-bold mb-6 leading-tight">
            {slides[current].title}
          </h1>

          <p className="text-sm md:text-lg max-w-md mb-8 leading-relaxed">
            {slides[current].description}
          </p>

          <button
            className="border border-blue-900 px-8 py-3 uppercase text-sm
            hover:bg-blue-950 hover:text-orange-500
            transition-all duration-300"
          >
            {slides[current].button}
          </button>
        </div>
      </div>

      {/* Previous Button */}
      {/* <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2
        z-30 bg-black/30 hover:bg-white hover:text-blue-950
        text-white p-3 rounded-full transition duration-300"
      >
        <FaChevronLeft />
      </button> */}

      {/* Next Button */}
      {/* <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2
        z-30 bg-black/30 hover:bg-white hover:text-blue-950
        text-white p-3 rounded-full transition duration-300"
      >
        <FaChevronRight />
      </button> */}

      {/* Slider Indicators */}
      <div
        className="absolute bottom-7 left-1/2 -translate-x-1/2
        flex gap-3 z-30"
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-500
              ${
                current === index
                  ? "w-9 bg-orange-500"
                  : "w-2 bg-white/70 hover:bg-white"
              }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Slide;
