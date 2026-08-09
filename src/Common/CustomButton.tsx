interface Props {
  type: "primary" | "secondary" | "danger";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}

export const CustomButton = (props: Props) => {
  const { type, className, onClick, disabled, children } = props;
  const primaryClass = "bg-blue-500 text-white";
  const secondaryClass = "bg-gray-300 text-black";
  const dangerClass = "bg-red-500 text-white"; 

  const typeClass =
    type === "primary"
      ? primaryClass
      : type === "secondary"
        ? secondaryClass
        : dangerClass;

  return (
    <button
      className={`${typeClass}${className ? " " + className : ""} hover:opacity-80 disabled:opacity-30`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}