import { Button, Container, Form, InputGroup, Nav, Navbar, Badge } from "react-bootstrap";
import { BrowserRouter, NavLink, Route, Routes } from "react-router";
import Homepage from "./homepage";
import { useState } from "react";
import TVMenu from "./TVMenu";
import AddressInput from "./Addressinput";
import CartView from "./cartView";
import PaymentInput from "./PaymentInput";
import Review from "./Review";
import Rate from "./Rate";


function App() {

  const [cart, setCart] = useState([]);
const [address, setAddress] = useState({
  email: "",
  firstName: "",
  lastName: "",
  street: "",
  city: "",
  postalCode: "",
  province: ""
}); 
 const [creditCard, setCreditCard] = useState({
  cardNumber: "",
  expiryMonth: "",
  expiryYear: "",
  cvv: "",
  billingPostalCode: ""
});
  return (
    <BrowserRouter>
      <NavBar cart={cart} />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/Selection" element={<TVMenu cart={cart} setCart={setCart} />} />
        <Route path="/Address" element={<AddressInput address={address} setAddress={setAddress} />} />
        <Route path="/Cart" element={<CartView cart={cart} setCart={setCart}/> } />
        <Route path="/Payment" element={<PaymentInput creditCard={creditCard} setCreditCard={setCreditCard}/> }/>
        <Route path="/Review" element={<Review cart={cart} address={address} creditCard={creditCard} />} />
        <Route path="/Rate" element={<Rate />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;












function NavBar({ cart }) {

  return (
    <Navbar expand="lg" className="nav bg-secondary-subtle p-2 shadow-sm position-relative">
      <Container className="d-flex align-items-center w-100" >

        <NavLink to="/" className="navbar-brand bg-primary text-white p-2 fs-2 rounded-5">
            Paul's TV's
        </NavLink>

          <NavLink to="/Selection" className="navbar-brand text-center fw-semibold fs-4" >
            View Products
          </NavLink>
        {//Center line
        }<Container className="w-50 position-absolute start-50 d-flex translate-middle-x navbar-brand justify-content-center">


        </Container>

        {/* Right side*/}
        
        <div className="flex-grow-1 d-flex justify-content-end">
          
          <NavLink to="/Cart" className="text-decoration-none text-dark">
            <div className="position-relative">
              <i className="bi bi-cart fs-4"></i>

              {cart.length > 0 && (
                <Badge
                  bg="danger"
                  pill
                  className="position-absolute top-0 start-100 translate-middle"
                >
                  {cart.length}
                </Badge>
              )}
            </div>
          </NavLink>
        </div>
      </Container>
    </Navbar>
  );
}





