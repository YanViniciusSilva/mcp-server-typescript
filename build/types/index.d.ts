export interface ServerConfig {
    name: string;
    version: string;
}
export interface ExampleResource {
    id: string;
    name: string;
    description: string;
    content: string;
}
export interface CalculatorToolArgs {
    operation: "add" | "subtract" | "multiply" | "divide";
    a: number;
    b: number;
}
export interface WeatherToolArgs {
    location: string;
    units?: "celsius" | "fahrenheit";
}
export interface ExamplePrompt {
    name: string;
    description: string;
    arguments?: Array<{
        name: string;
        description: string;
        required?: boolean;
    }>;
}
//# sourceMappingURL=index.d.ts.map