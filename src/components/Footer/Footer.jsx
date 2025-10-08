import { Link } from "react-router";
import logo from '../../assets/logo.png'
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
      <nav>
        <div className="flex">
          <img src={logo} alt="logo" className="w-10 h-10" />
          <Link to="/" className="btn btn-ghost text-xl font-bold normal-case text-primary">
            HERO.IO
          </Link>
          
        </div>
        <p>Collaborate on projects in real time with shared boards and chat.<br></br> Collaborate on projects in real time with shared boards and chat.</p>
      </nav>
      <nav>
        <h6 className="footer-title">Company</h6>
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Contact</a>
        <a className="link link-hover">Jobs</a>
        <a className="link link-hover">Press kit</a>
      </nav>
      <nav>
        <h6 className="footer-title">Company</h6>
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Contact</a>
        <a className="link link-hover">Jobs</a>
        <a className="link link-hover">Press kit</a>
      </nav>
      <nav>
        <h6 className="footer-title">Social Link</h6>
        <a className="link link-hover bg-white text-black p-1 rounded-full"><FaXTwitter /></a>
        <a className="link link-hover"><FaLinkedin /></a>
        <a className="link link-hover"><FaFacebook /></a>
      </nav>
    </footer>
  );
};

export default Footer;