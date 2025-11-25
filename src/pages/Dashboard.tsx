import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPosts, fetchUsers, fetchTodos, Post, User, Todo } from "../services/api";

import "./dashboard.css";

export default function Dashboard() {
  const {
    data: posts = [],
    isLoading: loadingPosts,
    isError: postsError,
    error: postsErrObj,
  } = useQuery<Post[], Error>({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const {
    data: users = [],
    isLoading: loadingUsers,
    isError: usersError,
    error: usersErrObj,
  } = useQuery<User[], Error>({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  const {
    data: todos = [],
    isLoading: loadingTodos,
    isError: todosError,
    error: todosErrObj,
  } = useQuery<Todo[], Error>({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  const loading = loadingPosts || loadingUsers || loadingTodos;

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="page">
      <div className="hero">
        <div>
          <h1 className="hero-title">Welcome back 👋</h1>
          <p className="muted">Overview of your project — real time</p>
        </div>

        <div className="hero-actions">
          <div className="clock muted">{now.toLocaleString()}</div>
        </div>
      </div>

      <div className="metrics">
        <div className="metric">
          <div className="metric-title">Posts</div>
          <div className="metric-value">{posts.length}</div>
        </div>

        <div className="metric">
          <div className="metric-title">Users</div>
          <div className="metric-value">{users.length}</div>
        </div>

        <div className="metric">
          <div className="metric-title">Todos</div>
          <div className="metric-value">{todos.length}</div>
        </div>
      </div>

      <h2 className="section-title">Recent posts</h2>

      {(postsError || usersError || todosError) && (
        <div className="error">
          Failed to load data:
          {postsError && <div>Posts: {postsErrObj?.message}</div>}
          {usersError && <div>Users: {usersErrObj?.message}</div>}
          {todosError && <div>Todos: {todosErrObj?.message}</div>}
        </div>
      )}

      <div className="cards-grid">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
          : posts.slice(0, 6).map((p: Post) => (
              <article key={p.id} className="card">
                <h3 className="card-title">{p.title}</h3>
                <p className="card-body">{p.body.slice(0, 140)}</p>
              </article>
            ))}
      </div>
    </section>
  );
}

function CardSkeleton() {
  return (
    <article role="status" className="card card-skeleton">
      <h3 className="card-title skeleton" />
      <p className="card-body skeleton" />
    </article>
  );
}