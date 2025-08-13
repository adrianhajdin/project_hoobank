export default function HamBtn({ state, setState }) {
  function toggleState() {
    setState((prev) => !prev);
  }

  return (
    <button
      type="button"
      className="p-0 border-none bg-transparent w-10 h-10 cursor-pointer flex flex-col items-center justify-center gap-2.5 transition duration-200"
      onClick={toggleState}
      aria-label="Toggle menu"
    >
      <div
        className={`w-full h-1 bg-white rounded transition duration-300 ${
          state ? "translate-y-[14px] rotate-45" : ""
        }`}
      />
      <div
        className={`w-full h-1 bg-white rounded transition duration-300 ${
          state ? "opacity-0" : ""
        }`}
      />
      <div
        className={`w-full h-1 bg-white rounded transition duration-300 ${
          state ? "-translate-y-[14px] -rotate-45" : ""
        }`}
      />
    </button>
  );
}
