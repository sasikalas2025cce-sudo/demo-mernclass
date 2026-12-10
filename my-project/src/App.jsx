
import React, { useState } from "react";
import Login from "./Pages/Login.jsx";
import Register from "./Pages/Register.jsx";
import Profile from "./Pages/Profile.jsx";
import "./App.css";

function App() {
    const [page, setPage] = useState(
        localStorage.getItem("token") ? "profile" : "login"
    );

    const goToRegister = () => {
        setPage("register");
    };

    const goToLogin = () => {
        setPage("login");
    };

    const onLoginSuccess = () => {
        setPage("profile");
    };

    const onLogout = () => {
        localStorage.removeItem("token");
        setPage("login");
    };

    return (
        <div>
            {page === "login" && (
                <Login
                    goToRegister={goToRegister}
                    onLoginSuccess={onLoginSuccess}
                />
            )}

            {page === "register" && (
                <Register goToLogin={goToLogin} />
            )}

            {page === "profile" && (
                <Profile onLogout={onLogout} />
            )}
        </div>
    );
}

export default App;
