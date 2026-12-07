"use client";
import { useEffect, useState } from "react";

/** Mobile only: a glass "Email" pill once the hero is out of view, hidden again at the contact section. */
export function FloatingContact({ email }: { email: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const contact = document.getElementById("contact");
    if (!hero) return;
    let pastHero = false;
    let atContact = false;
    const io = new IntersectionObserver((list) => {
      for (const e of list) {
        if (e.target === hero) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === contact) atContact = e.isIntersecting;
      }
      setShow(pastHero && !atContact);
    });
    io.observe(hero);
    if (contact) io.observe(contact);
    return () => io.disconnect();
  }, []);
  return (
    <a
      href={`mailto:${email}`}
      className={`glass fixed bottom-5 right-[4.75rem] z-40 inline-flex min-h-12 items-center rounded-full px-5 font-semibold transition-[opacity,translate] duration-300 motion-reduce:transition-none md:hidden ${
        show ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
    >
      Email Gideon
    </a>
  );
}
