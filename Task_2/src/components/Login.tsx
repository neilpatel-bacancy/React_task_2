import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'


const Login = () => {

    const [username, setUsername] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [error, setError] = useState("");
    const { login } = useAuth();
    const nav = useNavigate();

    const handleSubmit = () => {
    const ok = login(username, password);
    if (ok) nav("/home");
    else setError("Invalid credentials");
  };

  return (
    <div>
      <input 
      type = "text"
      value={username}
      placeholder= "Enter Username"
      onChange={(e) => setUsername(e.target.value)}
      />

      <input 
      type = "password"
      value={password}
      placeholder= "Enter password"
      onChange={(e) => setPassword(e.target.value)}
      />

      <button 
      type= "submit"
      onClick={handleSubmit}
      >
        Login
      </button>
    {error && <p>{error}</p>}
 
    </div>
  )
}

export default Login
