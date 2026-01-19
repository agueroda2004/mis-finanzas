import React from "react";
import { useState } from "react";
import toast from "react-hot-toast";
import { NavLink } from "react-router";

function Header() {
  const [activeLink, setActiveLink] = useState("/");
  return (
    <header className="w-full h-16 bg-white/80 backdrop-blur-sm flex items-center justify-between border px-36 border-b border-slate-200">
      {/* Logo / Title */}
      <div className="flex items-center gap-3 text-primary">
        <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
          <span className="material-symbols-outlined">
            account_balance_wallet
          </span>
        </div>
        <h2 className="text-black text-2xl font-black leading-tight tracking-tight">
          Mis Finanzas
        </h2>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex items-center gap-8">
        <NavLink
          to="/"
          className={
            activeLink === "/"
              ? "text-primary text-sm font-bold border-b-2 border-primary pb-1"
              : "text-slate-500 text-sm font-medium hover:text-primary transition-colors"
          }
          onClick={() => setActiveLink("/")}
        >
          Dashboard
        </NavLink>
        {/* <NavLink
          to="/categories"
          className={
            activeLink === "/categories"
              ? "text-primary text-sm font-bold border-b-2 border-primary pb-1"
              : "text-slate-500 text-sm font-medium hover:text-primary transition-colors"
          }
          onClick={() => {
            setActiveLink("/categories");
            toast("Categories page is under construction!", { icon: "🚧" });
          }}
        >
          Categories
        </NavLink> */}
      </nav>
    </header>
  );
}

export default Header;
