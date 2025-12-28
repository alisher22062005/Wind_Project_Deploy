import { WindIcon } from "lucide-react";
export default function LogInHead({
  text,
  des,
}: {
  text: String;
  des: String;
}) {
  return (
    <>
      {" "}
      <div className="flex flex-col w-full pt-[10%] items-center justify-center gap-[2rem] lg:pt-[5%]">
        <div className="flex justify-center gap-[0.5rem] ">
          <div>
            <WindIcon className="text-green-600" size={30} />
          </div>
          <div className="flex items-center text-[1.2rem] font-semibold">
            WindEnergy Platform
          </div>
        </div>
        <div className="flex flex-col gap-[0.5rem]">
          <div className="flex justify-center text-[2rem] font-bold">
            {text}
          </div>
          <div className="flex justify-center text-[0.9rem]">{des}</div>
        </div>
      </div>
    </>
  );
}
