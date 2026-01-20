import React from 'react';

export const themes={
    light:{
        backgroundColor:'white',
        text:'black'
    },
    dark:{
        backgroundColor:'black',
        text:'white'
    }
}

export const ThemeContext= React.createContext(themes.light);