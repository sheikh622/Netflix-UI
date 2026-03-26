const Footer = () => {
  return (
    <footer className="w-full text-gray-500 py-10 px-4 md:px-12 xl:px-32 bg-[#141414] text-sm">
      <p className="mb-4">Questions? Call 1-844-505-2993</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <ul className="space-y-2">
          <li className="hover:underline cursor-pointer">FAQ</li>
          <li className="hover:underline cursor-pointer">Investor Relations</li>
          <li className="hover:underline cursor-pointer">Ways to Watch</li>
          <li className="hover:underline cursor-pointer">Corporate Information</li>
          <li className="hover:underline cursor-pointer">Only on Netflix</li>
        </ul>
        <ul className="space-y-2">
          <li className="hover:underline cursor-pointer">Help Center</li>
          <li className="hover:underline cursor-pointer">Jobs</li>
          <li className="hover:underline cursor-pointer">Terms of Use</li>
          <li className="hover:underline cursor-pointer">Contact Us</li>
        </ul>
        <ul className="space-y-2">
          <li className="hover:underline cursor-pointer">Account</li>
          <li className="hover:underline cursor-pointer">Redeem Gift Cards</li>
          <li className="hover:underline cursor-pointer">Privacy</li>
          <li className="hover:underline cursor-pointer">Speed Test</li>
        </ul>
        <ul className="space-y-2">
          <li className="hover:underline cursor-pointer">Media Center</li>
          <li className="hover:underline cursor-pointer">Buy Gift Cards</li>
          <li className="hover:underline cursor-pointer">Cookie Preferences</li>
          <li className="hover:underline cursor-pointer">Legal Notices</li>
        </ul>
      </div>

      <div className="flex space-x-2 mt-8">
        <select className="bg-black text-white p-2 border border-gray-600 rounded">
          <option>English</option>
          <option>Spanish</option>
        </select>
      </div>
      <p className="mt-4">Netflix UI Clone</p>
    </footer>
  );
};

export default Footer;
