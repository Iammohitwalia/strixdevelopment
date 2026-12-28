"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "@/components/Icon";
import { nav } from "@/content/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="sticky top-3.5 z-50 -mb-[82px] mt-3.5 h-[68px] px-3 md:px-6">
      <nav className="mx-auto flex h-full max-w-[1240px] items-center justify-between rounded-full border border-white/15 bg-neutral-900/80 pr-3 pl-6 text-white shadow-2xl backdrop-blur-lg">
        <Link href="/">
          <Image src="/brand/logo.png" alt="Strix Development Pvt Ltd" width={134} height={34} priority />
        </Link>
        <div className="hidden gap-8 text-[15px] font-medium lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={path === item.href ? "page" : undefined} className="nav-link">
              {item.label}
            </Link>
          ))}
        </div>
        <Link href="/contact" className="hidden rounded-full bg-brand px-5 py-3.5 text-[15px] font-bold lg:block">Start a project</Link>
        <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full bg-brand lg:hidden">
          <Icon d="M4 7h16M4 12h16M4 17h16" />
        </button>
      </nav>
      {open && (
        <div className="absolute inset-x-3 top-[74px] rounded-3xl border border-neutral-700 bg-neutral-900 p-2 text-white lg:hidden">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={path === item.href ? "page" : undefined} className="flex items-center gap-3 rounded-2xl p-3.5 font-semibold aria-[current=page]:bg-brand">
              <Icon d={item.icon} />
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
