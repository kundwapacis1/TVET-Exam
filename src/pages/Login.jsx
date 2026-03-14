import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom"

function Login() {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()

        await API.post("/login", { username, password })
        navigate("/employee")
    }
    return (
        <div className="flex justify-center items-center h-screen" >
            <form onSubmit={handleLogin} className="bg-white p-6 shadow w-80">
                <h2 className="text-xl mb-4">Login</h2>
                <input
                    type="text"
                    className="border p-2 w-full mb-3"
                    placeholder="Username"
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    type="password"
                    className="border p-2 w-full mb-3"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button  onClick={handleLogin}className="bg-blue-600 text-white p-2 w-full" navigate to ="/employee">
                    Login
                </button>
            </form>
        </div>
    )
}
export default Login;