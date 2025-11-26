var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function PositiveNumber(target, methodName, descriptor) {
    var originalMethod = descriptor.value;
    descriptor.value = function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        args.forEach(function (arg, index) {
            if (typeof arg === "number" && arg < 0) {
                console.log("Parameter at index ".concat(index, " was negative, defaulting to 0."));
                args[index] = 0;
            }
        });
        return originalMethod.apply(this, args);
    };
    return descriptor;
}
var ShoppingCart = /** @class */ (function () {
    function ShoppingCart() {
    }
    ShoppingCart.prototype.addItem = function (quantity) {
        console.log("Item added with quantity: ".concat(quantity));
    };
    __decorate([
        PositiveNumber
    ], ShoppingCart.prototype, "addItem", null);
    return ShoppingCart;
}());
var cart = new ShoppingCart();
cart.addItem(5);
cart.addItem(-3);
