"use client";

import ResizableNavbar from "../ui/ResizableNavbar";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-choose" },
  { label: "Industries", href: "#industries" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  return <ResizableNavbar navItems={navItems} logo="Rimaltics" />;
}
