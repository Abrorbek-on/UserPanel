import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Page/Home";
import Course from "./Page/Course";
import ProfilePage from "./Page/Profile";
import Login from "./Page/Login";
import Register from "./Page/Register";
import ResetPassword from "./Page/ResetPassword";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route>
                    <Route path="/" element={<Home />} />
                    <Route path="/course" element={<Course />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/resetpassword" element={<ResetPassword />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
