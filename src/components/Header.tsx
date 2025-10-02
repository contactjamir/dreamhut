"use client";
import { motion, AnimatePresence } from "framer-motion";
import React, { useEffect, useState } from "react";
import CourierManIcon from "./CourierManIcon";
import PhoneCallIcon from "./PhoneCallIcon";
import Content from "./Content";

const subtitles: string[] = [
  "সুস্থতার সাথে প্রাকৃতিক বন্ধন",
  "প্রকৃতির সাথে নিবিড় সম্পর্ক",
];

const Header: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % subtitles.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-12 text-center px-4 overflow-hidden">
      <h1 className="relative flex items-center justify-center gap-6 md:gap-12 text-4xl md:text-6xl lg:text-7xl font-extrabold text-emerald-800 drop-shadow-2xl">
        {/* বামে courier man → শুধু ডেস্কটপে */}
        <motion.div
          animate={{ x: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
          className="text-emerald-600 hidden md:block flex-shrink-0"
        >
          <CourierManIcon size={56} />
        </motion.div>

        {/* মেইন টাইটেল */}
        <span
          className="relative inline-block text-transparent bg-clip-text 
  bg-gradient-to-r from-emerald-600 via-yellow-400 to-emerald-600 
  animate-[shine_3s_linear_infinite] 
  text-5xl md:text-7xl lg:text-8xl"
        >
          Dream Hut
        </span>

        {/* ডানে ফোন আইকন → শুধু ডেস্কটপে */}
        <a
          href="tel:01317671742"
          className="hidden md:flex items-center gap-2 text-yellow-600 hover:text-emerald-700 transition-colors flex-shrink-0"
        >
          <PhoneCallIcon size={56} />
          <span
            className="text-base font-bold tracking-wide px-3 py-1 
              bg-gradient-to-r from-yellow-400 to-emerald-500 
              text-white rounded-full shadow-lg animate-pulse"
          >
            এখনই কল করুন
          </span>
        </a>
      </h1>

      {/* মোবাইল ট্যাগলাইন */}
      <AnimatePresence>
        <motion.p
          key="tagline"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 15 }}
          transition={{ duration: 1 }}
          className="md:hidden mt-3 text-base font-extrabold 
            bg-gradient-to-r from-emerald-700 via-yellow-500 to-emerald-600 
            bg-clip-text text-transparent 
            tracking-wide drop-shadow-md 
            animate-shimmer"
        >
          আপনার স্বপ্নের সাথী
        </motion.p>
      </AnimatePresence>

      {/* সাবটাইটেল */}
      <div className="mt-4 h-10 justify-center items-center overflow-hidden hidden md:flex">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            className="text-lg md:text-xl lg:text-2xl font-medium drop-shadow-sm text-yellow-600 max-w-xl mx-auto break-words leading-snug"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
          >
            {subtitles[index]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* মোবাইল কল বাটন */}
      <div className="mt-8 md:hidden flex justify-center">
        <a
          href="tel:01317671742"
          className="flex items-center gap-3 px-5 py-3 
            bg-gradient-to-r from-yellow-400 to-emerald-500 
            text-white font-bold text-lg rounded-full 
            shadow-lg animate-bounce"
        >
          <PhoneCallIcon size={28} />
          কল করুন
        </a>
      </div>

      {/* Content সেকশন */}
      <Content />

      <style>{`
        @keyframes shine {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        span {
          background-size: 200% auto;
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .animate-shimmer {
          background-size: 200% auto;
          animation: shimmer 3s linear infinite;
          text-shadow: 0 0 10px rgba(255,255,255,0.6);
        }
      `}</style>
    </div>
  );
};

export default Header;
