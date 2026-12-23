import User from './User';
import College from './College';
import Student from './Student';
import { useState } from 'react';

function App() {

  // let name = "Samir";
  // let age = 20;
  // let email = "samir@test.com"

  let userObj = {
    name: "Samir",
    age: 20,
    email: "samir@test.com"
  }
  let userObj2 = {
    name: "Arman",
    age: 23,
    email: "arman@test.com"
  }
  let userObj3 = {
    name: "Rohit",
    age: 29,
    email: "rohit@test.com"
  }

  let collegeNames = ["IIT", "NIT", "MIT", "Harvard", "Stanford"];
  const [student, setStudent] = useState();

  return (
    <div>
      <h1>Props in React js</h1>
      <hr />
      {student && <Student name={student} />}
      <button onClick={()=>{setStudent("bhasker")}}>Update Student Name</button>
      <hr />

      {/* <College name={collegeNames[0]} />
      <College name={collegeNames[1]} />
      <College name={collegeNames[2]} />
      <College name={collegeNames[3]} />
      <College name={collegeNames[4]} /> */}

      {/* <User name={name} age={age} email={email}/> */}
      <User user={userObj} />
      <User user={userObj2} />
      <User user={userObj3} />
    </div>
  )
}

export default App;