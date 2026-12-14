// A6 — forEach retourne undefined, map retourne un tableau d'éléments.
// Une fois map en place, React réclame une key stable sur chaque élément.
interface TagListProps {
  tags: string[];
}

export function TagList({ tags }: TagListProps) {
  return (
    <ul>
      {tags.map((tag) => (
        <li key={tag}>#{tag}</li>
      ))}
    </ul>
  );
}
