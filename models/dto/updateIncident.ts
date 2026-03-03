import type { status } from "../incident.js";

export interface UpdateIncidentDTO {
    title?: string;
    description?: string;
    status?: status;
}