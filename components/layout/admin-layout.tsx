import React from 'react'
import NavbarAdmin from '../admin/navbar/navbar-menu'

const AdminLayout = ({ children} : {children: React.ReactNode}) => {

   
  return (
    <div>
        <NavbarAdmin/>
        {children}
        
    </div>
  )
}

export default AdminLayout
