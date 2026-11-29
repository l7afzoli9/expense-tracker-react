import { Link, useNavigate } from 'react-router-dom'
import '../../styles/Signup.css'
import { useState } from 'react'
import api from '../../api/axios'

export default function Signup() {
    const navigate = useNavigate();
    const [psw, setPsw] = useState('')
    const [cpsw, setCpsw] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [resError, setResError] = useState('')

    async function submit(e) {
        e.preventDefault()

        try {
            const res = await api.post('auth.php?action=register', {
                name,
                email,
                password: psw,
            })
            console.log(res.data)
            if (res.data.success) {
                navigate('/login'); 
            }
        } catch (err) {
            setResError(err.response?.data?.error || 'Registration failed')
        }
    }


    return (
        <div className="auth-page">
            <div className="auth-wrapper">
                <div className="brand-header">
                    <span className="brand-logo">✦ Expense Tracker</span>
                    <h1>Create an account</h1>
                    <p>Start tracking your spending and budgets</p>
                </div>

                <form className="auth-form" onSubmit={submit}>

                    {resError && <p style={{ color: 'red', textAlign: 'center' }}>{resError}</p>}

                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input type="text" id="name" name="name" placeholder="John Doe" required onChange={e => setName(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" id="email" name="email" placeholder="name@example.com" required onChange={e => setEmail(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="psw">Password</label>
                        <input type="password" id="psw" name="psw" placeholder="Create a strong password" required onChange={e => setPsw(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="psw">Confirm Password</label>
                        <input type="password" id="psw" name="psw" placeholder="Verify password" required
                            onChange={e => {
                                setCpsw(e.target.value)
                            }} />
                        {cpsw && psw !== cpsw && <p style={{ color: 'red', marginTop: '6px' }}>Password doesn't match</p>}
                    </div>

                    <button type="submit" className="btn-submit">
                        Register
                    </button>
                </form>

                <div className="form-footer">
                    Already have an account? <Link to="/Login">Log in here</Link>
                </div>
            </div>
        </div>
    )
}
