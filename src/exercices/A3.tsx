// A3 — Une union de littéraux : variant="warning" est refusé à la compilation.
interface ButtonProps {
  label: string;
  variant: "primary" | "danger";
  onClick?: () => void;
}

export function Button({ label, variant, onClick }: ButtonProps) {
  return (
    <button type="button" className={`btn btn--${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}
