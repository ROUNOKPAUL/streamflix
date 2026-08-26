import React, { createContext, useContext, useState, useEffect } from 'react';

const MyListContext = createContext();

export const useMyList = () => {
  const context = useContext(MyListContext);
  if (!context) {
    throw new Error('useMyList must be used within MyListProvider');
  }
  return context;
};

export const MyListProvider = ({ children }) => {
  const [myList, setMyList] = useState(() => {
    const saved = localStorage.getItem('streamflix_mylist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('streamflix_mylist', JSON.stringify(myList));
  }, [myList]);

  const addToMyList = (item) => {
    setMyList(prevList => {
      const exists = prevList.some(listItem => 
        listItem.id === item.id && listItem.type === item.type
      );
      if (exists) {
        return prevList.filter(listItem => 
          !(listItem.id === item.id && listItem.type === item.type)
        );
      }
      return [...prevList, item];
    });
  };

  const isInMyList = (id, type = 'tv') => {
    return myList.some(item => item.id === id && item.type === type);
  };

  const removeFromMyList = (id, type) => {
    setMyList(prevList => 
      prevList.filter(item => !(item.id === id && item.type === type))
    );
  };

  return (
    <MyListContext.Provider value={{ 
      myList, 
      addToMyList, 
      isInMyList, 
      removeFromMyList 
    }}>
      {children}
    </MyListContext.Provider>
  );
};