import User from './User'
import Wrapper from './Wrapper'
function App() {
  return (
    <div>
      <h1>Props in React Js</h1>

      <Wrapper color="#890220">
        <h1>Hello Everyone</h1>
      </Wrapper>

      <Wrapper>
        <h1>Hello Anil</h1>
      </Wrapper>

      <Wrapper>
        <h1>Hello Admin</h1>
        <h2 style={{ color: 'red' }}>Please Login</h2>
      </Wrapper>


      {/* <User name="Anil" />
      <User name="sam" />

      <User /> */}
    </div>
  )
}

export default App;