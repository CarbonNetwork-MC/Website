"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Downloads", href: "/downloads" },
];

export default function MobileNav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Sluit de drawer na navigatie
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Voorkom scrollen achter de drawer
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Deze knop kun je positioneren via de parent */}
      <div className="lg:hidden flex items-center justify-between rounded-md bg-white shadow-md px-4 py-2 mb-4">
        <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Menu openen"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="flex items-center justify-center"
        >
            <i className="fi fi-rr-menu-burger" />
        </button>

        {/* IP */}
        <div className="lg:hidden bg-emerald-400 text-black text-sm font-medium px-4 py-2 rounded-2xl">
            <span>play.carbonnetwork.net</span>
        </div>
      </div>

      {/* Achtergrond-overlay */}
      <button
        type="button"
        aria-label="Menu sluiten"
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity lg:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <nav
        id="mobile-navigation"
        aria-label="Mobiele navigatie"
        className={`fixed left-0 top-0 z-50 flex h-dvh w-72 flex-col bg-white p-4 shadow-xl transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Image
            src="/logo.png"
            alt="Logo"
            width={120}
            height={120}
            className="rounded-full"
            priority
          />

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Menu sluiten"
            className="rounded-md p-2 text-2xl hover:bg-gray-200"
          >
            &times;
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "rounded-md bg-emerald-400 p-2 font-monocraft-bold"
                    : "rounded-md p-2 text-gray-700 hover:bg-gray-200 hover:text-gray-900"
                }
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}