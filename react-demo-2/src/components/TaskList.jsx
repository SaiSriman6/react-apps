import React from 'react'

function TaskList({tasks}) {
  return (
    <div>
        <h3 className='text-blue-400 text-2xl mb-0.5'>Tasks List</h3>
        {
            (tasks.length===0)?<p>No tasks available</p>:tasks.map((taskObj,i)=><h3 key={i}>{taskObj}</h3>)
        }
    </div>
  )
}

export default TaskList