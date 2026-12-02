export {};

interface Product {
    id:string;
    name:string;
    price:number;
}

interface ApiResponse <T>{
    success: boolean;
    message:string;
    data:T;
}

function createResponse<T>(
    data:T,
    message:string
):ApiResponse<T>{
    return{
        success:true,
        message,
        data
    };
}

function findById <T extends {id: string}>(
    items: T[],
    id:string
):T|undefined{
    return items.find(items=>items.id===id);
}

const products : Product[] = [
    { id: "P101", name: "RC Car", price: 5000 },
    { id: "P102", name: "RC Truck", price: 8000 }
]
const product = findById(products,"P101");

const response = createResponse(
    product,
    "Product search completed"
);

console.log(response)