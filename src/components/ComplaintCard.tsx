import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, ArrowRight } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import React from "react";

// Props টাইপ
type ComplaintCardProps = {
  whatsappNumber: string | number; // string বা number দুইটাই সাপোর্ট করবে
};

const ComplaintCard: React.FC<ComplaintCardProps> = ({ whatsappNumber }) => {
  const colors = ["#FFFB00", "#FF5C5C", "#5CFFB0", "#5CC0FF", "#FF9BFF"]; // colorful particles

  return (
    <div className="flex justify-center relative">
      <div className="relative mt-10 w-full max-w-lg">
        {/* Animated gradient background with particles */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-500 animate-gradient-x"></div>

          {/* Wave SVG */}
          <svg
            className="absolute bottom-0 left-0 w-full h-16 sm:h-24 text-white/40 animate-wave"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              fill="currentColor"
              fillOpacity="0.4"
              d="M0,64L48,80C96,96,192,128,288,138.7C384,149,480,139,576,144C672,149,768,171,864,176C960,181,1056,171,1152,176C1248,181,1344,203,1392,213.3L1440,224L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
            ></path>
          </svg>

          {/* Small colorful floating particles */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-80"
              style={{
                width: `${Math.random() * 3 + 2}px`,
                height: `${Math.random() * 3 + 2}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                backgroundColor:
                  colors[Math.floor(Math.random() * colors.length)],
                animation: `float${i} ${
                  Math.random() * 4 + 4
                }s ease-in-out infinite alternate`,
              }}
            ></div>
          ))}
        </div>

        {/* Card */}
        <Card className="relative z-10 rounded-3xl shadow-2xl border-0 bg-white/80 backdrop-blur-md hover:scale-105 transition-transform duration-500">
          {/* Header */}
          <CardHeader className="flex flex-col items-center text-center pb-2">
            <MessageCircle className="w-10 h-10 sm:w-12 sm:h-12 text-purple-600 mb-2 animate-bounce" />
            <CardTitle className="text-lg sm:text-2xl font-bold text-gray-800">
              অভিযোগ / মতামত
            </CardTitle>
          </CardHeader>

          {/* Content */}
          <CardContent className="p-4 sm:p-6 text-center">
            <p className="text-gray-700 mb-5 text-sm sm:text-base leading-relaxed">
              আপনার কোনো{" "}
              <span className="font-semibold">অভিযোগ, মতামত বা প্রস্তাব</span>{" "}
              থাকলে আমাদের সাথে সরাসরি যোগাযোগ করুন।
            </p>
            <a
              href={`https://wa.me/88${whatsappNumber}?text=${encodeURIComponent(
                "হ্যালো, আমার একটি অভিযোগ / মতামত শেয়ার করতে চাই।"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white font-semibold shadow-md hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 transition-all duration-300 text-sm sm:text-base"
            >
              <SiWhatsapp className="w-4 h-4 sm:w-5 sm:h-5" />
              WhatsApp এ অভিযোগ করুন
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </CardContent>
        </Card>
      </div>

      {/* Tailwind CSS animations */}
      <style>{`
        @keyframes wave {
          0% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(-50px);
          }
          100% {
            transform: translateX(0);
          }
        }
        .animate-wave {
          animation: wave 6s ease-in-out infinite;
        }

        @keyframes gradient-x {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 8s ease infinite;
        }

        ${[...Array(20)]
          .map(
            (_, i) => `@keyframes float${i} {
              0% { transform: translateY(0) }
              50% { transform: translateY(-${Math.random() * 15 + 5}px) }
              100% { transform: translateY(0) }
            }`
          )
          .join("\n")}
      `}</style>
    </div>
  );
};

export default ComplaintCard;
