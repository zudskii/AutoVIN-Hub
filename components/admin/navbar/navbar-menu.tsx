


import React from 'react'
import { MainNav } from './main-router'
import { ModeToggle } from '@/components/dark-mode'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/router';

function NavbarAdmin() {
    const router = useRouter();
 const signOut =() => {
     // Clear the accessToken from localStorage
     localStorage.removeItem('accessToken');

     // Redirect to the login page or any other page
     router.replace('/admin/login');
 }

    return (
        <div className="border-b">
            <div className="flex h-16 items-center px-4">
                <MainNav className="mx-6" />
                <div className="ml-auto flex items-center space-x-4">
                     <ModeToggle/>
                 <Button variant="outline"  onClick={() => signOut()}>Log out</Button>
                </div>
            </div>
        </div>
    )
}

export default NavbarAdmin
