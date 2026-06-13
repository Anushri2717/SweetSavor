import { motion, AnimatePresence } from 'framer-motion';

const HeroSlide = ({ slide, direction }) => {
  const variants = {
    initial: (direction) => ({
      y: direction > 0 ? 400 : -400,
      opacity: 0,
      rotateZ: direction > 0 ? 10 : -10,
    }),
    animate: {
      y: 0,
      opacity: 1,
      rotateZ: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.4, 0, 0.2, 1] 
      }
    },
    exit: (direction) => ({
      y: direction < 0 ? 400 : -400,
      opacity: 0,
      transition: { duration: 0.5 }
    })
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mx-auto h-[75vh] px-10">
      
      
      <div className="w-full md:w-1/2 space-y-6 z-10">
        <h1 className="text-6xl font-serif font-bold text-gray-800 leading-tight">
          {slide.title}
        </h1>
        <p className="text-lg text-gray-700 max-w-md">
          {slide.description}
        </p>
        <button className="px-8 py-3 border-2 border-gray-800 rounded-full font-bold hover:bg-gray-800 hover:text-white transition-all">
          Try it Now
        </button>
      </div>

     
      <div className="w-full md:w-1/2 relative flex justify-center items-center h-[500px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.img
            key={slide.id}
            src={slide.image}
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-[300px] md:w-[450px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            
            whileHover={{ y: -10 }}
          />
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HeroSlide;