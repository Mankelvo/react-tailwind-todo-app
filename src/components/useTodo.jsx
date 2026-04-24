import { useEffect, useReducer,useRef } from "react";


const getInitialTodos = () =>{
    try{
        const stored = localStorage.getItem("todos");
        return stored? JSON.parse(stored): [];
    }
    catch{
        return [];
    }
}
const initialState = {
    todos: getInitialTodos(),
    text:"",
    editingId : null,//stores the id of the todo being edited
    editText: "",// stores the text currently being type in the edit input
    filter: "all"
};

function reducer(state,action){
    switch(action.type){
        case "add_todo":
            return {
                ...state, 
                todos: [
                    ...state.todos,
                    {
                        id:Date.now(),
                        text: action.payload,
                        done:false
                    }
                ],
                text:""
            };

            case "delete_todo":
                return {
                    ...state, todos: state.todos.filter((todo)=>todo.id !==action.payload)
                };

                case "toggle_todo":
                    return {
                        ...state,
                        todos: state.todos.map(todo=>
                            todo.id ===action.payload
                            ? {...todo, done: !todo.done}
                            :todo

                        )
                    };

                    case "set_text":
                    return {
...state, 
text:action.payload
                    }

    

                        case "reset_todo":
                            return {
                                ...state, 
                                todos:[], 
                                text:""
                           
                            }

                                case "start_edit":
                                    return {
                                        ...state, 
                                        editingId : action.payload.id,
                                        editText: action.payload.text
                                    }

                                    case "set_edit_text":
                                        return {
                                            ...state,
                                            editText: action.payload
                                        }
                                        case "save_edit":
                                            return {
                                                ...state,
                                                todos: state.todos.map((todo)=>
                                                todo.id===state.editingId
                                                ?{...todo, text:state.editText}
                                                :todo 
                                            ),
                                            editingId:null,
                                            editText:""
                                            };

                                            case "cancel_edit":
                                            return {
                                                ...state,
                                                editingId:null,
                                                editText:""

                                            };
                                            case "set_filter":
                                                return{
                                                    ...state,
                                                    filter:action.payload
                                                }

                                         

                    default:
                        return state;
    }
}

//creating a custom hook
function useTodos(){
const[state,dispatch] =useReducer(reducer, initialState);
 const inputRef =useRef(null);
 useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(state.todos))
 },[state.todos]);
const addTodo =(e) =>{
    e.preventDefault();
    const trimmedText = state.text.trim();
    if(!trimmedText) return;
    dispatch({type:"add_todo", payload:trimmedText})
};

const deleteTodo =(id) =>{
    dispatch({type:"delete_todo", payload:id})
};

const toggleTodo =(id) =>{
    dispatch({type:"toggle_todo", payload:id})};

const handleInputRef = () =>{
inputRef.current?.focus();
}

const setText = (text) =>
{
    dispatch({type:"set_text", payload:text})
}


const resetTodos = () =>{
    dispatch({type: "reset_todo"})
}

const startEdit=(todo) =>{
dispatch({type:"start_edit", payload:{id:todo.id, text:todo.text}})
}

const setEditText = (value)=>{
    dispatch({type:"set_edit_text", payload:value})
}

const saveEdit = () => {
    dispatch({type: "save_edit"})
};
const cancelEdit = () => {
    dispatch({type:"cancel_edit"})
};

const setFilter =(value) =>{
    dispatch({type:"set_filter", payload: value})
}


return {
    todos:state.todos,
    text: state.text,
    editingId: state.editingId,
    editText:state.editText,
    filter:state.filter,
       addTodo,
    deleteTodo,
    toggleTodo,
    handleInputRef,
    setText,
    startEdit,
    setEditText,
    saveEdit,
    cancelEdit,
    resetTodos,
    setFilter,
    inputRef
   

};


};



export default useTodos;