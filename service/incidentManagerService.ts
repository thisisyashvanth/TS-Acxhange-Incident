import type { Incident } from "../models/incident.js";
import { status } from "../models/incident.js";
import type { CreateIncidentDTO } from "../models/dto/createIncident.js";
import type { UpdateIncidentDTO } from "../models/dto/updateIncident.js";

import Excel from "xlsx";
import { v4 as generateId } from "uuid";
import * as dotenv from "dotenv";

import { existsSync as fileExists } from "fs";



dotenv.config();

const EXCELFILE = process.env.EXCELFILE!;


export function initializeExcelFile() {
    if (!fileExists(EXCELFILE)) {
        const workbook = Excel.utils.book_new();
        const worksheet = Excel.utils.json_to_sheet([], {header: ["id", "title", "description", "status", "createdAt", "closedAt"]})
        Excel.utils.book_append_sheet(workbook, worksheet, "Incidents");
        Excel.writeFile(workbook, EXCELFILE);
        console.log("Excel File Created");
    }
}


function getIncidents(): Incident[]  {
    const excelFile = Excel.readFile(EXCELFILE);
    const excelSheet = excelFile.Sheets["Incidents"];
    if (!excelSheet) {
        console.error("The Incidents Sheet doesn't exist.");
        return []
    }
    
    const incidents: Incident[] = Excel.utils.sheet_to_json<Incident>(excelSheet);
    return incidents;
}

export function printIncidents(): void {
    const incidents: Incident[] = getIncidents();
    console.table(incidents);
}

function writeIncident(incidents: Incident[]) {
    const workbook = Excel.readFile(EXCELFILE);
    const worksheet = Excel.utils.json_to_sheet(incidents, {header: ["id", "title", "description", "status", "createdAt", "closedAt"]})
    workbook.Sheets["Incidents"] = worksheet;
    Excel.writeFile(workbook, EXCELFILE); 
}


export function addIncident(incident: CreateIncidentDTO): Incident {

    const incidents: Incident[] = getIncidents();

    const newIncident: Incident = {
        id: generateId(),
        title: incident.title,
        description: incident.description,
        status: incident.status,
        createdAt: new Date().toISOString(),
        closedAt: incident.status === status.CLOSED ? new Date().toISOString() : undefined
    }
    
    incidents.push(newIncident);  
    writeIncident(incidents);
    console.log("Incident Added");
    return newIncident;
}


export function deleteIncident(id: string): Incident {

    const incidents = getIncidents();

    const index = incidents.findIndex(i => i.id === id);
    if (index === -1) {
        console.error(`Incident with id ${id} not found for deleting.`);
        throw new Error(`Incident with id ${id} not found for deleting.`);
    }

    const [incidentToDelete] = incidents.splice(index, 1);
    writeIncident(incidents);

    console.log("Incident Deleted");
    return incidentToDelete!; 
}


export function closeIncident(id: string): Incident {
    
    const incidents = getIncidents();

    const incident = incidents.find(i => i.id === id);

    if (!incident) {
        console.error(`Incident with id ${id} not found for closing.`);
        throw new Error(`Incident with id ${id} not found for closing.`);
    }

    incident.status = status.CLOSED;
    incident.closedAt = new Date().toISOString();

    writeIncident(incidents);
    console.log("Incident Closed.");
    return incident;
}


export function editIncident(id: string, updates: UpdateIncidentDTO): Incident {
    const incidents = getIncidents();

    const incident = incidents.find(i => i.id === id);
    if (!incident) {
        console.error(`Incident with id ${id} not found for editing.`);
        throw new Error(`Incident with id ${id} not found for editing.`);
    }

    if (updates.title !== undefined) {
        incident.title = updates.title;
    }
    if (updates.description !== undefined) {
        incident.description = updates.description;
    }
    if (updates.status !== undefined) {
        incident.status = updates.status;

        if (updates.status === status.CLOSED) {
            incident.closedAt = new Date().toISOString();
        } else {
            incident.closedAt = undefined;
        }
    }

    writeIncident(incidents);
    console.log("Incident updated.");
    return incident;
}