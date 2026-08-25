interface buttonApiProps {
  children: React.ReactNode;
  variant?: "default" | "red";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

const VARIANTS = {
  default: "bg-gray-100 hover:bg-gray-200",
  red: "bg-gray-100 hover:bg-red-500 hover:text-white",
};

const BASE_CLASSES =
  "px-3.5 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-800 transition cursor-pointer";

export default function BoutonApiTailwind({
  children,
  variant = "default",
  onClick,
  type = "button",
  className = "",
}: Readonly<buttonApiProps>) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${BASE_CLASSES} ${VARIANTS[variant]} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
