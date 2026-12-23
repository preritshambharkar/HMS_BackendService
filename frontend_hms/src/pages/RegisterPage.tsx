import React, { useState } from 'react';
import { registerUser } from '../services/UserService';
import { errorNotification, successNotification } from '../utility/NotificationUtil';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [cpassword, setCpassword] = useState('');
    const [phone, setPhone] = useState('');
    const [dob, setDob] = useState('');
    const [dobInputType, setDobInputType] = useState<'text' | 'date'>('text');
    const [roles, setRoles] = useState([{key: 'PATIENT_ROLES', value: 'Patient'}, {key: 'DOCTOR_ROLES', value: 'Doctor'}, {key: 'ADMIN', value: 'Admin'}]);
    const [activeRole, setActiveRole] = useState('');
    const validateFields = () => { 

    }
    const onSubmitHandler = (e) => {
        const values: any = {
            name: name,
            email: email,
            password: password,
            phone: phone,
            dateOfBirth: dob,
            roles: activeRole
        };
        console.log("form submitted and values entered" + JSON.stringify(values));
        registerUser(values).then((response) => {
            console.log('User registered successfully:' + JSON.stringify(response));
            successNotification('User registered successfully!');
            navigate('/login');
        }).catch((error) => {
            console.log('Error registering user:' + JSON.stringify(error));
            errorNotification('Error registering user.');
        });
        e.preventDefault();
    }

  return (
    <div className='px-56 py-28 h-screen w-screen bg-indigo-300 bg-cover bg-center bg-no-repeat bg-[url(https://plus.unsplash.com/premium_photo-1682130277144-423d6b582e56?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)]'>
        <div className='flex flew-col justify-center items-center rounded-3xl py-14 bg-linear-to-r from-lime-300 to-violet-900 '>
            <div className='pr-24 gap-3 text-gray-950'>
                <h1 className='text-3xl font-bold mb-4'>Register yourself to hospital</h1>
                <div className='text-center w-full font-semibold'>
                    <span>Select Your Role Here</span>
                </div>
                <div className='grid grid-cols-3 gap-10 px-5 mt-4'>
                    {roles.map((elem, idx) => {
                        return <button className='bg-amber-500 rounded cursor-pointer font-medium active:scale-90 px-2 py-1 hover:bg-violet-300 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 focus:bg-violet-700 active:bg-violet-700 capitalize' value={elem.key} key={idx} onClick={() => { setActiveRole(elem.key)}}>{elem.value}</button>
                    })}
                </div>
            </div>
            <form className='flex flex-col gap-4 w-96 font-bold' onSubmit={onSubmitHandler}>
                <input
                    type="text"
                    placeholder='Full name'
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    className='p-2 rounded border-2 border-black text-black'
                />

                <input
                    type="email"
                    placeholder='Email'
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    className='p-2 rounded border-2 border-black text-black'
                />

                <input
                    type="password"
                    placeholder='Password'
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    className='p-2 rounded border-2 border-black text-black'
                />

                <input
                    type="password"
                    placeholder='Confirm Password'
                    onChange={(e) => setCpassword(e.target.value)}
                    value={cpassword}
                    className='p-2 rounded border-2 border-black text-black'
                />

                <input
                    type="number"
                    placeholder='Phone Password'
                    onChange={(e) => setPhone(e.target.value)}
                    value={phone}
                    className='p-2 rounded border-2 border-black text-black'
                />

                <input
                    type={dobInputType}
                    placeholder='Date of Birth'
                    value={dob}
                    onFocus={() => setDobInputType('date')}
                    onBlur={() => {if (!dob) setDobInputType('text');}}
                    onChange={(e) => setDob(e.target.value)}
                    className='p-2 rounded border-2 border-black text-black'
                />

                <button
                    type="submit"   
                    className='bg-blue-500 text-white p-2 rounded hover:bg-blue-600 active:scale-95'
                    onClick={() => {validateFields}}>
                    Register
                </button>
            </form>
        </div>
    </div>
  );
}

export default RegisterPage;