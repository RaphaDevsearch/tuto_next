import React from 'react'

function page() {
  return (
    <div className='w-50 mx-auto mt-10'>
      <form className="flex flex-col gap-4 border p-4 rounded">
      <input type="text" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button>Sign In</button>
    </form>
    
    </div>
  )
}

export default page