function PositiveNumber(
  target: any,
  methodName: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    args.forEach((arg, index) => {
      if (typeof arg === "number" && arg < 0) {
        console.log(
          `Parameter at index ${index} was negative, defaulting to 0.`
        );
        args[index] = 0;
      }
    });

    return originalMethod.apply(this, args);
  };

  return descriptor;
}

class ShoppingCart {
  @PositiveNumber
  addItem(quantity: number) {
    console.log(`Item added with quantity: ${quantity}`);
  }
}

const cart = new ShoppingCart();
cart.addItem(5);
cart.addItem(-3);
