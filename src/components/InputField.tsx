import React from 'react'
import { Todo } from '../App'
interface Props {
    todo:string,
    settodo:React.Dispatch<React.SetStateAction<string>>
    todos: Todo[],
    settodos:React.Dispatch<React.SetStateAction<Todo[]>>
}
const InputField = ({todo,settodo,todos,settodos}: Props) => {
  const handeladd = ()=>{
    settodos([...todos,{id:Math.random(), todo}])
  }
    return (
    <div className='input'>
        <input type = "text" placeholder='Add task' 
        onChange={(e)=> settodo(e.target.value)}/>   
        <button onClick={()=> handeladd()}>Add</button>
        </div>
  )
}

export default InputField