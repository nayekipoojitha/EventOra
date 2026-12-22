import mongoose from "mongoose"
const BookSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },
    attendee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    tickets: {
        type: Number,
        required: true,
        min: 1
    },
    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: String,
        enum: ["confirmed", "cancelled"],
        default: "confirmed"
    }
}, { timestamps: true });

const Booking = mongoose.model("Booking",BookSchema);
export default Booking ;