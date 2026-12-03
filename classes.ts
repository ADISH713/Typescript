export {};

abstract class BaseProduct {
    constructor(
        public readonly id:string,
        public name: string,
        protected price: number
    ) {}

    abstract getDetails(): string;

    getPrice(): number{
        return this.price;
    }
}

class InventoryProduct extends BaseProduct {
    constructor(
        id:string,
        name:string,
        price:number,
        private stock:number
    ){
        super(id,name,price);
    }
    getDetails(): string {
        return `${this.name} - ${this.price}`
    }
    getStock():number{
        return this.stock;
    }

    sell(quantity: number):boolean{
        if(quantity <=0 || quantity > this.stock){
            return false
        }
        this.stock -= quantity;
        return true;
    }

    restock(quantity:number):boolean{
        if(quantity<=0){
            return false
        }
        this.stock += quantity;
        return true
    }
}

const product = new InventoryProduct(
    "p101",
    "RC Car",
    5000,
    10
);

console.log(product.getDetails());
console.log("Initial stock:",product.getStock())


console.log("Sale successful:", product.sell(3));

console.log("Remaining stock:", product.getStock());

console.log("Sale successful:", product.sell(20));