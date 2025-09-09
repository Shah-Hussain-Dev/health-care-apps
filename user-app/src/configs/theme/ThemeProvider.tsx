// import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { Appearance, ColorSchemeName } from 'react-native';
// import Colors from 'configs/Colors';
// import { BACKGROUND_IMAGE } from 'images/Image/background';

// type Theme = {
//   background: string;
//   text: string;
//   button: string;
//   inActiveLabel:string;
//   buttonText: string;
//   labelInActive:string;
//   labelActive:string;
//   glassBackground:string;
//   borderTransparent:string;
//   transparent:string;
//   subText:string;
//   bgClass:string;
//   headingText:string;
//   bg_img:string;
//   borderColor:string;
//   tabBackground:string
  
// };

// interface ThemeContextProps {
//   theme: Theme;
//   isDarkMode: boolean;
//   toggleTheme: () => void;
// }

// const lightTheme: Theme = {
//   background: '#ffffff',
//   bg_img: BACKGROUND_IMAGE.light_b_1,
//   glassBackground:'hsla(0, 0%, 98%, 0.8)',
//   tabBackground:'hsla(0, 0%, 100%, 0.8)',
//   bgClass:'bg-white/95',
//   text: '#000000',
//   transparent:'rgba(255,255,255,1)',
//   subText:Colors.Gray,
//   borderTransparent:'hsla(0, 0%, 100%, 0.20)',
//   labelActive:Colors.primary,
//   headingText:"#334155",
//   labelInActive:Colors.Gray,
//   borderColor:Colors.borderColor,
//   button: '#6200ea',
//   buttonText: '#ffffff',
//   inActiveLabel:Colors.Gray
// };

// const darkTheme: Theme = {
//   background: '#1E293B',
//   transparent:'rgba(0,0,0,0.8)',
//   glassBackground:'hsla(0, 0%, 100%, 0.1)',
//   tabBackground:'rgba(0,0,0,0.2)',
//   text: '#dedede',
//   bg_img: BACKGROUND_IMAGE.bg_full_black,
//   headingText:"#fff",
//   bgClass:'bg-[#1E293B]',
//   labelActive:Colors.primary,
//   borderTransparent:'hsla(0, 0%, 100%, 0.10)',
//   subText:"rgb(168, 179, 207)",
//   labelInActive:Colors.White,
//   borderColor:Colors.Gray,
//     inActiveLabel:Colors.White,
//   button: '#bb86fc',
//   buttonText: '#000000',
// };

// const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

// interface ThemeProviderProps {
//   children: ReactNode;
// }

// export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
//   const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

//   useEffect(() => {
//     const loadTheme = async () => {
//       const savedTheme = await AsyncStorage.getItem('themeMode');
//       if (savedTheme === null) {
//         // Default to system theme
//         const systemTheme: ColorSchemeName = Appearance.getColorScheme();
//         setIsDarkMode(systemTheme === 'dark');
//       } else {
//         setIsDarkMode(JSON.parse(savedTheme));
//       }
//     };


//     loadTheme();
//     // Listen for system theme changes
//     const appearanceListener = Appearance.addChangeListener(({ colorScheme }) => {
//       if (colorScheme) {
//         setIsDarkMode(colorScheme === 'dark');
//       }
//     });

//     return () => appearanceListener.remove();
//   }, []);

//   const toggleTheme = async () => {
//     const newTheme = !isDarkMode;
//     setIsDarkMode(newTheme);
//     await AsyncStorage.setItem('themeMode', JSON.stringify(newTheme));
//   };

//   const theme = isDarkMode ? darkTheme : lightTheme;

//   return (
//     <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// export const useTheme = (): ThemeContextProps => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error('useTheme must be used within a ThemeProvider');
//   }
//   return context;
// };
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { Appearance, ColorSchemeName } from 'react-native'; // ❌ not needed since only dark mode
import Colors from 'configs/Colors';
import { BACKGROUND_IMAGE } from 'images/Image/background';

export type ThemeProps = {
  background: string;
  text: string;
  button: string;
  inActiveLabel: string;
  buttonText: string;
  labelInActive: string;
  labelActive: string;
  glassBackground: string;
  borderTransparent: string;
  transparent: string;
  subText: string;
  bgClass: string;
  headingText: string;
  bg_img: string;
  borderColor: string;
  tabBackground: string;
};

interface ThemeContextProps {
  theme: ThemeProps;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

// ❌ Light theme commented for now

const lightTheme: ThemeProps = {
  background: '#ffffff',
  bg_img: BACKGROUND_IMAGE.light_b_1,
  glassBackground:'hsla(0, 0%, 98%, 0.8)',
  tabBackground:'hsla(0, 0%, 100%, 0.8)',
  bgClass:'bg-white/95',
  text: '#000000',
  transparent:'rgba(255,255,255,1)',
  subText:Colors.Gray,
  borderTransparent:'hsla(0, 0%, 100%, 0.20)',
  labelActive:Colors.primary,
  headingText:"#334155",
  labelInActive:Colors.Gray,
  borderColor:Colors.borderColor,
  button: '#6200ea',
  buttonText: '#ffffff',
  inActiveLabel:Colors.Gray
};


const darkTheme: ThemeProps = {
  background: '#1E293B',
  transparent:'rgba(0,0,0,0.8)',
  glassBackground:'hsla(0, 0%, 100%, 0.1)',
  tabBackground:'rgba(0,0,0,0.2)',
  text: '#dedede',
  bg_img: BACKGROUND_IMAGE.bg_full_black,
  headingText:"#fff",
  bgClass:'bg-[#1E293B]',
  labelActive:Colors.primary,
  borderTransparent:'hsla(0, 0%, 100%, 0.10)',
  subText:"rgb(168, 179, 207)",
  labelInActive:Colors.White,
  borderColor:Colors.Gray,
  inActiveLabel:Colors.White,
  button: '#bb86fc',
  buttonText: '#000000',
};

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // Force dark mode only
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  useEffect(() => {
    // Optional: still store dark mode in AsyncStorage (always true)
    const saveTheme = async () => {
      await AsyncStorage.setItem('themeMode', JSON.stringify(true));
    };
    saveTheme();

    // ❌ Commented system/theme listeners
    /*
    const loadTheme = async () => {
      const savedTheme = await AsyncStorage.getItem('themeMode');
      if (savedTheme === null) {
        const systemTheme: ColorSchemeName = Appearance.getColorScheme();
        setIsDarkMode(systemTheme === 'dark');
      } else {
        setIsDarkMode(JSON.parse(savedTheme));
      }
    };

    loadTheme();

    const appearanceListener = Appearance.addChangeListener(({ colorScheme }) => {
      if (colorScheme) {
        setIsDarkMode(colorScheme === 'dark');
      }
    });

    return () => appearanceListener.remove();
    */
  }, []);

  // Toggle just resets dark mode (or you can disable toggle completely)
  const toggleTheme = async () => {
    setIsDarkMode(true); // always dark
    await AsyncStorage.setItem('themeMode', JSON.stringify(true));
  };

  const theme = darkTheme; // always dark

  return (
    <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextProps => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
