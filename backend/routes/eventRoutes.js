import express from "express"
import {protect} from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import {createEvent,getallEvents,getEventById, updateEvent,deleteEvent,searchEvent,getMyEvents} from "../controllers/eventController.js";


const router = express.Router();
router.post("/create",protect,authorize("organizer"),createEvent);
router.get("/my-events", protect, authorize("organizer"), getMyEvents);
router.get("/",getallEvents);
router.get("/search",searchEvent);
router.get("/:id",getEventById);
router.put("/:id",protect, authorize("organizer"),updateEvent);
router.delete("/:id",protect,authorize("organizer"),deleteEvent);


export default router;