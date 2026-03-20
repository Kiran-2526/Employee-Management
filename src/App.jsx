import React from 'react'
import EmployeeList from "./components/EmployeeList.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import EditEmployee from './components/EditEmployee.jsx';
import NewEmployee from './components/NewEmployee.jsx';

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/editEmp/:id" element={<EditEmployee />} />
          <Route path="/addemp" element={<NewEmployee />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App