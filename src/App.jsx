import React, { useState } from 'react'

const App = () => {
  const [state,setState] = useState({Count: 0})
  return (
    <div>
      <p>Count: {state.Count}</p>
      <button onClick={()=> setState({Count: state.Count+1})}>Increment</button>
      <button onClick={()=> setState({Count: state.Count-1})}>Decrement</button>
    </div>
  )
}

export default App