import React from "react";

export default function Footer({
  company = "Advanced Air Parts Pty Ltd",
  address = "Guildford, NSW, Australia",
  abn = "Pending confirmation",
}) {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-xl font-bold">{company}</h2>

        <p className="mt-2">{address}</p>

        <p>ABN: {abn}</p>

        <hr className="my-4 border-slate-700" />

        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} AirVault.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}