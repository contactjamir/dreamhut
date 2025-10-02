import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Minus, Plus, ShoppingCart, RefreshCcw } from "lucide-react";

import Header from "./Header";
import ProductCard from "./ProductCard";
import OrderModal from "./OrderModal";
import ComplaintCard from "./ComplaintCard";
import CustomNoteCard from "./CustomNoteCard";

// ---------- Types ----------
interface OrderedItem {
  id: string;
  title: string;
  qtyText: string;
  price: number;
}

export default function DreamHut() {
  // ---------- সব state ----------
  const [mustardOilPack, setMustardOilPack] = useState<number>(0);
  const [mustardOilLiter, setMustardOilLiter] = useState<number>(0);
  const [mustardHoneyKg, setMustardHoneyKg] = useState<number>(0);
  const [mustardHoneyHalf, setMustardHoneyHalf] = useState<number>(0);
  const [lichuHoneyKg, setLichuHoneyKg] = useState<number>(0);
  const [lichuHoneyHalf, setLichuHoneyHalf] = useState<number>(0);
  const [coconutOilLiter, setCoconutOilLiter] = useState<number>(0);
  const [coconutOilHalf, setCoconutOilHalf] = useState<number>(0);
  const [gheeKg, setGheeKg] = useState<number>(0);
  const [gheeHalf, setGheeHalf] = useState<number>(0);

  const [showOrderModal, setShowOrderModal] = useState<boolean>(false);
  const [showWarning, setShowWarning] = useState<boolean>(false);

  const whatsappNumber: string = "01317671742";

  // ---------- Helper ----------
  const autoShift = (
    halfCount: number,
    setHalf: React.Dispatch<React.SetStateAction<number>>,
    fullCount: number,
    setFull: React.Dispatch<React.SetStateAction<number>>
  ): void => {
    if (halfCount >= 2) {
      setHalf(0);
      setFull(fullCount + 1);
    }
  };

  // ---------- Total ----------
  const total: number =
    mustardOilPack * 1400 +
    mustardOilLiter * 280 +
    mustardHoneyKg * 500 +
    mustardHoneyHalf * 250 +
    lichuHoneyKg * 600 +
    lichuHoneyHalf * 300 +
    coconutOilLiter * 1400 +
    coconutOilHalf * 700 +
    gheeKg * 1300 +
    gheeHalf * 650;

  // ---------- Ordered Items ----------
  const orderedItems: OrderedItem[] = [];
  if (mustardOilPack > 0) {
    orderedItems.push({
      id: "mustard_pack",
      title: "সরিষার তেল (5 L প্যাক)",
      qtyText: `${mustardOilPack * 5} লিটার`,
      price: mustardOilPack * 1400,
    });
  }
  if (mustardOilLiter > 0) {
    orderedItems.push({
      id: "mustard_l",
      title: "সরিষার তেল (1 L প্যাক)",
      qtyText: `${mustardOilLiter} লিটার`,
      price: mustardOilLiter * 280,
    });
  }
  if (mustardHoneyKg > 0 || mustardHoneyHalf > 0) {
    orderedItems.push({
      id: "mustard_honey",
      title: "সরিষা ফুলের মধু",
      qtyText: `${mustardHoneyKg} কেজি + ${mustardHoneyHalf * 0.5} কেজি`,
      price: mustardHoneyKg * 500 + mustardHoneyHalf * 250,
    });
  }
  if (lichuHoneyKg > 0 || lichuHoneyHalf > 0) {
    orderedItems.push({
      id: "lichu_honey",
      title: "লিচু ফুলের মধু",
      qtyText: `${lichuHoneyKg} কেজি + ${lichuHoneyHalf * 0.5} কেজি`,
      price: lichuHoneyKg * 600 + lichuHoneyHalf * 300,
    });
  }
  if (coconutOilLiter > 0 || coconutOilHalf > 0) {
    orderedItems.push({
      id: "coconut_oil",
      title: "নারিকেল তেল",
      qtyText: `${coconutOilLiter} লিটার + ${coconutOilHalf * 0.5} লিটার`,
      price: coconutOilLiter * 1400 + coconutOilHalf * 700,
    });
  }
  if (gheeKg > 0 || gheeHalf > 0) {
    orderedItems.push({
      id: "ghee",
      title: "ঘি",
      qtyText: `${gheeKg} কেজি + ${gheeHalf * 0.5} কেজি`,
      price: gheeKg * 1300 + gheeHalf * 650,
    });
  }

  // ---------- WhatsApp Message ----------
  const buildWhatsAppMessage = (): string => {
    const lines: string[] = ["হ্যালো, আমি অর্ডার করতে চাই:"];
    orderedItems.forEach((it) => {
      lines.push(`• ${it.title}: ${it.qtyText} ✅ (৳${it.price})`);
    });
    lines.push(`\nমোট: ৳${total}`);
    return lines.join("\n");
  };

  const handleOrder = (): void => {
    if (total === 0) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 2500);
      return;
    }
    setShowOrderModal(true);
  };

  const confirmAndSendWhatsApp = (): void => {
    const msg = buildWhatsAppMessage();
    window.open(
      `https://wa.me/88${whatsappNumber}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
    setShowOrderModal(false);
  };

  const handleReset = (): void => {
    setMustardOilPack(0);
    setMustardOilLiter(0);
    setMustardHoneyKg(0);
    setMustardHoneyHalf(0);
    setLichuHoneyKg(0);
    setLichuHoneyHalf(0);
    setCoconutOilLiter(0);
    setCoconutOilHalf(0);
    setGheeKg(0);
    setGheeHalf(0);
  };

  // ---------- Render ----------
  return (
    <div
      className="min-h-screen p-4 flex flex-col items-center"
      style={{
        background:
          "linear-gradient(180deg, #fffaf0 0%, #fef3e8 30%, #eafaf1 100%)",
      }}
    >
      <Header />

      {/* Products grid */}
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 w-full max-w-6xl">
        {/* Mustard oil */}
        <Card className="shadow-lg rounded-2xl bg-gradient-to-br from-yellow-50 to-yellow-100 border">
          <CardContent className="p-5 flex flex-col items-center">
            <img
              src="/images/oil.jpg"
              alt="Mustard Oil"
              className="w-28 h-32 object-contain mb-2 drop-shadow"
            />
            <h2 className="text-lg font-bold text-yellow-800">সরিষার তেল</h2>
            <p className="text-gray-700 mt-2">5 L প্যাক ৳1400</p>
            <div className="flex items-center space-x-2 mb-2">
              <Button
                size="icon"
                className={`shiny-btn-icon w-12 h-12 sm:w-9 sm:h-9 rounded-full ${
                  mustardOilPack > 0
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : ""
                }`}
                onClick={() =>
                  setMustardOilPack(Math.max(0, mustardOilPack - 1))
                }
              >
                <Minus />
              </Button>
              <span className="font-semibold text-base">
                {mustardOilPack * 5} L
              </span>
              <Button
                size="icon"
                className={`shiny-btn-icon w-12 h-12 sm:w-9 sm:h-9 rounded-full ${
                  mustardOilPack > 0
                    ? "bg-green-500 text-white hover:bg-green-600"
                    : ""
                }`}
                onClick={() => setMustardOilPack(mustardOilPack + 1)}
              >
                <Plus />
              </Button>
            </div>
            <p className="text-gray-700">1 L প্যাক ৳280</p>
            <div className="flex items-center space-x-2">
              <Button
                size="icon"
                className={`shiny-btn-icon w-12 h-12 sm:w-9 sm:h-9 rounded-full ${
                  mustardOilLiter > 0
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : ""
                }`}
                onClick={() =>
                  setMustardOilLiter(Math.max(0, mustardOilLiter - 1))
                }
              >
                <Minus />
              </Button>
              <span className="font-semibold text-base">
                {mustardOilLiter} L
              </span>
              <Button
                size="icon"
                className={`shiny-btn-icon w-12 h-12 sm:w-9 sm:h-9 rounded-full ${
                  mustardOilLiter > 0
                    ? "bg-green-500 text-white hover:bg-green-600"
                    : ""
                }`}
                onClick={() => setMustardOilLiter(mustardOilLiter + 1)}
              >
                <Plus />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Other products */}
        <ProductCard
          img="/images/sorisa-honey.jpg"
          title="সরিষা ফুলের মধু"
          priceKg={500}
          priceHalf={250}
          unit="kg"
          countKg={mustardHoneyKg}
          setCountKg={setMustardHoneyKg}
          countHalf={mustardHoneyHalf}
          setCountHalf={setMustardHoneyHalf}
          autoShift={autoShift}
          gradient="bg-gradient-to-br from-amber-50 to-orange-100"
        />

        <ProductCard
          img="/images/licu-honey.jpg"
          title="লিচু ফুলের মধু"
          priceKg={600}
          priceHalf={300}
          unit="kg"
          countKg={lichuHoneyKg}
          setCountKg={setLichuHoneyKg}
          countHalf={lichuHoneyHalf}
          setCountHalf={setLichuHoneyHalf}
          autoShift={autoShift}
          gradient="bg-gradient-to-br from-pink-50 to-pink-100"
        />

        <ProductCard
          img="/images/coconut-oil.jpg"
          title="নারিকেল তেল"
          priceKg={1400}
          priceHalf={700}
          unit="লিটার"
          countKg={coconutOilLiter}
          setCountKg={setCoconutOilLiter}
          countHalf={coconutOilHalf}
          setCountHalf={setCoconutOilHalf}
          autoShift={autoShift}
          gradient="bg-gradient-to-br from-teal-50 to-emerald-100"
        />

        {/* CustomNoteCard - শুধু ডেস্কটপ/ট্যাবলেট */}
        <div className="hidden sm:block">
          <CustomNoteCard whatsappNumber={whatsappNumber} />
        </div>

        <ProductCard
          img="/images/ghee.jpg"
          title="ঘি"
          priceKg={1300}
          priceHalf={650}
          unit="kg"
          countKg={gheeKg}
          setCountKg={setGheeKg}
          countHalf={gheeHalf}
          setCountHalf={setGheeHalf}
          autoShift={autoShift}
          gradient="bg-gradient-to-br from-amber-100 to-yellow-50"
        />
      </div>

      {/* Total & Buttons */}
      <div className="relative">
        {showWarning && (
          <div className="fixed top-10 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-red-600 via-pink-500 to-red-500 text-white font-extrabold text-xl px-8 py-4 rounded-3xl shadow-2xl z-50 flex items-center gap-3 animate-bounce-in">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v4m0 4h.01M12 2a10 10 0 110 20 10 10 0 010-20z"
              />
            </svg>
            অনুগ্রহ করে অন্তত একটি প্রোডাক্ট নির্বাচন করুন!
          </div>
        )}

        <div className="mt-8 text-center">
          <h3 className="text-2xl font-bold text-emerald-700">মোট: ৳{total}</h3>
          <div className="flex items-center gap-4 justify-center mt-4 flex-wrap">
            <Button
              onClick={handleOrder}
              className={`relative px-14 py-7 rounded-3xl text-white text-2xl font-bold flex items-center gap-4 
    shadow-[0_0_25px_rgba(16,185,129,0.6)] transition-all duration-300 ease-in-out overflow-hidden
    ${
      orderedItems.length > 0
        ? "bg-gradient-to-r from-green-500 to-green-600 hover:scale-110 active:scale-95 animate-bounce"
        : "bg-gradient-to-r from-gray-400 to-gray-500 cursor-not-allowed opacity-80"
    }`}
            >
              {orderedItems.length > 0 && (
                <span className="absolute inset-0 rounded-3xl bg-green-400 opacity-30 blur-xl animate-pulse"></span>
              )}

              <div className="relative">
                <ShoppingCart className="w-9 h-9 relative z-10" />
                {orderedItems.length > 0 && (
                  <span
                    className="absolute -top-2 -right-3 
          bg-red-600 text-white text-sm font-bold 
          rounded-full min-w-[22px] h-[22px] 
          flex items-center justify-center px-1 
          shadow-md"
                  >
                    {orderedItems.length > 99 ? "99+" : orderedItems.length}
                  </span>
                )}
              </div>

              <span className="tracking-wide relative z-10">অর্ডার করুন</span>
            </Button>

            <Button
              onClick={handleReset}
              className="relative px-12 py-6 sm:p-7 lg:p-8 rounded-full 
             bg-gradient-to-r from-red-400 to-red-500 
             text-white shadow-xl 
             hover:rotate-180 transition-all duration-500 ease-in-out"
            >
              <span className="absolute inset-0 rounded-full border-4 border-red-400 opacity-40 animate-pulse"></span>
              <RefreshCcw className="w-9 h-9 sm:w-9 sm:h-9 lg:w-10 lg:h-10 relative z-10" />
            </Button>
          </div>
        </div>

        {/* CustomNoteCard - শুধু মোবাইল */}
        <div className="block sm:hidden mt-6">
          <CustomNoteCard whatsappNumber={whatsappNumber} />
        </div>
      </div>

      <ComplaintCard whatsappNumber={whatsappNumber} />

      {showOrderModal && (
        <OrderModal
          orderedItems={orderedItems}
          total={total}
          onClose={() => setShowOrderModal(false)}
          onConfirm={confirmAndSendWhatsApp}
        />
      )}
    </div>
  );
}
