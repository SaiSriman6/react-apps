import AddTask from "./AddTask"
import TaskCount from "./TaskCount"
import TaskList from "./TaskList"
import { useState } from 'react'


function TaskManager() {

  let [tasks,setTasks]=useState([])

  const addNewTask=(taskobj)=>{
    setTasks([...tasks,taskobj])
  }
  return (
    <div>
        <h1 className="text-7xl  mb-8">TaskManager</h1>
        <div className="flex justify-around">
            <AddTask addNewTask={addNewTask}/>
            <TaskList tasks={tasks} />
            <TaskCount tasks={tasks}/>
        </div>
        
    </div>
  )
}

export default TaskManager