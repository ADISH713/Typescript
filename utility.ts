export {};

interface Product {
    readonly id: string;
    name:string;
    price:number;
    stock:number;
}

type CreateProduct = Omit<Product,"id">;

type UpdateProduct = Partial<CreateProduct>;

type ProductPreview = Pick<Product,"name"|"price">;

interface ApiResponse<T> {
    success : boolean;
    data : T;
}

const products: Product[] = [];

function createProduct(data:CreateProduct):ApiResponse<Product>{
    const product:Product = {
        ...data,
        id:crypto.randomUUID()
    };
    products.push(product);


return{
    success:true,
    data:product
};
}

function updateProduct(id:string,updates:UpdateProduct):ApiResponse<Product | null>{
    const product = products.find(p=>p.id === id);

    if(!product){
        return {
            success:false,
            data:null
        };
    }

    Object.assign(product,updates)
    return{
        success:true,
        data:product
    }
};

function getProducts(): ApiResponse<ProductPreview[]>{
    const data = products.map(products=>({
        name:products.name,
        price:products.price
    }));
    return{
        success:true,
        data
    };
}

function deletedProduct(id:string):ApiResponse<boolean>{
    const product = products.findIndex(products=>products.id===id)
    if(product===-1){
        return{
            success:false,
            data:false
        }
    }
        products.splice(product,1)

    return{
        success:true,
        data:true
    }
}
const created = createProduct({
    name:"RC Car",
    price: 5000,
    stock:10
});
console.log("Created:",created)

const updated = updateProduct(created.data.id,{
    price:4500
});

console.log("Updated:",updated);

console.log("Products:",getProducts());

console.log(deletedProduct(created.data.id));

console.log(getProducts());