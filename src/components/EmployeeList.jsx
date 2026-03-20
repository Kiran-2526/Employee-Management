import React, { useEffect, useState } from 'react';
import "../styles/employeelist.css";
import { Link } from "react-router-dom";

const EmployeeList = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/employees")
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setData(data);
            });
    }, []);

    const handleClick = (id)=>{
        console.log(id);
        fetch("http://localhost:3001/employees/"+id,{
            method:"DELETE",
        })
        .then(() => {
            console.log("The data deleted successfully");
            setData(data.filter((ele)=>ele.id !== id))
        })
        .catch(err=>console.log(err));
    }

    return (
        <div className='body'>
            <h1>All Employee Lists</h1>
            <Link to="/addemp" className='head'>Add Employee</Link>
            {
                (data.length != 0) ? (
                <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Position</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((ele, i) => {
                        return (
                            <tr key={i}>
                                <td>{ele.id}</td>
                                <td>{ele.name}</td>
                                <td>{ele.position}</td>
                                <td>{ele.email}</td>
                                <td className='buttons'>
                                    <Link to={`/editEmp/${ele.id}`}>Edit</Link>
                                    <button onClick={()=>handleClick(ele.id)}>Delete</button>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
                ) : (
                    <h2>No Data Found</h2>
                ) 
            }
        </div>
    )
}

export default EmployeeList;