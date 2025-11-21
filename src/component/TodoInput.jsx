import React from "react";
import { useState } from "react";

const TodoInput = () => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [desc, setDesc] = useState("");
  const [todos, setTodos] = useState([]);

  const handelAdd = () => {
    if (!name.trim() || !date.trim() || !desc.trim()) {
      alert("Please fill in all fields");
      return;
    }

    const newTodo = {
      id: Date.now(),
      name: name.trim(),
      date,
      desc: desc.trim(),
    };

    setTodos([...todos, newTodo]);
    setName("");
    setDate("");
    setDesc("");
  };

  const handelDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Todo List</h2>

      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Enter Description "
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          style={styles.input}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={styles.input}
        />
        <button onClick={handelAdd} style={styles.addButton}>
          Add Task
        </button>
      </div>

      <ul style={styles.list}>
        {todos.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666" }}>
            No tasks added yet.
          </p>
        ) : (
          todos.map((todo) => (
            <li key={todo.id} style={styles.listItem}>
              <div>
                <strong>{todo.name}</strong>
                <br />
                <small>{todo.date}</small>
                <br />
                <em>{todo.desc}</em>
                <br />
              </div>
              <button
                onClick={() => handelDelete(todo.id)}
                style={styles.deleteButton}
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    width: "400px",
    margin: "40px auto",
    padding: "20px",
    backgroundColor: "#f9fafc",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  inputContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  addButton: {
    padding: "10px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
  },
  listItem: {
    backgroundColor: "#fff",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    boxShadow: "0 0 5px rgba(0,0,0,0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "5px 10px",
    cursor: "pointer",
  },
};


export default TodoInput;
