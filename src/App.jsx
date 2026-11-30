// CSS
import "./App.scss";

// React Router Dom
import {
    BrowserRouter as Router,
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

// Context
import { CartProvider } from "./context/Cart/CartContext";

// Components
import Navigator from "./components/Navigator/Navigator";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

// Pages
import Home from "./pages/Home/Home";
import ItemDetail from "./pages/ItemDetail/ItemDetail";
import Cart from "./pages/Cart/Cart";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import OrderForm from "./pages/OrderForm/OrderForm";
import UserData from "./pages/User/UserData";

// TanStack
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

/* Imports */

const queryClient = new QueryClient();

function App() {
    return (
        <div className="App">
            <Router>
                <QueryClientProvider client={queryClient}>
                    <CartProvider>
                        <Navigator />

                        <Routes>
                            <Route
                                path="/"
                                element={<Home />}
                            />

                            <Route
                                path="/category/:categoryId"
                                element={<Home />}
                            />

                            <Route
                                path="/item/:id"
                                element={<ItemDetail />}
                            />

                            <Route
                                path="/cart"
                                element={<Cart />}
                            />

                            <Route
                                path="/login"
                                element={<Login />}
                            />

                            <Route
                                path="/register"
                                element={<Register />}
                            />

                            <Route
                                path="/order"
                                element={
                                    <ProtectedRoute>
                                        <OrderForm />
                                    </ProtectedRoute>
                                }
                            />

                            <Route
                                path="/user"
                                element={
                                    <ProtectedRoute>
                                        <UserData />
                                    </ProtectedRoute>
                                }
                            />

                            <Route
                                path="*"
                                element={
                                    <Navigate
                                        to="/"
                                        replace
                                    />
                                }
                            />
                        </Routes>
                    </CartProvider>
                </QueryClientProvider>
            </Router>
        </div>
    );
}

export default App;
