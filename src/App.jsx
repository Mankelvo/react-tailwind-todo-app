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
     setText,
     resetTodos,
     startEdit,
     setEditText,
     saveEdit,
     cancelEdit,
     filter,
     setFilter,
     inputRef
     
    } = useTodos();

 return (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
    <div className="bg-white w-full max-w-md p-6 rounded-lg shadow-md">
    <h2 className='text-2xl font-bold text-blue-800 mb-4 text-center'>Todo App</h2>
    <TodoInput addTodo={addTodo}
     setText={setText}
     text={text}
     inputRef={inputRef}
     
    />
    <TodoList
    todos={todos} 
    addTodo={addTodo}
    deleteTodo={deleteTodo}
    toggleTodo={toggleTodo}
    inputRef={inputRef}
    resetTodo={resetTodos}
    startEdit ={startEdit}
    setEditText={setEditText}
    saveEdit = {saveEdit}
    cancelEdit={cancelEdit}
    editText={editText}
    editingId={editingId}
    filter={filter}
    setFilter={setFilter}
    />
  </div>
  </div>
 )
}
export default App

