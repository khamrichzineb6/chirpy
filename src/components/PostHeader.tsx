import type { User } from "../types";
import { formatRelativeTime } from "../utils/date";
import { Avatar } from "./Avatar";
import "./PostHeader.css";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  return (
    <header className="post-header">
      <Avatar user={author} />
      <div>
        <strong className="post-header__name">{author.displayName}</strong>
        <span className="post-header__meta">
          @{author.username} · <time dateTime={createdAt}>{formatRelativeTime(createdAt)}</time>
        </span>
      </div>
    </header>
  );
}
