import { Link } from "react-router";
import "./CheckoutProgress.css";

function CheckoutProgress({ step }) {
  const steps = [
    {
      label: "Shipping Information",
      path: "/Address"
    },
    {
      label: "Payment",
      path: "/Payment"
    },
    {
      label: "Review",
      path: "/Review"
    }
  ];

  return (
    <div className="checkout-progress">
      <h2 className="text-center mb-3">Checkout</h2>

      <div className="steps">
        {steps.map((item, index) => {
          const stepNumber = index + 1;
          const active = stepNumber <= step;
          const canClick = stepNumber < step;

          return (
            <div className="step" key={item.label}>
              {canClick ? (
                <Link to={item.path} className="text-decoration-none">
                  <div className={`circle ${active ? "active" : ""}`} />
                </Link>
              ) : (
                <div className={`circle ${active ? "active" : ""}`} />
              )}

              <small>{item.label}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CheckoutProgress;