function CheckRole(roleRequired: string) {
  return function (
    target: any,
    methodName: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      const userRole = (this as any).userRole;

      if (userRole !== roleRequired) {
        console.log(
          `Access denied: ${methodName} requires role "${roleRequired}".`
        );
        return;
      }

      console.log(
        `Access granted: Running ${methodName} for role "${userRole}".`
      );
      return originalMethod.apply(this, args);
    };

    return descriptor;
  };
}

class AdminPanel {
  userRole: string;

  constructor(role: string) {
    this.userRole = role;
  }

  @CheckRole("admin")
  deleteUser(userId: number) {
    console.log(`User ${userId} deleted.`);
  }
}

const admin = new AdminPanel("admin");
admin.deleteUser(123);

const guest = new AdminPanel("guest");
guest.deleteUser(456);
