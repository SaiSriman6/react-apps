import React from 'react'
import {useForm} from 'react-hook-form'

function AddTaskForm({addTask}) {
  let {register,handleSubmit,reset}=useForm();
  const onSubmit=(taskObj)=>{
    addTask(taskObj)
    reset()
  }
  return (
    <div className='p-6' >
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className='border-2 mb-2'>
                <input type="text" {...register('title',{minLength:3})} placeholder='title' />
            </div>
            <div className=' mb-2'>
                <select {...register('priority')} className='border-2'>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>
            <button type="submit" className='border-2 p-1 bg-amber-500 rounded-sm'>Add</button>
        </form>
    </div>
  )
}

export default AddTaskForm