import { useState } from 'react';
function Skills() {
    const [skills, setSkills] = useState([])
    const handleSkills = (event) => {
        console.log(event.target.value, event.target.checked);
        if (event.target.checked) {
            setSkills([...skills, event.target.value])
        } else {
            setSkills([...skills.filter((item) => item != event.target.value)])
        }
    }
    return (
        <div>
            <h1>Select Your Skills</h1>
            <input onChange={handleSkills} type="checkbox" id="html" name="html" value="html" />
            <label htmlFor="html">HTML</label>
            <br />
            <br />
            <input onChange={handleSkills} type="checkbox" id="css" name="css" value="css" />
            <label htmlFor="css">CSS</label>
            <br />
            <br />
            <input onChange={handleSkills} type="checkbox" id="javascript" name="javascript" value="javascript" />
            <label htmlFor="javascript">JavaScript</label>
            <br />
            <br />
            <input onChange={handleSkills} type="checkbox" id="react" name="react" value="react" />
            <label htmlFor="react">React</label>
            <br />
            <br />
            <h1>{skills.toString()}</h1>
        </div>
    );
}

export default Skills;