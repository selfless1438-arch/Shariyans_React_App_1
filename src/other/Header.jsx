import React from 'react'

const Header = ({ data  }) => {
  const datA = (data);

  return (
    <div className='flex items-end justify-between'>
      <h1 className='font-medium text-2xl'>Hello, <br /> <span className='font-semibold text-4xl'>{datA.name.split(' ')[0]} 👋</span></h1>
      <button onClick={() => {localStorage.setItem('loggedInUser','');location.reload()}} className='bg-red-600 px-5 py-2 rounded-sm cursor-pointer text-lg font-medium text-white'>Logout</button>
    </div>
  )
}

export default Header
