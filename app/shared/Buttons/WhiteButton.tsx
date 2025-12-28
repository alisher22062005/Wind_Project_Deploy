export default function WhiteButton({ text, w }: { text: string; w?: string }) {
  return (
    <>
      <button
        style={{ width: w }}
        className={`bg-white border-[1px] border-green-600 text-green-600 p-[3%] rounded-[0.5rem] text-[0.9rem] font-semibold lg:p-[0.5rem]`}
      >
        {text}
      </button>
    </>
  );
}
