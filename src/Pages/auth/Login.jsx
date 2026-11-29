import { Link, useNavigate } from 'react-router-dom'
import '../../styles/Login.css'
import { useState } from 'react'
import api from '../../api/axios'


export default function Login() {
  const navigate = useNavigate()
  const [psw, setPsw] = useState('')
  const [email, setEmail] = useState('')
  const [resError, setResError] = useState('')

  async function submit(e) {
    e.preventDefault()

    try {
      const res = await api.post('auth.php?action=login', {
        email,
        password: psw
      })
      console.log(res.data)
        navigate('../Dashboard'); 
    } catch(err) {
      setResError(err.response?.data?.error || 'Login failed')
    }


  }

  return (
    <div className="auth-page">
      <div className="auth-wrapper">
        <div className="brand-header">
          <span className="brand-logo">✦ Expense Tracker</span>
          <h1>Welcome back</h1>
          <p>Sign in to manage your expenses and budgets</p>
        </div>

        <form className="auth-form" onSubmit={submit}>
          {resError && <p style={{color : 'red', textAlign : 'center'}}>{resError}</p>}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" placeholder="name@example.com" required onChange={e => setEmail(e.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor="psw">Password</label>
            <input type="password" id="psw" name="psw" placeholder="Enter your password" required onChange={e => setPsw(e.target.value)} />
          </div>

          <button type="submit" className="btn-submit">
            Sign In
          </button>
        </form>

        <div className="form-footer">
          Don&apos;t have an account? <Link to="/Signup">Register here</Link>
        </div>
      </div>
    </div>
  )
}
