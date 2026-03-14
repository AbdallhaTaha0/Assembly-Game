import React from "react";
import LanguagesData from "../data/Languages";

const Languages = ({ wrongCount }) => {
  const LangItem = (props) => {
    return (
      <span
        className={`py-1 px-3 rounded flex items-center justify-center relative overflow-hidden ${
          props.isDead ? "opacity-30" : ""
        }`}
        style={{
          backgroundColor: props.bgColor,
          color: props.textColor,
        }}
      >
        {props.text}
        {props.isDead && (
          <span className="absolute text-xl">
            💀
          </span>
        )}
      </span>
    );
  };

  const LangeItems = LanguagesData.map((item, index) => (
    <LangItem
      bgColor={item.bgColor}
      textColor={item.fontColor}
      text={item.text}
      flag={item.flag}
      key={item.text}
      isDead={index < wrongCount}
    />
  ));

  return (
    <div className="flex max-w-120 flex-wrap items-center justify-center gap-2">
      {LangeItems}
    </div>
  );
};

export default Languages;
