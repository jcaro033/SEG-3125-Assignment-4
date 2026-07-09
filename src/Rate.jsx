

import { useState } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { Link } from "react-router";
function Rate() {
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState("");


    return (
        <Container className="mt-4 text-center">

            <Container className=" m-4 d-flex justify-content-start">

                <Link to="/">
                    <Button className="bg-primary-subtle p-2 text-black text-start">
                        No Thanks
                    </Button>
                </Link>
            </Container>
            <h1 className="mb-5">Review</h1>

            <h3 className="mb-3">How did we do?</h3>

            <Container className="d-flex justify-content-center mb-5">
                <div className="border px-2 py-1 bg-warning-subtle">
                    {[1, 2, 3, 4, 5].map(star => (
                        <span
                            className="text-warning"
                            key={star}
                            onClick={() => setRating(star)}
                            style={{
                                cursor: "pointer",
                                fontSize: "24px"
                            }}
                        >
                            {star <= rating ? "★" : "☆"}
                        </span>
                    ))}
                </div>
            </Container>

            <h3 className="mb-3">Please tell us how we did!</h3>

            <Container style={{ maxWidth: "500px" }}>
                <Form.Control
                    as="textarea"
                    rows={7}
                    placeholder="Please Write a Review here"
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                />
            </Container>

            <Link to="/">
                <Button
                    className="mt-5 px-4 fs-4">
                    Submit
                </Button>
            </Link>
        </Container>
    );
}

export default Rate;
