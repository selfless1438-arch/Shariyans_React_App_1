import React from 'react'
import AcceptTask from './AcceptTask';
import NewTask from './NewTask';
import CompleteTask from './CompleteTask';
import FailedTask from './FailedTask';

const TaskList = ({ data }) => {
    const datA = (data);
    const tasks = datA.tasks;

    const sortedTasks = tasks.sort((a, b) => {
        return new Date(b.taskDate) - new Date(a.taskDate);
    });
    

    return (
        <div className='scrollbar-none overflow-x-auto h-[55%]  flex justify-start items-center gap-10 flex-nowrap mt-10 py-10'>
            {tasks.map((elem, idx) => {
                <h1>idx</h1>
                if (elem.active) return <AcceptTask elem={elem} key={idx} />;
                if (elem.completed) return <CompleteTask elem={elem} key={idx} />;
                if (elem.newTask) return <NewTask elem={elem} key={idx} />;
                if (elem.failed) return <FailedTask elem={elem} key={idx} />;

            })}

        </div>
    )
}

export default TaskList
