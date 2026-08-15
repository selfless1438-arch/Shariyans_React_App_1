import React, { useState } from 'react'

const Login = ({handleLogin}) => {


    const[email, setEmail] = useState('');
    const[password, setPassword] = useState('');

    const formHandler = (e) => {
        e.preventDefault();
        handleLogin(email,password);
        setEmail('');
        setPassword('');
    }

    return (
        <>
            <div className="flex h-screen w-screen items-center justify-center ">
                <div className="border-2 w-full max-w-md mx-2 border-emerald-900 rounded-2xl">
                    <form
                        onSubmit={(e) => {
                            formHandler(e);
                        }}
                        className='flex flex-col items-center justify-center e px-4 py-10 gap-5'>

                        <input required
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                            }}
                            className='outline-none w-full bg-transparent border-2 rounded-full border-emerald-900 text-xl px-5 py-3
                            placeholder:text-gray-400'
                            type="email" placeholder='Username' />

                        <input required
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                            }}
                            className='outline-none w-full bg-transparent border-2 rounded-full border-emerald-900 text-xl px-5 py-3
                            placeholder:text-gray-400'
                            type="password" placeholder='Password' />
                        <button className='outline-none bg-emerald-900 border-2 rounded-full border-emerald-900 text-lg w-1/2 cursor-pointer px-5 py-3
                            placeholder:text-gray-400' type="submit">Login</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Login
