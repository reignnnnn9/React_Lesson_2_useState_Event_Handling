import React, { useState } from 'react'

const NameEmailForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleInput = (e) => {
        let inputName = e.target.name;
        if (inputName === 'name') {
            setName(e.target.value)
        } else if (inputName === 'email') {
            setEmail(e.target.value)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("You have submitted your form.");
        setName('');
        setEmail('');
    }

  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
            <label>Name:</label>
            <input 
                type="text"
                name='name'
                value={name}
                onChange={handleInput} 
            />

            <label>Email:</label>
            <input 
                type="text"
                name='email'
                value={email}
                onChange={handleInput} 
            />
        </form>

        <div></div>
    </div>
  )
}

export default NameEmailForm