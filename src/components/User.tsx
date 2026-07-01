import React from 'react'

const User = (props: {name:string; age:number; isStudent:boolean}) => {
  return (
    <div>
        <h2>Name:{props.name}</h2>
        <p>Age: {props.age}</p>
        <p>Is Student: {props.isStudent ? 'Yes' : 'No'}</p>
    </div>
  )
}

export default User