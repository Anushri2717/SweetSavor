import { useState } from 'react';
import HeroSlide from './components/HeroSlide';
import { slides } from './data/slides';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function App() {
  const [[page, direction], setPage] = useState([0, 0]);
  const slideIndex = Math.abs(page % slides.length);

  const paginate = (newDirection) => {
    setPage([page + newDirection, newDirection]);
  };

  return (
    <main 
      className="min-h-screen transition-colors duration-700 overflow-hidden"
      style={{ backgroundColor: slides[slideIndex].bgColor }}
    >
      <nav className="flex justify-between p-8 items-center">
        <div className="text-2xl font-bold font-serif">DuBakes</div>
        <div className="space-x-8 hidden md:block">
          <a href="#">Home</a><a href="#">Menu</a><a href="#">About</a>
        </div>
        <button className="bg-orange-400 text-white px-6 py-2 rounded-full">Order Now</button>
      </nav>

      <div className="relative">
        <HeroSlide slide={slides[slideIndex]} direction={direction} />
        
        {/* Navigation Buttons */}
        <div className="absolute left-10 bottom-10 flex gap-4">
          <button 
            onClick={() => paginate(-1)}
            className="p-3 bg-white/50 rounded-full hover:bg-white transition"
          >
            <ChevronLeft />
          </button>
          <button 
            onClick={() => paginate(1)}
            className="p-3 bg-white/50 rounded-full hover:bg-white transition"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </main>
  );
}

export default App;