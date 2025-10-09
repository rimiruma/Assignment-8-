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
      <div className=" h-[200px] bg-gradient-to-r from-[#632EE3] to-[#9F62F2] flex flex-col justify-start px-6 py-4">
        <h1 className="text-center text-white text-xl font-semibold mb-6">
          Trusted by Millions, Built for You
        </h1>

        <div className="flex justify-around text-white">
          <div className="text-center">
            <p className="font-medium">Total Downloads</p>
            <p className="text-2xl font-bold">29.6M</p>
            <p className="text-sm opacity-80">21% more than last month</p>
          </div>

          <div className="text-center">
            <p className="font-medium">Total Reviews</p>
            <p className="text-2xl font-bold">906K</p>
            <p className="text-sm opacity-80">46% more than last month</p>
          </div>

          <div className="text-center">
            <p className="font-medium">Active Apps</p>
            <p className="text-2xl font-bold">132+</p>
            <p className="text-sm opacity-80">31 more will launch</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
