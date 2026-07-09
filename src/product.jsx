import { Button, Card, CardBody, CardText, CardTitle, Container } from "react-bootstrap";



function Product({ array, addToCart }) {

    return (
        <Container>

            {/*Details about card*/}

            <Card className="bg-secondary-subtle" style={{ width: '16rem' }}>

                <Container className="d-flex justify-content-center align-items-center fs-6" style={{ height: "170px" }}><h6 className="fs-1">{array.icon}</h6> </Container>

                <CardBody>
                    <CardTitle className="text-start">
                        {array.name}
                    </CardTitle>
                    <CardText className="text-start fw-bold">
                        ${array.price.toFixed(2)}
                    </CardText>
                    <CardText className="text-center">
                        <Rating rating={array.rating} />
                    </CardText><Container className="d-flex justify-content-center">
                        <Button
                            className="bg-primary rounded-1"
                            onClick={() => addToCart(array.id)}
                        >
                            Add to Cart
                        </Button>
                    </Container>

                </CardBody>
            </Card>
        </Container>
    );

}
function Rating({ rating }) {
    let ratingRounded = Math.floor(rating);


    return (

        <Container>
            <small className="text-warning">{"★".repeat(ratingRounded)}
                {"☆".repeat(5 - ratingRounded)}</small>
        </Container>
    )
}



export default Product;