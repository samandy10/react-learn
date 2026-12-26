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
      <h1>Loop in JSX witd Map Function</h1>
      <table border="1">
        <thead>
          <tr>
            <td>ID</td>
            <td>Name</td>
            <td>Age</td>
            <td>Email</td>
          </tr>
        </thead>
        <tbody>
          {
            userData.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}

export default App;