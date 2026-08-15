import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { twMerge } from "tailwind-merge";
import Logo from "../Logo/Logo";
import PageScrollProgressBar from "../PageScrollProgressBar/PageScrollProgressBar";

const Navigation = ({ className }) => {
  return (
    <>
      <PageScrollProgressBar />
      <header className={twMerge(className, "sticky top-[2px] z-20 w-full border-b border-slate-200 bg-white/95 backdrop-blur") }>
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
          <Link to="/" className="flex items-center gap-3 text-slate-800">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-sm font-semibold">
              <Logo />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold leading-none text-slate-800 sm:text-base">RC Crop Print</div>
              <div className="text-[11px] text-slate-500 sm:text-xs">Crop, arrange, and export print-ready image sheets</div>
            </div>
          </Link>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              Workspace
            </span>
          </div>
        </div>
      </header>
    </>
  );
};

Navigation.propTypes = {
  className: PropTypes.string,
};

export default Navigation;
