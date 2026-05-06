import React from 'react'
import ChildCard from './Child';
const Props = () => {
    const name = "Abhinav";
    const age = 22;
  return (
    <div>
        <p>Parent</p>
        <ChildCard name={name} age = {age } />
    </div>
  )
}

export default Props