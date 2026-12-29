import React from "react";

export default function CallButton({ phone }) {
  return (
    <a
      href={phone ? `tel:${phone}` : undefined}
      aria-disabled={!phone}
      className="fixed bottom-6 right-6 bg-green-600
      hover:bg-green-700 text-white px-5 py-3
      rounded-full shadow-lg z-40 font-medium"
    >
      📞 Call Us
    </a>
  );
}