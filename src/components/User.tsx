import React from 'react'
// type UserProps = {
//  children: React.ReactNode
// }

interface UserProps {
    children: React.ReactNode
}
const User = ({children}: UserProps) => {
  return (
    <div>
       <h1>{children}</h1>
    </div>
  )
}

export default User