"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const database_1 = require("../config/database");
// 사용자 모델
class UserModel {
    // 모든 사용자 조회
    static async getAllUsers() {
        const query = `
      SELECT 
        id,
        name,
        phone,
        company,
        role,
        vehicle_number,
        deposit,
        operation_count,
        paid_amount,
        unpaid_amount,
        created_at,
        rental_model,
        rental_type,
        rental_start_date,
        penalty_fee
      FROM users 
      ORDER BY created_at DESC
    `;
        const rows = await (0, database_1.executeQuery)(query);
        return rows.map((row) => ({
            id: row.id.toString(),
            name: row.name,
            phone: row.phone,
            companyName: row.company || "",
            representativeName: row.name,
            representativePhone: row.phone,
            vehicleNumber: row.vehicle_number || "",
            customerType: this.mapRoleToCustomerType(row.role),
            currentRental: row.rental_model
                ? {
                    bikeModel: row.rental_model,
                    startDate: row.rental_start_date || "",
                    isActive: true,
                    serviceType: row.rental_type === "lease" ? "lease" : "rental",
                    productType: "takeover",
                }
                : undefined,
            stats: {
                operatingVehicles: row.operation_count || 0,
                depositAmount: parseFloat(row.deposit || "0"),
            },
        }));
    }
    // ID로 사용자 조회
    static async getUserById(id) {
        const query = `
      SELECT 
        id,
        name,
        phone,
        company,
        role,
        vehicle_number,
        deposit,
        operation_count,
        paid_amount,
        unpaid_amount,
        created_at,
        rental_model,
        rental_type,
        rental_start_date,
        penalty_fee
      FROM users 
      WHERE id = ?
    `;
        const rows = await (0, database_1.executeQuery)(query, [id]);
        if (rows.length === 0)
            return null;
        const row = rows[0];
        return {
            id: row.id.toString(),
            name: row.name,
            phone: row.phone,
            companyName: row.company || "",
            representativeName: row.name,
            representativePhone: row.phone,
            vehicleNumber: row.vehicle_number || "",
            customerType: this.mapRoleToCustomerType(row.role),
            currentRental: row.rental_model
                ? {
                    bikeModel: row.rental_model,
                    startDate: row.rental_start_date || "",
                    isActive: true,
                    serviceType: row.rental_type === "lease" ? "lease" : "rental",
                    productType: "takeover",
                }
                : undefined,
            stats: {
                operatingVehicles: row.operation_count || 0,
                depositAmount: parseFloat(row.deposit || "0"),
            },
        };
    }
    // 역할을 고객 타입으로 매핑
    static mapRoleToCustomerType(role) {
        switch (role?.toLowerCase()) {
            case "delivery":
            case "agency":
                return "delivery_agency";
            case "rider":
                return "rider";
            default:
                return "other";
        }
    }
}
exports.UserModel = UserModel;
//# sourceMappingURL=UserModel.js.map