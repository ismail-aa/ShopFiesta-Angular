export class Product {

    //added the product id,the category and the quantity + the new constructor
    //modifying product id to match the one from the api server
    private _productID!: String;
    public get productID(): String {
        return this._productID;
    }
    public set productID(value: String) {
        this._productID = value;
    }

    private _productTitle!: String;
    public get productTitle(): String {
        return this._productTitle;
    }
    public set productTitle(value: String) {
        this._productTitle = value;
    }
    private _prouctPrice!: String;
    public get prouctPrice(): String {
        return this._prouctPrice;
    }
    public set prouctPrice(value: String) {
        this._prouctPrice = value;
    }

    private _productCategory!: String;
    public get productCategory(): String {
        return this._productCategory;
    }
    public set productCategory(value: String) {
        this._productCategory = value;
    }

    private _productQuantity!: number;
    public get productQuantity(): number {
        return this._productQuantity;
    }
    public set productQuantity(value: number) {
        this._productQuantity = value;
    }

    private imageUrl!: String;
    public get image(): String {
        return this.imageUrl;
    }
    public set image(value: String) {
        this.imageUrl = value;
    }

    printProduct(): String {
        return "Title: " + this.productTitle + ", Price: " + this.prouctPrice + ", Category: " + this.productCategory + ", Quantity: " + this.productQuantity;
    }

    constructor(productID: String, productTitle: String, prouctPrice: String, productCategory: String, productQuantity: number, imageUrl: String) {
        this._productID = productID;
        this._productTitle = productTitle;
        this._prouctPrice = prouctPrice;
        this._productCategory = productCategory;
        this._productQuantity = productQuantity;
        this.imageUrl = imageUrl;
    }
    // constructor(productID: number, productTitle: String, prouctPrice: String, productCategory: String) {

    
}

//let product = new Product("REFAZER")
//product.productTitle = "Tablette SAM 12 Pouce"
//product.prouctPrice = "2334 DH"


//console.log(product.printProduct())