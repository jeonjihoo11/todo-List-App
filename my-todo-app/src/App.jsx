import { useState } from "react";
import Timer from "./time";
import "./App.css";
import Quote from "./Quote";
function App() {
  const [toDo, setToDo] = useState("");
  const [toDos, setToDos] = useState([]);

  const onChange = (event) => setToDo(event.target.value);

  const onSubmit = (event) => {
    event.preventDefault();
    if (toDo === "") return;
    setToDos((currentArray) => [toDo, ...currentArray]);
    setToDo("");
  };

  return (
    <>
      <h1>Todo List</h1>
      <form onSubmit={onSubmit}>
        <input type="text" value={toDo} onChange={onChange} />
        <br />
        <button type="submit">+</button>
      </form>
      <ul>
        {toDos.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <br />
      <ul id="todoBox">
        {toDos.map((item, index) => (
          <li key={index}>
            {item}
            <button
              onClick={() => {
                setToDos(toDos.filter((_, i) => i !== index));
              }}
            >
              삭제
            </button>
          </li>
        ))}
      </ul>

      <Timer />

      <br />

      <Quote />
    </>
  );
}

export default App;
