import React, { useState } from 'react'

export const Formp = () => {

    const [Email, setEmail]=useState("");
    const [password, setPassword] =useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log("Email",Email);
        console.log("password:", password);
    };

  return (
    <>
    <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input type='email' placeholder='enter email' onChange={(e) => setEmail(e.target.value)} />
         <input type='password' placeholder='enter password' onChange={(e) => setPassword(e.target.value)} />
         <button type='submit' onClick={handleSubmit}>Login</button>


    </form>
    <div></div>
    </>
  )
}
