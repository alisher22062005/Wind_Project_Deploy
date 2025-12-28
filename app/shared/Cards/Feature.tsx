import { LucideIcon } from "lucide-react";
export default function Feature({
  title,
  text,
  Icon,
  color,
}: {
  title: string;
  text: string;
  Icon: LucideIcon;
  color: string;
}) {
  return (
    <>
      <div
        className={`flex flex-col flex-1 gap-[1rem] h-full transition-all duration-300 ease-in-out items-center justify-center   rounded-[1.5rem] p-[3%] lg:p-[1%]   ${
          color == "blue"
            ? "hover:bg-blue-100 "
            : color == "green"
            ? "hover:bg-green-100"
            : "hover:bg-yellow-100"
        }`}
      >
        <div className="flex justify-center w-full ">
          <Icon
            className={`  p-[3%]  rounded-[2rem] ${
              color == "blue"
                ? "bg-blue-200 text-blue-500 "
                : color == "green"
                ? "bg-green-200 text-green-500"
                : "bg-yellow-200 text-yellow-500"
            }`}
            size={45}
          />
        </div>
        <div className="flex justify-center text-[1.2rem] font-semibold">
          {title}
        </div>
        <div className="text-center text-gray-500 max-w-[85%] ">{text}</div>
      </div>
    </>
  );
}
