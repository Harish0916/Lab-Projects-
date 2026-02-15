import React, { useState } from 'react'

function Header() {
    const [loggedIn, setLoggedIn] = useState(false)
  return (
    <div className='header'>
        <div>Logo</div>
        <div>{loggedIn?"Welcome User": "Please login"}</div>
        <div>
            <button onClick={()=> setLoggedIn(!loggedIn)}>
                {loggedIn?"Logout": "Login"}
            </button>
        </div>
    </div>
  )
}

export default Header