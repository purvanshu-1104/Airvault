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
    { label: "Dashboard", href: "#dashboard" },
    { label: "Orders", href: "#orders" },
    { label: "Profile", href: "#profile" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header logo="AirVault User" links={links} />

      <main className="flex-grow p-6 max-w-7xl w-full mx-auto">
        <h1 id="dashboard" className="text-3xl font-bold mb-6">
          User Dashboard
        </h1>

        <section id="orders" className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="text-xl font-bold mb-2">My Orders</h2>
          <p>No orders available.</p>
        </section>

        <section id="profile" className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">
            My Profile
          </h2>

          <Input
            label="Full Name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Button onClick={() => setOpen(true)}>
            Save Profile
          </Button>
        </section>
      </main>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Profile Preview"
      >
        <p className="mb-4">Name: {name}</p>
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