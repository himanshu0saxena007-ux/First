import React, { useState } from 'react'

function Registration() {
     const [name, setname ] = useState("");
     const [email,setemail] = useState("");
     const [password , setpassword] = useState("");

     const handleSubmit = (e) => {
    e.preventDefault();
    console.log("name",name)
    console.log("email:", email);
    console.log("Password:", password);
     };



  return (
    <div className='name'  >
    <form className="Registration-form" onSubmit={handleSubmit}>
         <input
          type="name "
          placeholder="name"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">sing up</button>
      </form>
    </div>


     




  )

}

export default Registration ;