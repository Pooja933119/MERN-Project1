const mongoose = require('mongoose');

const ServicesSchema = mongoose.Schema({
    title:{type:String,require:true},
    body:{type:String,require:true}
})

const Service = new mongoose.model('Services',ServicesSchema);
module.exports = Service;