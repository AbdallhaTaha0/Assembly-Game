import React, { useState , useEffect } from "react";
import Header from "../Components/Header";
import InputKeys from "../Components/InputKeys";
import Languages from "../Components/Languages";
import NewGameButton from "../Components/NewGameButton";
import ResultPanel from "../Components/ResultPanel";
import WordArray from "../Components/WordArray";

const HomePage = () => {
  const [keyPressed , setKeyPressed] = useState('');
  const [correctLetters, setCorrectLetters] = useState([]);
  const [wrongLetters, setWrongLetters] = useState([]);
  const [attempts , setAttempts] = useState(8);
  const [word, setWord] = useState('');
  const [gameId, setGameId] = useState(0);
  
  const isGameWon = word.length > 0 && word.split('').every(char => correctLetters.includes(char));
  const isGameLost = attempts <= 0;
  const gameFinished = isGameWon || isGameLost;
  
  const alphabet = [
  'A','B','C','D','E','F','G','H','I','J','K','L','M',
  'N','O','P','Q','R','S','T','U','V','W','X','Y','Z'
];

  const inputKeyClickHandle = (event)=>{
    if (gameFinished) return;
    setKeyPressed(event.target.innerText)
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameFinished) return;
      const key = e.key.toUpperCase();
      if (alphabet.includes(key)) {
        setKeyPressed(key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameFinished, alphabet]);

  const resetGame = () => {
    setGameId(prev => prev + 1);
    setWord('');
    setKeyPressed('');
  }
  return (
    <div className="home-page flex flex-col md:justify-evenly gap-10 items-center container mx-auto p-8 min-h-screen text-white">
      <Header />
      {gameFinished && <ResultPanel isWon={isGameWon} />}
      <Languages wrongCount={8 - attempts} />
      <WordArray 
        key={gameId}
        keyPressed={keyPressed} 
        onCorrectLettersChange={setCorrectLetters}
        onWrongLettersChange={setWrongLetters}
        onAttemptsChange={setAttempts}
        onWordChange={setWord}
        isGameFinished={gameFinished}
      />
      <InputKeys 
        onClick={inputKeyClickHandle} 
        alphabet={alphabet}
        correctLetters={correctLetters}
        wrongLetters={wrongLetters}
      />
      {gameFinished && <NewGameButton onClick={resetGame} />}
    </div>
  );
};

export default HomePage;
