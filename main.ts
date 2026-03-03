import { initializeExcelFile, addIncident, printIncidents, deleteIncident, closeIncident, editIncident } from "./service/incidentManagerService.js";
import { status } from "./models/incident.js";

initializeExcelFile();

// addIncident({title: "Server", description: "Resolve it ASAP", status: status.OPEN});

// deleteIncident("73357585-0621-41e9-bba6-ed136dde15b6");

// closeIncident("e9e3d58c-cd62-4d1a-9173-19021f937877");

// editIncident("e9e3d58c-cd62-4d1a-9173-19021f937877", {title: "Updated Title",status: status.IN_PROGRESS});

printIncidents();