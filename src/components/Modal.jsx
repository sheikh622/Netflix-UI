import { X, Play, Plus, ThumbsUp } from 'lucide-react';

const Modal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div className="fixed z-50 inset-0 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />
      <div className="relative bg-[#181818] rounded-md shadow-2xl overflow-hidden w-full max-w-3xl transform transition-all scale-100 z-50">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 rounded-full bg-[#181818] hover:bg-white/10 transition"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        <div className="relative pt-[56.25%]">
          <img
            src={movie.backdrop}
            alt={movie.title}
            className="absolute top-0 left-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] opacity-100" />
          <div className="absolute bottom-10 left-10 flex space-x-3">
            <button className="flex items-center justify-center bg-white text-black font-semibold rounded-md py-2 px-6 hover:bg-white/80 transition">
              <Play fill="black" className="w-5 h-5 mr-2" />
              Play
            </button>
            <button className="p-2 border-2 border-gray-400 text-white rounded-full hover:border-white transition">
              <Plus className="w-5 h-5" />
            </button>
            <button className="p-2 border-2 border-gray-400 text-white rounded-full hover:border-white transition">
              <ThumbsUp className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-8 pb-12">
          <div className="flex justify-between items-start gap-8">
            <div className="space-y-4 max-w-[60%]">
              <h2 className="text-3xl font-bold">{movie.title}</h2>
              <div className="flex space-x-4 text-sm font-semibold text-green-500">
                <span>98% Match</span>
                <span className="text-gray-400 border border-gray-600 px-1">HD</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">{movie.overview}</p>
            </div>
            
            <div className="text-sm text-gray-400 space-y-2">
              <p>
                <span className="text-gray-500">Cast: </span>
                Some Actor, Another Actor
              </p>
              <p>
                <span className="text-gray-500">Genres: </span>
                Action, Thriller, Drama
              </p>
              <p>
                <span className="text-gray-500">This show is: </span>
                Ominous, Dark, Suspenseful
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
