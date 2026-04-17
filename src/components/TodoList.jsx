

function TodoList({todos,toggleTodo,deleteTodo, checkTodo,resetTodo}){
return(
    <div>
   
         <button onClick={resetTodo}
                 >Reset Todo List </button>
        <ul>
           {
            todos.map((todo) =>(
              <li key={todo.id} >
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