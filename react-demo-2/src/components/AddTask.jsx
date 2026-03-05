import React from 'react'
import {useForm} from 'react-hook-form'

function AddTask({addNewTask}) {
  let {register,handleSubmit,reset} = useForm()
  const onSubmit=(taskObj)=>{
    addNewTask(taskObj.taskName)
    reset();
  }
  return (
    <div>
        <h3 className='text-blue-400 text-2xl mb-0.5'>Add Task</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <input type="text" {...register("taskName")} placeholder='Add New Task' className='border-2 m-1' />
            </div>
            <button type="submit" className='border-2 bg-amber-500 p-1 mt-2'>Add Task</button>
            
        </form>
    </div>
  )
}

export default AddTask;