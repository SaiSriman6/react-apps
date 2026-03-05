import {useForm} from 'react-hook-form'

function FormDemo(){
    const { register , handleSubmit,formState:{errors} }=useForm()
    const submitForm=(obj)=>{
       console.log(obj)
    }
    return(
        <div>
            <h1>Form Demo</h1>
            <form onSubmit={handleSubmit(submitForm)}>
                <div className='m-5 '>
                <div className='m-1 '>
                <input type="text" {...register("username",{required:true,minLength:3})} placeholder='username' className='border-2' />
                {  
                    errors.username?.type==='required' && <p className='text-red-600'>Username required</p>
                }
                {
                    errors.username?.type==='minLength' && <p className='text-red-600'>Minimum 3 Characters required</p>
                }
            </div>
            <div className='m-3'>
                <input type="email"  {...register("email",{required:true})} placeholder='email' className='border-2'/>
                
            </div>
            <button type="submit" className='bg-amber-500 p-2'>Login</button>
            </div>
            </form>
            
        </div>
    )
}
export default FormDemo;