interface Props {
  className?: string;
  value?: string | number | null;
  onChange?: (value: string | number) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const CustomInput = (props: Props) => {
  const { className, value, onChange, placeholder, disabled } = props;
  const style = "bg-slate-700 text-slate-100 disabled:bg-slate-500";
  return (
    <input
      className={`${style}${className ? ' ' + className : ''}`}
      type="text"
      value={value ?? ''}
      onChange={(e) => {
        if (onChange) { onChange(e.target.value) }
      }}
      placeholder={placeholder}
      disabled={disabled}
    />
  );
}