function ReadOnly(target: any, propertyKey: string) {
  Object.defineProperty(target, propertyKey, {
    writable: false,
  });
}

class Car {
  @ReadOnly
  model: string;

  constructor(model: string) {
    this.model = model;
  }
}

const c = new Car("Tesla");
c.model = "BMW";
