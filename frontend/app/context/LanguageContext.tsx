import React, { createContext, useState, useContext, ReactNode } from "react";

// 1. Define the type for context value
type LanguageContextType = {
  language: string;
  setLanguage: (lang: string) => void;
};

// 2. Create context with correct typing (default null)
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// 3. Provider component
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState("en"); // default English

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// 4. Custom hook to use context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside a LanguageProvider");
  }
  return context;
};
