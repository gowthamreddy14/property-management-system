const router = require("express").Router();
const Property = require("../models/Property");

router.post("/add",async(req,res)=>{

const property = new Property(req.body);

await property.save();

res.json(property);

});

router.get("/",async(req,res)=>{

const data = await Property.find();

res.json(data);

});

router.delete("/:id",async(req,res)=>{

await Property.findByIdAndDelete(req.params.id);

res.send("Deleted");

});

router.put("/:id",async(req,res)=>{

await Property.findByIdAndUpdate(req.params.id,req.body);

res.send("Updated");

});

module.exports = router;