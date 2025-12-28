import Feature from "@/app/shared/Cards/Feature";
import { MapPin, Wind, Zap, TrendingUp } from "lucide-react";

export default function Platform() {
  const features = [
    {
      title: "Regional Analysis",
      text: " Interactive maps with real-time wind speed data and energy potential for any region.",
      icon: MapPin,
      color: "blue",
    },
    {
      title: "Turbine Placement",
      text: " AI-powered recommendations for optimal wind turbine locations in your chosen area.",
      icon: Wind,
      color: "green",
    },
    {
      title: "Profit Forecasting",
      text: " Detailed profit projections based on wind patterns, energy prices, and efficiency data.",
      icon: TrendingUp,
      color: "green",
    },
    {
      title: "Energy Trading",
      text: " Buy, sell, and convert energy seamlessly with our integrated trading platform.",
      icon: Zap,
      color: "yellow",
    },
  ];
  return (
    <>
      <div className="flex flex-col items-center pt-[10%] gap-[3rem] lg:pt-[5%] pb-[5%] ">
        <div className="flex flex-col gap-[1rem] w-[95%]">
          <div className="flex justify-center text-[1.5rem] font-bold">
            Platform Features
          </div>
          <div className="text-center text-[1.1rem] text-gray-500">
            Everything you need to optimize wind energy generation and trading
          </div>
        </div>
        <div className="flex flex-col items-stretch items-center gap-[1.5rem] lg:flex-row lg:justify-center px-[4%] lg:px-[6%]">
          {features.map((feature, index) => (
            <Feature
              key={index}
              title={feature.title}
              text={feature.text}
              Icon={feature.icon}
              color={feature.color}
            />
          ))}
        </div>
      </div>
    </>
  );
}
