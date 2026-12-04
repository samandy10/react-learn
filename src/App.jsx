const fruit = (name) => {
  alert('hi ' + name);
}

function App() {

  function callfunc() {
    alert("Hello World");
  }

  // const fruit = (name) => {
  //   alert(name)
  // }

  return (
    <div>
      <h1>Event and function call</h1>
      <button onClick={() => fruit("Apple")}>Click Apple</button>
      <button onClick={() => fruit("Banana")}>Click Banana</button>
    </div>
  )
}

export default App;