function App() {
  const appName = undefined;
  const userObj = {
    name:"samir",
    email:"samir.anand@gmail.com"
  }
  const userArray = ["user1", "user2", "user3"];
  function fruit() {
    return "Apple";
  }
  function sum(a, b) {
    return a + b;
  }
  function operation(a, b, op) {
    if (op == "+") {
      return a + b;
    } else if (op == "-") {
      return a - b;
    } else {
      return a * b;
    }
  }
  return (
    <div>
      <h1>{appName?appName:"Name not registered"}</h1>
      <h1>{fruit()}</h1>
      <h1>{sum(3, 6)}</h1>
      <h1>{operation(5, 9, "+")}</h1>
      <h1>{operation(5, 9, "*")}</h1>
      <h1>{userObj.name}</h1>
      <h1>{userArray[0]}</h1>
    </div>
  )
}

export default App;