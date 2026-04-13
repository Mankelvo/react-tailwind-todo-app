function TodoItem({input, todos,  toggleTodo, removeTodo}){

   /* return(
        <div>
        {todos.length>0 ?   <ul>
{
   // todos.map((todo) => {}
        return (
            
            <li key={todo.id}>
                <span
                    onClick={()=>toggleTodo(todo.id)}

                    style={{
                        textDecoration: todo.done? "line-through" : "none",
                        cursor:"pointer",
                        marginRight: "10px"
                    }}
                         >        
                            {todo.text}

                </span>
           
                <button onClick={()=>removeTodo(todo.id)}>RemoveTodo</button>
            </li>
        );
    })
    
}
            </ul>:
            <p>No todos added</p>}
        </div>
    )
}
*/
export default TodoItem;