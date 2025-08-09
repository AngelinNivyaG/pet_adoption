import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ThankYou() {
    const navigate=useNavigate();
    const handleYes=()=>
    {
        navigate("/adopt-pet")
    }

    const handleNo=()=>{
        navigate("/home");
    }
  return (
    <div style={{height:'100vh',display:'flex',justifyContent:'center',alignItems:'center'}}><center>
        <h2>Thank You!</h2>
      <p>Your pet donation has been received. We appreciate your kindness.</p>
      <p>We’ll contact you soon with the next steps.</p><br></br>
      <label>Do you want to adopt new pet</label><br></br>
      <button onClick={handleYes} style={{backgroundColor:"pink",marginRight:'20px'}}>Yes </button>
      <button onClick={handleNo}>No</button>
      </center>
    </div>
  )
}
