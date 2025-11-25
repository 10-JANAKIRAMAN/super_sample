export type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
  company?: { name: string };
};

export type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

const API = "https://jsonplaceholder.typicode.com";

export async function fetchPosts(): Promise<Post[]> {
  const r = await fetch(`${API}/posts`);
  if (!r.ok) throw new Error("Failed to fetch posts");
  return r.json();
}

export async function fetchUsers(): Promise<User[]> {
  const r = await fetch(`${API}/users`);
  if (!r.ok) throw new Error("Failed to fetch users");
  return r.json();
}

export async function fetchTodos(): Promise<Todo[]> {
  const r = await fetch(`${API}/todos`);
  if (!r.ok) throw new Error("Failed to fetch todos");
  return r.json();
}
