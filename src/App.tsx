import React, { useState } from 'react'
import TodoList from "./components/TodoList"
import UserProfile from "./components/UserProfile"

const App: React.FC = () => {
  const [count, setCount] = useState<number>(0)
  return (
    <div>
      <h1>Counter:{count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
      <button onClick={()=>setCount(count-1)}>Decrement</button>

      <UserProfile />
      <TodoList />
    </div>
  )
}

export default App