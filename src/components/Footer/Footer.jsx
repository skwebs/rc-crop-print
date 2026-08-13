import { Link } from "react-router-dom";
import Logo from "../Logo/Logo";
const Footer = () => (
  <footer className="m-4 rounded-lg bg-white shadow dark:bg-gray-900">
    {" "}
    <div className="mx-auto max-w-screen-xl p-4">
      {" "}
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        {" "}
        <Link to="/">
          {" "}
          <Logo />{" "}
        </Link>{" "}
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {" "}
          © {new Date().getFullYear()}{" "}
          <a
            href="https://skwebs.github.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {" "}
            SK Webs{" "}
          </a>{" "}
          . All Rights Reserved.{" "}
        </p>{" "}
      </div>{" "}
    </div>{" "}
  </footer>
);
export default Footer;
