 const Time = require ("../models/Times");

 const saveTime = async (req, res) =>{
    try {
        const time = req.body.time;
        const newTime = new Time ({
          time: time,
        });
        await newTime.save();

        res.status(201).json ({
            success : true,
            message :"Time saved success",
            data: newTime,
        });
    }
    catch (error){
        res.status(500).json({
           success: false,
           message: error.message, 
        });
    }
 };

 const getAllTimes = async (req,res) =>{
    try{
        const times = await Time.find();
        res.status(200).json({
            success: true,
            data: times,
        });
    }
    catch (error){
        res.status(500).json ({
            success: false,
            message: error.message,
        });
    }
 };

 module.exports ={
    saveTime,
    getAllTimes,
 };