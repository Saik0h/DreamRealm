import type { ComponentProps } from "react";
interface ButtonProps extends ComponentProps<"button"> {
  variant?: "primary" | "secondary";
}
const Button = (props: ButtonProps) => {
   const { variant } = props;
   const baseClasses = "px-4 py-2 rounded font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2";
   const variantClasses = variant === "primary" || variant === undefined
     ? "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500"
     : "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-500";
  return (
    <button {...props} className={`${baseClasses} ${variantClasses}`} />
  )
}

export default Button