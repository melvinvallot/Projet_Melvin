interface ButtonDrawerProps {
  children: React.ReactNode;
  variant?: "outline" | "rose";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

const VARIANTS = {
  outline: "border border-gray-900 bg-white text-gray-900 hover:bg-gray-50",
  rose: "bg-rose-600 text-white hover:bg-rose-700",
};

export default function ButtonDrawer({
  children,
  variant = "rose",
  onClick,
  type = "button",
  className = "",
}: Readonly<ButtonDrawerProps>) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 text-sm font-semibold rounded-md cursor-pointer transition-colors ${VARIANTS[variant]} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
