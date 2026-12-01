
import { useState, useEffect } from "react";

function useTheme() {
  const [dark, setDark] = useState(() => {
    const savedTheme = localStorage.getItem("my-todo-theme");
    return savedTheme === "dark";
  });

  useEffect(() => {
    localStorage.setItem("my-todo-theme", dark ? "dark" : "light");
  }, [dark]);

  const toggleTheme = () => {
    setDark(prev => !prev);
  };

  return { dark, toggleTheme };
}

export default useTheme;
