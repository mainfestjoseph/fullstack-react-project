import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup(){
    const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '' });
    const { register } = useAuth();
    const navigate = useNavigate();

    function submit(e){
        e.preventDefault();
        // send full registration data (backend now accepts firstName, lastName, phone)
        register({ firstName: form.firstName, lastName: form.lastName, phone: form.phone, email: form.email, password: form.password }).then(()=>{
            navigate('/');
        }).catch(err=>{
            alert(err.message || 'Registration failed');
        });
    }

    return(
        <form onSubmit={submit}>
            <h3>Sign Up</h3>
            <input className="form-control mb-2" placeholder="First Name" value={form.firstName} onChange={e=>setForm({...form, firstName: e.target.value})} required />
            <input className="form-control mb-2" placeholder="Last Name" value={form.lastName} onChange={e=>setForm({...form, lastName: e.target.value})} required />
            <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} required />
            <input className="form-control mb-2" placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} />
            <input className="form-control mb-2" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} required />
            <button className="btn btn-success">Register</button>
        </form>
    )
}