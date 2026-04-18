

function TodoList({todos,toggleTodo,deleteTodo, checkTodo,resetTodo}){
return(
    <div style ={{display:"flex", flexDirection:"column"}}>
   
         <button onClick={resetTodo}
                 >Reset Todo List </button>
        <ul  style ={{display: "flex", gap:8, flexDirection:"column", padding:10}}>
           {
            todos.map((todo) =>(
              <li key={todo.id} style={{display:"flex", gap:9, justifyContent:"center"}} >
                <span
                    style ={{
                        textDecoration: todo.done?
                        "line-through" : "none"
                    }}
                    >
                      {todo.text}
                </span>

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