
import NavbarMenu from '@/components/navbar/navbar-menu';
import Footer from '@/components/footer/footer-bar';
import  Welcome  from '../welcome/welcome-content';
 
export default function Layout({ children } : {children: React.ReactNode}) {
  return (
    <div className='flex flex-col '>
     <Welcome/>
      <NavbarMenu />
      <main className="min-h-[500px] ">{children}</main>
      <Footer />
    </div>
  )
}