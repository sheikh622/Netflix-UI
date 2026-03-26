import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import Modal from './Modal';

const Row = ({ title, movies }) => {
  const rowRef = useRef(null);
  const [isMoved, setIsMoved] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleClick = (direction) => {
    setIsMoved(true);
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;

      const scrollTo =
        direction === 'left'
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;

      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-0.5 md:space-y-2 px-4 md:px-12 pb-8">
      <h2 className="w-56 cursor-pointer text-[#e5e5e5] font-semibold text-sm md:text-2xl hover:text-white transition duration-200">
        {title}
      </h2>
      <div className="group relative md:-ml-2">
        <ChevronLeft
          className={`absolute top-0 bottom-0 left-2 z-40 m-auto h-full w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover:opacity-100 bg-black/50 hover:bg-black/70 rounded-l-md ${
            !isMoved && 'hidden'
          }`}
          onClick={() => handleClick('left')}
        />
        <div
          ref={rowRef}
          className="flex items-center space-x-2 md:space-x-4 overflow-x-scroll scrollbar-hide p-2"
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="relative aspect-video min-w-[200px] md:min-w-[260px] cursor-pointer transition-transform duration-300 md:hover:scale-110 md:hover:z-50"
              onClick={() => setSelectedMovie(movie)}
            >
              <img
                src={movie.backdrop}
                alt={movie.title}
                className="rounded-sm object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition duration-300 flex items-end p-4">
                <p className="font-bold text-sm">{movie.title}</p>
              </div>
            </div>
          ))}
        </div>
        <ChevronRight
          className="absolute top-0 bottom-0 right-2 z-40 m-auto h-full w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover:opacity-100 bg-black/50 hover:bg-black/70 rounded-r-md"
          onClick={() => handleClick('right')}
        />
      </div>

      {selectedMovie && (
        <Modal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
};

export default Row;
