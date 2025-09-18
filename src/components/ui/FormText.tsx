import type { JSX, ReactElement } from "react";

interface FormTextProps {
  label: string;
  children: ReactElement<JSX.IntrinsicElements["input"]>;
}

const FormText = ({ children, label }: FormTextProps) => {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={children.props.id}>{label}</label>
      {children}
    </div>
  );
};

export default FormText;