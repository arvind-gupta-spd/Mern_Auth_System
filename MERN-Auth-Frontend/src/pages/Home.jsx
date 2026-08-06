import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));
    console.log(user);

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="home-container">
            <div className="profile-card">

                <img
                    src={`http://localhost:3000/${user.image}`}
                    alt="Profile"
                    className="profile-image"
                />

                <h1>Welcome, {user.name} 👋</h1>

                <p className="email">{user.email}</p>

                <div className="info-box">
                    <h3>MERN Authentication System</h3>
                    <p>Your account is active and secure.</p>
                </div>

                <button className="logout-btn" onClick={logout}>
                    Logout
                </button>

            </div>
        </div>
    );
}

export default Home;