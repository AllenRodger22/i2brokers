const express = require("express");
const Lead = require("../models/Lead");
const router = express.Router();

router.get("/", async (req,res)=>res.json(await Lead.find()));
router.post("/", async (req,res)=>res.json(await new Lead(req.body).save()));
router.put("/:id", async (req,res)=>res.json(await Lead.findByIdAndUpdate(req.params.id, req.body, {new:true})));
router.delete("/:id", async (req,res)=>{ await Lead.findByIdAndDelete(req.params.id); res.json({msg:"Lead deletado"}); });

module.exports = router;