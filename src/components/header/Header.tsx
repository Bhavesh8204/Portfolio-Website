"use client";

import React, { useEffect, useState } from "react";
import "./header.css";

const navItems = [
  { href: "#home", label: "Home", icon: "uil-estate" },
  { href: "#about", label: "About", icon: "uil-user" },
  { href: "#skills", label: "Skills", icon: "uil-file-alt" },
  { href: "#experience", label: "Experience", icon: "uil-briefcase-alt" },
  { href: "#portfolio", label: "Projects", icon: "uil-scenery" },
  { href: "#performance", label: "Performance", icon: "uil-tachometer-fast-alt" },
  { href: "#contact", label: "Contact", icon: "uil-message" },
];

const Header: React.FC = () => {
  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector(".header");
      if (window.scrollY >= 80) {
        header?.classList.add("scroll-header");
      } else {
        header?.classList.remove("scroll-header");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [Toggle, showMenu] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<string>("#home");

  return (
    <header className="header">
      <nav className="nav container">
        <a href="#home" className="nav_logo">
          Bhavesh Jalandhara
        </a>

        <div className={Toggle ? "nav_menu show-menu" : "nav_menu"}>
          <ul className="nav_list grid">
            {navItems.map((item) => (
              <li className="nav_item" key={item.href}>
                <a
                  href={item.href}
                  onClick={() => {
                    setActiveNav(item.href);
                    showMenu(false);
                  }}
                  className={
                    activeNav === item.href
                      ? "nav_link active-link"
                      : "nav_link"
                  }
                >
                  <i className={`uil ${item.icon} nav_icon`}></i> {item.label}
                </a>
              </li>
            ))}
          </ul>

          <i
            className="uil uil-times nav_close"
            onClick={() => {
              showMenu(!Toggle);
            }}
          ></i>
        </div>

        <div
          className="nav_toggle"
          onClick={() => {
            showMenu(!Toggle);
          }}
        >
          <i className="uil uil-apps"></i>
        </div>
      </nav>
    </header>
  );
};

export default Header;
