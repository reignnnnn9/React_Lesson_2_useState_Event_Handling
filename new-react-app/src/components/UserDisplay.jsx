import React from 'react'

const UserDisplay = ({firstName, lastName, email, age, isLoggedIn}) => {
  return (
    <div>
        <h1>Hello {firstName} {lastName}</h1>
        <h3>You are {age} years old</h3>
        <p>You are {isLoggedIn ? 'Logged In' : 'Logged Out'}</p>
        <p>Your email is {email}</p>
    </div>
  )
}

export default UserDisplay