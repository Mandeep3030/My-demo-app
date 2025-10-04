import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";

const MainRouter = () => {
    return (
        <>
            <Layout />
            <Routes>
                <Route path="/" element={<h1>Home Page</h1>} />
                <Route path="/about" element={<h1>About Page</h1>} />
                <Route path="/contact" element={<h1>Contact Page</h1>} />
                
            </Routes>

        </>
    )
}
export default MainRouter;