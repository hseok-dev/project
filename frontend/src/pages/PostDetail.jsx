import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function PostDetail() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/posts/${postId}`)
      .then(res => res.json())
      .then(data => setPost(data));
  }, [postId]);

  if (!post) return <div>Loading...</div>;

  return (
    <div style={{ width: "800px", margin: "0 auto" }}>
      <h2>{post.title}</h2>
      <p>작성자: {post.userId}</p>
      <p>{post.content}</p>
    </div>
  );
}

export default PostDetail;