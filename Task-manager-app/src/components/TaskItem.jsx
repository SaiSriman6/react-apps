import React from 'react'

function TaskItem(props) {
  
  let {title,priority}=props.tasks;
  let deleteTask=props.deleteTask;
  let taskCompleted=props.taskCompleted;

  return (
    <div>     
        <div className='m-1'>
            <h3>{title}</h3>
        </div>
        <div className='m-1'>
            <p>{priority}</p>
        </div>
        <div>
            <button onClick={()=>taskCompleted(props.tasks.id)} className='mr-2 bg-amber-500 border-2 p-1 rounded-sm'>{props.tasks.completed?'Completed':'Incomplete'}</button>
            <button onClick={()=>deleteTask(props.tasks.id)} className=' bg-amber-500 border-2 p-1 rounded-sm'>Delete</button>
        </div>
    </div>
  )
}

export default TaskItem