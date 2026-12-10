
import React, { useEffect, useState } from "react";
import axios from "axios";

function Profile({ onLogout }) {

    const [user, setUser] = useState(null);

    useEffect(() => {

        const getProfile = async () => {

            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    "http://localhost:5000/profile",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setUser(response.data.user);

            } catch (error) {
                alert("Session expired. Please login again.");
                onLogout();
            }
        };

        getProfile();

    }, []);

    return (
        <div className="container">
            <div className="form">

                <h1>Welcome User!</h1>

                {user && (
                    <>
                        <p>Email: {user.email}</p>
                        <p>User ID: {user.id}</p>
                    </>
                )}

                <button onClick={onLogout}>
                    Logout
                </button>

            </div>
        </div>
    );
}

export default Profile;
