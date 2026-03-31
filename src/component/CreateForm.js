import { useState } from "react";

function CreateForm({ addTodo }) {
  const [content, setContent] = useState("");
  
  // 提交表單時呼叫 addTodo 並清空欄位
  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(content);
    setContent("");
  };

  return (
    <form className="create-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="輸入待辦事項"
        value={content}
        onChange={(e) => {
          setContent(e.target.value);
        }}
      />
      <button type="submit">加入</button>
    </form>
  );
}
export default CreateForm;
