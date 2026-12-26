import { useState } from 'react';
function App() {
  const [gender, setGender] = useState('female');
  const [city, setCity] = useState('delhi');
  return (
    <div>
      <h1>Handle Radio and Dropdown in React js</h1>
      <h4>Select Gender</h4>
      <input type="radio" name="gender" value="male" id="male" onChange={(event) => setGender(event.target.value)} checked={gender == "male"} />
      <label htmlFor="male"> Male</label>
      <input type="radio" name="gender" value="female" id="female" onChange={(event) => setGender(event.target.value)} checked={gender == "female"} />
      <label htmlFor="female"> Female</label>
      <h2>Selected Gender:{gender}</h2>
      <br></br>
      <h4>Select City </h4>
      <select defaultValue="delhi" onChange={(event) => setCity(event.target.value)}>
        <option value="noida">Noida</option>
        <option value="delhi">Delhi</option>
        <option value="gurgaon">Gurgaon</option>
      </select>
      <h2>Selected City:{city}</h2>
    </div>
  );
}

export default App;