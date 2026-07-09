import { Button, Col, Container, ListGroup, NavLink, Row } from "react-bootstrap";
import { Link } from "react-router";
import { PRODUCTS } from "./productList";

function CartView({ cart, setCart }) {

    function getValue() {
        let total = 0;

        cart.forEach(c => {
            const product = PRODUCTS.find(p => p.id === c.id);

            if (product) {
                total += product.price;
            }
        });

        return total;
    }


    function ProductsOverview() {

        return (

            <Container>
                <ListGroup>
                    {cart.map(c => {
                        const product = PRODUCTS.find(p => p.id === c.id);

                        return (
                            <ListGroup.Item
                                key={c.id}
                                className="d-flex align-items-center p-2 px-3 bg-secondary-subtle shadow-sm"
                            >
                                <Button
                                    variant="danger"
                                    size="sm"
                                    onClick={() => deleteItem(c.id)}
                                >
                                    x
                                </Button>

                                <h4 className="ms-3 mb-0">
                                    {product.name}
                                </h4>

                                <h5 className="ms-auto mb-0">
                                    Price: ${product.price.toFixed(2)}
                                </h5>
                            </ListGroup.Item>
                        );
                    })}
                </ListGroup>
            </Container>
        );


        function deleteItem(id) {
            setCart(cart => cart.filter(item => item.id !== id));
        }
    }

    return (

        <Container className="mt-5">

            <Container className=" m-4">

                <Link to="/Selection">
                    <Button className="bg-primary-subtle p-2 text-black">
                        Continue Shoping
                    </Button>
                </Link>
            </Container>
            <h3 className="fw-bold text-center my-4">Cart</h3>

            <Row className="d-flex gx-5">

                <Col className="col-8">
                    <ProductsOverview />
                </Col>

                <Col className="col-4">

                    <Container className="bg-secondary-subtle border border-2 p-2 my-2 justify-content-center shadow-sm">
                        <Container className="d-flex justify-content-around">
                            <h5>Price:</h5>
                            <h5 className="fw-bold under border-bottom">
                                ${getValue().toFixed(2)}
                            </h5>
                        </Container>

                        <Container className="d-flex justify-content-around border-1 border-bottom">
                            <h5>Tax: </h5>
                            <h5 className="fw-bold under border-bottom">
                                ${(getValue() * 0.13).toFixed(2)}
                            </h5>
                        </Container>
                        <Container className="d-flex justify-content-around">
                            <h3>Total: </h3>
                            <h3 className="fw-bold under border-bottom">
                                ${(getValue() * 1.13).toFixed(2)}
                            </h3>
                        </Container>
                    </Container>


                    <Button as={Link} to="/Address" className="bg-primary rounded-1 ">
                        Continue To Checkout
                    </Button>

                </Col>
            </Row>
        </Container>
    )

}
export default CartView;
