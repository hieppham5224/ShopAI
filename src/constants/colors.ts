// src/constants/colors.ts
export const LightTheme = {
  primary: '#6200ee',
  background: '#FAFAFA',
  card: '#ffffff',
  text: '#333333',
  textSecondary: '#666666',
  border: '#EEEEEE',
  error: '#ff3b30',
  success: '#34c759',
  overlay: 'rgba(0,0,0,0.5)',
  white: '#ffffff',
};

export const DarkTheme = {
  primary: '#b39ddb',
  background: '#121212',
  card: '#1E1E1E',
  text: '#E0E0E0',
  textSecondary: '#A0A0A0',
  border: '#333333',
  error: '#ff5252',
  success: '#69f0ae',
  overlay: 'rgba(0,0,0,0.7)',
  white: '#ffffff',
};

// Default export for legacy compatibility where needed, 
// though preferred way is to use useTheme() from store.
export const Colors = LightTheme;