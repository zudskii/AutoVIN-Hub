import { PaymentMethod, PaymentStatus } from "@/db/entity/Order";

export function getPaymentMethodStatus(paymentStatus: string): PaymentStatus |undefined{
    if (paymentStatus === 'success' || paymentStatus === "COMPLETED") {
        return PaymentStatus.SUCCESS;
    }
    if (paymentStatus === 'failed' || paymentStatus === "DECLINED" || paymentStatus === "INVALID") {
        return PaymentStatus.FAILED;
    }
    if (paymentStatus === 'pending') {
        return PaymentStatus.PENDING
    }
 
    return;

}



export function getPaymentMethod(paymentStatus: string): PaymentMethod|undefined{
    if (paymentStatus === 'PAYPAL') {
        return PaymentMethod.PAYPAL;
    }
    if (paymentStatus === 'MASTERCARD') {
        return PaymentMethod.MASTERCARD
    }
    if (paymentStatus === 'VISA') {
        return PaymentMethod.VISA
    }
    if (paymentStatus === 'AMEX') {
        return PaymentMethod.AMEX
    }
    if (paymentStatus === 'DISCOVER') {
        return PaymentMethod.DISCOVER
    }
    if (paymentStatus !== ('VISA' ||  "PAYPAL"  || "MASTERCARD" || "AMEX" ||"DISCOVER")){
        return PaymentMethod.OTHER
    }
    return;
}

