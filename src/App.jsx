import College from "./College";

function App() {
    const collegeData = [
        {
            name: "IET Alwar",
            city: "Alwar",
            website: "www.iet.com",
            student: [
                {
                    name: "Samir",
                    age: 23,
                    email: "samir@test.com"
                },
                {
                    name: "Anand",
                    age: 29,
                    email: "anand@test.com"
                },
                {
                    name: "Tarun",
                    age: 19,
                    email: "tarun@test.com"
                },
            ]
        },
        {
            name: "IIT Delhi",
            city: "Delhi",
            website: "www.delhi.com",
            student: [
                {
                    name: "Samir",
                    age: 23,
                    email: "samir@test.com"
                },
                {
                    name: "Anand",
                    age: 29,
                    email: "anand@test.com"
                },
                {
                    name: "Tarun",
                    age: 19,
                    email: "tarun@test.com"
                },
            ]
        },
        {
            name: "KCIET Hisar",
            city: "Hisar",
            website: "www.kciet.com",
            student: [
                {
                    name: "Samir",
                    age: 23,
                    email: "samir@test.com"
                },
                {
                    name: "Anand",
                    age: 29,
                    email: "anand@test.com"
                },
                {
                    name: "Tarun",
                    age: 19,
                    email: "tarun@test.com"
                },
            ]
        }
    ]
    return (
        <div>
            {/* <h1>Nested Looping with component</h1> */}
            {
                collegeData.map((college, index) => (
                    <div key={index}>
                        <College college={college}/>
                    </div>
                ))
            }
        </div>
    )
}

export default App;