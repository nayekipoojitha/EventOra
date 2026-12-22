import express from "express"
import {protect} from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import {createBooking,getBookings,cancelBooking,getEventBookings} from "../controllers/bookingController.js";


const router = express.Router();
router.post("/",protect, authorize("attendee"),createBooking);
router.get("/my-bookings", protect, authorize("attendee"), getBookings);
router.put("/:id/cancel", protect, authorize("attendee"), cancelBooking);
router.get("/event/:id",protect,authorize("organizer"),getEventBookings);
export default router;