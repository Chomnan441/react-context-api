import { createContext } from "react";
export const DataContext = createContext();
export const DataProvider = ({ children }) => {
  const userData = {
    username: "John",
    avatar: "https://placedog.net/100/100",
    level: "platinum",
  };
  return (
    <DataContext.Provider value={userData}>{children}</DataContext.Provider>
  );
};
