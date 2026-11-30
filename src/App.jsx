// React
import { lazy, Suspense } from "react";

// React Router Dom
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

// Material Ui
import { Box, CircularProgress } from "@mui/material";

// Context
import { CartProvider } from "./context/Cart/CartContext";
import { WishlistProvider } from "./context/Wishlist/WishlistContext";

// Components
import AdminRoute from "./components/AdminRoute/AdminRoute";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import Footer from "./components/Footer/Footer";
import Navigator from "./components/Navigator/Navigator";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import SocialPins from "./components/SocialPins/SocialPins";

// Pages
const Home = lazy(() => import("./pages/Home/Home"));
const ItemDetail = lazy(() => import("./pages/ItemDetail/ItemDetail"));
const CartPage = lazy(() => import("./pages/Cart/Cart"));
const Login = lazy(() => import("./pages/Login/Login"));
const Register = lazy(() => import("./pages/Register/Register"));
const OrderForm = lazy(() => import("./pages/OrderForm/OrderForm"));
const UserData = lazy(() => import("./pages/User/UserData"));
const CheckoutSuccess = lazy(
    () => import("./pages/CheckoutSuccess/CheckoutSuccess")
);
const CheckoutCancel = lazy(
    () => import("./pages/CheckoutCancel/CheckoutCancel")
);
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));
const LegalPage = lazy(() => import("./pages/Legal/LegalPage"));
const Contact = lazy(() => import("./pages/Contact/Contact"));
const AdminPage = lazy(() => import("./pages/Admin/AdminPage"));
const OrdersPage = lazy(() => import("./pages/Orders/OrdersPage"));
const WishlistPage = lazy(() => import("./pages/Wishlist/WishlistPage"));

// TanStack
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

/* Imports */

const queryClient = new QueryClient();

const PageFallback = () => (
    <Box
        sx={{
            display: "grid",
            placeItems: "center",
            minHeight: "50vh",
        }}>
        <CircularProgress />
    </Box>
);

function App() {
    return (
        <div className="App">
            <Router>
                <ScrollToTop />
                <QueryClientProvider client={queryClient}>
                    <CartProvider>
                        <WishlistProvider>
                            <ErrorBoundary>
                                <Box
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        minHeight: "100vh",
                                        pb: { xs: 8, md: 0 },
                                    }}>
                                    <Navigator />

                                    <Box sx={{ flexGrow: 1 }}>
                                        <Suspense fallback={<PageFallback />}>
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
                                                    element={<CartPage />}
                                                />

                                                <Route
                                                    path="/wishlist"
                                                    element={<WishlistPage />}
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
                                                    path="/orders"
                                                    element={
                                                        <ProtectedRoute>
                                                            <OrdersPage />
                                                        </ProtectedRoute>
                                                    }
                                                />

                                                <Route
                                                    path="/checkout/success"
                                                    element={
                                                        <ProtectedRoute>
                                                            <CheckoutSuccess />
                                                        </ProtectedRoute>
                                                    }
                                                />

                                                <Route
                                                    path="/checkout/cancel"
                                                    element={<CheckoutCancel />}
                                                />

                                                <Route
                                                    path="/contact"
                                                    element={<Contact />}
                                                />

                                                <Route
                                                    path="/admin"
                                                    element={
                                                        <AdminRoute>
                                                            <AdminPage />
                                                        </AdminRoute>
                                                    }
                                                />

                                                <Route
                                                    path="/terms"
                                                    element={
                                                        <LegalPage
                                                            titleKey="legal.termsTitle"
                                                            bodyKey="legal.termsBody"
                                                        />
                                                    }
                                                />

                                                <Route
                                                    path="/privacy"
                                                    element={
                                                        <LegalPage
                                                            titleKey="legal.privacyTitle"
                                                            bodyKey="legal.privacyBody"
                                                        />
                                                    }
                                                />

                                                <Route
                                                    path="*"
                                                    element={<NotFound />}
                                                />
                                            </Routes>
                                        </Suspense>
                                    </Box>

                                    <Footer />
                                    <SocialPins />
                                </Box>
                            </ErrorBoundary>
                        </WishlistProvider>
                    </CartProvider>
                </QueryClientProvider>
            </Router>
        </div>
    );
}

export default App;
