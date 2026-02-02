import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): string;
    health(): {
        status: string;
        timestamp: string;
        uptime: number;
    };
    redirectToDocs(): void;
    apiInfo(): {
        name: string;
        version: string;
        description: string;
        endpoints: {
            users: string;
            posts: string;
            concepts: string;
            health: string;
        };
        features: string[];
    };
}
