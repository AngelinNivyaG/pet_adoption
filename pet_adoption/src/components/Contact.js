import React from 'react'

export default function Contact() {
  return (
    <div>
        <form>
            <label>First name:</label>
            <input type="text" ></input><br></br>
            <label>Middle name:</label>
            <input type="text"></input><br></br>
            <label>Last name:</label>
            <input type="text"></input><br></br>
            <label>Mobile No:</label>
            <input type='number'></input><br></br>
            <label>Message:</label>
            <textarea></textarea><br></br>
            <button>Submit</button>
        </form>
    </div>
  )
}
