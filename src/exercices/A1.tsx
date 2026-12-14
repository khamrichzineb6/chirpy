// A1 — 3 bugs corrigés : nom en PascalCase, className, props typées.
interface PostProps {
  content: string;
}

export function Post({ content }: PostProps) {
  return <div className="post">{content}</div>;
}
