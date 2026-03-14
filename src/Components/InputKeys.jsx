import React from "react";

const InputKeysComponent = (props) => {
  
  const InputKey = ({ char, onClick }) => {
    let bgColor = "#fcba29";
    if (props.correctLetters?.includes(char)) {
      bgColor = "green";
    } else if (props.wrongLetters?.includes(char)) {
      bgColor = "red";
    }

    return (
      <button 
        onClick={(e)=>onClick(e)} 
        className="p-4 cursor-pointer text-black flex rounded items-center justify-center w-10 h-10 border border-white transition-colors"
        style={{ backgroundColor: bgColor }}
      >
        {char}
      </button>
    );
  };

  const keys = props.alphabet.map((item) => (
    <InputKey onClick={props.onClick} key={item} char={item} />
  ))

  return <div className="flex max-w-130 flex-wrap justify-center items-center gap-3 ">{keys}</div>;
};

export default InputKeysComponent;
