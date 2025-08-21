import React, { useState } from "react";
import * as PAYPAL from "@paypal/react-paypal-js";

const PaymentForm: React.FC<{ setPaypal: React.Dispatch<boolean>  , carId:string}> = ({ setPaypal ,carId}) => {
  const [message, setMessage] = useState<string>("");
  const [input, setInput] = useState<{ payer_name: string; email: string }>({ payer_name: "", email: "" });
  const [loadingPaypal, setLoadingPaypal] = useState<boolean>(false);
   console.log(carId);
  async function createOrderCallback(): Promise<string> {
    console.log(carId);
    try {
      const response = await fetch(`/api/public/order/orderpaypal`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cart: [
            {
              id: carId,
              quantity: "1",
            },
          ],
        }),
      });
      const orderData = await response.json();

      if (orderData.id) {
        return orderData.id;
      } else {
        const errorDetail = orderData?.details?.[0];
        const errorMessage = errorDetail
          ? `${errorDetail.issue} ${errorDetail.description} (${orderData.debug_id})`
          : JSON.stringify(orderData);

        throw new Error(errorMessage);
      }
    } catch (error) {
      return `Could not initiate PayPal Checkout...${error}`;
    }
  }

  async function onApproveCallback(input?: { payer_name?: string; email?: string },  data?: any, actions?: any): Promise<string> {
    console.log(carId)
    try {
        const response = await fetch(`/api/public/order/capture/${data.orderID}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            cart: [
              {
                id: carId,
                email: input?.email,
                payer_name: input?.payer_name,
                quantity: "1",
              },
            ],
          }),
        });
  
        const orderData = await response.json();
  
        const transaction =
          orderData?.purchase_units?.[0]?.payments?.captures?.[0] ||
          orderData?.purchase_units?.[0]?.payments?.authorizations?.[0];
        const errorDetail = orderData?.details?.[0];
  
        // this actions.restart() behavior only applies to the Buttons component
        if (errorDetail?.issue === "INSTRUMENT_DECLINED" && !data.card && actions) {
          // (1) Recoverable INSTRUMENT_DECLINED -> call actions.restart()
          // recoverable state, per https://developer.paypal.com/docs/checkout/standard/customize/handle-funding-failures/
          return actions.restart();
        } else if (
          errorDetail ||
          !transaction ||
          transaction.status === "DECLINED"
        ) {
          // (2) Other non-recoverable errors -> Show a failure message
          let errorMessage;
          if (transaction) {
            errorMessage = `Transaction ${transaction.status}: ${transaction.id}`;
          } else if (errorDetail) {
            errorMessage = `${errorDetail.description} (${orderData.debug_id})`;
          } else {
            errorMessage = JSON.stringify(orderData);
          }
  
          throw new Error(errorMessage);
        } else {
          // (3) Successful transaction -> Show confirmation or thank you message
          // Or go to another URL:  actions.redirect('thank_you.html');
  
          return `Transaction ${transaction.status}: ${transaction.id}.`;
        }
      } catch (error) {
        return `Sorry, your transaction could not be processed...${error}`
      }
  }

  const SubmitPayment= () => {
    // Your implementation...
     
    const { cardFields  } = PAYPAL.usePayPalHostedFields();
    const cardHolderName = React.useRef<HTMLInputElement | null>(null);


    const submitHandler = () => {
      setLoadingPaypal(true);
      if (typeof cardFields?.submit !== "function") return; // validate that \`submit()\` exists before using it
      //if (errorMsg) showErrorMsg(false);

      cardFields?.submit({
          // The full name as shown in the card and billing addresss
          // These fields are optional for Sandbox but mandatory for production integration
          cardholderName: cardHolderName?.current?.value,

        })
        .then(async (data) => {
          setLoadingPaypal(false)
          setMessage(await onApproveCallback(input, data))
        })
        .catch((orderData) => {

          setLoadingPaypal(false);
          setMessage(
            `Sorry, your transaction could not be processed...${JSON.stringify(
              orderData,
            )}`,
          );
        });
    };

    return (
      <button onClick={submitHandler} className="bg-blue-500 w-full  hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Pay
      </button>
    );

  };

  const Message: React.FC<{ content: string }> = ({ content }) => {
    return <div className=" overflow-y-auto overflow-x-hidden h-[5%] scroll">{content}</div>;
  };

  const customErrorHandler = (error: any): void => {
    if (error && error.message === 'ppxo_inline_guest_unhandled_error') {
      console.error('Caught ppxo_inline_guest_unhandled_error:', error);
    } else {
      console.error(error);
    }
  };

  console.error = customErrorHandler;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };


  return (
    <div className="h-[40vh] md:h-[60vh] w-[200px] md:w-auto overflow-scroll  top-0 ">
      <span className="float-right" onClick={() => setPaypal}>
      X
      </span>
      <PAYPAL.PayPalButtons
        style={{
          shape: "rect",
          layout: "vertical",
        }}
        
        createOrder={() => createOrderCallback()}
        onApprove={async (data: any) => setMessage(await onApproveCallback(input, data))}
      />
      <PAYPAL.PayPalHostedFieldsProvider createOrder={() => createOrderCallback()}>
        <div style={{ marginTop: "4px", marginBottom: "4px" }}>
          <PAYPAL.PayPalHostedField
            id="card-number"
            hostedFieldType="number"
            options={{
              selector: "#card-number",
              placeholder: "Card Number",
            }}
          />
          <div>
            <PAYPAL.PayPalHostedField
              id="expiration-date"
              hostedFieldType="expirationDate"
              options={{
                selector: "#expiration-date",
                placeholder: "Expiration Date",
              }}
            />
            <PAYPAL.PayPalHostedField
              id="cvv"
              hostedFieldType="cvv"
              options={{
                selector: "#cvv",
                placeholder: "CVV",
              }}
            />
          </div>
          <SubmitPayment />
        </div>
      </PAYPAL.PayPalHostedFieldsProvider>
      {loadingPaypal && <div>Loading...</div>}
      <Message content={message} />
    </div>
  );
};

export default PaymentForm;
