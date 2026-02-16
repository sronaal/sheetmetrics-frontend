export interface DetectedSheet {
    name: string;
    rows: number;
    columns: number;
}

export interface UploadResponse {
    message: string;
    filePath: string;
    originalName: string;
    sheets: DetectedSheet[];
}
