import { useEffect, useState } from "react";
import PostItem from "../components/PostItem";

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/posts")
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ width: "800px", margin: "0 auto" }}>
      <h1>게시판</h1>

      <table width="100%" border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>제목</th>
            <th>작성자</th>
            <th>작성일</th>
          </tr>
        </thead>

        <tbody>
          {posts.map(post => (
            <PostItem key={post.postId} post={post} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PostList;