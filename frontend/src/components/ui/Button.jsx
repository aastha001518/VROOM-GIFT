const variants = {
  primary: "bg-[#b3261e] text-white hover:bg-[#961f18]",
  dark: "bg-[#17181c] text-white hover:bg-black",
  outline: "border border-[#e4e2dd] bg-white text-[#17181c] hover:border-[#17181c]",
  ghost: "text-[#46464b] hover:bg-[#e4e2de]/40 hover:text-[#17181c]",
  danger: "bg-[#b3261e] text-white hover:bg-[#961f18]",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`font-display inline-flex cursor-pointer items-center justify-center rounded-[4px] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.8px] transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
