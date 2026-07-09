
import { Button, Container } from "react-bootstrap";
import { PRODUCTS } from "./productList";
import CheckoutProgress from "./CheckoutProgress";
import { Link } from "react-router";

function Review({ cart, address, creditCard }) {
  function getCartTotal() {
    return cart.reduce((total, item) => {
      const id = typeof item === "object" ? item.id : item;
      const product = PRODUCTS.find(p => p.id === id);

      return product ? total + product.price : total;
    }, 0);
  }

  const orderTotal = getCartTotal() * 1.13;

  const lastFour = creditCard.cardNumber
    ? creditCard.cardNumber.slice(-4)
    : "----";

  return (
    <Container>

      <Container className=" m-4">

    <Link to="/Payment">
    <Button className="bg-primary-subtle p-2 text-black">
      Go Back
    </Button>
    </Link>
      </Container>
      
      <CheckoutProgress step={3} />

      <Container
        className="bg-secondary-subtle border border-1 p-4 mt-4 shadow-sm"
        style={{
          maxWidth: "380px",
          minHeight: "420px"
        }}
      >
        <h4 className="text-center mb-4">Review</h4>

        <Container className="d-flex justify-content-between px-0 mb-4">
          <h6>Order Total:</h6>
          <h6 className="fw-bold">
            ${orderTotal.toFixed(2)}
          </h6>
        </Container>

        <h6 className="text-decoration-underline">
          Shipping Address:
        </h6>

        <p className="text-center mb-5">
          {address.street}, {address.city}, {address.province}, <br />
          {address.postalCode}
        </p>

        <h6 className="text-decoration-underline">
          Credit Card Ending In:
        </h6>

        <p>
          **** {lastFour}
        </p>
      </Container>

      <Container className="d-flex justify-content-center mt-4">
        <Link to="/Rate">
        <Button className="px-4 fs-5">
          Checkout
        </Button>
        </Link>
      </Container>
    </Container>
  );
}

export default Review;