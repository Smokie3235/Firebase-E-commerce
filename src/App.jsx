import Details from "./Components/ui/Details"
import Navbar from "./Components/ui/Navbar"
import ProductGrid from "./Components/ui/ProductGrid"
import { BrowserRouter as Router, Routes as Switch, Route } from "react-router"
import { ThemeContext } from "./Context/ThemeContext"
import { useContext } from "react"
import CheckHooks from "./Components/ui/check"
import Login from "./Components/ui/Login"
import AddPage from "./Components/ui/AddPage"
import MyProducts from "./Components/ui/MyProducts"
import Cart from "./Components/ui/Cart"
import OrderDetails from "./Components/ui/OrderDetails"
import Order from "./Components/ui/Order"
import AdminPanel from "./Components/ui/adminPanel"


function App() {
  const {theme}=useContext(ThemeContext);
  return (
    <Router>
    <>
      <Navbar/>
      <div className={(theme?"dark":"")+" flex-1 flex flex-col justify-center py-8 md:overflow-auto"}>
      <Switch>
        <Route 
          path="/"
          element={<ProductGrid/>}
        />
        <Route
          path="/details/:id"
          element={<Details/>}
        />
        <Route
          path="/check"
          element={<CheckHooks/>}
        />
        <Route
          path="/login"
          element={<Login/>}
        />
        <Route
          path="/addProduct"
          element={<AddPage/>}
        />
        <Route
          path="/myProducts"
          element={<MyProducts/>}
        />
        <Route
          path="/cart"
          element={<Cart/>}
        />
        <Route
          path="/orders"
          element={<Order/>}
        />
        <Route
          path="/orderdetails/:id"
          element={<OrderDetails/>}
        />
       <Route
        path="/admin"
        element={<AdminPanel/>}
       />
      </Switch>
      </div>
    </>
    </Router>
  )
}

export default App
