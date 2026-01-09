import React from "react";
import AppRoutes from "./routes/AppRoutes";
import { Header, Footer } from "./components";
const App = () => {
  return (
    <>
      <Header />
      <div className="dark:bg-slate-800">
        <main>
          <AppRoutes />
        </main>
      </div>
      <Footer />
    </>
  );
};

export default App;
