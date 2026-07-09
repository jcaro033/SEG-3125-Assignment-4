import { useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router";
import CheckoutProgress from "./CheckoutProgress";

function PaymentInput({ creditCard, setCreditCard }) {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  function field(key, value) {
    setCreditCard(c => ({
      ...c,
      [key]: value
    }));
  }

  function handleContinue() {
    setSubmitted(true);

    const valid =
      creditCard.cardNumber.trim() !== "" &&
      creditCard.expiryMonth.trim() !== "" &&
      creditCard.expiryYear.trim() !== "" &&
      creditCard.cvv.trim() !== "" &&
      creditCard.billingPostalCode.trim() !== "";

    if (!valid) {
      return;
    }

    navigate("/Review");
  }

  return (
    <Container>
      <Container className="m-4">
        <Link to="/Address">
          <Button className="bg-primary-subtle p-2 text-black">
            Go Back
          </Button>
        </Link>
      </Container>

      <CheckoutProgress step={2} />

      <Container
        className="bg-secondary-subtle border border-1 p-3 mt-4"
        style={{ maxWidth: "370px" }}
      >
        <h4 className="text-center mb-3">Credit Card Info:</h4>

        <Form.Group className="mb-3">
          <Form.Label>Card Number:</Form.Label>
          <Form.Control
            type="text"
            value={creditCard.cardNumber}
            onChange={(e) => field("cardNumber", e.target.value)}
            isInvalid={submitted && creditCard.cardNumber.trim() === ""}
          />
          <Form.Control.Feedback type="invalid">
            Card number is required.
          </Form.Control.Feedback>
        </Form.Group>

        <Row className="mb-3">
          <Col>
            <Form.Group>
              <Form.Label>Expiry Month:</Form.Label>
              <Form.Select
                value={creditCard.expiryMonth}
                onChange={(e) => field("expiryMonth", e.target.value)}
                isInvalid={submitted && creditCard.expiryMonth.trim() === ""}
              >
                <option value="">Month</option>
                <option value="01">01</option>
                <option value="02">02</option>
                <option value="03">03</option>
                <option value="04">04</option>
                <option value="05">05</option>
                <option value="06">06</option>
                <option value="07">07</option>
                <option value="08">08</option>
                <option value="09">09</option>
                <option value="10">10</option>
                <option value="11">11</option>
                <option value="12">12</option>
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                Month is required.
              </Form.Control.Feedback>
            </Form.Group>
          </Col>

          <Col>
            <Form.Group>
              <Form.Label>Expiry Year:</Form.Label>
              <Form.Select
                value={creditCard.expiryYear}
                onChange={(e) => field("expiryYear", e.target.value)}
                isInvalid={submitted && creditCard.expiryYear.trim() === ""}
              >
                <option value="">Year</option>
                <option value="2026">2026</option>
                <option value="2027">2027</option>
                <option value="2028">2028</option>
                <option value="2029">2029</option>
                <option value="2030">2030</option>
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                Year is required.
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-5">
          <Form.Label>CVV:</Form.Label>
          <Form.Control
            type="text"
            style={{ maxWidth: "130px" }}
            value={creditCard.cvv}
            onChange={(e) => field("cvv", e.target.value)}
            isInvalid={submitted && creditCard.cvv.trim() === ""}
          />
          <Form.Control.Feedback type="invalid">
            CVV is required.
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label>Billing Postal Code:</Form.Label>
          <Form.Control
            type="text"
            placeholder="A1A1A1"
            style={{ maxWidth: "190px" }}
            value={creditCard.billingPostalCode}
            onChange={(e) => field("billingPostalCode", e.target.value)}
            isInvalid={submitted && creditCard.billingPostalCode.trim() === ""}
          />
          <Form.Control.Feedback type="invalid">
            Billing postal code is required.
          </Form.Control.Feedback>
        </Form.Group>
      </Container>

      <Container className="d-flex justify-content-center mt-3">
        <Button className="px-4" onClick={handleContinue}>
          Continue
        </Button>
      </Container>
    </Container>
  );
}

export default PaymentInput;