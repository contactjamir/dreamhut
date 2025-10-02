import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Minus, Plus } from "lucide-react";
import React from "react";

// Props type
type ProductCardProps = {
  img: string;
  title: string;
  priceKg: number;
  priceHalf: number;
  unit: string;
  countKg: number;
  setCountKg: React.Dispatch<React.SetStateAction<number>>;
  countHalf: number;
  setCountHalf: React.Dispatch<React.SetStateAction<number>>;
  autoShift: (
    newCountHalf: number,
    setCountHalf: React.Dispatch<React.SetStateAction<number>>,
    countKg: number,
    setCountKg: React.Dispatch<React.SetStateAction<number>>
  ) => void;
  gradient?: string;
};

const ProductCard: React.FC<ProductCardProps> = ({
  img,
  title,
  priceKg,
  priceHalf,
  unit,
  countKg,
  setCountKg,
  countHalf,
  setCountHalf,
  autoShift,
  gradient,
}) => {
  // Helper for button style
  const getBtnClass = (count: number, type: "plus" | "minus") => {
    const base = "w-12 h-12 sm:w-9 sm:h-9 rounded-full"; // এখানে responsive size
    if (count > 0) {
      return type === "plus"
        ? `${base} bg-green-500 text-white hover:bg-green-600`
        : `${base} bg-red-500 text-white hover:bg-red-600`;
    }
    return `${base} shiny-btn-icon`;
  };

  return (
    <Card className={`shadow-lg rounded-2xl ${gradient ?? ""} border`}>
      <CardContent className="p-5 flex flex-col items-center">
        <img
          src={img}
          alt={title}
          className="w-24 h-28 sm:w-28 sm:h-32 object-contain mb-2 drop-shadow"
        />
        <h2 className="text-base sm:text-lg font-bold text-center">{title}</h2>

        <p className="text-gray-700 mt-2 text-sm sm:text-base">
          1 {unit} ৳{priceKg}
        </p>
        <div className="flex items-center space-x-2 mb-2">
          <Button
            size="icon"
            className={getBtnClass(countKg, "minus")}
            onClick={() => setCountKg(Math.max(0, countKg - 1))}
          >
            <Minus />
          </Button>
          <span className="font-semibold text-sm sm:text-base">
            {countKg} {unit}
          </span>
          <Button
            size="icon"
            className={getBtnClass(countKg, "plus")}
            onClick={() => setCountKg(countKg + 1)}
          >
            <Plus />
          </Button>
        </div>

        <p className="text-gray-700 text-sm sm:text-base">
          হাফ {unit} ৳{priceHalf}
        </p>
        <div className="flex items-center space-x-2">
          <Button
            size="icon"
            className={getBtnClass(countHalf, "minus")}
            onClick={() => setCountHalf(Math.max(0, countHalf - 1))}
          >
            <Minus />
          </Button>
          <span className="font-semibold text-sm sm:text-base">
            {countHalf * 0.5} {unit}
          </span>
          <Button
            size="icon"
            className={getBtnClass(countHalf, "plus")}
            onClick={() => {
              setCountHalf(countHalf + 1);
              autoShift(countHalf + 1, setCountHalf, countKg, setCountKg);
            }}
          >
            <Plus />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
