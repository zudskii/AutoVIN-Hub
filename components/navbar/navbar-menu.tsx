import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import Link from 'next/link';
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
} from '@/components/ui/menubar';
import { Input } from '../ui/input';
import axios from 'axios';
import { useRouter } from 'next/router';

const NavbarMenu = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isOpenSearchBar, setIsOpenSearchBar] = useState(false);
  const [handleChangeValue, setHandleChangeValue] = useState<string>('');
  const [errorDataRouting, setErrorDataRouting] = useState<boolean>(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleClickForOpenSearchBar = () => {
    setIsOpenSearchBar(!isOpenSearchBar);
  }

  const handleChangeEvent = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHandleChangeValue(e.target.value);
  }

  useEffect(() => {
    async function getDataRouting() {
      try {
        const res = await axios.get(`/api/public/product/vin/${handleChangeValue}`);
        if (res.data) {
          router.push(`/product/${res.data?.lot}/${res.data?.tag ? res.data?.tag?.replace(/ /g, '-') : res.data?.name.replace(/ /g, '-')}`);
          setErrorDataRouting(false);
        }
      } catch (err) {
        setErrorDataRouting(true);
      }
    }
    if (handleChangeValue !== "") {
      getDataRouting()
    }
  }, [handleChangeValue, errorDataRouting])



  return (
    <div className="flex w-full justify-between overflow-hidden items-center">
      <div className="hidden md:block w-full justify-center ">
        <Menubar className="w-full border-none p-10 cursor justify-center">
          <h1>VINHISTORY.INFO</h1>
          <MenubarMenu>
            <Link href="/">
              <MenubarTrigger className="rounded-none text-[13px] hover:border-b-2  border-gray-500 focus:outline-none focus:bg-transparent">Home</MenubarTrigger>
            </Link>
          </MenubarMenu>
          <MenubarMenu>
            <Link href="/collections/all">
              <MenubarTrigger className="rounded-none text-[13px] hover:border-b-2 focus-none border-gray-500 focus:outline-none focus:bg-transparent">Catalog</MenubarTrigger>
            </Link>
          </MenubarMenu>
          <MenubarMenu>
            <Link href="/contact">
              <MenubarTrigger className="rounded-none text-[13px] hover:border-b-2 focus-none border-gray-500 focus:outline-none focus:bg-transparent">Contact</MenubarTrigger>
            </Link>
          </MenubarMenu>
        </Menubar>
      </div>
      <div className="md:hidden">
        <button onClick={toggleMenu}>
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>
      </div>
      {isOpen && (
        <div className="md:hidden w-full">
          <Menubar className="w-full border-none p-10 cursor justify-center">
            <h1 className='md:hidden'>VINHISTORY.INFO</h1>
            <MenubarMenu>
              <Link href="/">
                <MenubarTrigger className="rounded-none text-[13px] hover:border-b-2 focus-none border-gray-500" onClick={toggleMenu}>Home</MenubarTrigger>
              </Link>
            </MenubarMenu>
            <MenubarMenu>
              <Link href="/collections/all">
                <MenubarTrigger className="rounded-none text-[13px] hover:border-b-2 focus-none border-gray-500" onClick={toggleMenu}>Catalog</MenubarTrigger>
              </Link>
            </MenubarMenu>
            <MenubarMenu >
              <Link href="/contact">
                <MenubarTrigger className="rounded-none text-[13px] hover:border-b-2 focus-none border-gray-500" onClick={toggleMenu}>Contact</MenubarTrigger>
              </Link>
            </MenubarMenu>
          </Menubar>

        </div>
      )}

      <div className="h-10 w-full flex items-center justify-center gap-3 ">
        <Input type='search' defaultValue={handleChangeValue} onChange={(e) => handleChangeEvent(e)} className={`${isOpenSearchBar ? 'block animate-slide-in ' : 'hidden'}  w-[30%]`} />
        <Search size={20} onClick={handleClickForOpenSearchBar} />

        {errorDataRouting ? (
          <div className="text-red-500">Product not found</div>
        ) : null}

      </div>
      <style jsx>{`
    @keyframes slideIn {
      0% {
      opacity: 0;
      transform: translateX(100%);
    }
    100% {
      opacity: 1;
      transform: translateX(0);
    }
  }
  .animate-slide-in {
    animation: slideIn 1.2s ease forwards;
  }
 `}</style>
    </div>
  );
};

export default NavbarMenu;
