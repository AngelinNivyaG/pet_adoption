import React from 'react'
import {useState,useEffect} from 'react'

export default function Donate() {
    const[formData,setFormData]=useState(
        {
            name:'',
            amount:'',
            email:'',
            mobile:'',
            message:'',
            payment:''
        });

        const handleChange=(e)=>{
            setFormData({...formData,[e.target.name]:e.target.value})
        }

        const handleSubmit=(e)=>{
            e.preventDefault();
            alert('Thank you for your generous donation!')
            setFormData({amount:'',name:'',email:'',mobile:'',message:'',payment:''})
        }
    

   
  return (
    <div>
        <h2>🐾 Paws of Hope</h2>
        <p>"Your donation helps us rescue, feed, and care for abandoned pets. Every rupee counts!"</p>
        <form onSubmit={handleSubmit}>
            <label>Name:</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required></input><br></br>
            <label>Amount:</label>
            <input type="number" name="amount" value={formData.amount} onChange={handleChange} required></input><br></br>
            <label>email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required></input><br></br>
            <label>Mobile no:</label>
            <input type="tel" name="mobile" pattern="[0-9]{10,}" value={formData.mobile} onChange={handleChange}></input><br></br>
            <label>messsage</label>
            <textarea name="message" value={formData.message} onChange={handleChange} rows="3"></textarea><br></br>
            <label>Select payment Method:</label>

            <select>
                <option>UPI</option>
                <option>Net Banking</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
            </select><br></br>

            <button type="submit">Donate 🧡</button>
        </form>
    </div>

  )
}
