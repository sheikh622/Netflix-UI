import { Play, Info } from 'lucide-react';
import { heroMovie } from '../data';

const Hero = () => {
  return (
    <div className="relative h-[80vh] w-full object-contain">
      <div className="absolute w-full h-[80vh] bg-gradient-to-t from-[#141414] via-transparent to-transparent z-10" />
      <img
        className="absolute w-full h-full object-cover"
        src={heroMovie.backdrop}
        alt={heroMovie.title}
      />
      
      <div className="absolute top-[30%] md:top-[40%] p-4 md:p-12 w-full z-20">
        <h1 className="text-4xl md:text-6xl font-extrabold pb-4 max-w-2xl drop-shadow-lg">
          {heroMovie.title}
        </h1>
        <div className="flex space-x-3 pb-6">
          <button className="flex items-center justify-center bg-white text-black font-semibold rounded-md py-2 px-6 hover:bg-white/80 transition shadow-lg">
            <Play fill="black" className="w-5 h-5 mr-2" />
            Play
          </button>
          <button className="flex items-center justify-center bg-gray-500/70 text-white font-semibold rounded-md py-2 px-6 hover:bg-gray-500/50 transition">
            <Info className="w-5 h-5 mr-2" />
            More Info
          </button>
        </div>
        <p className="w-full md:max-w-[70%] lg:max-w-[50%] xl:max-w-[35%] text-gray-200 text-sm md:text-base drop-shadow-md pb-10">
          {heroMovie.overview}
        </p>
      </div>
    </div>
  );
};

export default Hero;
