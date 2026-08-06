// props로 posts를 건내받은 뒤에
// <ul className=""postList"></ul> 내부에 map으로 그려준다.

import PostCard from "./PostCard";

function PostList({ posts }) {
  return (
    <ul className="postList">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </ul>
  );
}

export default PostList;