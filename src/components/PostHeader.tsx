import type { User } from "../types";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  const date = new Date(createdAt).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });

  return (
    <header className="post-header">
      <Avatar user={author} />
      <div>
        <strong className="post-header__name">{author.displayName}</strong>
        <span className="post-header__meta">
          @{author.username} · <time dateTime={createdAt}>{date}</time>
        </span>
      </div>
    </header>
  );
}
