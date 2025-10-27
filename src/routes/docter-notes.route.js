import { Router } from "express";

const doctorNotesRouter = Router();

// create  healthRecord
doctorNotesRouter.post("/doctor-notes", () => {});

// get ALL
doctorNotesRouter.get("/doctor-notes/my-note", () => {});

// get by ID docter
doctorNotesRouter.get("/doctor-notes/user/:userid", () => {});

// get by ID user
doctorNotesRouter.get("/doctor-notes/received", () => {});

// update
doctorNotesRouter.post("/doctor-notes/:id", () => {});

// delete
doctorNotesRouter.delete("/doctor-notes/:id", () => {});

export default doctorNotesRouter;
