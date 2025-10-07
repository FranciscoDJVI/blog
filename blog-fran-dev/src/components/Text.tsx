import React from "react";

interface TextProps {
  content: string;
  size?: "small" | "large" | "extralarge";
}

const Text: React.FC<TextProps> = ({ content, size = "small" }) => {
  return <p className={`text-${size}`}>{content}</p>;
};

export default Text;
