import { useState ,useEffect} from 'react'
import Navbar from './components/navbar'
import './App.css'
import { v4 as uuidv4 } from 'uuid';

 
function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)
 
  useEffect(() => {
     const todoString=localStorage.getItem("todos")
     if(todoString){
       let todos=JSON.parse(localStorage.getItem("todos"))
       console.log(todos)  
       settodos(todos)
       
    }
   }, [])
   const saveToLS=(params)=>{
     localStorage.setItem("todos",JSON.stringify(todos))
  }
  const handleAdd=()=>{
    const newtodos=[...todos, {id:uuidv4(),todo, isCompleted:false}]
    settodos(newtodos)
    settodo("");
     saveToLS()
  }
 
  const handleEdit=(e,id)=>{
    let Id=todos.filter(i=>i.id===id)
        settodo(Id[0].todo)
        let newTodos=todos.filter(item=>{
          return item.id!=id
        });
        settodos(newTodos)
         saveToLS()
      }
      
  
  const handleDel=(e,id)=>{
    let newTodos=todos.filter(item=>{
      return item.id!=id
    });
    settodos(newTodos)
  }
  const handleBox=(e)=>{
    let id=e.target.name;
    let index=todos.findIndex(item=>{
      return item.id===id;
    })
    let newTodos=[...todos];
    newTodos[index].isCompleted=!newTodos[index].isCompleted
    settodos(newTodos)
     saveToLS()
  }
 
 
  const handleChange=(e)=>{
  settodo(e.target.value)
  }
  const toggleFinished=(e)=>{
   setshowFinished(!showFinished)
    }

  return (
    <>
    <Navbar/>
    <div className='mx-1 md:ml-1 border rounded-xl bg-gray-700 mt-5 sm:flex sm:justify-center sm:items-center sm:flex-col text-white'>
      <h1 className='sm:font-extrabold text-center sm:h-10 sm:text-3xl my-4'>iTask-Manage your taks here</h1>
      <div className='flex flex-col justify-center items-center content-center '>
      <h2 className='sm:text-xl font-bold sm:my-1 sm:px-8 px-10 my-2'>Add your To do Task</h2>
    <div className='todo sm:flex'>
      <input  onChange={handleChange} value={todo} autoFocus className='rounded-full p-2 sm:ms-10 sm:w-80 text-white outline-none bg-gray-500' type="text" />
      <button onClick={handleAdd} disabled={todo.length<=3} className='border disabled:bg-red-900 disabled:hover:font-normal rounded-full w-16 h-10 text-lg sm:ms-3 mt-2 bg-blue-800 hover:font-bold hover:bg-blue-900'>Add</button>
    </div>
    <small className='font-extralight text-xs'>i.e. Minimum 4 letters</small>
      </div>
    
    <hr className='w-[90%] m-4'/>
    <div className=''>
      <h2 className='text-xl font-bold px-20 text-center'>Your To Do's</h2>
      <div className='ms-24 flex items-center '><input onChange={toggleFinished} className='h-6 mr-2' type="checkbox" checked={showFinished}/>Show Finished</div>
    <div className='todoList my-3 mx-20 sm:w-[98%] p-3  '>
      {todos.length==0 && <div className='flex justify-center items-center'>No ToDo's to display</div>}
      {todos.map(item=>{
        return (showFinished || !item.isCompleted)&& <div key={item.id} className='todo min-w-[18rem] relative right-[74px] flex  justify-between items-center border my-2 p-1 bg-slate-300 text-black'> 
        <div className='flex items-center'>
        <input onChange={handleBox} name={item.id} checked={item.isCompleted} className='w-20 h-4' type="checkbox" />
        <div className= {item.isCompleted?" line-through":" my-2  "} >
          <div className='w-80%'>
          {item.todo} 
          </div>
           
        </div>
          </div>      
      
      <div className='w-20% flex'>
      <button onClick={(e)=>{handleEdit(e,item.id)}} className='border text-white rounded-lg w-14 ms-3 bg-gray-700 hover:font-bold hover:bg-gray-700 hover:text-white'>Edit</button>
      <button onClick={(e)=>{handleDel(e,item.id)}} className='border text-white rounded-lg w-14 ms-3 bg-red-800 hover:font-bold hover:bg-red-900 hover:text-white'>Delete</button>
      </div>
      </div>
      })}
    </div>
    </div>
    </div>
  
    </>
  )

}
export default App
