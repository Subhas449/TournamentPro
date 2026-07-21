import type { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

const Button = ({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={clsx(
        "rounded-lg px-4 py-2 font-semibold transition-all duration-300",
        variant === "primary"
          ? "bg-cyan-500 hover:bg-cyan-600 text-white"
          : "bg-slate-700 hover:bg-slate-600 text-white",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;