import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import UserFormPage from "./pages/UserFormPage";
import UserListPage from "./pages/UserListPage";

function App() {
  return (
    <BrowserRouter>

      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/form">Add User</Link> |{" "}
        <Link to="/users">Users</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/form" element={<UserFormPage />} />
        <Route path="/users" element={<UserListPage />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;