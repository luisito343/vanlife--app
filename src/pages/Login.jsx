import { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../api";

export default function Login() {
    const initialUser = useMemo(() => {
        const rawAuth = localStorage.getItem("auth");
        const rawUser = localStorage.getItem("user");
        try {
            if (rawAuth) {
                const parsed = JSON.parse(rawAuth);
                return parsed?.user ?? null;
            }
            if (rawUser) return JSON.parse(rawUser);
        } catch { }
        return null;
    }, []);

    const [currentUser, setCurrentUser] = useState(initialUser);
    const [loginFormData, setLoginFormData] = useState({ email: "", password: "" });
    const [errorMessage, setErrorMessage] = useState("");

    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || "/host";
    
    
    

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const result = await loginUser(loginFormData.email, loginFormData.password);
            
            const user = result?.user ?? result;
            const token = result?.token ?? "fake-jwt-token";

            localStorage.setItem("auth", JSON.stringify({ user, token }));
            localStorage.removeItem("user"); 

            setCurrentUser(user);
            setErrorMessage("");
            
            navigate(from);
        } catch (err) {
            setErrorMessage(err.message || "Login failed, please try again.");
        } finally {
            // Limpia campos (si no quieres limpiarlos al fallar, muévelo dentro del try)
            setLoginFormData({ email: "", password: "" });
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setLoginFormData((p) => ({ ...p, [name]: value }));
    }

    function handleLogout() {
        localStorage.removeItem("auth");
        localStorage.removeItem("user");
        setCurrentUser(null);
        setErrorMessage("");
        // Opcional: navigate("/", { replace: true });
    }

    return (
        <div className="login-container">
            {currentUser ? (
                <div className="logged-panel">
                    <h1 className="title-page">You are logged in</h1>
                    <div className="user-card">
                        <p><strong>Name:</strong> {currentUser.name}</p>
                        <p><strong>Email:</strong> {currentUser.email}</p>
                    </div>
                    <button onClick={handleLogout} className="logout-button">
                        Log out
                    </button>
                </div>
            ) : (
                <>
                    <h1 className="title-page">
                        {location.state?.message || "Log in to your account"}
                    </h1>

                    <form onSubmit={handleSubmit} className="login-form">
                        <input
                            name="email"
                            type="email"
                            placeholder="Email address"
                            value={loginFormData.email}
                            onChange={handleChange}
                            required
                        />
                        <input
                            name="password"
                            type="password"
                            placeholder="Password"
                            value={loginFormData.password}
                            onChange={handleChange}
                            required
                        />
                        {errorMessage && <p className="error-message">{errorMessage}</p>}
                        <button>Log in</button>
                    </form>
                </>
            )}
        </div>
    );
}
