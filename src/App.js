import './App.scss';
import CustomThemeProvider from './ThemeContext';

import Header from './Components/Header';
import Main from './Components/Main';
import About from './Components/AboutMe';
import Skill from './Components/Skill';
import Project from './Components/Project';
import Contact from './Components/Contact';

function App() {
  return (
    <CustomThemeProvider>
      <Header />
      <Main />
      <About />
      <Skill />
      <Project />
      <Contact />
    </CustomThemeProvider>
  );
}

export default App;