import "./Register.css";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("password", password);
        formData.append("image", image);

        try {
            const res = await axios.post(
                "http://localhost:3000/register",
                formData
            );

            if (res.data.success) {
                alert(res.data.message);
                navigate("/");
            } else {
                alert(res.data.message);
            }
        } catch (err) {
            console.error(err);
            alert("Registration Failed");
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <h1>Create Account</h1>
                <p>Join us and start your journey today 🚀</p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="👤 Full Name"
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <input
                        type="email"
                        placeholder="📧 Email Address"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="🔒 Password"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <input
                        type="file"
                        onChange={(e) => setImage(e.target.files[0])}
                    />

                    <button type="submit">Register</button>
                </form>
            </div>
        </div>
    );
}

export default Register;