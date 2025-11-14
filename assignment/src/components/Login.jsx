import React, { useState } from 'react';


export default function Login(){
  const [form,setForm] = useState({ email:'', password:'' });
  const [ok,setOk] = useState(null);

  function handleChange(e){ setForm(prev=>({...prev,[e.target.name]:e.target.value})); }
  function handleSubmit(e){
    e.preventDefault();
 
    if (form.email && form.password) setOk(true);
    else setOk(false);
    setTimeout(()=> setOk(null), 2000);
  }

  return (
    <div>
      <NavBar />
      <div className="container">
        <h2>Login</h2>
        <form className="form" onSubmit={handleSubmit}>
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <button type="submit">Login</button>
        </form>
        {ok === true && <div style={{marginTop:12, color:'green'}}>Logged in ✅</div>}
        {ok === false && <div style={{marginTop:12, color:'crimson'}}>Invalid credentials</div>}
      </div>
    </div>
  );
}