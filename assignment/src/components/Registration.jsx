import React, { useState } from 'react';


export default function Registration(){
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e){
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e){
    e.preventDefault();
    
    setSubmitted(true);
    setTimeout(()=> setSubmitted(false), 2500);
    setForm({ name:'', email:'', password:'' });
  }

  return (
    <div>
      <NavBar />
      <div className="container">
        <h2>Register</h2>
        <form className="form" onSubmit={handleSubmit}>
          <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <button type="submit">Create Account</button>
        </form>
        {submitted && <div style={{marginTop:12, color:'green'}}>Registration successful ✅</div>}
      </div>
    </div>
  );
}