import React from "react";
// import React, { useEffect, useState } from "react";

const Payment = () => {
  //   const [amount, setAmount] = useState(10.0); // Default amount, you can set it dynamically
  //   const [isPayPalLoaded, setIsPayPalLoaded] = useState(false);

  //   // Dynamically load PayPal script once the component mounts
  //   useEffect(() => {
  //     const script = document.createElement("script");
  //     script.src = `https://www.paypal.com/sdk/js?client-id=YOUR_PAYPAL_CLIENT_ID&currency=USD`; // Replace with your actual PayPal client ID
  //     script.onload = () => setIsPayPalLoaded(true);
  //     document.body.appendChild(script);

  //     return () => {
  //       // Cleanup the PayPal script after component unmounts
  //       document.body.removeChild(script);
  //     };
  //   }, []);

  //   // Function to create the order on PayPal when the button is clicked
  //   const createOrder = (data, actions) => {
  //     return fetch("http://localhost:5000/api/payment/create", {
  //       // Backend API endpoint to create payment
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ amount }),
  //     })
  //       .then((response) => response.json())
  //       .then((orderData) => {
  //         return orderData.id; // Return the PayPal order ID
  //       });
  //   };

  //   // Function to handle successful payment approval
  //   const onApprove = (data, actions) => {
  //     return actions.order.capture().then((details) => {
  //       alert("Payment successful! Thank you, " + details.payer.name.given_name);
  //     });
  //   };

  //   // Function to handle payment error
  //   const onError = (err) => {
  //     console.error("Error with PayPal payment:", err);
  //     alert("Payment failed. Please try again.");
  //   };

  //   // Render PayPal button once PayPal SDK is loaded
  //   useEffect(() => {
  //     if (isPayPalLoaded) {
  //       window.paypal
  //         .Buttons({
  //           createOrder,
  //           onApprove,
  //           onError,
  //         })
  //         .render("#paypal-button-container");
  //     }
  //   }, [isPayPalLoaded]);

  return (
    <div>
      {/* <h1>PayPal Payment</h1>
      <h2>Amount: ${amount}</h2> */}

      {/* Render PayPal button container  */}
      {/* <div id="paypal-button-container"></div>   */}
    </div>
  );
};

export default Payment;
