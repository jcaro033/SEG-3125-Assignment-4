
import { useState } from "react";
import { Alert, Button, Col, Container, Form, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router";
import CheckoutProgress from "./CheckoutProgress";

function AddressInput({ address, setAddress }) {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [showError, setShowError] = useState(false);

  function field(key, value) {
    setAddress(a => ({
      ...a,
      [key]: value
    }));
  }

  function handleContinue() {
    setSubmitted(true);

    const valid =
      address.email.trim() !== "" &&
      address.firstName.trim() !== "" &&
      address.lastName.trim() !== "" &&
      address.street.trim() !== "" &&
      address.city.trim() !== "" &&
      address.postalCode.trim() !== "" &&
      address.province.trim() !== "";

    if (!valid) {
      return;
    }

    navigate("/Payment");
  }

  return (
    <Container>
      <Container className="m-4">
        <Link to="/Cart">
          <Button className="bg-primary-subtle p-2 text-black">
            Go Back
          </Button>
        </Link>
      </Container>

      <CheckoutProgress step={1} />

      <Container className="mt-4">
        <Container
          className="bg-secondary-subtle border border-1 p-3"
          style={{ maxWidth: "900px" }}
        >
          <h4>Contact Information:</h4>

          <Row>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Email:</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="example@email.com"
                  value={address.email}
                  onChange={(e) => field("email", e.target.value)}
                  isInvalid={submitted && address.email.trim() === ""}
                />
                <Form.Control.Feedback type="invalid">
                  Email is required.
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <hr />

          <h4>Shipping Information:</h4>

          <Row className="mb-3">
            <Col md={4}>
              <Form.Group>
                <Form.Label>First Name:</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="John"
                  value={address.firstName}
                  onChange={(e) => field("firstName", e.target.value)}
                  isInvalid={submitted && address.firstName.trim() === ""}
                />
                <Form.Control.Feedback type="invalid">
                  First name is required.
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group>
                <Form.Label>Last Name:</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Doe"
                  value={address.lastName}
                  onChange={(e) => field("lastName", e.target.value)}
                  isInvalid={submitted && address.lastName.trim() === ""}
                />
                <Form.Control.Feedback type="invalid">
                  Last name is required.
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-5">
            <Col md={4}>
              <Form.Group>
                <Form.Label>Street:</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="123 Street St."
                  value={address.street}
                  onChange={(e) => field("street", e.target.value)}
                  isInvalid={submitted && address.street.trim() === ""}
                />
                <Form.Control.Feedback type="invalid">
                  Street is required.
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={3}>
              <Form.Group>
                <Form.Label>City:</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Toronto"
                  value={address.city}
                  onChange={(e) => field("city", e.target.value)}
                  isInvalid={submitted && address.city.trim() === ""}
                />
                <Form.Control.Feedback type="invalid">
                  City is required.
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={2}>
              <Form.Group>
                <Form.Label>Postal Code:</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="A1A1A1"
                  value={address.postalCode}
                  onChange={(e) => field("postalCode", e.target.value)}
                  isInvalid={submitted && address.postalCode.trim() === ""}
                />
                <Form.Control.Feedback type="invalid">
                  Postal code is required.
                </Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={2}>
              <Form.Group>
                <Form.Label>Province:</Form.Label>
                <Form.Select
                  value={address.province}
                  onChange={(e) => field("province", e.target.value)}
                  isInvalid={submitted && address.province.trim() === ""}
                >
                  <option value="">Select</option>
                  <option value="AB">AB - Alberta</option>
                  <option value="BC">BC - British Columbia</option>
                  <option value="MB">MB - Manitoba</option>
                  <option value="NB">NB - New Brunswick</option>
                  <option value="NL">NL - Newfoundland and Labrador</option>
                  <option value="NS">NS - Nova Scotia</option>
                  <option value="NT">NT - Northwest Territories</option>
                  <option value="NU">NU - Nunavut</option>
                  <option value="ON">ON - Ontario</option>
                  <option value="PE">PE - Prince Edward Island</option>
                  <option value="QC">QC - Quebec</option>
                  <option value="SK">SK - Saskatchewan</option>
                  <option value="YT">YT - Yukon</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  Province is required.
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <p className="text-center mb-3">
            Shipping is only for Canada Only
          </p>
        </Container>

        <Container className="d-flex justify-content-center mt-3">
          <Button className="px-4" onClick={handleContinue}>
            Continue
          </Button>
        </Container>
      </Container>
    </Container>
  );
}

export default AddressInput;