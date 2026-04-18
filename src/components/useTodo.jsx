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
    text:""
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

                    case "check_todo":
                        return {
                            ...state, 
                            todos: state.todos.map(todo =>todo.id ===payload.id?
                                {...todo, checked: !todo.checked}:
                                todo
                            )
                        }

                        case "reset_todo":
                            return {
                                ...state, 
                                todos:[], 
                                text:""
                           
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

const checkTodo = (id) => {
    dispatch({type:"check_todo", payload:id})
}

const resetTodo = () =>{
    dispatch({type: "reset_todo"})
}

return {
    todos:state.todos,
    text: state.text,
       addTodo,
    deleteTodo,
    toggleTodo,
    handleInputRef,
    setText,
    checkTodo,
    resetTodo,
    inputRef

};


};



export default useTodos;