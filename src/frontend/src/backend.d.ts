import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface ResourceLinks {
    cheqroomUrl: string;
    microsoftFormsUrl: string;
}
export type Timestamp = bigint;
export interface GuideMetadata {
    id: GuideId;
    title: string;
    description?: string;
    filename: string;
    uploadDate: Timestamp;
    fileKey: ExternalBlob;
}
export interface FilmChartEntry {
    id: bigint;
    washNotes: string;
    finalWashNotes: string;
    ecoProDevTime: string;
    fixerTime: number;
    finalWashTime: bigint;
    hypoclearAgitationNote: string;
    photoFloAgitationNote: string;
    preSoakTime: bigint;
    washTime: bigint;
    dryNotes: string;
    d76OneToOneTime: string;
    photoFloTime: number;
    d76StockTime: string;
    dryTime: bigint;
    fixerAgitationNote: string;
    hypoclearTime: number;
    filmBrand: string;
    preSoakNotes: string;
}
export type GuideId = bigint;
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addFilmChartEntry(entry: FilmChartEntry): Promise<bigint>;
    addGuide(title: string, description: string | null, fileKey: ExternalBlob, filename: string): Promise<GuideId>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteFilmChartEntry(id: bigint): Promise<boolean>;
    deleteGuide(id: GuideId): Promise<boolean>;
    getCallerUserRole(): Promise<UserRole>;
    getGuide(id: GuideId): Promise<GuideMetadata | null>;
    getResourceLinks(): Promise<ResourceLinks>;
    isCallerAdmin(): Promise<boolean>;
    listFilmChartEntries(): Promise<Array<FilmChartEntry>>;
    listGuides(): Promise<Array<GuideMetadata>>;
    setCheqroomUrl(url: string): Promise<void>;
    setMicrosoftFormsUrl(url: string): Promise<void>;
    updateFilmChartEntry(id: bigint, entry: FilmChartEntry): Promise<boolean>;
}
