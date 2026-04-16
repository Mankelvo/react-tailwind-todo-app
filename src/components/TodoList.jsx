

function TodoList({todos,toggleTodo,deleteTodo, checkTodo}){
return(
    <div>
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
                onClick = {toggleTodo}
              >Completed</button>
                <button onClick={
                   deleteTodo}
                
                >Delete</button>

                <input
               type="checkbox"
               checked={todo.checked}
               onChange ={checkTodo}
              
                />
               </li>
            ))
           } 
        </ul>
    </div>
)
}

export default TodoList;