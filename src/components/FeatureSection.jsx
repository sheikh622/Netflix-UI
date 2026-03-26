const features = [
  {
    title: 'Enjoy on your TV.',
    subtitle: 'Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.',
    img: 'https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/tv.png',
  },
  {
    title: 'Download your shows to watch offline.',
    subtitle: 'Save your favorites easily and always have something to watch.',
    img: 'https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/mobile-0819.jpg',
  },
  {
    title: 'Watch everywhere.',
    subtitle: 'Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV without paying more.',
    img: 'https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/device-pile.png',
  },
];

const FeatureSection = () => {
  return (
    <div className="bg-black py-12 md:py-20 border-b-8 border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-10">More Reasons to Join</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-gradient-to-br from-[#192247] to-[#210e17] rounded-xl p-6 text-white text-center md:text-left shadow-2xl hover:scale-105 transition duration-300">
              <h3 className="text-xl md:text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 mb-6">{feature.subtitle}</p>
              <div className="flex justify-end pr-4">
                 <img src={feature.img} alt={feature.title} className="w-24 h-24 object-contain" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureSection;
