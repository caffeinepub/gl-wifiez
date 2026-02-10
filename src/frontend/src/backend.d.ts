import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface WiFiReading {
    networks: Array<Network>;
    timestamp: bigint;
}
export interface Network {
    signalStrength: number;
    ssid: string;
    security: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addReading(reading: WiFiReading): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearReadings(): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getReadings(): Promise<Array<WiFiReading>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
