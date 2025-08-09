import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from './Auth'


export default function Login() {
    const datas=useContext(AuthContext)
    const[formData,setFormData]=useState({email:'',password:''})
    const[users,setUsers]=useState([])
    const[userName,setUserName]=useState('')
    const[message,setMessage]=useState('')
    const navigate=useNavigate();

    const handleChange=(e)=>{
        const{name,value}=e.target
        setFormData(prev=>({...prev,[name]:value}))
    }

    useEffect(()=>
    {
        axios.get('http://localhost:4000/users')
        .then(res=>setUsers(res.data))
        .catch(err=>console.log(err))
    },[])
    const handleSubmit=(e)=>{
        e.preventDefault()
const found=users.find(
        user=>user.email===formData.email&&user.password===formData.password);
        if(found){
            setMessage('login successful')
            datas.login(found.name)
            navigate('/')
        }
        else
        {
            setMessage('Invalid username or password')
        }
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
        <label>email</label>
        <input type='email' name='email' value={formData.email} onChange={handleChange}></input><br></br>
        <label>password</label>
        <input type='password' name='password' value={formData.password} onChange={handleChange}></input><br></br>
        <button type='submit'>submit</button>
        </form>
    </div>
  )
}

