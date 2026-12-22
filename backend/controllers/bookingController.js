import Booking from "../models/Booking.js";
import Event from "../models/Event.js";
export const createBooking = async(req,res)=>{
    try{
        const {eventId,tickets}=req.body;
        const findevent=await Event.findById(eventId);
        if(!findevent){
            return res.status(404).json({message:"Event not found"});
        }
        if(!Number.isInteger(tickets) || tickets<=0){
            return res.status(400).json({message:"Tickets must be greater than 0"});
        }
        if(findevent.availableSeats<tickets){
            return res.status(400).json({message:"Not enough seats available"});
        }
        const totalAmount = findevent.price*tickets;
        const booking = await Booking.create({
            event:findevent._id,
            attendee:req.user.id,
            tickets,
            totalAmount
        });
        findevent.availableSeats-=tickets;
        await findevent.save();
        res.status(201).json({message:"Tickets Booked Successfully",booking});
    }catch(error){
        res.status(500).json({message:error.message});
    }
    
};
//getting all booking by a user 
export const getBookings =async(req,res)=>{
    try{
        const bookings = await Booking.find({attendee:req.user.id}).populate("event").sort({createdAt:-1});
        res.status(200).json({count:bookings.length,bookings});
    }catch(error){
        res.status(500).json({message:error.message});
    }
    

};

//cancelling bookings 
export const cancelBooking = async(req,res)=>{
    try{
        const booking = await Booking.findById(req.params.id);
        if(!booking){
            return res.status(404).json({
                message: "Booking not found"
            });
        }
        if(booking.attendee.toString() !=req.user.id){
            return res.status(403).json({
                message: "You cannot cancel this booking"
            });
        }
        if (booking.status === "cancelled") {
            return res.status(400).json({
                message: "Booking is already cancelled"
            });
        }
        booking.status="cancelled";
        await booking.save();
        const event = await Event.findById(booking.event);
        if (event) {
            event.availableSeats += booking.tickets;
            await event.save();
        }
         res.status(200).json({
            message: "Booking cancelled successfully",
            booking
        });

    }catch(error){
        res.status(500).json({message:error.message});
    }
}
//this is for oragnizer to get bookings of that partiuclar organizers event
export const getEventBookings = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        if (event.organizer.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        const bookings = await Booking.find({
            event: event._id
        }).populate("attendee", "name email");

        res.status(200).json({ bookings });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};