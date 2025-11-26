function Version(ver: string) {
  return function BaseDetails<T extends { new (...args: any[]): {} }>(
    constructor: T
  ) {
    console.log("[class.ts:5]", ver);
    return class extends constructor {
      id = Math.random();
    };
  };
}

interface Lang {
  id: string;
}

@Version("1.4.0")
class Lang {
  constructor(public name: string) {}
}

let english = new Lang("english");
console.log("id:" + english.id);
console.log("name:" + english.name);
