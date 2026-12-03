export {};

enum orderStatus{
    Pending="pending",
    Processing="processing",
    Shipped="shipped",
    Delivered="delivered",
    Cancelled="cancelled"
}

interface Order{
    readonly id:string;
    amount:number;
    status:orderStatus
}

const statusTransition: Record<orderStatus,orderStatus[]>={
    [orderStatus.Pending]:[
        orderStatus.Processing,
        orderStatus.Cancelled
    ],

    [orderStatus.Processing]:[
        orderStatus.Shipped,
        orderStatus.Cancelled
    ],

    [orderStatus.Shipped]:[
        orderStatus.Delivered
    ],

    [orderStatus.Delivered]:[],

    [orderStatus.Cancelled]:[]
}

function updatedOrderStatus(
    order:Order,
    newStatus:orderStatus
):boolean{
    const allowedStatus = statusTransition[order.status];

    if(!allowedStatus.includes(newStatus)){
        return false;
    }
    order.status = newStatus;

    return true;
}

enum PaymentStatus{
    Pending="pending",
    Success = "success",
    Failed="failed"
}

function isPaymentSuccessful(status:PaymentStatus):boolean{
    return status===PaymentStatus.Success
}

const order: Order = {
    id: "ORD101",
    amount: 5000,
    status: orderStatus.Pending
};

console.log(updatedOrderStatus(order, orderStatus.Delivered));

console.log(updatedOrderStatus(order, orderStatus.Processing));

console.log(updatedOrderStatus(order, orderStatus.Shipped));

console.log(order.status);

console.log(isPaymentSuccessful(PaymentStatus.Success));
console.log(isPaymentSuccessful(PaymentStatus.Pending));
console.log(isPaymentSuccessful(PaymentStatus.Failed));