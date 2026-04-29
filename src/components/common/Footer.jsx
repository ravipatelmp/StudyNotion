import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">

      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* LOGO / ABOUT */}
        <div>
          <h2 className="text-2xl font-bold text-white">StudyNation</h2>
          <p className="mt-4 text-sm">
            Learn coding, build projects, and grow your career with our
            interactive learning platform.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="flex flex-col gap-2 text-sm">
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/careers">Careers</Link>
          </ul>
        </div>

        {/* RESOURCES */}
        <div>
          <h3 className="text-white font-semibold mb-4">Resources</h3>
          <ul className="flex flex-col gap-2 text-sm">
            <Link to="/courses">Courses</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/help">Help Center</Link>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4 text-xl">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaGithub /></a>
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-700 py-4 text-center text-sm">
        © {new Date().getFullYear()} StudyNation. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;