import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments: number;
}

export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button type="button">
        {likes} {likes <= 1 ? "like" : "likes"}
      </button>
      <button type="button">
        {comments} {comments <= 1 ? "commentaire" : "commentaires"}
      </button>
    </footer>
  );
}
