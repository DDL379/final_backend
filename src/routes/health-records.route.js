import { Router } from "express";

const healthRecordRouter = Router();

// create  healthRecord
healthRecordRouter.post("/health-record", () => {});

// get ALL
healthRecordRouter.get("/health-recored", () => {});

// get by ID
healthRecordRouter.get("/health-recored/:id", () => {});

// update by ID
healthRecordRouter.post("/health-recored/:id", () => {});

// delete
healthRecordRouter.delete("/health-recored/:id", () => {});
