import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// --- Login Page ---
function LoginPage() {
  return (
    <div className="h-screen flex items-center justify-center bg-green-100 p-6">
      <Card className="p-8 w-full max-w-md shadow-xl rounded-2xl">
        <CardContent>
          <h1 className="text-3xl font-bold mb-6 text-center">Farmer Login</h1>
          <input
            type="text"
            placeholder="Enter Email"
            className="w-full p-3 rounded-xl border mb-4"
          />
          <input
            type="password"
            placeholder="Enter Password"
            className="w-full p-3 rounded-xl border mb-6"
          />
          <Button className="w-full rounded-xl p-3 text-lg">Login</Button>
        </CardContent>
      </Card>
    </div>
  );
}

// --- Plant List Page ---
function PlantList() {
  const plants = [
    { name: "Wheat", desc: "A cereal grain used worldwide.", img: "wheat.jpg" },
    { name: "Rice", desc: "Staple grain crop grown in water.", img: "rice.jpg" },
    { name: "Corn", desc: "Versatile crop used for food & feed.", img: "corn.jpg" }
  ];

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {plants.map((p, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.03 }}
          className="rounded-2xl shadow-lg bg-white"
        >
          <img src={p.img} alt={p.name} className="rounded-t-2xl h-40 w-full object-cover" />
          <div className="p-4">
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="text-sm opacity-80 mb-3">{p.desc}</p>
            <Link to={`/plant/${p.name}`}>
              <Button className="rounded-xl">View Details</Button>
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// --- Plant Details Page ---
function PlantDetails({ name }) {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">{name} Details</h1>
      <p className="text-lg opacity-80 mb-3">This section describes how to identify the plant, its growth habits, disease signs, and care tips.</p>
      <Button className="rounded-xl" asChild>
        <Link to="/plants">Back to Plants</Link>
      </Button>
    </div>
  );
}

// --- Image Recognition Page ---
function RecognitionPage() {
  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Upload Plant Image</h1>
      <input type="file" className="w-full p-3 border rounded-xl mb-4" />
      <Button className="w-full p-3 rounded-xl">Analyze</Button>
      <p className="text-center opacity-60 mt-4">Recognition results will appear here.</p>
    </div>
  );
}

// --- Main App ---
export default function App() {
  return (
    <Router>
      <nav className="p-4 flex gap-6 bg-green-200 shadow-md text-lg">
        <Link to="/">Login</Link>
        <Link to="/plants">Plants</Link>
        <Link to="/recognise">Recognise</Link>
      </nav>

      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/plants" element={<PlantList />} />
        <Route path="/plant/:name" element={<PlantDetails />} />
        <Route path="/recognise" element={<RecognitionPage />} />
      </Routes>
    </Router>
  );
}
