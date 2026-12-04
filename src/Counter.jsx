import {useState} from "react";

const Counter = () =>{
    const [counter,setCount] = useState(0);
    const [rCounter,setRCount] = useState(10);

    return(
        <div>
            <h1>Counter: {counter}</h1>
            <h2>RCounter: {rCounter}</h2>
            <button onClick={()=>setCount(counter+1)}>Update Counter</button>
            <button onClick={()=>setRCount(rCounter-1)}>Update RCounter</button>
        </div>
    )
}


export default Counter;