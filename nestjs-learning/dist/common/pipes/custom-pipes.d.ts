import { PipeTransform, ArgumentMetadata } from '@nestjs/common';
export declare class ParseIntPipe implements PipeTransform<string, number> {
    transform(value: string, metadata: ArgumentMetadata): number;
}
export declare class StringValidationPipe implements PipeTransform<string, string> {
    private readonly minLength;
    constructor(minLength?: number);
    transform(value: string, metadata: ArgumentMetadata): string;
}
export declare class EmailValidationPipe implements PipeTransform<string, string> {
    private readonly emailRegex;
    transform(value: string, metadata: ArgumentMetadata): string;
}
export declare class UuidValidationPipe implements PipeTransform<string, string> {
    private readonly uuidRegex;
    transform(value: string, metadata: ArgumentMetadata): string;
}
