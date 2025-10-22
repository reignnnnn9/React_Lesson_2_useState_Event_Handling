import React, { useState } from 'react'

const UserProfile = () => {
// Multiple state variables
const [name, setName] = useState('');
const [age, setAge] = useState(0);
const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
    <div>

        <input 
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)} 
        placeholder='Enter Name'
        />

        <input 
        type="number"
        value={age}
        onChange={(e) => setAge(parseInt(e.target.value))} 
        placeholder='Enter Age'
        />

        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
            {isLoggedIn ? 'Logout' : 'Login'}
        </button>
        
        {/* isLoggedIn=true shows div - isLoggedIn=false hides(shows nothing '') */}
        {
            isLoggedIn ?
            <div>
                <h1>Hello {name}</h1>
                <h3>You are {age} years old</h3>
                <p>You are {isLoggedIn ? 'Currently logged in' : 'Currently logged out'}</p>
            </div> : ''

        }

    </div>
  )

}

export default UserProfile;

// // rafc - shortcut for below
// import React from 'react'

// export const UserProfile = () => {
//   return (
//     <div>UserProfile</div>
//   )
// }

// // rafce - shortcut for below
// import React from 'react'

// const UserProfile = () => {
//   return (
//     <div>UserProfile</div>
//   )
// }

// export default UserProfile