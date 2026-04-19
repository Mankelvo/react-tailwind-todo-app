

function TodoInput({text, addTodo,inputRef, setText}){
  
return(
    <div className="mb-4">
        <form onSubmit={addTodo} className="flex gap-2"
        >
        <input  ref={inputRef}
        placeholder="Add a Todo.."
        type="text"
        value={text}
        onChange={(e)=>setText( e.target.value)}
        required
        />
           <button type="submit">Add Task</button>
        </form>
    </div>
)
}

export default TodoInput; 