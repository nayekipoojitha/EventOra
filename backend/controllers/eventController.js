import Event from "../models/Event.js";
export const createEvent = async(req,res)=>{
    try{
        const{title,description,date,venue,price,totalSeats}=req.body;
        //here we are storing data into mongodb
        const event =await  Event.create({
            title,
            description,
            date,
            venue,
            price,
            totalSeats,
            availableSeats:totalSeats,
            organizer:req.user.id
        });
        res.status(201).json({
            message: "Event created successfully",
            event
        });
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

export const getallEvents =async (req,res)=>{
    try{
        const events =await Event.find();
        res.status(200).json({
            count:events.length,
            events
        });
    }catch(error){
        res.status(500).json({message:error.message});
    }
};


export const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        res.status(200).json({
            event
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
//update
export const updateEvent = async(req,res)=>{
    try{
        const event = await Event.findById(req.params.id);
        if(!event){
            return res.status(404).json({message:"Event not Found"});
        }
        if(event.organizer.toString()!==req.user.id){
            return res.status(403).json({message:"You cannot update this event"});
        }
        const updateEvent=await Event.findByIdAndUpdate(req.params.id ,req.body,{new:true, runValidators: true});
        res.status(200).json({message:"Event updated successfully",event:updateEvent});
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

//delete
export const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        if (event.organizer.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot delete this event"
            });
        }

        await Event.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Event deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

//search

export const searchEvent =async(req,res)=>{
   try{
        const {keyword,minPrice,maxPrice,date}= req.query;
        const filter={};
        if(keyword){
            filter.$or=[
                {title:{$regex:keyword,$options:"i"}},
                {description:{$regex:keyword,$options:"i"}},
                {venue: { $regex: keyword, $options: "i" }}
            ];
        }
        if(minPrice||maxPrice){
            filter.price={};
            if(minPrice){
                filter.price.$gte=Number(minPrice);
            }
            if(maxPrice){
                filter.price.$lte=Number(maxPrice);
            }
        }
        if(date){
            const startdate=new Date(date);
            const enddate= new Date(date);
            enddate.setDate(enddate.getDate()+1);
            filter.date={$gte:startdate,$lt:enddate};
        }
        
        const events = await Event.find(filter);
        res.status(200).json({
            count:events.length,
            events
        });
   } catch(error){
    res.status(500).json({message:error.message});

   }
};


export const getMyEvents = async (req, res) => {
    try {
        const events = await Event.find({
            organizer: req.user.id
        });

        res.status(200).json({
            count: events.length,
            events
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};