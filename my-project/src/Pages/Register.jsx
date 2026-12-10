
import React, { useState } from "react";
import axios from "axios";

function Register({ goToLogin }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:5000/register",
                {
                    name,
                    email,
                    password
                }
            );

            alert(response.data.message);

            goToLogin();

        } catch (error) {

    console.log("FULL ERROR:", error);

    console.log("SERVER ERROR:", error.response?.data);

    alert(
        error.response?.data?.message ||
        error.message
    );

}
    };

    return (
        <div className="container">
            <form className="form" onSubmit={handleRegister}>

                <h1>User Register</h1>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Register</button>

                <p>
                    Already have an account?
                    <span onClick={goToLogin}>
                        Login
                    </span>
                </p>

            </form>
        </div>
    );
}

export default Register;
