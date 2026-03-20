import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import "../styles/employee.css";

const NewEmployee = () => {
    const [name, setName] = useState("");
    const [position, setPosition] = useState("");
    const [email, setEmail] = useState("");

    const newData = { name, position, email };

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        fetch("http://localhost:3001/employees", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newData)
        })
            .then(res => res.json()
                .then(data => {
                    console.log("New Data", data);
                    navigate("/");
                })
            )
            .catch(err => {
                console.log(err);
            })
    }

    return (
        <div className='emp'>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder='Enter the Name'
                    onChange={(e) => setName(e.target.value)}
                /><br />
                <input
                    type="text"
                    placeholder='Enter the Position'
                    onChange={(e) => setPosition(e.target.value)}
                /><br />
                <input
                    type="email"
                    placeholder='Enter the Email'
                    onChange={(e) => setEmail(e.target.value)}
                    required
                /><br />
                <input type="submit" value="Submit" />
                <button onClick={() => navigate("/")}>Back to Home</button>
            </form>
        </div>
    )
}

export default NewEmployee