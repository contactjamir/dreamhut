import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import React from "react";
import { XCircle, MessageCircle } from "lucide-react";

type OrderedItem = {
  id: string | number;
  title: string;
  qtyText: string;
  price: number;
};

type OrderModalProps = {
  orderedItems: OrderedItem[];
  total: number;
  onClose: () => void;
  onConfirm: () => void;
};

const OrderModal: React.FC<OrderModalProps> = ({
  orderedItems,
  total,
  onClose,
  onConfirm,
}) => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    // Body scroll lock
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-center items-center">
      {/* Modal */}
      <div
        className="w-full h-full sm:w-[460px] sm:h-auto max-h-[90vh] bg-gradient-to-b from-white to-emerald-50 shadow-xl sm:rounded-2xl flex flex-col p-5 animate-fadeIn"
        style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
      >
        {/* হেডার */}
        <h2 className="text-xl sm:text-2xl font-extrabold mb-4 text-emerald-700 text-center sm:text-left">
          🛒 আপনার অর্ডার
        </h2>

        {/* অর্ডার লিস্ট */}
        <ul className="mb-4 space-y-2 flex-1 overflow-y-auto pr-1 custom-scroll">
          {orderedItems.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center p-3 rounded-xl bg-white/80 hover:bg-emerald-50 border border-emerald-100 transition text-sm sm:text-base"
            >
              <span className="font-medium text-gray-700 truncate max-w-[65%]">
                {item.title}{" "}
                <span className="text-xs text-gray-500">({item.qtyText})</span>
              </span>
              <span className="font-semibold text-gray-900">৳{item.price}</span>
            </li>
          ))}
        </ul>

        {/* টোটাল */}
        <h3 className="text-base sm:text-lg font-bold mb-4 text-gray-800 border-t pt-3 border-gray-200 text-right">
          মোট: <span className="text-emerald-700">৳{total}</span>
        </h3>

        {/* বাটন সেকশন */}
        {/* বাটন সেকশন */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Cancel */}
          <Button
            variant="outline"
            className="order-2 sm:order-1 flex-1 flex items-center justify-center gap-2 border border-red-400 text-red-500 hover:bg-red-50 hover:text-red-600 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold transition"
            onClick={onClose}
          >
            <XCircle size={22} /> বাতিল
          </Button>

          {/* WhatsApp Confirm Button */}
          <Button
            className="order-1 sm:order-2 flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-base sm:text-lg py-3 sm:py-4 rounded-xl hover:from-green-600 hover:to-emerald-700 shadow-md transition transform hover:scale-[1.02]"
            onClick={onConfirm}
          >
            <MessageCircle size={22} />
            কনফার্ম করুন
          </Button>
        </div>
      </div>

      {/* Animation & Scrollbar */}
      <style>{`
        @keyframes fadeIn {
          from {
            transform: translateY(40px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
        .custom-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: #10b981;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default OrderModal;
