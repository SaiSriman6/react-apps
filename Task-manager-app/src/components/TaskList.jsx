import React from 'react'
import TaskItem from './TaskItem'
function TaskList({tasks,deleteTask,taskCompleted}) {
    
  return (
    <div>
        {
            (tasks.length===0)?<h3>No Tasks yet</h3>:tasks.map((task)=><TaskItem key={task.id} tasks={task} deleteTask={deleteTask} taskCompleted={taskCompleted}/>)
        }
    </div>
  )
}

export default TaskList