import { useMemo } from "react";
import { useState } from "react";
import { Col, Row, Container, Form, FormLabel } from "react-bootstrap";
import Product from "./product"
import { PRODUCTS } from "./productList"

function TVMenu({ cart, setCart }) {
  const [filters, setFilters] = useState(emptyFilters());
  const addToCart = (id) => {
    setCart(c => {
      return [...c, { id }];
    })
  }


  function emptyFilters() {
    return {
      price: {
        min: "",
        max: "",
      },
      Brands: [],
      "Screen Size": [],
      Resolution: [],
      "Display Type": [],
      "Refresh Rate": [],
      minRating: 0
    };
  }

  const results = useMemo(() => {
    let list = PRODUCTS.filter(p =>
      (filters.Brands.length === 0 || filters.Brands.includes(p.brand)) &&
      (filters["Screen Size"].length === 0 || filters["Screen Size"].includes(p["Screen Size"])) &&
      (filters["Resolution"].length === 0 || filters["Resolution"].includes(p["Resolution"])) &&
      (filters["Display Type"].length === 0 || filters["Display Type"].includes(p["Display Type"])) &&
      (filters["Refresh Rate"].length === 0 || filters["Refresh Rate"].includes(p["Refresh Rate"])) &&
      (filters.price.min === "" || p.price >= Number(filters.price.min)) &&
      (filters.price.max === "" || p.price <= Number(filters.price.max)) &&
      (p.rating >= filters.minRating)
    );
    return list;
  }, [filters]);
  return (
    <Container className="mt-4 d-flex flex-column align-items-center">
      <h3 className="fw-bold">Televisions</h3>

      <Row>
        <Col md={4} className="">
          <FacetSearch filters={filters} setFilters={setFilters} />
        </Col>

        <Col md={8} className="">
          {results.length > 0 ? (
            <Row>
            {results.map(p => (
              <Col  lg={6} md = {12}  xl = {4} className=" g-3" key={p.id}>
                <Product array={p} addToCart={addToCart} />
              </Col>
            ))}
            </Row>
          ) : (
            <Container className="text-center mt-4">
              <h5>No products found</h5>
              <p>Try changing your filters.</p>
            </Container>
          )}

        </Col>
      </Row>


    </Container>
  )
}
function FacetSearch({ filters, setFilters }) {

  const BRANDS = [... new Set(PRODUCTS.map(p => p.brand))];
  const SCREENSIZE = [... new Set(PRODUCTS.map(p => p["Screen Size"]))];
  const RESOLUTION = [... new Set(PRODUCTS.map(p => p["Resolution"]))]
  const DISPTYPE = [... new Set(PRODUCTS.map(p => p["Display Type"]))]
  const REFRATE = [... new Set(PRODUCTS.map(p => p["Refresh Rate"]))]

  const toggle = (key, value) => setFilters(f => {
    const list = f[key];
    return { ...f, [key]: list.includes(value) ? list.filter(v => v !== value) : [...list, value] };
  });

  function RadialCatagory({ list, label }) {

    return <Container className="my-3">
      <FormLabel className="fs-4 fw-bold">{label}</FormLabel>
      <Radial list={list} category={label} filters={filters} setFilters={setFilters} toggle={toggle} />
    </Container>
  }
  function setPrice(key, value) {
    setFilters(f => {
      const newPrice = {
        ...f.price,
        [key]: value
      };

      if (
        key === "min" &&
        value !== "" &&
        newPrice.max !== "" &&
        Number(value) > Number(newPrice.max)
      ) {
        newPrice.max = value;
      }

      if (
        key === "max" &&
        value !== "" &&
        newPrice.min !== "" &&
        Number(value) < Number(newPrice.min)
      ) {
        newPrice.min = value;
      }

      return {
        ...f,
        price: newPrice
      };
    });
  }
  return (
    <Container className="border-1 bg-primary-subtle rounded-3 p-3">

      <Form.Group>
        <Form.Label className="fs-4 fw-bold">Price Range</Form.Label>

        <Row>
          <Col>
            <Form.Control
              type="number"
              placeholder="Min"
              value={filters.price.min}
              onChange={(e) =>
                setPrice("min", e.target.value)
              }
            />
          </Col>

          <Col xs="auto" className="d-flex align-items-center">
            -
          </Col>

          <Col>
            <Form.Control
              type="number"
              placeholder="Max"
              value={filters.price.max}
              onChange={(e) =>
                setPrice("max", e.target.value)
              }
            />
          </Col>
        </Row>
      </Form.Group>

      <Form>

        <FormLabel className="fs-4 fw-bold">Minimum Rating</FormLabel>

        {[1, 2, 3, 4, 5].map(rating => (
          <Form.Check
            key={rating}
            type="radio"
            label={`${"★".repeat(rating)}${"☆".repeat(5 - rating)}`}
            checked={filters.minRating === rating}
            onChange={() =>
              setFilters(f => ({
                ...f,
                minRating: f.minRating === rating ? 0 : rating
              }))
            }
          />
        ))}

      </Form>


      <RadialCatagory list={BRANDS} label="Brands" />
      <RadialCatagory list={SCREENSIZE} label="Screen Size" />
      <RadialCatagory list={RESOLUTION} label="Resolution" />
      <RadialCatagory list={DISPTYPE} label="Display Type" />
      <RadialCatagory list={REFRATE} label="Refresh Rate" />

    </Container>

  )
}




function Radial({ list, category, filters, toggle }) {
  return (
    <>
      {list.map(c => (
        <Form.Check
          key={c}
          type="checkbox"
          label={`- ${c}`}
          checked={filters[category].includes(c)}
          onChange={() => toggle(category, c)}
        />
      ))}
    </>
  );
}

export default TVMenu;