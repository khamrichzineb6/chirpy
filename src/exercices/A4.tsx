// A4 — La longueur se calcule pendant le rendu : pas besoin d'état.
interface CharCountProps {
  text: string;
}

export function CharCount({ text }: CharCountProps) {
  const count = text.length;

  return (
    <span>
      {count} {count <= 1 ? "caractère" : "caractères"}
    </span>
  );
}
