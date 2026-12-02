"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/assets/images/logo.svg";
import HamburgerMenu from "../ui/HamburgerMenu";
import NavigationLink from "./NavigationLink";

const links = [
  { href: "/#About", label: "About" },
  { href: "/#Projects", label: "Projects" },
  { href: "/#Contact", label: "Contact" },
];

function Navigation() {
  const [scrolling, setScrolling] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolling(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full transition-all duration-300 z-20 ${
        scrolling ? "bg-transparent sticky top-0" : "relative"
      } flex justify-center`}
    >
      <div
        className={`
          mx-auto mt-2.5 w-[calc(91.666667%+2rem)] max-w-[calc(1280px+2rem)] lg:w-[calc(83.333333%+2rem)]
          px-4 py-4 rounded-xl
          transition-all duration-300
          flex items-center justify-between
          ${scrolling ? "bg-black/90" : "bg-transparent border-none"}
        `}
      >
        <nav className="flex justify-between items-center text-white font-blackhawk w-full">
          {/* Logo */}
          <div>
            <Link href="/">
              <Image src={Logo} width={40} height={40} alt="Daniel Jimenez" />
            </Link>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex space-x-4 uppercase lg:text-xl">
            {links.map((link) => (
              <NavigationLink
                href={link.href}
                key={link.href}
                scrolled={scrolling}
              >
                {link.label}
              </NavigationLink>
            ))}
          </div>

          {/* Hamburger */}
          <div className="md:hidden">
            <HamburgerMenu
              toggleMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
              isOpen={mobileMenuOpen}
            />
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute inset-x-0 top-20 z-30 mx-auto flex w-11/12 flex-col items-end gap-2 rounded-xl bg-black p-4 font-blackhawk text-2xl shadow-xl animate-fade-slide-in">
          {links.map((link) => (
            <NavigationLink
              href={link.href}
              key={link.href}
              onClick={() => setMobileMenuOpen(false)}
              scrolled={true}
              className="py-2"
            >
              {link.label}
            </NavigationLink>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navigation;
