import { useState } from 'react';

function App() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  return (
    <div>
      <h1>Controlled Component</h1>
      {/* <form action="" method="get"> */}
      <input onChange={(e) => setName(e.target.value)} value={name} type="text" name="name" placeholder="Enter name..." />
      <br /><br />
      <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" name="password" placeholder="Enter password..." />
      <br /><br />
      <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" name="email" placeholder="Enter email..." />
      <br /><br />
      <button>Submit</button>
      <button onClick={() => { setName(""); setPassword(""); setEmail("") }}>Clear</button>
      <hr />
      <h3>{name}</h3>
      <h3>{password}</h3>
      <h3>{email}</h3>
      {/* </form> */}
    </div>
  )
}

export default App;