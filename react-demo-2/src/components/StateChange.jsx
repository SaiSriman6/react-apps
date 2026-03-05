import { useState } from "react";
function StateChange(){
    let [counter,setCounter]=useState(10);
    let [marks,setMarks]=useState([1,2])
    let [details,setDetails]=useState({name:"John",age:30})
    //incrementing counter
    const increment=()=>{
    setCounter(counter+1)
    // setCounter(prev=>prev+1)  // if we have to update state based on previous state then we should use this approach
    }
    // setting counter to 0
    const reset=()=>{
        setCounter(0)
    }
    //decrementing counter
    const decrement=()=>{
        setCounter(counter-1);
    }
    //add marks at end
    const addMarks=()=>{
        setMarks([...marks,123])
    }
    // adding marks at start
    const addMarksStart=()=>{
        setMarks([123,...marks])
    }
    //adding marks at specified index
    const addMarksAtIndex=(index)=>{
        setMarks([...marks.slice(0,index),123,...marks.slice(index)])
    }
    //delete marks
    // const deleteMarks=(index)=>{
    //     setMarks(marks.filter((_,i)=>i!==index))
    // }
    //update details
    const changeDetails=()=>{
        setDetails({...details,city:"Delhi"})
    }
    //deleting a property from details
    const deleteProperty=()=>{
        let { age, ...rest}=details;
        setDetails(rest)
    }
    return(
        <div>
            <h1>StateChange</h1>
            <h2>Counter:{counter}</h2>
            <button onClick={increment} className="bg-amber-400 mt-2 px-3 py-3">+</button>
            <button onClick={reset} className="bg-amber-400 mt-2 mx-2 my-2 px-3 py-3 ">Reset</button>
            <button onClick={decrement} className="bg-amber-400 mt-2 px-3 py-3">-</button>

            <h2>Marks</h2>
            {
                marks.map((m,index)=><h3 key={index}>{m}</h3>)
            }
            <button onClick={addMarks} className="bg-amber-400 mt-2 px-3 py-3 mr-2 mb-2">Add Marks</button>
            <button onClick={addMarksStart} className="bg-amber-400 mt-2 px-3 py-3">Add Marks start</button>
            <button onClick={()=>addMarksAtIndex(1)} className="bg-amber-400 mt-2 px-3 py-3 ml-2">Add Marks At Index</button>
            <button></button>
            <h2>Details</h2>
            {
                Object.values(details).map((v,i)=><h3 key={i}>{v}</h3>)
            }
            
            <button onClick={changeDetails} className="bg-amber-400 mt-2 px-3 py-3">Change Details</button>
            <button onClick={deleteProperty} className="bg-amber-400 mt-2 px-3 py-3 ml-1.5">Delete Property</button>
        </div>
    )
}
export default StateChange;