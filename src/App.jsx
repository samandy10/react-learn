import { useEffect, useState } from "react"

function App() {

    const [counter, setCounter] = useState(0);
    const [data, setData] = useState(0);


    useEffect(() => {
        // callOnce() 
        counterFunction()
    }, [counter,data])


    function counterFunction() {
        console.log("counterFunction", counter);
    }

    function callOnce() {
        console.log("callonce function called");
    }


    return (
        <div>
            <h1>useEffect hook</h1>
            <button onClick={() => setCounter(counter + 1)}>Counter {counter}</button>
            <button onClick={() => setData(data + 1)}>Data {data}</button>
        </div>
    )
}

export default App;