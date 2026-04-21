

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
        className="flex-1 px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
        />
           <button type="submit"
           className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md  transition duration-200  transform scale-105"
           >Add Task</button>
        </form>
    </div>
)
}

export default TodoInput; 