export enum status {
    OPEN = "OPEN",
    CLOSED = "CLOSED",
    IN_PROGRESS = "IN_PROGRESS"
}

export interface Incident {
    id: string,
    title: string;
    description?: string | undefined;
    status: status;
    createdAt: string;
    closedAt?: string | undefined;
}