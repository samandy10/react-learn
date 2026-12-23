import {useState} from 'react';
import User from './User';

function App(){
const [display,setDisplay] = useState(true);
  return(
    <div>
      <h1>Toggle in React js</h1>
      <button onClick={()=>setDisplay(!display)}>Toggle</button>
      {/* {display?<h1>Testing</h1>:null} */}
      {display?<User/>:null}
    </div>
  )
}

export default App;