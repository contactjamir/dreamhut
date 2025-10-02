import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface CustomNoteCardProps {
  whatsappNumber: string;
}

export default function CustomNoteCard({
  whatsappNumber,
}: CustomNoteCardProps) {
  return (
    <div
      className="shadow-xl rounded-2xl border relative overflow-hidden 
                 bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 flex flex-col"
    >
      {/* Decorative Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.4),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.4),transparent_50%)]" />

      {/* Content */}
      <div className="relative z-10 flex-1 max-w-[640px] mx-auto text-center px-4 sm:px-6 md:px-10 py-8 sm:py-10 md:py-12">
        {/* Header / Badge */}
        <div
          className="inline-block mb-6 px-5 py-2 rounded-full 
                        bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 shadow-lg"
        >
          <span className="text-white text-lg sm:text-xl md:text-2xl font-semibold tracking-wide drop-shadow">
            💡 বিশেষ তথ্য
          </span>
        </div>

        {/* Message */}
        <p
          className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed 
                      text-gray-800 font-medium"
        >
          আমাদের প্রস্তাবিত পরিমাণ ছাড়াও{" "}
          <span className="font-semibold text-indigo-700">
            আপনার প্রয়োজন অনুযায়ী আরও কম
          </span>{" "}
          অর্ডার করতে পারবেন। সুবিধামতো পরিমাণে অর্ডারের জন্য সরাসরি আমাদের সাথে
          যোগাযোগ করুন।
        </p>
      </div>

      {/* Bottom WhatsApp Button (Separate Section) */}
      <div className="relative z-20 flex justify-center py-3">
        {/* Glow Effect */}
        <div className="absolute w-20 h-20 rounded-full bg-green-400/40 blur-2xl animate-pulse" />

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() =>
                  window.open(
                    `https://wa.me/88${whatsappNumber}?text=${encodeURIComponent(
                      "আমি প্রস্তাবিত পরিমাণের বাইরে নিতে চাই"
                    )}`,
                    "_blank"
                  )
                }
                className="relative w-14 h-14 rounded-full bg-green-500 flex items-center justify-center 
                           shadow-lg transition-all duration-300 hover:bg-green-600 hover:scale-110"
              >
                <MessageCircle className="text-white w-7 h-7" />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              side="top"
              className="bg-green-600 text-white font-semibold px-3 py-2 rounded-lg shadow-lg text-sm"
            >
              WhatsApp এ যোগাযোগ করুন
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
}
