function TodoInput({text,setText,handleAddTodo}){
    
return(
    <div className="input-container">
        <form onSubmit={handleAddTodo}>
        <input placeholder="Add a Todo.."
        type="text"
        value={text}
        onChange={(e)=>setText(e.target.value)}
        required
        />
        <button type="submit">Add Task</button>
        </form>
    </div>
)
}

export default TodoInput; 