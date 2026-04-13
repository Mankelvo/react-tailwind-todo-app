function TodoInput({input,setInput,addTodo}){
    
return(
    <div className="input-container">
        <form onSubmit={addTodo}>
        <input placeholder="Add a Todo.."
        type="text"
        value={input}
        onChange={(e)=>setInput(e.target.value)}
        required
        />
        <button type="submit">Add Task</button>
        </form>
    </div>
)
}

export default TodoInput; 