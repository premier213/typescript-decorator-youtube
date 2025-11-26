function trimAccessor(value: any, context: ClassAccessorDecoratorContext) {
  return {
    get() {
      return this._usernameBacking;
    },
    set(v: string) {
      this._usernameBacking = v.trim();
    },
  };
}

class User {
  _usernameBacking: string = "";

  @trimAccessor
  accessor username: string = "";
}

const u = new User();
u.username = "   meysam   ";
console.log(u.username);
