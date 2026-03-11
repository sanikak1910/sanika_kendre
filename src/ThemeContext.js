import React, { createContext, useState, useEffect } from "react";

export const ThemeToggleContext = createContext();

const CustomThemeProvider = ({ children }) => {
  const [toggleDark, setToggleDark] = useState(false);

  // Apply dark class to body
  useEffect(() => {
    document.body.classList.toggle("dark", toggleDark);
  }, [toggleDark]);

  return (
    <ThemeToggleContext.Provider value={{ toggleDark, setToggleDark }}>
      {children}
    </ThemeToggleContext.Provider>
  );
};

export default CustomThemeProvider;