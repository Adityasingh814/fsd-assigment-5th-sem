import React from 'react';


export default function Card({ title, subtitle, children, image }){
  return (
    <div className="card">
      {image && <img src={image} alt={title} style={{width:'100%', borderRadius:8, marginBottom:8}} />}
      <h3 style={{margin:'6px 0'}}>{title}</h3>
      {subtitle && <div style={{color:'#64748b', fontSize:13}}>{subtitle}</div>}
      <div style={{marginTop:8}}>{children}</div>
    </div>
  );
}