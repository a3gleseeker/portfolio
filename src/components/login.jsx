import React from 'react'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient';


function LoginForm(){

        const [instruments, setInstruments] = useState([])
    useEffect(() => {
        getInstruments()
    }, [])
    async function getInstruments() {
        const { data, error } = await supabase.from('instruments').select()
        if (error) {
        console.error(error)
        return
        }
        setInstruments(data)
    }

    return (
        <div className="card">
            <ul>
      {instruments.map((instrument) => (
        <li key={instrument.id}>{instrument.name}</li>
      ))}
    </ul>

            <input type='text' placeholder="Username"/>
            <input type='text' placeholder="Password"/>
            <input className='btn btn-info' type='submit' value='Login'/>
        </div>
    )
}

export default LoginForm;