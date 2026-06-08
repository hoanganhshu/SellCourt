"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3">
      <AnimatePresence>
        {expanded &&
          contacts.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.8 }}
              transition={{ delay: i * 0.05 }}
              className={`group flex items-center gap-2 rounded-full ${item.bg} ${item.hover} pl-4 pr-5 py-3 text-white shadow-lg transition-colors`}
              aria-label={item.label}
            >
              <item.icon className="size-5" />
              <span className="text-sm font-semibold">{item.label}</span>
            </motion.a>
          ))}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setExpanded(!expanded)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex size-14 items-center justify-center rounded-full bg-[#111] text-white shadow-[0_8px_32px_#11111140] ring-4 ring-white/80"
        aria-label={expanded ? "Đóng liên hệ" : "Liên hệ hỗ trợ"}
        aria-expanded={expanded}
      >
        {expanded ? (
          <span className="text-xl leading-none">×</span>
        ) : (
          <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </motion.button>
    </div>
  );
}
