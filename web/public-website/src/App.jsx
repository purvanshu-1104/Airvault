import { useState } from "react";

import {
  Header,
  Footer,
  Button,
  Input,
  Modal,
  CallButton,
} from "../../shared-ui";

function App() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  const links = [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header logo="AirVault" links={links} />

      <main className="flex-grow max-w-7xl w-full mx-auto p-6">

        <section id="home" className="py-12 text-center">
          <h1 className="text-4xl font-bold text-slate-900">
            Welcome to AirVault
          </h1>

          <p className="text-gray-600 mt-4 mb-6">
            Your trusted destination for HVAC spare parts.
          </p>

          <Button onClick={() => setOpen(true)}>
            Explore Products
          </Button>
        </section>

        <section id="products" className="py-8 text-center">
          <h2 className="text-2xl font-bold">
            HVAC Spare Parts
          </h2>
          <p className="text-gray-600 mt-2">
            Product catalogue coming soon.
          </p>
        </section>

        <section
          id="contact"
          className="max-w-md mx-auto bg-white p-6 rounded-xl shadow"
        >
          <h2 className="text-2xl font-bold mb-4">
            Contact Us
          </h2>

          <Input
            label="Full Name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Button onClick={() => setOpen(true)}>
            Submit
          </Button>
        </section>

      </main>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="AirVault"
      >
        <p className="mb-4">
          Welcome {name || "to AirVault"}!
        </p>

        <Button onClick={() => setOpen(false)}>
          Close
        </Button>
      </Modal>

      <CallButton />

      <Footer />
    </div>
  );
}

export default App;