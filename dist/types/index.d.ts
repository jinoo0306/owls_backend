export interface Customer {
    id: string;
    name: string;
    phone: string;
    companyName: string;
    representativeName: string;
    representativePhone: string;
    vehicleNumber: string;
    customerType: "delivery_agency" | "rider" | "other";
    currentRental?: {
        bikeModel: string;
        startDate: string;
        isActive: boolean;
        serviceType: "lease" | "rental";
        productType: "takeover" | "return";
    };
    stats: {
        operatingVehicles?: number;
        usageDays?: number;
        depositAmount: number;
    };
    vehicleList?: Vehicle[];
}
export interface Vehicle {
    id: string;
    vehicleNumber: string;
    model: string;
    status: "active" | "maintenance" | "inactive";
    rider: string;
    startDate: string;
}
export interface AIConversation {
    id: string;
    customerId: string;
    status: "ai_completed" | "agent_in_progress" | "agent_completed";
    startTime: string;
    endTime?: string;
    messages: Message[];
    analysis: {
        summary: string;
        requestType: string;
        inquiryDetails: string;
        recommendedAction: string;
    };
    requestText?: string;
    inquiryDetail?: string;
    recommendedSolution?: string;
}
export interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: string;
    metadata?: {
        intent: string;
        confidence: number;
    };
}
export interface Agent {
    id: string;
    name: string;
    status: "available" | "busy" | "offline";
    specialization?: string[];
}
//# sourceMappingURL=index.d.ts.map