import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login(){
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const { login } = useAuth();
 const navigate = useNavigate();

 function submit(e){
        e.preventDefault();
        login({ email, password }).then(()=>{
            navigate('/');
        }).catch(err=>{
            alert(err.message || 'Login failed');
        });
 }

 return(
    <form onSubmit={submit}>
     <h3>Login</h3>
     <input className="form-control mb-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
     <input className="form-control mb-2" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
     <button className="btn btn-primary">Login</button>
    </form>
 )
}