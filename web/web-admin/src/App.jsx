import { useState } from "react";
import {
  Header,
  Footer,
  Button,
  Input,
  Modal,
} from "../../shared-ui";

function App() {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState("");

  const links = [
    { label: "Dashboard", href: "#dashboard" },
    { label: "Products", href: "#products" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header logo="AirVault Admin" links={links} />

      <main className="flex-grow max-w-7xl w-full mx-auto p-6">
        <h1 id="dashboard" className="text-3xl font-bold mb-6">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {["Products", "Orders", "Users"].map((item) => (
            <div key={item} className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-xl font-bold">{item}</h2>
              <p className="text-3xl mt-3">0</p>
            </div>
          ))}
        </div>

        <section id="products" className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">
            Add Product
          </h2>

          <Input
            label="Product Name"
            placeholder="Enter product name"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
          />

          <Button onClick={() => setOpen(true)}>
            Add Product
          </Button>
        </section>
      </main>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Product Preview"
      >
        <p className="mb-4">Product: {product}</p>

        <Button onClick={() => setOpen(false)}>
          Close
        </Button>
      </Modal>

      <Footer />
    </div>
  );
}

export default App;