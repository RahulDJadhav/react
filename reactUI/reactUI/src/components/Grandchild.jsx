import React, { useContext } from 'react'
import { UserContext } from './Contexts/UserContext'
const Grandchild = () => {

  const user = useContext(UserContext);

  return (
    <div>
      <h1>Grandchild Component</h1>
      <p>Hello {user.name}, your age is {user.age}. You live in {user.address}</p>
    </div>
  )
}

export default Grandchild
