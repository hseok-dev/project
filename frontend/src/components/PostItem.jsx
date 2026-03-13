function PostItem({ post }) {
  return (
    <tr>
      <td>{post.postId}</td>
      <td>{post.title}</td>
      <td>{post.userId}</td>
      <td>{post.createdAt}</td>
    </tr>
  );
}

export default PostItem;