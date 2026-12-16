const styles = {
  error: "border-[#b3261e]/30 bg-[#ffdad5]/40 text-[#b3261e]",
  success: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

export default function Alert({ type = "error", children }) {
  if (!children) return null;

  return (
    <div
      role="alert"
      className={`rounded-[4px] border px-4 py-3 text-[13px] font-medium ${styles[type]}`}
    >
      {children}
    </div>
  );
}
