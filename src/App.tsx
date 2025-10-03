import React from "react";
import AppRoutes from "./routes/AppRoutes";
import Header from "../src/components/Header";
import Footer from "../src/components/Footer";

const App: React.FC = () => {
  return (
    <>
      <Header />
      <AppRoutes />
      <Footer />
    </>
  );
};

export default App;
