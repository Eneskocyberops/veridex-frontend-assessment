import "./App.css";
import Loading from "./components/Loading";
import ErrorState from "./components/ErrorState";
import PostCard from "./components/PostCard";
import usePosts from "./hooks/usePosts";

function App() {
  const {
    posts,
    loading,
    error,
    loadPosts,
  } = usePosts();

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={loadPosts}
      />
    );
  }

  return (
    <div className="container">
      <h1 className="title">
        Veridex Frontend Assessment
      </h1>

      {posts.slice(0, 10).map((post) => (
        <PostCard
          key={post.id}
          post={post}
        />
      ))}
    </div>
  );
}

export default App;