import { useState, useRef, useEffect } from 'react';
import './App.css'
import { TodoCard } from './todoCard.jsx';
export default function App() {
  const [data, setData] = useState(JSON.parse(localStorage.getItem("todo")) || []);
  const InputRef = useRef();

  const id = useRef(JSON.parse(localStorage.getItem("todo") || "[]").reduce((max, todo) => Math.max(max, todo.id), 0)
  );

  function addTodo() {
    id.current += 1;
    setData([...data, { title: InputRef.current.value, id: id.current }]);
  }

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(data))
  }, [data])

  console.log(data);
  return (
    <div>
      <center className="center">
        <div className="input">
          <h1>TODO APP</h1>
          <input ref={InputRef} type="text" placeholder="Enter your todo" className="todo-input" />
          <button onClick={addTodo} className='todo-button'>Add Todo</button>
        </div>
        <div className="todos">
          {data.map(todo => <TodoCard key={todo.id} id={todo.id} title={todo.title} setData={setData} data={data} />)}
        </div>
      </center>
    </div>
  )
}
