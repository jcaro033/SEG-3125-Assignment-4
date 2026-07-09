import { Col, Container, Image, Row, Button } from "react-bootstrap";
import { Link } from "react-router";

function Homepage() {



    return (
        <Container>
            <Container className=" m-5">

                <h3 className="text-center mx-5 fw-bold mb-4">Deals for you</h3>
                <Container className="" style={{aspectRatio: "2 / 1", width: "100%"}}>
                <Row className="h-100">
                    <Col className="h-100">
                        {Advertisement("adam-kenton-3GQb_qH29X0-unsplash.jpg","50% off all Samsung Smart TV's")}
                    </Col>

                    <Col className="d-flex flex-column gap-3 h-100">
                        
                        {Advertisement("thibault-penin-GrzoKN1aqSg-unsplash.jpg","1 year of Netflix with all LG TV's ")}
                        {Advertisement("oscar-nord-Sd87V72cJEU-unsplash.jpg","15% off Sony TV's  ")}
                    </Col>
                </Row>
                </Container>

            <Container className="d-flex justify-content-center mt-5 fs-4">
                <Link to="/Selection">
                <Button className="bg-primary px-5 py-3 fs-2">Shop Now</Button>
                </Link>
                </Container>
            </Container>
        </Container>

    );
}


function Advertisement(image, text) {

    return (

        <Container className="rounded-1 shadow mx-auto p-0 d-flex flex-column overflow-hidden align-items-center w-100 h-100">
           
            <Image src={image} className="img-fluid" style={{height: "100%", width:"100%",objectFit: "cover"}}/> 
            
            <Container className=" bg-secondary d-flex justify-content-center" style={{height: "15%"}}>
                <h3 className="text-center align-content-center">{text}</h3>
                </Container>
            </Container>
    )
}

export default Homepage;


