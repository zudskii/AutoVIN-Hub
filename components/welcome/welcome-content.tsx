import * as React from 'react';
import { Assistant } from 'next/font/google'

const assistantSans = Assistant({
  subsets: ['latin'],
})
export interface IAppProps {
}

export default function Welcome (props: IAppProps) {
  return (
    <div className={`${assistantSans.className} w-full  flex flex-col items-center  border-b p-2 text-[12px] `}>
      Welcome to our store
    </div>
  );
}
