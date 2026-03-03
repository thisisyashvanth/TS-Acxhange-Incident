import type { status } from "../incident.js";

export interface CreateIncidentDTO {
    title: string;
    description?: string | undefined;
    status: status;
}