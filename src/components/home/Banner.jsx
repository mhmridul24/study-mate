import { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';



const slides = [
  {
    title: 'Find Your Perfect Study Partner',
    subtitle: 'Collaborate and excel with partners matched to your subjects and style.',
    bg: 'bg-indigo-500',
    img: 'https://i.ibb.co.com/rVkqrtH/Gemini-Generated-Image-u3wi71u3wi71u3wi.png', // Placeholder Image
  },
  {
    title: 'MERN Stack Mastery',
    subtitle: 'Built for seamless collaboration with real-time data handling.',
    bg: 'bg-purple-500',
    img: 'https://i.ibb.co.com/Y7PM02qB/Gemini-Generated-Image-vucrvovucrvovucr.png', // Placeholder Image
  },
  {
    title: 'Achieve Your Goals Together',
    subtitle: 'Interactive learning makes education engaging and goal-oriented.',
    bg: 'bg-teal-500',
    img: 'https://i.ibb.co.com/HLCCVrwv/Gemini-Generated-Image-2uc1fc2uc1fc2uc1.png', // Placeholder Image
  },
];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  // Auto-slide functionality
  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    return () => clearInterval(slideInterval);
  }, [current]);


  return (
    <section className="relative w-full h-[500px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          style={{ backgroundImage: `url(${slide.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-center text-white p-6 max-w-3xl">
              <h1 className="text-5xl md:text-6xl font-extrabold mb-4 animate-fadeInUp">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl mb-8 animate-fadeIn delay-300">
                {slide.subtitle}
              </p>
              <Link
                to="/find-partners"
                className="btn btn-lg bg-primary-600 hover:bg-primary-700 text-black border-0 transition duration-300 transform hover:scale-105"
              >
                Start Collaborating
              </Link>
            </div>
          </div>
        </div>
      ))}
      
      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 z-20"
      >
        <FaChevronLeft />
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 z-20"
      >
        <FaChevronRight />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              index === current ? 'bg-white' : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Banner;