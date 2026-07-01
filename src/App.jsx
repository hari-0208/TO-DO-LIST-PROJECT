import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [todo, setToDo] = useState("");
  const [todoList, setToDoList] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [editId, setEditId] = useState(null);

  // Save to Local Storage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);

  // User Change
  const handleChange = (e) => {
    setToDo(e.target.value);
  };

  // Strike Thougth
  const togglecomplete = (id) => {
    setToDoList(
      todoList.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  // Add , Update Todo
  const addTodo = () => {
    // empty input
    if (todo.trim() === "") return;

    // edit
    if (editId !== null) {
      setToDoList(
        todoList.map((item) =>
          item.id === editId ? { ...item, text: todo } : item,
        ),
      );
      setEditId(null);
      setToDo("");
    } else {
      
      // !empty
      setToDoList([
        ...todoList,
        { id: Date.now(), text: todo, completed: false },
      ]);
      setToDo("");
    }
  };

  const editTodo = (id) => {
    const task = todoList.find((item) => item.id === id);

    if(task){
      setToDo(task.text);
      setEditId(id);
    }
  }

  const deleteTodo = (id) => {
    setToDoList(todoList.filter((item) => item.id !== id));

    if(editId === id){
      setEditId(null);
      setToDo("");
    }
  };


  return (
    <>
      <div className="app-container">
        <h1>To-Do List</h1>

        <div className="input-container">
          <input
            type="text"
            placeholder="Add a new task"
            value={todo}
            onChange={handleChange}
            onKeyDown={(e)=> {
              if(e.key === 'Enter'){
                addTodo();
              }
            }}
          />

          <button onClick={addTodo} className="add-btn">
            {editId !== null ? "Update" : "Add"}
          </button>
        </div>

        <ul className="todo-list">
          {/* map */}
          {todoList.map((item) => (
            <li
              key={item.id}
              className={item.completed ? "completed" : ""}
              onClick={() => togglecomplete(item.id)}
            >
              <span> {item.text}</span>

              <button
                className="edit-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  editTodo(item.id);
                }}
              >
                Edit
              </button>

              <button
                className="del-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTodo(item.id);
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
