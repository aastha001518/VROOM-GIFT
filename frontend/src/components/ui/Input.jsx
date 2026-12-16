export default function Input({ label, id, error, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="font-display text-[11px] font-bold uppercase tracking-[1.15px] text-[#17181c]"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        aria-invalid={error ? "true" : "false"}
        className={`font-display h-[46px] w-full rounded-[4px] border bg-[#fbf9f5] px-3.5 text-[14px] text-[#17181c] outline-none placeholder:text-[#626168] focus:border-[#17181c] ${
          error ? "border-[#b3261e]" : "border-[#aca8a0]"
        } ${className}`}
        {...props}
      />
      {error && <p className="text-[12px] font-medium text-[#b3261e]">{error}</p>}
    </div>
  );
}
