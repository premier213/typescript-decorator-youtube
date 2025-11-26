var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function CheckRole(roleRequired) {
    return function (target, methodName, descriptor) {
        var originalMethod = descriptor.value;
        descriptor.value = function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            var userRole = this.userRole;
            if (userRole !== roleRequired) {
                console.log("Access denied: ".concat(methodName, " requires role \"").concat(roleRequired, "\"."));
                return;
            }
            console.log("Access granted: Running ".concat(methodName, " for role \"").concat(userRole, "\"."));
            return originalMethod.apply(this, args);
        };
        return descriptor;
    };
}
var AdminPanel = /** @class */ (function () {
    function AdminPanel(role) {
        this.userRole = role;
    }
    AdminPanel.prototype.deleteUser = function (userId) {
        console.log("User ".concat(userId, " deleted."));
    };
    __decorate([
        CheckRole("admin")
    ], AdminPanel.prototype, "deleteUser", null);
    return AdminPanel;
}());
var admin = new AdminPanel("admin");
admin.deleteUser(123);
var guest = new AdminPanel("guest");
guest.deleteUser(456);
