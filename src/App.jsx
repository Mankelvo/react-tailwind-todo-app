import { useState ,useEffect} from 'react'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'
import './App.css'



function App() {
const [todos, setTodos] = useState(() =>{

  const saved = localStorage.getItem("todos");
  return saved
  ? JSON.parse(saved):

  [{
  id:Date.now(),
   text:"Build a todo app",
    done:false
}
];

});


useEffect(()=>{
  localStorage.setItem("todos",JSON.stringify(todos));
},[todos])
const[input, setInput] =  useState("");

const addTodo =(e) =>{
  e.preventDefault();
  if(input.trim()){
    setTodos([...todos, 
      {id:Date.now(),
         text:input,
        done: false}
      ])
  }
  setInput("");
}
const removeTodo = (id) =>{
setTodos(todos.filter(todo=>todo.id!==id))
}

const toggleTodo = (id)=>{
setTodos((previousTodo)=>
  previousTodo.map((todo)=>
    todo.id===id? {...todo, done: !todo.done}: todo
  )
)
}

const markAllCompleted =() =>{
  setTodos(prevTodo=> (
  prevTodo.map((todo)=>({
...todo, done:true
    }))
  ))
}


  return (
    <>
    <h2>Todo List</h2>
    <button  onClick={markAllCompleted}>All completed</button>
     <TodoInput  input={input} setInput={setInput} addTodo={addTodo}/>
     <TodoItem todos={todos}
      removeTodo={removeTodo}
       toggleTodo ={toggleTodo} 
       />
    </>
  )
}

export default App
