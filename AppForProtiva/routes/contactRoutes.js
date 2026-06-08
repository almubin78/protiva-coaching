const express = require("express");
const contactRoute = express.Router();
const contactController = require("../controllers/contactController");
const auth = require("../middleware/auth");

// Public route
contactRoute.post("/", contactController.submitContact);

// Director only routes
contactRoute.get(
  "/",
  auth.authenticateDirector,
  contactController.getAllContacts
);
contactRoute.put(
  "/:id/status",
  auth.authenticateDirector,
  contactController.updateContactStatus
);

module.exports = contactRoute;
