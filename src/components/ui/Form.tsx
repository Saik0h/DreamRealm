import type { ComponentProps } from "react"

const Form = ({ children, ...props }: ComponentProps<"form">) => {
  return (
    <form {...props} className="flex flex-col gap-4 mt-4" >
      {children}
    </form>
  )
}

export default Form