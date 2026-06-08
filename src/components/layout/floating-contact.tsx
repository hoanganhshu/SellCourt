"use client";

import { motion } from "framer-motion";

function ZaloIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.48 2 2 5.58 2 10c0 2.54 1.19 4.81 3.05 6.27L4 22l6.02-2.36C10.62 19.87 11.29 20 12 20c5.52 0 10-3.58 10-8s-4.48-8-10-8zm0 14.5c-.55 0-1.09-.06-1.61-.17l-.36-.08-2.58 1.01 1-2.38-.24-.37A6.44 6.44 0 0 1 5.5 10C5.5 6.91 8.41 4.5 12 4.5S18.5 6.91 18.5 10 15.59 16.5 12 16.5z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const contacts = [
  {
    name: "Zalo",
    href: "https://zalo.me/0901234567",
    bg: "bg-[#0068FF]",
    hover: "hover:bg-[#0058d9]",
    icon: ZaloIcon,
    label: "Chat Zalo",
  },
  {
    name: "Facebook",
    href: "https://m.me/websellcourt",
    bg: "bg-[#1877F2]",
    hover: "hover:bg-[#1464d0]",
    icon: FacebookIcon,
    label: "Nhắn Facebook",
  },
];

export function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3">
      {contacts.map((item, i) => (
        <motion.a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.12, type: "spring", stiffness: 260, damping: 20 }}
          whileHover={{ scale: 1.06, x: -4 }}
          whileTap={{ scale: 0.95 }}
          className={`group flex items-center gap-2 rounded-full ${item.bg} ${item.hover} pl-4 pr-5 py-3 text-white shadow-lg transition-colors`}
          aria-label={item.label}
        >
          <item.icon className="size-5" />
          <span className="text-sm font-semibold">{item.label}</span>
        </motion.a>
      ))}
    </div>
  );
}
