// import { createContext, useContext, useEffect, useState } from "react";

// const ThemeContext = createContext();

// export const ThemeProvider = ({ children }) => {
//   const [isDark, setIsDark] = useState(() => {
//     if (typeof window !== "undefined") {
//       return (
//         localStorage.theme === "dark" ||
//         (!localStorage.theme &&
//           window.matchMedia("(prefers-color-scheme: dark)").matches)
//       );
//     }
//     return false;
//   });

//   useEffect(() => {
//     const root = document.documentElement;
//     if (isDark) {
//       root.classList.add("dark");
//       localStorage.theme = "dark";
//     } else {
//       root.classList.remove("dark");
//       localStorage.theme = "light";
//     }
//   }, [isDark]);

//   return (
//     <ThemeContext.Provider value={{ isDark, setIsDark }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// export const useTheme = () => useContext(ThemeContext);

import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

const lightCombos = [
  {
    bg: "linear-gradient(108.05deg, #ebdfbc 1.01%, #bac9ec 100.4%)",
    text: "#1e293b",
    buttonBg: "#3b82f6",
  },
  {
    bg: "linear-gradient(108.05deg, #fff4e5 1.01%, #fcd5b2 100.4%)",
    text: "#713f12",
    buttonBg: "#f97316",
  },
  {
    bg: "linear-gradient(108.05deg, #d0f0c0 1.01%, #a8e6cf 100.4%)",
    text: "#064e3b",
    buttonBg: "#22c55e",
  },
];

const darkCombos = [
  {
    bg: "linear-gradient(108.05deg, #1f1f1f 1.01%, #4d4d4d 100.4%)",
    text: "#000",
    buttonBg: "#00FFFF",
  },
  {
    bg: "linear-gradient(108.05deg, #1f1f1f 1.01%, #0b3c4a 100.4%)",
    text: "#a7f3d0",
    buttonBg: "#14b8a6",
  },
  {
    bg: "linear-gradient(108.05deg, #1f1f1f 1.01%, #5a4a26 100.4%)",
    text: "#fde68a",
    buttonBg: "#f59e0b",
  },
];

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        localStorage.theme === "dark" ||
        (!localStorage.theme &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
      );
    }
    return false;
  });

  const [selectedLightIndex, setSelectedLightIndex] = useState(
    parseInt(localStorage.getItem("selectedLightIndex")) || 0
  );
  const [selectedDarkIndex, setSelectedDarkIndex] = useState(
    parseInt(localStorage.getItem("selectedDarkIndex")) || 0
  );

  useEffect(() => {
    localStorage.setItem("selectedLightIndex", selectedLightIndex);
    localStorage.setItem("selectedDarkIndex", selectedDarkIndex);
  }, [selectedLightIndex, selectedDarkIndex]);

  useEffect(() => {
    if (isDark) {
      localStorage.theme = "dark";
      document.documentElement.classList.add("dark");
    } else {
      localStorage.theme = "light";
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    const combo = isDark
      ? darkCombos[selectedDarkIndex]
      : lightCombos[selectedLightIndex];

    root.style.setProperty("--background-gradient", combo.bg);
    root.style.setProperty("--text-color", combo.text);
    root.style.setProperty("--button-bg-color", combo.buttonBg);
  }, [isDark, selectedLightIndex, selectedDarkIndex]);

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        setIsDark,
        selectedLightIndex,
        setSelectedLightIndex,
        selectedDarkIndex,
        setSelectedDarkIndex,
        lightCombos,
        darkCombos,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
