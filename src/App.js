import "./App.css";
import { useState } from "react";
import CreateForm from "./component/CreateForm";
import Todo from "./component/Todo";

function App() {
  // todos 為待辦事項的陣列，每一項為一個物件（content、id、完成與編輯狀態）
  const [todos, setTodos] = useState([
    {
      content: "打掃廁所",
      id: Math.random(),
      isCompleted: true,
      isEditing: false,
    },
    {
      content: "寫作業",
      id: Math.random(),
      isCompleted: false,
      isEditing: false,
    },
  ]);

  // 新增待辦事項
  const addTodo = (content) => {
    setTodos([...todos, { content, id: Math.random(), isEditing: false }]);
  };

  // 刪除待辦事項
  const deleteTodo = (id) => {
    setTodos(
      todos.filter((todo) => {
        return todo.id !== id;
      })
    );
  };

  // 切換完成狀態
  const toggleCompleted = (id) => {
    setTodos(
      todos.map((todo) => {
        return todo.id === id
          ? { ...todo, isCompleted: !todo.isCompleted }
          : todo;
      })
    );
  };

  // 切換編輯模式
  const toggleEditing = (id) => {
    setTodos(
      todos.map((todo) => {
        return todo.id === id ? { ...todo, isEditing: !todo.isEditing } : todo;
      })
    );
  };

  // 編輯待辦事項內容
  const editTodo = (id, newContent) => {
    setTodos(
      todos.map((todo) => {
        return todo.id === id
          ? { ...todo, content: newContent, isEditing: false }
          : todo;
      })
    );
  };

  return (
    <div className="wrapper">
      <h1>待辦事項</h1>
      {/* 傳入新增函式 */}
      <CreateForm addTodo={addTodo} />
      {/* 將每一個待辦事項渲染成 Todo 元件 */}
      {todos.map((todo) => {
        return (
          <Todo
            toggleCompleted={toggleCompleted}
            toggleEditing={toggleEditing}
            editTodo={editTodo}
            todo={todo}
            key={todo.id}
            deleteTodo={deleteTodo}
          />
        );
      })}
    </div>
  );
}

export default App;
