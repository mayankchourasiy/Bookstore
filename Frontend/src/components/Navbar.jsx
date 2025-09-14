import React from 'react'
import { Link, Links } from 'react-router-dom'

const Navbar = () => {

    const navList = (<>
        <li><Link to={'/'}>Home</Link></li>
        <li><Link to={'/course'}>Course</Link></li>
        <li><a>Contact</a></li>

        <li><a>About</a></li>
    </>)
  return (
    <div className='max-w-screen-2xl container mx-auto md:px-15 px-2 fixed left-0 right-0 top-0 z-50'>
        <div className="navbar  bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            {navList}
       



       
      </ul>
    </div>
    <a className=" text-2xl font-bold cursor-pointer">bookStore</a>
  </div>
  <div className="navbar-end space-x-4">
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {navList}
     


    </ul>
  </div>
  <div className='hidden md:block '>
    <label className="px-3 py-1 border rounded-md flex items-center gap-2 ">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input  type="search" className="grow focus:outline-none border-0 focus:border-0" placeholder="Search" />
  
</label>
  </div>

  <label className="swap swap-rotate">
  <input type="checkbox" className="theme-controller" value="synthwave" />

  
</label>
  <div >
    <Link to='/login'  className="btn space-x-2 hover:bg-amber-700   bg-amber-900 cursor-pointer">Login</Link>

    
  </div>
</div>
</div>
    </div>
  )
}

export default Navbar