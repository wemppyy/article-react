import logo from './logo.svg';
import './App.css';
import { Article } from './components/Article/Article';
import { Settings } from './components/Settings/Settings';
import { useState } from 'react';

function App() {
  const [settings, setSettings] = useState({
    fontName: "Arial",
    fontColor: "white",
    fontSize: 14,
  });

  const handleSettingsChange = (newSettings) => {
    setSettings(newSettings);
  };

  return (
    <div className="App">
      <Settings onSettingsChange={handleSettingsChange} />
      <Article 
        title="Cats" 
        author="John Doe" 
        text="Cats are small, carnivorous mammals that are often kept as pets. They are known for their agility, playful behavior, and ability to hunt vermin. Cats have been domesticated for thousands of years and are one of the most popular pets worldwide." 
        date="January 1, 2023" 
        settings={settings}
        titleSide={"left"}
      />
      <Article 
        title="Dogs" 
        author="John Doe" 
        text="Dogs are domesticated mammals, not natural wild animals. They were originally bred from wolves. They have been bred by humans for a long time, and were the first animals to be domesticated. Today, some dogs are used as pets, others are used to help humans do their work." 
        date="January 1, 2023" 
        settings={settings}
        imageUrl="https://cdn.pixabay.com/photo/2024/02/26/19/39/monochrome-image-8598798_1280.jpg"
        side={"right"}
      />
    </div>
  );
}

export default App;
