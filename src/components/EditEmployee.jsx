import React, { useEffect, useState} from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import "../styles/employee.css";

const EditEmployee = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [position, setPosition] = useState("");
    const [email, setEmail] = useState("");

    const updatedData = {name,position,email};

    useEffect(() => {
        fetch("http://localhost:3001/employees/"+id)
            .then(res => res.json())
            .then(data => {
                setName(data.name);
                setPosition(data.position);
                setEmail(data.email);
            })
            .catch(err => console.log(err));
    }, [id]);
    const handleSubmit = (e) =>{
        e.preventDefault();
        fetch("http://localhost:3001/employees/"+id,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(updatedData)
        })
        .then(res => res.json())
        .then(data => {
            console.log("Updated:", data);
        })
        .catch(err => console.log(err));
        navigate("/");
    }
    return (
        <div className='emp'>
            <h1>Edit Employee</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" value={id} readOnly /><br />
                <input
                    type="text"
                    placeholder='Enter the Name'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                /><br />
                <input
                    type="text"
                    placeholder='Enter the Position'
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                /><br />
                <input
                    type="email"
                    placeholder='Enter the Email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                /><br />
                <input type="submit" value="Submit" />
                <button onClick={()=>navigate("/")}>Back to Home</button>
            </form>
        </div>
    )
}

export default EditEmployee;