// import { useTheme } from "../../../Context/ThemeContext";

// export const ThemeToggle = () => {

//   const { isDark, setIsDark } = useTheme();

//   return (
//     <div className="flex items-center gap-4">
//       <span className="text-lg font-semibold text-gray-800 dark:text-gray-200">
//         {isDark ? "Dark Mode" : "Light Mode"}
//       </span>

//       <button
//         onClick={() => setIsDark(!isDark)}
//         className={`relative flex items-center w-[5vw] h-[2vw] rounded-full shadow-inner
//                   transition-all duration-500 ease-in-out
//                   ${
//                     isDark
//                       ? "bg-gradient-to-r from-blue-900 to-purple-800 shadow-[0_0_10px_rgba(59,130,246,0.7)]"
//                       : "bg-gradient-to-r from-teal-200 to-green-300 shadow-[0_0_10px_rgba(45,212,191,0.5)]"
//                   }`}
//       >
//         {/* The moving circle */}
//         <span
//           className={`absolute top-1 left-1 w-[1.5vw] h-[1.5vw] rounded-full
//                    flex items-center justify-center text-xl font-bold
//                    transition-all duration-500 ease-in-out
//                    transform shadow-md text-[1vw]
//                    ${
//                      isDark
//                        ? "bg-gray-200 text-blue-700 translate-x-12 shadow-[0_0_8px_rgba(96,165,250,0.8)]"
//                        : "bg-white text-yellow-500 translate-x-0 shadow-[0_0_8px_rgba(253,224,71,0.8)]"
//                    }`}
//         >
//           {isDark ? "🌙" : "🌞"}
//         </span>
//       </button>
//     </div>
//   );
// };

import { useTheme } from "../../../Context/ThemeContext";

export const ThemeToggle = () => {
  const {
    isDark,
    setIsDark,
    selectedLightIndex,
    setSelectedLightIndex,
    selectedDarkIndex,
    setSelectedDarkIndex,
    lightCombos,
    darkCombos,
  } = useTheme();

  const combos = isDark ? darkCombos : lightCombos;
  const selectedIndex = isDark ? selectedDarkIndex : selectedLightIndex;
  const setSelectedIndex = isDark
    ? setSelectedDarkIndex
    : setSelectedLightIndex;

  return (
    <div className="p-[1vw] max-w-[40vw] mx-auto bg-white/30 dark:bg-gray-900/50 backdrop-blur-lg rounded-[1vw] shadow-2xl space-y-[2vw] text-center border border-white/20 dark:border-gray-700/40">
      {/* Dark/Light Mode Toggle */}
      <div className="flex items-center justify-center gap-[1vw]">
        <span className="text-[1vw] font-semibold text-gray-800 dark:text-gray-200">
          {isDark ? "Dark Mode" : "Light Mode"}
        </span>
        <button
          onClick={() => setIsDark(!isDark)}
          className={`relative flex items-center w-[4vw] h-[2vw] rounded-full shadow-inner
          transition-all duration-700 ease-out
          ${
            isDark
              ? "bg-gradient-to-r from-indigo-900 via-purple-800 to-pink-700 shadow-[0_0_1vw_rgba(139,92,246,0.7)]"
              : "bg-gradient-to-r from-green-200 via-teal-300 to-cyan-200 shadow-[0_0_1vw_rgba(45,212,191,0.6)]"
          }`}
        >
          <span
            className={`absolute top-[0.25vw] left-[0.25vw] w-[1.5vw] h-[1.5vw] rounded-full
            flex items-center justify-center text-[1vw] font-bold
            transition-all duration-500 ease-in-out transform shadow-lg
            ${
              isDark
                ? "bg-gray-100 text-indigo-600 translate-x-[2vw] shadow-[0_0_0.6vw_rgba(139,92,246,0.8)]"
                : "bg-white text-yellow-400 translate-x-0 shadow-[0_0_0.6vw_rgba(253,224,71,0.8)]"
            } animate-bounce`}
          >
            {isDark ? "🌙" : "🌞"}
          </span>
        </button>
      </div>

      {/* Background Combo Selector */}
      <div>
        <h3 className="mb-[1vw] font-semibold text-gray-700 dark:text-gray-300 text-[1vw]">
          Choose {isDark ? "Dark" : "Light"} Theme Combo
        </h3>
        <div className="flex justify-center gap-[1vw] flex-wrap">
          {combos.map(({ bg, text, buttonBg }, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`w-[4vw] h-[4vw] rounded-xl border-2 transition-transform duration-300 hover:scale-110 hover:shadow-lg`}
              style={{
                background: bg,
                boxShadow:
                  selectedIndex === idx
                    ? "0 0 1vw 0.2vw rgba(0,0,0,0.5)"
                    : "0 0 0.4vw rgba(0,0,0,0.2)",
                borderColor: selectedIndex === idx ? "#fff" : "transparent",
              }}
              title={`Text: ${text}, Button: ${buttonBg}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
