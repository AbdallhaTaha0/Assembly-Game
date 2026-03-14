import React, { useEffect, useState } from "react";

const WordArray = ({ keyPressed, onCorrectLettersChange, onWrongLettersChange , onAttemptsChange, onWordChange , isGameFinished}) => {
  const [word, setWord] = useState(""); 
  const [pressedKeys, setPressedKeys] = useState([]); 
  const [correctLetters, setCorrectLetters] = useState([]); 
  const [wrongLetters, setWrongLetters] = useState([]); 
  const [attempts, setAttempts] = useState(8); 

  
  useEffect(() => {
    const getWord = async () => {
      let randomWordLength = Math.ceil(Math.random() * 8);
      if (randomWordLength === 1) randomWordLength = 2;

      const res = await fetch(
        `https://random-word-api.herokuapp.com/word?length=${randomWordLength}`
      );
      const data = await res.json();
      const newWord = data[0].toUpperCase();
      setWord(newWord);
      if (onWordChange) onWordChange(newWord);
      setPressedKeys([]);
      setCorrectLetters([]);
      if (onCorrectLettersChange) onCorrectLettersChange([]);
      setWrongLetters([]);
      if (onWrongLettersChange) onWrongLettersChange([]);
      setAttempts(8);
      if (onAttemptsChange) onAttemptsChange(8);
    };

    getWord();
  }, []);

  
  useEffect(() => {
    if (!keyPressed) return;

    const upperKey = keyPressed.toUpperCase();


    if (pressedKeys.includes(upperKey)) return;

    setPressedKeys((prev) => [...prev, upperKey]);

    if (word.includes(upperKey)) {
      setCorrectLetters((prev) => {
        const next = [...prev, upperKey];
        if (onCorrectLettersChange) onCorrectLettersChange(next);
        return next;
      });
      console.log("Correct Key");
    } else {
      setWrongLetters((prev) => {
        const next = [...prev, upperKey];
        if (onWrongLettersChange) onWrongLettersChange(next);
        return next;
      });
      setAttempts((prev) => {
        const next = prev - 1;
        if (onAttemptsChange) onAttemptsChange(next);
        return next;
      });
      console.log("Wrong Key");
    }
  }, [keyPressed, word, pressedKeys, onCorrectLettersChange, onWrongLettersChange, onAttemptsChange]);

  
  const DisplayBox = ({ letter }) => {
    const isCorrect = correctLetters.includes(letter);
    const bgColor = isCorrect ? "green" : "#323232";

    return (
      <div
        className="h-10 w-10 border-b-2 border-white flex items-center justify-center text-white font-bold"
        style={{ backgroundColor: bgColor }}
      >
        {isCorrect ? letter : ""}
      </div>
    );
  };


  const boxes = word.split("").map((letter, i) => (
    <DisplayBox key={i} letter={letter} />
  ));

  return (
    <div>
      <div className="flex gap-1">{boxes}</div>
      <div className="mt-2 text-red-500">
        Wrong letters: {wrongLetters.join(", ")}
      </div>
      <div className="mt-2 text-yellow-300">Attempts left: {attempts}</div>
      {isGameFinished && "Word was: " + word}
    
    </div>
  );
};

export default WordArray;