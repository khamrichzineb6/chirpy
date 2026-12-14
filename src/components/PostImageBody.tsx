import { PostBody } from "./PostBody";
import "./PostImageBody.css";

interface PostImageBodyProps {
  content: string;
  imageUrl: string;
  imageAlt: string;
}

export function PostImageBody({ content, imageUrl, imageAlt }: PostImageBodyProps) {
  return (
    <>
      <PostBody content={content} />
      <img className="post-image" src={imageUrl} alt={imageAlt} />
    </>
  );
}
