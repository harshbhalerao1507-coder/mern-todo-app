import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {

  const [todos, setTodos] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [dueDate, setDueDate] = useState("");

  const [editId, setEditId] = useState(null);
  const [isEditing, setisEditing] = useState(false);

  const [search, setSearch] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);



  const fetchTodos = async () => {

    try {

      setLoading(true);
      setError("");

      const response = await axios.get(
        "https://mern-todo-app-9ph8.onrender.com/api/todo"
      );

      setTodos(response.data.todos);

    } catch (error) {

      console.log(error);

      setError("Failed to fetch todos");

    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    fetchTodos();

  }, []);




  const editTodo = async (todo) => {

    setTitle(todo.title);

    setDescription(todo.description);

    setStatus(todo.status);

    setDueDate(
      todo.dueDate.split("T")[0]
    );

    setEditId(todo._id);

    setisEditing(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };




  const deleteTodo = async (id) => {

    try {

      setError("");
      setSuccess("");

      await axios.delete(
        `https://mern-todo-app-9ph8.onrender.com/api/todo/${id}`
      );

      await fetchTodos();

      setSuccess("Todo deleted successfully");

    } catch (error) {

      console.log(error);

      setError("Failed to delete todo");

    }

  };




  const setComplete = async (id) => {

    try {

      setError("");
      setSuccess("");

      await axios.patch(
        `https://mern-todo-app-9ph8.onrender.com/api/todo/${id}`,
        {
          status: "completed"
        }
      );

      await fetchTodos();

      setSuccess("Todo marked as completed");

    } catch (error) {

      console.log(error);

      setError("Failed to update status");

    }

  };




  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");



    if (!title || !description || !dueDate) {

      setError("Please fill all fields");

      return;

    }



    try {

      if (isEditing) {

        await axios.patch(
          `https://mern-todo-app-9ph8.onrender.com/api/todo/${editId}`,
          {
            title,
            description,
            status,
            dueDate
          }
        );

        setSuccess("Todo updated successfully");

      } else {

        await axios.post(
          "https://mern-todo-app-9ph8.onrender.com/api/todo",
          {
            title,
            description,
            status,
            dueDate
          }
        );

        setSuccess("Todo added successfully");

      }

      await fetchTodos();

      setTitle("");
      setDescription("");
      setStatus("pending");
      setDueDate("");

      setEditId(null);

      setisEditing(false);

    } catch (error) {

      console.log(error);

      setError("Something went wrong");

    }

  };




  const filteredTodos = todos.filter((todo) =>

    todo.title.toLowerCase().includes(
      search.toLowerCase()
    )

  );




  return (

    <div className='container'>

      <h1 className='heading'>
        Todo App
      </h1>



      {
        error && (
          <p className='error-message'>
            {error}
          </p>
        )
      }



      {
        success && (
          <p className='success-message'>
            {success}
          </p>
        )
      }




      <form
        className="todo-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
          }
        />

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option value="pending">
            Pending
          </option>

          <option value="completed">
            Completed
          </option>

        </select>

        <button
          className='Add-todo'
          type="submit"
        >
          {
            isEditing
              ? "Edit Todo"
              : "Add Todo"
          }
        </button>

      </form>




      <input
        className='search-input'
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />




      <div className='todo-list'>

        {
          loading
            ? (
              <h2 className='loading'>
                Loading...
              </h2>
            )
            : (
              filteredTodos.map((todo) => (

                <div
                  className={`todo-content ${
                    todo.status === "completed"
                      ? "completed"
                      : "pending"
                  }`}
                  key={todo._id}
                >

                  <h3>{todo.title}</h3>

                  <p>{todo.description}</p>

                  <p>
                    Status: {todo.status}
                  </p>

                  <p className='due-date'>
                    Due:
                    {" "}
                    {todo.dueDate.split("T")[0]}
                  </p>

                  <button
                    onClick={() =>
                      deleteTodo(todo._id)
                    }
                  >
                    Delete
                  </button>

                  <button
                    onClick={() =>
                      setComplete(todo._id)
                    }
                  >
                    Mark As Completed
                  </button>

                  <button
                    onClick={() =>
                      editTodo(todo)
                    }
                  >
                    Edit
                  </button>

                </div>

              ))
            )
        }

      </div>

    </div>

  );

}

export default App;