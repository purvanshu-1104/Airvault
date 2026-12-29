import React from "react";

export default function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
}) {
  return (
    <label className="block mb-4">
      <span className="block mb-2 font-medium text-gray-700">
        {label}
      </span>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full border border-gray-300 rounded-lg
        px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      />
    </label>
  );
}