import React from 'react'
import { Outlet, Link } from 'react-router-dom'
// import { Link } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
        <p className='text-amber-300'>Layout</p>

        <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/work">Work</Link></li>
        </ul>


        <Outlet />
    </div>
  )
}

export default Layout