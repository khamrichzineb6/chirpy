import type { User } from "../types";
import { Avatar } from "./Avatar";
import "./SuggestionItem.css";

interface SuggestionItemProps {
  user: User;
}

export function SuggestionItem({ user }: SuggestionItemProps) {
  return (
    <li className="suggestion">
      <Avatar user={user} size={40} />
      <div className="suggestion__identity">
        <strong>{user.displayName}</strong>
        <span>@{user.username}</span>
      </div>
      <button type="button" aria-label={`Suivre ${user.displayName}`}>
        Suivre
      </button>
    </li>
  );
}
