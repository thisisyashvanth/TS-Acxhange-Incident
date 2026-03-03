import { initializeExcelFile, addIncident, printIncidents, deleteIncident, closeIncident, editIncident } from "./service/incidentManagerService.js";
import { status, type Incident } from "./models/incident.js";

addIncident({title: "Server", description: "Resolve it ASAP", status: status.OPEN});

// deleteIncident("73357585-0621-41e9-bba6-ed136dde15b6");

// closeIncident("e9e3d58c-cd62-4d1a-9173-19021f937877");

editIncident("9171ecfe-07ba-4c05-85e5-fce21a930ab4", {title: "Updated Title",status: status.OPEN});

printIncidents();