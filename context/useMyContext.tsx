import { createContext, useContext, useState } from 'react';

export type PaypalContext ={
  carId: any;
  updateData:any;
}
export const useCarContext = createContext<PaypalContext>({carId:undefined , updateData:undefined});

export const useMyContext = () => {
  const context = useContext(useCarContext);
  if (!context) {
    throw new Error('useMyContext must be used within a MyContextProvider');
  }
  return context;
};

const MyContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [carId, setCarId] = useState('');

  const updateData = (newData: any) => {
    setCarId(newData);
  };

  const contextValue = {
    carId,
    updateData,
  };

  return <useCarContext.Provider value={contextValue}>{children}</useCarContext.Provider>;
};

export default MyContextProvider;