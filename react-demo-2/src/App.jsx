import './App.css';
import Test1 from './components/Test1';
import Test2 from './components/Test2';
import StateChange from './components/StateChange';
import FormDemo from './components/FormDemo';
import FormTable from './components/FormTable';
import TaskManager from './components/TaskManager';
import SideEffects from './components/SideEffects';
function App(){
  //state
  //return react element

  return(
    <div className='text-center border-2 p-24 border-amber-300'>
    
      {
        <StateChange/>
      }
    </div>
  )
}

export default App;