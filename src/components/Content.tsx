"use client";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import React from "react";

const Content: React.FC = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.25 },
        },
      }}
      className="w-full px-4 sm:px-6 md:max-w-4xl mx-auto mt-12"
    >
      {/* 🌿 শিরোনাম */}
      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        className="text-3xl sm:text-3xl md:text-3xl font-extrabold text-center leading-snug bg-gradient-to-r from-emerald-500 via-yellow-500 to-emerald-600 bg-clip-text text-transparent drop-shadow-md mb-6"
      >
        🌿 আমাদের পণ্যসমূহ
      </motion.h2>

      {/* 👉 বর্ণনা */}
      {/* 👉 বর্ণনা (শুধু ল্যাপটপ / ডেস্কটপে দেখাবে) */}
      <motion.p
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        className="hidden md:block text-lg sm:text-xl text-gray-700 font-medium leading-relaxed text-center mb-8"
      >
        প্রকৃতির সেরা উপহার থেকে বাছাই করা, খাঁটি ও স্বাস্থ্যসম্মত পণ্য —{" "}
        <span className="font-semibold text-emerald-600">Dream Hut</span> আপনার
        পরিবারের সুস্থতার বিশ্বস্ত সঙ্গী।
      </motion.p>

      {/* ✅ প্রোডাক্ট তালিকা */}
      <motion.ul
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {[
          "সরিষার তেল",
          "সরিষা ফুলের মধু",
          "লিচু ফুলের মধু",
          "নারিকেল তেল",
          "ঘি",
        ].map((item, idx) => (
          <motion.li
            key={idx}
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0 },
            }}
            className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-yellow-50 via-emerald-50 to-yellow-100 shadow-sm hover:shadow-md transition-all"
          >
            <span className="text-emerald-600 text-xl">✔</span>
            <span className="text-gray-900 font-semibold text-lg">{item}</span>
          </motion.li>
        ))}
      </motion.ul>

      {/* ✨ সহজ অর্ডার ব্লক */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }} // ✅ ধীরে ধীরে আসবে
        className="
          mt-10 w-full rounded-2xl shadow-lg
          bg-gradient-to-br from-emerald-100 via-yellow-50 to-emerald-100
          border border-emerald-200
          px-4 py-6 sm:px-6 sm:py-10
        "
      >
        {/* মোবাইল ভিউ */}
        <div className="block md:hidden">
          <p className="text-lg font-bold text-center text-emerald-700 mb-4">
            ✨ সহজ অর্ডার ✨
          </p>
          <ul className="space-y-3 text-gray-800 text-sm leading-snug">
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              <span>প্লাস (+) বাটনে ক্লিক করে পণ্য সিলেক্ট করুন।</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              <span>
                এরপর <span className="font-bold text-red-500">অর্ডার করুন</span>{" "}
                বাটনে যাচাই করুন।
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              <span>
                সব ঠিক থাকলে{" "}
                <span className="font-bold text-emerald-700">কনফার্ম</span>{" "}
                করুন।
              </span>
            </li>
          </ul>
        </div>

        {/* ডেস্কটপ / ল্যাপটপ ভিউ */}
        <div className="hidden md:block">
          <p className="text-2xl font-bold text-center text-emerald-700 mb-6">
            ✨ সহজ অর্ডার, ঝামেলাহীন কেনাকাটা! ✨
          </p>
          <ul className="space-y-5 text-lg text-gray-800 leading-relaxed">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              <span>
                শুধু প্লাস (+) বাটনে ক্লিক করে পণ্যের পরিমাণ সিলেক্ট করুন।
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              <span>
                এরপর{" "}
                <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 animate-[shine_3s_linear_infinite] drop-shadow-md whitespace-nowrap">
                  অর্ডার করুন
                </span>{" "}
                বাটনে যাচাই করুন – মোট মূল্য দেখুন।
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              <span>
                সব ঠিক থাকলে সাথে সাথে{" "}
                <span className="text-emerald-800 font-bold">কনফার্ম</span> করুন
                আর অর্ডার সম্পন্ন করুন!
              </span>
            </li>
          </ul>
        </div>

        {/* নিচের দিকে তীর */}
        <div className="flex justify-center mt-6">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="text-emerald-600"
          >
            <ChevronDown size={38} strokeWidth={4} className="drop-shadow-lg" />
          </motion.div>
        </div>
      </motion.div>

      {/* Shine animation */}
      <style>{`
        @keyframes shine {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </motion.div>
  );
};

export default Content;
