import { useState } from "react";
import CreateForm from "./component/CreateForm";
import Todo from "./component/Todo";

function TodoWrapper() {

  const [todos, setTodos] = useState(['打掃廁所', '寫作業']);

  return (
    <div className="wrapper">
      <h1>待辦事項</h1>
      <CreateForm />
      {todos.map((todo) => {
        return <Todo/>
      })}
    </div>
  );
}
export default TodoWrapper;
