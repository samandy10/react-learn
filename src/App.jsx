import User from './User';

function App() {
  const userNames = ["Alice", "Bob", "Charlie", "Diana"];
  const userData = [
    { name: "Alice", age: 25, email: "alice@example.com", id: 1 },
    { name: "Bob", age: 30, email: "bob@example.com", id: 2 },
    { name: "Charlie", age: 35, email: "charlie@example.com", id: 3 },
    { name: "Diana", age: 28, email: "diana@example.com", id: 4 }
  ]
  return (
    <div>
      <h1>Reuse component in loop</h1>
      {
        userData.map((user) => (
          <div key={user.id}>
            <User user={user}/>
          </div>
        ))
      }

    </div>
  )
}

export default App;