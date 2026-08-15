import React from 'react'
import Header from '../../other/Header'
import CreateTask from '../../other/CreateTask'
import AllTasks from '../../other/AllTasks'

const AdminDashboard = () => {
    let adminData = JSON.parse(localStorage.getItem('admin'));
    return (
        <div className='h-screen w-full p-10 '>
            <Header data={adminData[0]}/>
            <CreateTask />
            <AllTasks />
        </div>
    )
}

export default AdminDashboard
