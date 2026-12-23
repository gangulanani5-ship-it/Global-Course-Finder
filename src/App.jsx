
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Details from "./pages/Details";
import Request from "./pages/Request";
import Confirmation from "./pages/Confirmation";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/details/:id" element={<Details />} />
                <Route path="/request/:id" element={<Request />} />
                <Route path="/confirmation" element={<Confirmation />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
