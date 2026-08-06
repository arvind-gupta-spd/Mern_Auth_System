import "./Login.css";
import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:3000/login",
                {
                    email,
                    password,
                }
            );

            if (res.data.success) {
                localStorage.setItem(
                    "user",
                    JSON.stringify(res.data.user)
                );

                alert("Login Successful");
                navigate("/home");
            } else {
                alert(res.data.message);
            }
        } catch (err) {
            console.log(err);
            alert("Server Error");
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">
                <div className="avatar">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        alt="User"
                    />
                </div>

                <h1>Welcome Back 👋</h1>
                <p>Sign in to continue</p>


                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                    />

                    <button type="submit">
                        Login
                    </button>
                </form>

                <div className="bottom-text">
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </div>
            </div>
        </div>
    );
}

export default Login;