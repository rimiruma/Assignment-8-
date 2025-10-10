import { FaGooglePlay } from "react-icons/fa6";
import { FaAppStore } from "react-icons/fa";
import HeroImage from "../../assets/hero.png";

const Banner = () => {
  return (
    <section className="bg-gradient-to-b from-base-100 to-indigo-100 py-20 relative overflow-hidden">
      <div className="text-center relative z-10 max-w-5xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          We Build{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
            Productive
          </span>{" "}
          Apps
        </h1>
        <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>

        <div className="flex justify-center gap-4 mb-16">
          <button className="btn btn-outline btn-primary"><FaGooglePlay className="text-lg" /> Google Play</button>
          <button className="btn btn-primary"><FaAppStore className="text-lg" /> App Store</button>
        </div>
        <div className="relative flex justify-center">
          <img
            src={HeroImage}
            alt="App Preview"
            className="w-[80%] md:w-[50%] rounded-3xl shadow-2xl border border-gray-100"
          />
        </div>
      </div>
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-12 px-4 md:px-10">
  <h1 className="text-center text-white text-2xl md:text-3xl font-bold mb-10">
    Trusted By Millions, Built For You
  </h1>

  <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-24 text-white text-center">
    <div className="flex flex-col items-center">
      <p className="text-base opacity-90">Total Downloads</p>
      <h2 className="text-4xl md:text-5xl font-extrabold my-1">29.6M</h2>
      <p className="text-sm opacity-80">21% More Than Last Month</p>
    </div>

    <div className="flex flex-col items-center">
      <p className="text-base opacity-90">Total Reviews</p>
      <h2 className="text-4xl md:text-5xl font-extrabold my-1">906K</h2>
      <p className="text-sm opacity-80">46% More Than Last Month</p>
    </div>

    <div className="flex flex-col items-center">
      <p className="text-base opacity-90">Active Apps</p>
      <h2 className="text-4xl md:text-5xl font-extrabold my-1">132+</h2>
      <p className="text-sm opacity-80">31 More Will Launch</p>
    </div>
  </div>
</div>
    </section>
  );
};

export default Banner;
