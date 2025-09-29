import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";
import { Toaster } from "sonner";
import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  return (
    <>
      <Toaster richColors />
      {/* BrowserRouter: bật chế độ routing cho react */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
