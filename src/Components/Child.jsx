import React from 'react'

const Child = ({ name , age}) => {
  return (
    <div>
        <h2>Child</h2>
        <p>Name : {name}</p>
        <p>Age : {age}</p>
    </div>
  )
}

export default Child