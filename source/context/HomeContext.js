import React from 'react';

const HomeContext = React.createContext();

export const HomeProvider = ({ children }) => {

  return (
    <HomeContext.Provider
      value={{}}
    >
      {children}
    </HomeContext.Provider>
  );
};

export const HomeConsumer = HomeContext.Consumer;
export default HomeContext;
