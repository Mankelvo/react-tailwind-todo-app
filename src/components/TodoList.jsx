

function TodoList({todos,
  editingId,
  editText,
  toggleTodo,
  deleteTodo,
   resetTodo,
    startEdit,
    setEditText,
    saveEdit,
    cancelEdit,
  })

{
  const handleEdit = (todo)=>{
    startEdit(todo);
  }
return(
    <div className="flex flex-col gap-3">
   
         <button  className="bg-blue-500 
  hover:bg-blue-600   
  text-white 
  px-4 py-2 
  rounded 
  md:px-6
  transition duration-200
  transform 
  scale-105
  "
   onClick={resetTodo}
                 >Reset Todo List </button>

        <ul className="flex flex-col gap-2 p-2">
           {
            todos.map((todo) =>(
              <li key={todo.id} className="flex items-center justify-between bg-gray-50 rounded-md px-3 py-2 hover:bg-gray-100 shadow-md transition duration-200 ease-in-out transform hover:translate-y-0.5"  >
                
                {editingId===todo.id?(
                  <div className="flex gap-2 flex-1 ">
      
                  
                  <input
                  value={editText}
                  onChange={(e)=>setEditText(e.target.value) }
                  className="flex-1 px-2 py-1 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
                 />
                
                  <button onClick={saveEdit}
                  className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded-md text-sm transition duration-200 transform scale-105"
                  >Save</button>
                    <button onClick={cancelEdit}
                    className="bg-gray-400 hover:bg-gray-500 text-white px-2 py-1 rounded-md text-sm transition duration-200 transform scale-105"
                    >Cancel
                    </button>
                    
                    </div>

                
                  
                ): (
                  <>
                  <span
                   className={todo.done? "line-through text-gray-400": "text-gray-800 transition duration-200"}
                    >
                      {todo.text}
                </span>
<div className="flex gap-2">
                <button onClick={()=>handleEdit(todo)}
                
                  className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md text-sm transition duration-200 transform scale-105 "
                  >Edit</button>

              <button
                onClick = {()=>toggleTodo(todo.id)}
             
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md text-sm transition duration-200 transform scale-105">
              Completed</button>

                <button onClick={()=>
                   deleteTodo(todo.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm transition duration-200 transform scale-105"
                >Delete
                </button>

                </div>

                  </>
                )
              }
              
              

               </li>
            ))
           } 
        </ul>
    </div>
)

}

export default TodoList;