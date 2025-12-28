export default function GreenButton({ text, w }: { text: string; w?: string }) {
  return (
    <>
      <button
        style={{ width: w }}
        className={`bg-green-600  text-white p-[3%] rounded-[0.5rem]  text-[0.9rem] font-semibold   lg:p-[0.5rem]  `}
      >
        {text}
      </button>
    </>
  );
}
