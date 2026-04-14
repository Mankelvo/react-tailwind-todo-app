function TodoList({todos, dispatch}){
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
              onClick = {() =>dispatch({
                type: "toggle_todo", id:todo.id
              })}
              >Completed</button>
                <button onClick={() =>
                    dispatch({type:"delete_todo", payload: todo.id})
                }
                >Delete</button>
                <input
               type="checkbox"
               checked={todo.checked}
               onChange ={()=>dispatch({
                type: "checked", id: todo.id
               })}
              
                />
               </li>
            ))
           } 
        </ul>
    </div>
)
}

export default TodoList;