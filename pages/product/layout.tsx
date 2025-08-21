import * as React from 'react';

export interface IAppProps {
}

export default function App ({children} :  {children: React.ReactNode})  {
  return (
    <div>
      {children}
    </div>
  );
}

