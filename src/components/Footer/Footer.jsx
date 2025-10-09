// import { Link } from "react-router";

// import { FaXTwitter } from "react-icons/fa6";
// import { FaLinkedin } from "react-icons/fa";
// import { FaFacebook } from "react-icons/fa";


// const Footer = () => {
//   return (
//     <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
//       <nav>
//         <div className="flex">
//           <img src={logo} alt="logo" className="w-10 h-10" />
//           <Link to="/" className="btn btn-ghost text-xl font-bold normal-case text-primary">
//             HERO.IO
//           </Link>
          
//         </div>
//         <p>Collaborate on projects in real time with shared boards and chat.<br></br> Collaborate on projects in real time with shared boards and chat.</p>
//       </nav>
//       <nav>
//         <h6 className="footer-title">Company</h6>
//         <a className="link link-hover">About us</a>
//         <a className="link link-hover">Contact</a>
//         <a className="link link-hover">Jobs</a>
//         <a className="link link-hover">Press kit</a>
//       </nav>
//       <nav>
//         <h6 className="footer-title">Company</h6>
//         <a className="link link-hover">About us</a>
//         <a className="link link-hover">Contact</a>
//         <a className="link link-hover">Jobs</a>
//         <a className="link link-hover">Press kit</a>
//       </nav>
//       <nav>
//         <h6 className="footer-title">Social Link</h6>
//         <a className="link link-hover bg-white text-black p-1 rounded-full"><FaXTwitter /></a>
//         <a className="link link-hover bg-white text-black p-1 rounded-full"><FaLinkedin /></a>
//         <a className="link link-hover bg-white text-black p-1 rounded-full "><FaFacebook /></a>
//       </nav>
//     </footer>
//   );
// };

// export default Footer;


import { Link } from 'react-router';
import logo from '../../assets/logo.png'

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-[1100px] mx-auto px-6 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          
          <div className="md:col-span-2">
            <div className='flex'>
              <img src={logo} alt="logo" className="w-10 h-10" />
              <Link to="/" className="btn btn-ghost text-xl font-bold normal-case text-primary text-white">HERO.IO</Link>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
              when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>

          <div>
            <h6 className="text-white font-semibold mb-4">Company</h6>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Our Mission</a></li>
              <li><a href="#" className="hover:text-white">Contact Sales</a></li>
            </ul>
          </div>
          <div>
            <h6 className="text-white font-semibold mb-4">Services</h6>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Products & Services</a></li>
              <li><a href="#" className="hover:text-white">Customer Stories</a></li>
              <li><a href="#" className="hover:text-white">Download Apps</a></li>
            </ul>
          </div>
          <div>
            <h6 className="text-white font-semibold mb-4">Information</h6>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white">Join Us</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 my-8"></div>
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <p className="text-sm text-gray-400">
            © 2025 CS — Ticket System. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex flex-wrap justify-center md:justify-end gap-6">
            <a href="#" className="hover:text-white flex items-center gap-2 text-sm">
              🌐 @CS — Ticket System
            </a>
            <a href="#" className="hover:text-white flex items-center gap-2 text-sm">
              💼 @CS — Ticket System
            </a>
            <a href="#" className="hover:text-white flex items-center gap-2 text-sm">
              📘 @CS — Ticket System
            </a>
            <a href="mailto:support@cst.com" className="hover:text-white flex items-center gap-2 text-sm">
              ✉️ support@cst.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
