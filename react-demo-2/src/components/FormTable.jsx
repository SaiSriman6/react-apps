import {useForm} from 'react-hook-form'
import {useState} from 'react'
function FormTable(){
    let {register,handleSubmit,formState:{errors},setError}=useForm();
    let [formDeatils,setFormDetails]=useState([])
    const addDetails=(obj)=>{
        let date=new Date(obj.dob)
        if(date.getFullYear() > 2020){
            setError('dob',{type:"manual",message:"You should be before 2020"})
            return;
        }
       setFormDetails([...formDeatils,obj])
    }
    
    return(
        <div>
            <form onSubmit={handleSubmit(addDetails)}>
                <div>
                    <div className='m-2'>
                        <input type="text" {...register('FirstName',{required:true,minLength:4,maxLength:6})} placeholder='Enter FirstName' className='border-2'/>
                        {  
                    errors.FirstName?.type==='required' && <p className='text-red-600'>FirstName required</p>
                }
                {
                    errors.FirstName?.type==='minLength' && <p className='text-red-600'>Minimum 3 Characters required</p>
                }
                {
                    errors.FirstName?.type==='maxLength' && <p className='text-red-600'>Maximum 6 Characters</p>
                }
            
                    </div>
                    <div className='m-2'>
                        <input type="text" {...register('LastName',{required:true,minLength:4,maxLength:6})} placeholder='Enter LastName' className='border-2' />
                        {  
                    errors.LastName?.type==='required' && <p className='text-red-600'>LastName required</p>
                }
                {
                    errors.LastName?.type==='minLength' && <p className='text-red-600'>Minimum 3 Characters required</p>
                }
                {
                    errors.LastName?.type==='maxLength' && <p className='text-red-600'>Maximum 6 Characters</p>
                }
    
                    </div>
                    <div className='m-2'>
                        <input type="email" {...register('email',{required:true})} placeholder='Enter email' className='border-2' />
                    </div>
                    <div className='m-2'>
                        <input type="date" {...register('dob',{required:true})} className='border-2 m-1' placeholder='Select dob' />
                         {
                            errors.dob?.type==='manual' && <p className='text-red-600'>DOB should be Grater than 2020</p>
                            
                        }
                    </div>
                    <button type="submit" className='bg-amber-500 p-3 m-2'>Add New User</button>
                </div>
            </form>
            <div >
                <p className='mb-4'>Users</p>
                <table className='m-auto border-2'>
                    <thead>
                        <tr className='m-3 border-2'>
                        <th className='p-3 border-2'>First Name</th>
                        <th className='p-3 border-2'>Last Name</th>
                        <th className='p-3 border-2'>Email</th>
                        <th className='p-3 border-2'>DOB</th>
                       </tr>
                    </thead>
                    <tbody>
                        {
                            formDeatils.map((obj,i)=>{
                                return(
                                <tr className='border-2' key={i}>
                                    <td className='border-2 p-2'>{obj.FirstName}</td>
                                    <td className='border-2 p-2'>{obj.LastName}</td>
                                    <td className='border-2 p-2'>{obj.email}</td>
                                    <td className='border-2 p-2'>{obj.dob}</td>
                                </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default FormTable;