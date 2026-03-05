function Test1(props){
    let {message1,message2}=props.messages
 return(
    <div className="bg-amber-600 p-10 border-2  border-black">
      <h1>{message1}</h1>
      <h2>{message2}</h2>
    </div>
 )
}

export default Test1;