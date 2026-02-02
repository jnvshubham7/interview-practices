export declare class ConceptsController {
    showDecorators(user: any, clientIp: string, pagination: {
        page: number;
        limit: number;
        skip: number;
    }): {
        message: string;
        currentUser: any;
        clientIp: string;
        pagination: {
            page: number;
            limit: number;
            skip: number;
        };
    };
    protectedRoute(): {
        message: string;
        data: string;
    };
    adminOnlyRoute(): {
        message: string;
    };
    diExample(): {
        message: string;
        explanation: string;
    };
    middlewareInfo(): {
        message: string;
        explanation: string;
    };
    pipesExample(id: string): {
        message: string;
        receivedId: string;
        idType: "string" | "number" | "bigint" | "boolean" | "symbol" | "undefined" | "object" | "function";
        explanation: string;
    };
    interceptorsExample(): {
        message: string;
        explanation: string;
    };
    exceptionExample(code: string): {
        message: string;
        code: string;
    };
    queryExample(name?: string, age?: string, active?: string): {
        message: string;
        params: {
            name: string;
            age: string | number;
            active: boolean;
        };
        tips: string;
    };
    lifecycleDemo(body: any, user: any): {
        message: string;
        flow: string[];
        receivedData: any;
        user: any;
    };
}
