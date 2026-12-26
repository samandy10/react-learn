import { useState } from "react";

function App() {
  const [val, setVal] = useState("Samir")
  return (
    <div>
      <h1>Get Input field value</h1>
      <input onChange={(event) => setVal(event.target.value)} value={val} type="text" placeholder="Enter something..." />
      <h1>Value: {val}</h1>
      <button onClick={() => setVal("")}>Clear Value</button>
    </div>
  )
}

export default App;