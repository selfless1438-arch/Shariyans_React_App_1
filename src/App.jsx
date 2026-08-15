import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null);
  const [logInUserData, setLogInUserData] = useState(null);
  const authData = useContext(AuthContext);

  useEffect(() => {
    const loggedInUserCheck = localStorage.getItem('loggedInUser');
    if (loggedInUserCheck) {
      const userData = JSON.parse(loggedInUserCheck);
      setUser(userData.role);
      setLogInUserData(userData.data);
    }
  },[])

  const handleLogin = (email, password) => {
    if (email == 'admin@me.com' && password == '123') {
      setUser('admin');
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }));
    } else if (authData) {
      const employee = authData.employee.find((e) => email == e.email && e.password == password);
      if (employee) {
        setUser('employee');
        setLogInUserData(employee);
        localStorage.setItem('loggedInUser', JSON.stringify({ role: "employee", data: employee }));
      }

    } else {
      alert('Invalid Credentials');
    }
  }


  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashboard /> : (user === 'employee' ? <EmployeeDashboard data={logInUserData} /> : null)}
    </>
  )
}

export default App
