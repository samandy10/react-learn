function callFun(){
    alert("Function called!");
}
function ToDo() {
    return (
        <div>
            <h1>Hello, React!</h1>
            <img src="https://reactjs.org/logo-og.png" alt="React Logo" className="photo" />
            <ul>
                <li>Item 1</li>
                <li>Item 2</li>
                <li>Item 3</li>
            </ul>
            <button onClick={callFun}>Click Me</button>
        </div>
    );
}

export default ToDo;