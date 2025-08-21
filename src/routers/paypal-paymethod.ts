
import express from 'express';
import path from "path";
import "dotenv/config";
import { Cars } from '../entity/Product';
import axios from 'axios';
import { Orders } from '../entity/Order';
import { getHiddenFrom } from '../utils/payment-method';
import IP from 'ip';
const paypalPaymentRouter = express.Router();
const { PAYPAL_CLIENT_ID_AUC, PAYPAL_CLIENT_SECRET_AUC, PAYPAL_CLIENT_ID_CHECK, PAYPAL_CLIENT_SECRET_CHECK, PAYPAL_CLIENT_ID_DCV, PAYPAL_CLIENT_SECRET_DCV } = process.env;
const base = "https://api.paypal.com";

const generateAccessToken_Auc = async () => {
  try {
    if (!PAYPAL_CLIENT_ID_AUC || !PAYPAL_CLIENT_SECRET_AUC) {
      throw new Error("MISSING_API_CREDENTIALS");
    }
    const auth = Buffer.from(
      PAYPAL_CLIENT_ID_AUC + ":" + PAYPAL_CLIENT_SECRET_AUC,
    ).toString("base64");
    const response = await fetch(`${base}/v1/oauth2/token`, {
      method: "POST",
      body: "grant_type=client_credentials",
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });

    const data = await response.json();
    return data.access_token;
  } catch (error) {
    console.error("Failed to generate Access Token:", error);
  }
};

const generateClientToken_Auc = async () => {
  const accessToken = await generateAccessToken_Auc();
  const url = `${base}/v1/identity/generate-token`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });
  return handleResponse(response);
};

const createOrder_Auc = async (cart: string) => {
  // use the cart information passed from the front-end to calculate the purchase unit details
  console.log(
    "shopping cart information passed from the frontend createOrder() callback:",
    cart,
  );

  const accessToken = await generateAccessToken_Auc();
  const url = `${base}/v2/checkout/orders`;
  const payload = {
    intent: "CAPTURE",
    purchase_units: [
      {
        amount: {
          currency_code: "USD",
          value: "53.50",
        },
      },
    ],
    application_context: {
      shipping_preference: "NO_SHIPPING", // Set shipping preference to NO_SHIPPING
      landing_page: "BILLING",

    },
  };

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      // Uncomment one of these to force an error for negative testing (in sandbox mode only). Documentation:
      // https://developer.paypal.com/tools/sandbox/negative-testing/request-headers/
      // "PayPal-Mock-Response": '{"mock_application_codes": "MISSING_REQUIRED_PARAMETER"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "PERMISSION_DENIED"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "INTERNAL_SERVER_ERROR"}'
    },
    method: "POST",
    body: JSON.stringify(payload),
  });

  return handleResponse(response);
};


const captureOrder_Auc = async (orderID: string) => {
  try {
    const accessToken = await generateAccessToken_Auc();
    const url = `${base}/v2/checkout/orders/${orderID}/capture`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        // Uncomment one of these to force an error for negative testing (in sandbox mode only). Documentation:
        // https://developer.paypal.com/tools/sandbox/negative-testing/request-headers/
        // "PayPal-Mock-Response": '{"mock_application_codes": "INSTRUMENT_DECLINED"}'
        // "PayPal-Mock-Response": '{"mock_application_codes": "TRANSACTION_REFUSED"}'
        // "PayPal-Mock-Response": '{"mock_application_codes": "INTERNAL_SERVER_ERROR"}'
      },
    });

    return handleResponse(response);

  } catch (error) {
    console.error("Failed to capture order:", error);
    throw error;
  }
};
//somthing html
paypalPaymentRouter.get("/", (_, res) => {
  res.sendFile(path.resolve("./client/dist/index.html"));
})

//paypal token for user
paypalPaymentRouter.post("/auc/token", async (_, res) => {
  try {
    const { jsonResponse, httpStatusCode } = await generateClientToken_Auc();
    res.status(httpStatusCode).json(jsonResponse);
  } catch (error) {
    console.error("Failed to generate client token:", error);
    res.status(500).send({ error: "Failed to generate client token." });
  }
});
//paypall api orders
paypalPaymentRouter.post("/auc/orders", async (req, res) => {
  try {
    // use the cart information passed from the front-end to calculate the order amount detals
    const { cart } = req.body;

    const hidden_car = await Cars.findOne({ where: { id: cart[0].id } });
    if (!hidden_car) {
      res.status(401).json("Car with that ID  not found");
      return;
    }
    const existingOrder = await Orders.findOne({
      where: {
        hidden_car: { id: cart[0].id },
        hidden_from: getHiddenFrom(cart[0]?.hidden_from),
      },
    });

    if (existingOrder) {
      res.status(401).json("Order with " + cart[0]?.id + " already exist");
      return;
    }
    const { jsonResponse, httpStatusCode } = await createOrder_Auc(cart);




    console.info(cart, jsonResponse)


    res.status(httpStatusCode).json(jsonResponse);
  } catch (error) {
    console.error("Failed to create order:", error);
    res.status(500).json({ error: "Failed to create order." });
  }
})
//paypal capture order 
paypalPaymentRouter.post("/auc/orders/:orderID/capture", async (req, res) => {
  try {
    const { cart } = req.body;
    const { orderID } = req.params;

    const hidden_car = await Cars.findOne({ where: { id: cart[0].id } });
    if (!hidden_car) {
      res.status(401).json("Car with that ID  not found");
      return;
    }
    const existingOrder = await Orders.findOne({
      where: {
        hidden_car: { id: cart[0].id },
        hidden_from: getHiddenFrom(cart[0]?.hidden_from),
      },
    });

    if (existingOrder) {
      res.status(401).json("Order with " + cart[0].id + " already exist");
      return;
    }

    const { jsonResponse, httpStatusCode } = await captureOrder_Auc(orderID);

    console.info(jsonResponse);



    const ipAddress = IP.address();
    // Access the result of the transaction
    const transactionResult = jsonResponse.status;
    if (transactionResult === 'COMPLETED') {

      const createCarsOrder = await axios.post(`${process.env.BASE_URL_FOR_API}/orders/hidden_cars`, {
        cart,
        payer_name: jsonResponse?.payer.name.given_name + jsonResponse?.payer.name.surname,
        email: jsonResponse?.payer.name.email_address,
        payment_status: jsonResponse?.status,
        gross_amount: jsonResponse?.purchase_units[0].payments.captures[0].seller_receivable_breakdown.gross_amount.value,
        paypal_fee: jsonResponse?.purchase_units[0].payments.captures[0].seller_receivable_breakdown.paypal_fee.value,
        net_amount: jsonResponse?.purchase_units[0].payments.captures[0].seller_receivable_breakdown.net_amount.value,
        ip_address: ipAddress,

      })

      console.info(createCarsOrder.data)

      res.status(httpStatusCode).json(jsonResponse);

    } else {
      // If there was an error, send the error reason to the client
      res.status(httpStatusCode).json({ error: transactionResult });
    }
  } catch (error) {
    console.error("Failed to create order:", error);
    res.status(500).json({ error: "Failed to capture order." });
  }
})

//for checkedvin 
const generateAccessToken_Check = async () => {
  try {
    if (!PAYPAL_CLIENT_ID_CHECK || !PAYPAL_CLIENT_SECRET_CHECK) {
      throw new Error("MISSING_API_CREDENTIALS");
    }
    const auth = Buffer.from(
      PAYPAL_CLIENT_ID_CHECK + ":" + PAYPAL_CLIENT_SECRET_CHECK,
    ).toString("base64");
    const response = await fetch(`${base}/v1/oauth2/token`, {
      method: "POST",
      body: "grant_type=client_credentials",
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });

    const data = await response.json();
    return data.access_token;
  } catch (error) {
    console.error("Failed to generate Access Token:", error);
  }
};

const generateClientToken_Check = async () => {
  const accessToken = await generateAccessToken_Check();
  const url = `${base}/v1/identity/generate-token`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });
  return handleResponse(response);
};


const createOrder_Check = async (cart: string) => {
  // use the cart information passed from the front-end to calculate the purchase unit details
  console.log(
    "shopping cart information passed from the frontend createOrder() callback:",
    cart,
  );

  const accessToken = await generateAccessToken_Check();
  const url = `${base}/v2/checkout/orders`;
  const payload = {
    intent: "CAPTURE",
    purchase_units: [
      {
        amount: {
          currency_code: "USD",
          value: "53.50",
        },
      },
    ],
    application_context: {
      shipping_preference: "NO_SHIPPING", // Set shipping preference to NO_SHIPPING
      landing_page: "BILLING",

    },
  };

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      // Uncomment one of these to force an error for negative testing (in sandbox mode only). Documentation:
      // https://developer.paypal.com/tools/sandbox/negative-testing/request-headers/
      // "PayPal-Mock-Response": '{"mock_application_codes": "MISSING_REQUIRED_PARAMETER"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "PERMISSION_DENIED"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "INTERNAL_SERVER_ERROR"}'
    },
    method: "POST",
    body: JSON.stringify(payload),
  });

  return handleResponse(response);
};


const captureOrder_Check = async (orderID: string) => {
  try {
    const accessToken = await generateAccessToken_Check();
    const url = `${base}/v2/checkout/orders/${orderID}/capture`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        // Uncomment one of these to force an error for negative testing (in sandbox mode only). Documentation:
        // https://developer.paypal.com/tools/sandbox/negative-testing/request-headers/
        // "PayPal-Mock-Response": '{"mock_application_codes": "INSTRUMENT_DECLINED"}'
        // "PayPal-Mock-Response": '{"mock_application_codes": "TRANSACTION_REFUSED"}'
        // "PayPal-Mock-Response": '{"mock_application_codes": "INTERNAL_SERVER_ERROR"}'
      },
    });

    return handleResponse(response);

  } catch (error) {
    console.error("Failed to capture order:", error);
    throw error;
  }
};

paypalPaymentRouter.get("/", (_, res) => {
  res.sendFile(path.resolve("./client/dist/index.html"));
})

//paypal token for user
paypalPaymentRouter.post("/check/token", async (_, res) => {
  try {
    const { jsonResponse, httpStatusCode } = await generateClientToken_Check();
    res.status(httpStatusCode).json(jsonResponse);
  } catch (error) {
    console.error("Failed to generate client token:", error);
    res.status(500).send({ error: "Failed to generate client token." });
  }
});

//paypall api orders
paypalPaymentRouter.post("/check/orders", async (req, res) => {
  try {
    // use the cart information passed from the front-end to calculate the order amount detals
    const { cart } = req.body;

    const hidden_car = await Cars.findOne({ where: { id: cart[0].id } });
    if (!hidden_car) {
      res.status(401).json("Car with that ID  not found");
      return;
    }
    const existingOrder = await Orders.findOne({
      where: {
        hidden_car: { id: cart[0].id },
        hidden_from: getHiddenFrom(cart[0]?.hidden_from),
      },
    });

    if (existingOrder) {
      res.status(401).json("Order with " + cart[0]?.id + " already exist");
      return;
    }
    const { jsonResponse, httpStatusCode } = await createOrder_Check(cart);
    console.info(cart, jsonResponse)
    res.status(httpStatusCode).json(jsonResponse);

  } catch (error) {
    console.error("Failed to create order:", error);
    res.status(500).json({ error: "Failed to create order." });
  }
})

//paypal capture order 
paypalPaymentRouter.post("/check/orders/:orderID/capture", async (req, res) => {
  try {
    const { cart } = req.body;
    const { orderID } = req.params;

    const hidden_car = await Cars.findOne({ where: { id: cart[0].id } });
    if (!hidden_car) {
      res.status(401).json("Car with that ID  not found");
      return;
    }
    const existingOrder = await Orders.findOne({
      where: {
        hidden_car: { id: cart[0].id },
        hidden_from: getHiddenFrom(cart[0]?.hidden_from),
      },
    });

    if (existingOrder) {
      res.status(401).json("Order with " + cart[0].id + " already exist");
      return;
    }

    const { jsonResponse, httpStatusCode } = await captureOrder_Check(orderID);
    console.info(jsonResponse);

    const ipAddress = IP.address();
    // Access the result of the transaction
    const transactionResult = jsonResponse.status;
    if (transactionResult === 'COMPLETED') {

      const createCarsOrder = await axios.post(`${process.env.BASE_URL_FOR_API}/orders/hidden_cars`, {
        cart,
        payer_name: jsonResponse?.payer.name.given_name + " " + jsonResponse?.payer.name.surname,
        email: jsonResponse?.payer.name.email_address,
        payment_status: jsonResponse?.status,
        gross_amount: jsonResponse?.purchase_units[0].payments.captures[0].seller_receivable_breakdown.gross_amount.value,
        paypal_fee: jsonResponse?.purchase_units[0].payments.captures[0].seller_receivable_breakdown.paypal_fee.value,
        net_amount: jsonResponse?.purchase_units[0].payments.captures[0].seller_receivable_breakdown.net_amount.value,
        ip_adress: ipAddress,

      })

      console.info(createCarsOrder.data)
      res.status(httpStatusCode).json(jsonResponse);
    } else {
      // If there was an error, send the error reason to the client
      res.status(httpStatusCode).json({ error: transactionResult });
    }
  } catch (error) {
    console.error("Failed to create order:", error);
    res.status(500).json({ error: "Failed to capture order." });
  }
})




//for damagedcarvin
const generateAccessToken_Dcv = async () => {
  try {
    if (!PAYPAL_CLIENT_ID_DCV || !PAYPAL_CLIENT_SECRET_DCV) {
      throw new Error("MISSING_API_CREDENTIALS");
    }
    const auth = Buffer.from(
      PAYPAL_CLIENT_ID_DCV + ":" + PAYPAL_CLIENT_SECRET_DCV,
    ).toString("base64");
    const response = await fetch(`${base}/v1/oauth2/token`, {
      method: "POST",
      body: "grant_type=client_credentials",
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });

    const data = await response.json();
    return data.access_token;
  } catch (error) {
    console.error("Failed to generate Access Token:", error);
  }
};

const generateClientToken_Dcv = async () => {
  const accessToken = await generateAccessToken_Dcv();
  const url = `${base}/v1/identity/generate-token`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });
  return handleResponse(response);
};


const createOrder_Dcv = async (cart: string) => {
  // use the cart information passed from the front-end to calculate the purchase unit details
  console.log(
    "shopping cart information passed from the frontend createOrder() callback:",
    cart,
  );

  const accessToken = await generateAccessToken_Dcv();
  const url = `${base}/v2/checkout/orders`;
  const payload = {
    intent: "CAPTURE",
    purchase_units: [
      {
        amount: {
          currency_code: "USD",
          value: "53.50",
        },
      },
    ],
    application_context: {
      shipping_preference: "NO_SHIPPING", // Set shipping preference to NO_SHIPPING
      landing_page: "BILLING",

    },
  };

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      // Uncomment one of these to force an error for negative testing (in sandbox mode only). Documentation:
      // https://developer.paypal.com/tools/sandbox/negative-testing/request-headers/
      // "PayPal-Mock-Response": '{"mock_application_codes": "MISSING_REQUIRED_PARAMETER"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "PERMISSION_DENIED"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "INTERNAL_SERVER_ERROR"}'
    },
    method: "POST",
    body: JSON.stringify(payload),
  });

  return handleResponse(response);
};


const captureOrder_Dcv = async (orderID: string) => {
  try {
    const accessToken = await generateAccessToken_Dcv();
    const url = `${base}/v2/checkout/orders/${orderID}/capture`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        // Uncomment one of these to force an error for negative testing (in sandbox mode only). Documentation:
        // https://developer.paypal.com/tools/sandbox/negative-testing/request-headers/
        // "PayPal-Mock-Response": '{"mock_application_codes": "INSTRUMENT_DECLINED"}'
        // "PayPal-Mock-Response": '{"mock_application_codes": "TRANSACTION_REFUSED"}'
        // "PayPal-Mock-Response": '{"mock_application_codes": "INTERNAL_SERVER_ERROR"}'
      },
    });




    return handleResponse(response);

  } catch (error) {
    console.error("Failed to capture order:", error);
    throw error;
  }
};


//somthing html
paypalPaymentRouter.get("/", (_, res) => {
  res.sendFile(path.resolve("./client/dist/index.html"));
})

//paypal token for user
paypalPaymentRouter.post("/dcv/token", async (_, res) => {
  try {
    const { jsonResponse, httpStatusCode } = await generateClientToken_Dcv();
    res.status(httpStatusCode).json(jsonResponse);
  } catch (error) {
    console.error("Failed to generate client token:", error);
    res.status(500).send({ error: "Failed to generate client token." });
  }
});
//paypall api orders
paypalPaymentRouter.post("/dcv/orders", async (req, res) => {
  try {
    // use the cart information passed from the front-end to calculate the order amount detals
    const { cart } = req.body;

    const hidden_car = await Cars.findOne({ where: { id: cart[0].id } });
    if (!hidden_car) {
      res.status(401).json("Car with that ID  not found");
      return;
    }
    const existingOrder = await Orders.findOne({
      where: {
        hidden_car: { id: cart[0].id },
        hidden_from: getHiddenFrom(cart[0]?.hidden_from),
      },
    });

    if (existingOrder) 
    {
      res.status(401).json("Order with " + cart[0]?.id + " already exist");
      return;
    }

    const { jsonResponse, httpStatusCode } = await createOrder_Dcv(cart);
    console.info(cart, jsonResponse)


    res.status(httpStatusCode).json(jsonResponse);
  } catch (error) {
    console.error("Failed to create order:", error);
    res.status(500).json({ error: "Failed to create order." });
  }
})
//paypal capture order 
paypalPaymentRouter.post("/dcv/orders/:orderID/capture", async (req, res) => {
  try {
    const { cart } = req.body;
    const { orderID } = req.params;

    const hidden_car = await Cars.findOne({ where: { id: cart[0].id } });
    if (!hidden_car) {
      res.status(401).json("Car with that ID  not found");
      return;
    }
    const existingOrder = await Orders.findOne({
      where: {
        hidden_car: { id: cart[0].id },
        hidden_from: getHiddenFrom(cart[0]?.hidden_from),
      },
    });

    if (existingOrder) {
      res.status(401).json("Order with " + cart[0].id + " already exist");
      return;
    }

    const { jsonResponse, httpStatusCode } = await captureOrder_Dcv(orderID);

    console.info(jsonResponse);
    const ipAddress = IP.address();
    // Access the result of the transaction
    const transactionResult = jsonResponse.status;
    if (transactionResult === 'COMPLETED') {

      const createCarsOrder = await axios.post(`${process.env.BASE_URL_FOR_API}/orders/hidden_cars`, {
        cart,
        payer_name: jsonResponse?.payer.name.given_name + jsonResponse?.payer.name.surname,
        email: jsonResponse?.payer.name.email_address,
        payment_status: jsonResponse?.status,
        gross_amount: jsonResponse?.purchase_units[0]?.payments.captures[0]?.seller_receivable_breakdown?.gross_amount.value,
        paypal_fee: jsonResponse?.purchase_units[0]?.payments.captures[0]?.seller_receivable_breakdown?.paypal_fee.value,
        net_amount: jsonResponse?.purchase_units[0]?.payments.captures[0]?.seller_receivable_breakdown?.net_amount.value,
        ip_adress: ipAddress,

      })

      console.info(createCarsOrder.data)
      res.status(httpStatusCode).json(jsonResponse);

    } else {
      // If there was an error, send the error reason to the client
      res.status(httpStatusCode).json({ error: transactionResult });
    }
  } catch (error) {
    console.error("Failed to create order:", error);
    res.status(500).json({ error: "Failed to capture order." });
  }
})

//function handleresponse
async function handleResponse(response: Response) {
  try {
    const jsonResponse = await response.json();
    return {
      jsonResponse,
      httpStatusCode: response.status,
    };
  } catch (err) {
    const errorMessage = await response.text();
    throw new Error(errorMessage);
  }
}



export default paypalPaymentRouter