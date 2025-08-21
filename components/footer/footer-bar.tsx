
import React from 'react'

import { Assistant } from 'next/font/google'

const assistantSans = Assistant({
  subsets: ['latin'],
})
export default  function Footer(){

    return (
      <footer className=" border-t w-full  py-10">
      <div className="container flex justify-between items-center">
        <div className="content  has-text-centered">
          <p className={`${assistantSans.className} text-[11px] `}>
            &copy; {new Date().getFullYear()} VINHISTORY.INFO 
            Powered by Shopify
          </p>
        </div>
           <div className="flex flex-col gap-y-2 justify-center items-center">
           <a  className={`${assistantSans.className} text-[15px] `}  href="https://t.me/vinhistoryinfo" target="_blank" rel="noopener noreferrer">
                 Tel: @vin-history.info
                </a>
                <a  className={`${assistantSans.className} text-[15px] `}  href="mailto:infovinhistory@gmail.com" target="_blank" rel="noopener noreferrer">
                 Email: infovinhistory@gmail.com
                </a>
       </div>
      </div>
    </footer>
  )
    
}

