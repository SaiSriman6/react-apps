import React from 'react'

function TaskCount({tasks}) {
    
  return (
    <div>
        <h3 className='text-blue-400 text-2xl'>Tasks Count</h3>
        <h3>{tasks.length}</h3>
    </div>
  )
}

export default TaskCount