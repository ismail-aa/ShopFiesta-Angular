"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
var Product = /** @class */ (function () {
    function Product(productID, productTitle, prouctPrice, productCategory, productQuantity, imageUrl) {
        this._productID = productID;
        this._productTitle = productTitle;
        this._prouctPrice = prouctPrice;
        this._productCategory = productCategory;
        this._productQuantity = productQuantity;
        this.imageUrl = imageUrl;
    }
    Object.defineProperty(Product.prototype, "productID", {
        get: function () {
            return this._productID;
        },
        set: function (value) {
            this._productID = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Product.prototype, "productTitle", {
        get: function () {
            return this._productTitle;
        },
        set: function (value) {
            this._productTitle = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Product.prototype, "prouctPrice", {
        get: function () {
            return this._prouctPrice;
        },
        set: function (value) {
            this._prouctPrice = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Product.prototype, "productCategory", {
        get: function () {
            return this._productCategory;
        },
        set: function (value) {
            this._productCategory = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Product.prototype, "productQuantity", {
        get: function () {
            return this._productQuantity;
        },
        set: function (value) {
            this._productQuantity = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Product.prototype, "image", {
        get: function () {
            return this.imageUrl;
        },
        set: function (value) {
            this.imageUrl = value;
        },
        enumerable: false,
        configurable: true
    });
    Product.prototype.printProduct = function () {
        return "Title: " + this.productTitle + ", Price: " + this.prouctPrice + ", Category: " + this.productCategory + ", Quantity: " + this.productQuantity;
    };
    return Product;
}());
exports.Product = Product;
//let product = new Product("REFAZER")
//product.productTitle = "Tablette SAM 12 Pouce"
//product.prouctPrice = "2334 DH"
//console.log(product.printProduct())
