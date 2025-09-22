/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react'
import { useState, useRef } from 'react'

function Manager() {

    const [form, setForm] = useState({ sit: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    useEffect(() => {
        let passwords = localStorage.getItem("passwords")
        let passwordArray;
        if (passwords) {
            setPasswordArray(JSON.parse(passwords))
        }
    }, [])

    function showPassword() {

    }

    const savePassword = () => {
        setPasswordArray([...passwordArray, form])
        localStorage.setItem("passwords", JSON.stringify([...passwordArray, form]))
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <>
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]"></div></div>
            <div className='bg-transparent my-container p-5 m-5 '>
                <h1 className='text-4xl text font-bold text-center'>
                    <span className='text-purple-700'>&lt;</span>
                    Pass
                    <span className='text-purple-700'>OP/&gt;</span>
                </h1>
                <p className='text-purple-900 text-lg text-center'>Your own Password Manager</p>
                <div className='text-black flex flex-col p-4 gap-8 '>
                    <input value={form.site} onChange={handleChange} placeholder='enter URL' type="text" className='rounded-full border border-purple-500 w-full p-4 py-1' name='site' id='' />
                    <div className='flex w-full gap-8 justify-between'>
                        <input value={form.username} onChange={handleChange} placeholder='enter Username' type="text" className='rounded-full border border-purple-500 w-full p-4 py-1' name='username' id='' />
                        <div className="relative">
                            <input value={form.password} onChange={handleChange} placeholder='enter password' type="text" className='rounded-full border border-purple-500 w-full p-4 py-1' name='password' id='' />
                            <span className='absolute right-0 cursor-pointer' onClick={showPassword}>show</span>
                        </div>

                    </div>
                    <button onClick={savePassword} className='flex gap-2 justify-center item-center hover:bg-purple-300  bg-purple-500 rounded-full px-4 py-2 w-fit border-black border-2 '>
                        <lord-icon
                            src="https://cdn.lordicon.com/hqymfzvj.json"
                            trigger="hover">
                        </lord-icon>
                        Add Password</button>
                </div>
                <div className="passwords"><br />
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2><br />
                    {
                        passwordArray.length===0 ? <div>No password show</div> :  

                    <table className="table-auto w-full rounded-xl overflow-hidden">
                        <thead className='text-white bg-purple-800'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Passwords</th>
                            </tr>
                        </thead>
                        <tbody className='bg-purple-100'>
                            {
                            passwordArray.map((item,index)=>{
                                return <tr key={index}>
                                <td className='py-2 border border-white text-center w-32'>{item.site}</td>
                                <td className='py-2 border border-white text-center w-32'>{item.username}</td>
                                <td className='py-2 border border-white text-center w-32'>{item.password}</td>
                            </tr>})
                            }
                        </tbody>
                    </table>
                    }
                </div>
            </div>
        </>
    )
}

export default Manager
