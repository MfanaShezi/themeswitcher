import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/themecontext';

const button = ({children,changetheme}) => {

  const {theme,toggletheme}=useContext(ThemeContext);

  return (
    <button onClick={toggletheme} style={{backgroundColor:theme.backgroundColor,color:theme.text, border: `1px solid ${theme.text}`}}>
        {children}
        <span>theme</span>
    </button>
  );
};

export default button