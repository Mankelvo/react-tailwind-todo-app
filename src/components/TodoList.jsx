function TodoList({todos, dispatch}){
return(
    <div>
        <ul>
           {
            todos.map((todo) =>(
              <li key={todo.id} >
                {todo.text}
                <button onClick={() =>
                    dispatch({type:"delete_todo", payload: todo.id})
                }
                >Delete</button>
               </li>
            ))
           } 
        </ul>
    </div>
)
}

export default TodoList;