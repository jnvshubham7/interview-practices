export declare const CurrentUser: (...dataOrPipes: unknown[]) => ParameterDecorator;
export declare const Ip: (...dataOrPipes: unknown[]) => ParameterDecorator;
export declare const Paginate: (...dataOrPipes: unknown[]) => ParameterDecorator;
export declare const Public: () => import("@nestjs/common").CustomDecorator<string>;
export declare const Throttle: (limit: number, windowMs: number) => import("@nestjs/common").CustomDecorator<string>;
