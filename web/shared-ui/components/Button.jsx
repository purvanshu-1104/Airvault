import React from "react";

export default function Button({
  children,
  onClick,
  type = "button",
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="bg-blue-600 hover:bg-blue-700 text-white
      px-5 py-3 rounded-lg font-medium transition
      disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {children}
    </button>
  );
}