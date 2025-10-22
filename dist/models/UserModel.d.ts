import { Customer } from "../types";
export declare class UserModel {
    static getAllUsers(): Promise<Customer[]>;
    static getUserById(id: string): Promise<Customer | null>;
    private static mapRoleToCustomerType;
}
//# sourceMappingURL=UserModel.d.ts.map