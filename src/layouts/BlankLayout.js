import React from 'react'
import { Outlet } from 'react-router-dom';


const BlankLayout = () => {
    return (
        <div className="main-wrapper">
            <Outlet/>
        </div>
    )
}

export default BlankLayout