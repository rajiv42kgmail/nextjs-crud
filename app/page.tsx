"use client";
import { useEffect, useState } from "react";
import '../app/globals.css';

export default function Home() {
  const [todos, setTodos] = useState<any[]>([]);
  const [title, setTitle] = useState("");
   const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const limit = 2; // You can change this to paginate per 10, 20, etc.


  // Fetch Todos
  const fetchTodos = async () => {


    const res = await fetch(`/api/todos?page=${page}&limit=${limit}`);
    const data = await res.json();
    setTodos(data.todos);
    setTotalCount(data.totalCount);
    setLoading(false);

  };

  useEffect(() => {
    fetchTodos();
  }, [page]);
  const totalPages = Math.ceil(totalCount / limit);

  const handlePrev = () => {
      if (page > 1) setPage(page - 1);
    };

    const handleNext = () => {
      if (page < totalPages) setPage(page + 1);
    };

  // Add Todo
  const addTodo = async () => {
    await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    setTitle("");
    fetchTodos();
  };

  // Toggle Complete
  const toggleComplete = async (id: string, completed: boolean, title: string) => {
    await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed,title }),
    });
    fetchTodos();
  };

  // Delete Todo
  const deleteTodo = async (id: string) => {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    fetchTodos();
  };

  return (
      <div className="p-6 max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-4">📝 Next.js CRUD Example</h1>

        <div className="flex gap-2 mb-4">
          <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border p-2 flex-1"
              placeholder="Enter task"
          />
          <button onClick={addTodo} className="bg-blue-500 text-white px-4 py-2 rounded">
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {todos.map((todo) => (
              <li key={todo._id} className="flex justify-between items-center border p-2 rounded">
            <span
                onClick={() => toggleComplete(todo._id, todo.completed,todo.title)}
                className={todo.completed ? "line-through cursor-pointer" : "cursor-pointer"}
            >
              {todo.title}
            </span>
                <button
                    onClick={() => deleteTodo(todo._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  ❌
                </button>
              </li>
          ))}
        </ul>
        {/* Pagination */}
        <div className="pagination mt-4 flex justify-between items-center">
          <button
              onClick={handlePrev}
              disabled={page === 1 || loading}
              className="bg-gray-300 px-4 py-2 rounded"
          >
            Prev
          </button>
          <span>
          Page {page} of {totalPages}
        </span>
          <button
              onClick={handleNext}
              disabled={page === totalPages || loading}
              className="bg-gray-300 px-4 py-2 rounded"
          >
            Next
          </button>
        </div>

      </div>
  );
}
