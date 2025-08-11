// import React from 'react';
// import { Board } from './components/Board';
// import './App.css';

// const App: React.FC = () => {
//   return (
//     <div className="App">
//       <h1>Tic Tac Toe: U vs ME</h1>
//       <Board />
//     </div>
//   );
// };

// export default App;



import React, { useEffect, useState } from 'react';
import { Board } from './components/Board';
import './App.css';

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);


  useEffect(() => {
    document.body.className = isDarkMode ? 'dark' : '';
  }, [isDarkMode]);

  return (
    <div className="App">
      {/* 🔥 Logo */}
      <img src="/logo.png" alt="Logo" className="logo" />
      <h1><strong>U</strong> vs <strong>ME</strong></h1>
      <button onClick={() => setIsDarkMode(prev => !prev)}>
        Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
      </button>
      <Board />
    </div>
  );
};

export default App;




