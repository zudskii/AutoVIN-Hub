import { useMyContext } from "@/context/useMyContext";
import {
  PayPalButtons,
  PayPalHostedField,
  PayPalHostedFieldsProvider,
  usePayPalHostedFields,
} from "@paypal/react-paypal-js";
import { useRef, useState } from "react";
import { IoIosClose } from "react-icons/io";


const PaymentForm = ({setPaypal}: {setPaypal:any}) => {
 const [message, setMessage] = useState("");
 const { carId } = useMyContext();
 const [input ,setInput] = useState({payer_name:"",email:""});
 const [loadingPaypal, setLoadingPaypal] = useState(false);

 async function createOrderCallback(carId:string) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/checkout/check/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // use the "body" param to optionally pass additional order information
      // like product ids and quantities
      body: JSON.stringify({
        cart: [
          {
            id: carId, 
            hidden_from: "Checkedvin",  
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

async function onApproveCallback(input?:any,carId?:string,data?:any, actions?:any) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/checkout/check/orders/${data.orderID}/capture`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        cart: [
          {
            id: carId,
            email: input?.email,
            payer_name:input?.payer_name,
            hidden_from: "Checkedvin",
            quantity: "1",
          },
        ],
      }),
    });

    const orderData = await response.json();
    // Three cases to handle:
    //   (1) Recoverable INSTRUMENT_DECLINED -> call actions.restart()
    //   (2) Other non-recoverable errors -> Show a failure message
    //   (3) Successful transaction -> Show confirmation or thank you message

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
      console.log(
        "Capture result",
        orderData,
        JSON.stringify(orderData, null, 2),
      );
      return `Transaction ${transaction.status}: ${transaction.id}.`;
    }
  } catch (error) {
    return `Sorry, your transaction could not be processed...${error}`
  }
}

const SubmitPayment = ({input, carId,onHandleMessage ,setLoadingPaypal} : {input:any,carId:any,onHandleMessage:any,setLoadingPaypal:any}) => {
  // Here declare the variable containing the hostedField instance

  const { cardFields } = usePayPalHostedFields();
  const cardHolderName = useRef<null | any>(null);


  const submitHandler = () => {
    setLoadingPaypal(true);
    if (typeof cardFields?.submit !== "function") return; // validate that \`submit()\` exists before using it
    //if (errorMsg) showErrorMsg(false);
  
    cardFields
      .submit({
        // The full name as shown in the card and billing addresss
        // These fields are optional for Sandbox but mandatory for production integration
        cardholderName: cardHolderName?.current?.value,
        
      })
      .then(async (data) => { 
         setLoadingPaypal(false) 
         onHandleMessage(await onApproveCallback(input,carId,data))
        })
      .catch((orderData) => {
      
        setLoadingPaypal(false);
        onHandleMessage(
          `Sorry, your transaction could not be processed...${JSON.stringify(
            orderData,
          )}`,
        );
      });
  };

  return (
    <button onClick={submitHandler} className="bg-blue-500 w-full  hover:bg-blue-700 text-white font-bold py-2 px-4 ">
      Pay
    </button>
  );
};

const Message = ({ content }: { content: string }) => {
  return <div className=" overflow-y-auto overflow-x-hidden h-[5%] scroll">{content}</div>;
};

 const customErrorHandler = (error:any) => {
  if (error && error.message === 'ppxo_inline_guest_unhandled_error') {
    // Handle this specific error
    console.error('Caught ppxo_inline_guest_unhandled_error:', error);
  } else {
    // For other errors, log them normally
    console.error(error);
  }
};

// Override the global console.error with the custom error handler
console.error = customErrorHandler;

// const handleInputChange =(e) =>{
//        const {name,value} = e.target;

//        setInput((prev) => ({...prev, [name]: value}))
// }

 const handleClosePaypalModal  = ( ) => {
        setPaypal(false);
 }

  return (
    <div className="payform">  
     <button className="float-right" onClick={handleClosePaypalModal}><IoIosClose size={40}/></button>
      <PayPalButtons
        style={{
          shape: "rect",
          layout: "vertical",
        }}
        createOrder={() => createOrderCallback(carId)}
        onApprove={async (data) => setMessage(await onApproveCallback(input,carId,data))}
      />
      <PayPalHostedFieldsProvider createOrder={() => createOrderCallback(carId)}>
 
   
        <div style={{ marginTop: "4px", marginBottom: "4px" }}>
          <PayPalHostedField
            id="card-number"
            hostedFieldType="number"
            options={{
              selector: "#card-number",
              placeholder: "Card Number",
            }}
            className="payinput"
          />
          <div className="paypal-container">
            <PayPalHostedField
              id="expiration-date"
              hostedFieldType="expirationDate"
              options={{
                selector: "#expiration-date",
                placeholder: "Expiration Date",
              }}
              className="payinput"
            />
            <PayPalHostedField
              id="cvv"
              hostedFieldType="cvv"
              options={{
                selector: "#cvv",
                placeholder: "CVV",
              }}
              className="payinput"
            />
          </div>
        
          <SubmitPayment input={input} carId={carId} onHandleMessage={setMessage} setLoadingPaypal={setLoadingPaypal} />
        </div>
      </PayPalHostedFieldsProvider>
      {loadingPaypal  && <div>Loading...</div>}
      <Message content={message} />
    </div>
  );
};
export default PaymentForm