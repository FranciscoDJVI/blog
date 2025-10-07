import React from "react";

interface BoxPostProps {
  content: string;
  titlePost: string;
}

export const BoxPost: React.FC<BoxPostProps> = ({ content, titlePost }) => {
  return (
    <h1 className="border border-amber-400 p-4 m-5">
      <h2 className="text-3xl">{titlePost}</h2>
      <hr></hr>
      <p className="text-2xl">{content}</p>
    </h1>
  );
};
