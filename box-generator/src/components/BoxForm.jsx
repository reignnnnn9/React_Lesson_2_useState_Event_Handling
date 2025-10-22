import React from 'react'
import { useState } from 'react'
import './Boxform.css';

const BoxForm = () => {
    const [boxColor, setBoxColor] = useState(['teal', 'orange', 'white'])

    const handleSubmit = (e) => {
        e.preventDefault();
        let listOfColors = [];
        listOfColors = [...boxColor, e.target.color.value];
        setBoxColor(listOfColors);
        e.target.color.value = '';
    }

  return (
    <div>
        <form action="" className='col-sm-5 mx-auto my-5' onSubmit={handleSubmit}>
            <h1>Add a new Color Box: </h1>
            <div className='form-group m-2'>
                <label htmlFor="">Color: </label>
                <input 
                    type="text"
                    className='form-control'
                    id='color' 
                />
            </div>
            <input type="submit" className='btn btn-danger btn-outline-dark' value={'Create'}/>
        </form>

        {
            boxColor.map((color, i) => (
                <div key={i} className='box' style={{backgroundColor: color}}></div>
            ))
        }
    </div>
  )
}

export default BoxForm