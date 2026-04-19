

function TodoList({todos,
  editingId,
  editText,
  toggleTodo,
  deleteTodo,
   checkTodo,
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
    <div style ={{display:"flex", flexDirection:"column"}}>
   
         <button  className="bg-blue-500 
  hover:bg-blue-600 
  
  text-white 
  px-4 py-2 
  rounded 
  md:px-6" onClick={resetTodo}
                 >Reset Todo List </button>
        <ul  style ={{display: "flex", gap:8, flexDirection:"column", padding:10}}>
           {
            todos.map((todo) =>(
              <li key={todo.id} style={{display:"flex", gap:9, justifyContent:"center"}} >
                
                {editingId===todo.id?(
                  <>
                  <input
                  value={editText}
                  onChange={(e)=>setEditText(e.target.value)}
                  />
                  <button onClick={saveEdit}>Save</button>
                    <button onClick={cancelEdit}>Cancel</button>

                  </>
                ): (
                  <>
                  <span
                    style ={{
                        textDecoration: todo.done?
                        "line-through" : "none"
                    }}
                    >
                      {todo.text}
                </span>


                  </>
                )

              }
                <button onClick={()=>handleEdit(todo)}>Edit</button>

              <button
                onClick = {()=>toggleTodo(todo.id)}
              >Completed</button>

                <button onClick={()=>
                   deleteTodo(todo.id)}
                
                >Delete</button>

                <input
               type="checkbox"
               checked={todo.checked}
               onChange ={()=>checkTodo(todo.id)}
              
                />


               </li>
            ))
           } 
        </ul>
    </div>
)

}

export default TodoList;