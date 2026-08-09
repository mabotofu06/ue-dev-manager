export const AttachBtn = ({ label, onClick, disabled }: { label: string, onClick?: () => void, disabled?: boolean }) => {
  return (
    <button
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-30"
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}