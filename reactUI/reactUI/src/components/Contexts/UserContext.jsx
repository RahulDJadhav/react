import React, { createContext, useState } from 'react'

export const UserContext = createContext();
export function UserProvider({children}) {

  const [user] = useState({name:'Rahul', age:29, address:'Pune'});

  return (
    <div>
      <UserContext.Provider value={user}>
        {children}
      </UserContext.Provider>
    </div>
  )
}


