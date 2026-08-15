import React from 'react'

const TaskListNumber = ({ data }) => {
    const datA = (data);
    let actT = 0;
    let newT = 0;
    let comT = 0;
    let faiT = 0;

    datA.tasks.forEach(task => {
        if (task.active == true) actT++;
        if (task.newTask == true) newT++;
        if (task.completed == true) comT++;
        if (task.failed == true) faiT++;
    });
    return (
        <div className='flex mt-10 justify-between  gap-10'>
            <div className=' w-[49%] bg-blue-500 py-6 px-9 rounded-xl'>
                <h2 className='font-semibold text-4xl'>{newT}</h2>
                <h3 className='font-medium text-2xl'>New Task</h3>
            </div>
            <div className=' w-[49%] bg-green-500 py-6 px-9 rounded-xl'>
                <h2 className='font-semibold text-4xl'>{comT}</h2>
                <h3 className='font-medium text-2xl'>Completed</h3>
            </div>
            <div className=' w-[49%] bg-yellow-500 py-6 px-9 rounded-xl'>
                <h2 className='font-semibold text-4xl'>{actT}</h2>
                <h3 className='font-medium text-2xl'>Accepted</h3>
            </div>
            <div className=' w-[49%] bg-red-400 py-6 px-9 rounded-xl'>
                <h2 className='font-semibold text-4xl'>{faiT}</h2>
                <h3 className='font-medium text-2xl'>Failed</h3>
            </div>
        </div>
    )
}

export default TaskListNumber
