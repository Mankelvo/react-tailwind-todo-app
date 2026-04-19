import React from 'react'
import { useState, useRef ,useEffect,useReducer} from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import useTodos from './components/useTodo'
import './App.css'



function App() {
const {text,
  todos,
  editingId,
  editText,
  addTodo,
   deleteTodo,
    toggleTodo,
     handleInputRef,
     setText,
     resetTodos,
     startEdit,
     setEditText,
     saveEdit,
     cancelEdit,
     
    } = useTodos();

 return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center">
    <h2>Todo App</h2>
    <TodoInput addTodo={addTodo}
     setText={setText}
     text={text}
     
    />
    <TodoList
    todos={todos} 
    addTodo={addTodo}
    deleteTodo={deleteTodo}
    toggleTodo={toggleTodo}
    handleInputRef={handleInputRef}
    resetTodo={resetTodos}
    startEdit ={startEdit}
    setEditText={setEditText}
    saveEdit = {saveEdit}
    cancelEdit={cancelEdit}
    editText={editText}
    editingId={editingId}
    />
  
  </div>
 )
}
export default App

//the reducer receives current state & the action that happened 
// then returns a new state.
/*function reducer(state,action){
  switch(action.type){
    case "add_todo":
      return{
        ...state,
        todos:[
          ...state.todos,
          {
            id: Date.now(),
            text:action.payload,
            done:false
          }
        ]
      };
      case "delete_todo":
        return {
          ...state, todos: state.todos.filter((todos)=>
          todos.id!==action.payload)
        };
case "toggle_todo":
        return {
          ...state, 
          todos: state.todos.map((todo)=>
          todo.id===action.id
        ? {...todo, done: !todo.done}
        :todo
        )
        };
      
  
case"check_todo":
return{
  ...state,
  todos: state.todos.map((todo) =>
  todo.id ===action.id?
  {...todo, checked: !todo.checked}
  :todo
  )
}
    default:
      return state;
  }
}
//connect the reducer to the component with useReducer
const [state, dispatch]= useReducer(reducer,initialState);

//local input state
const[text, setText] = useState("");

//create a handler function that sends the action to the reducer.
const handleAddTodo = (e) =>{
e.preventDefault();
  if(!text.trim()) return;
  dispatch({
    type: "add_todo",
    payload:text
  });
  setText("");
  inputRef.current.focus()
};

return (
    <>
    <h2>Todo List</h2>
  
     <TodoInput  text={text} setText={setText} handleAddTodo={handleAddTodo} inputRef={inputRef}/>
   <TodoList todos={state.todos}  dispatch={dispatch}   />
    </>
  )

}

 /* <TodoItem todos={todos}
      removeTodo={removeTodo}
       toggleTodo ={toggleTodo} 
       />

  /*<button  onClick={markAllCompleted}>All completed</button>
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
  */
