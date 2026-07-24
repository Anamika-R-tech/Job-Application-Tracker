const express = require("express");

const {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
} = require("../controllers/applicationControllers");

const router = express.Router();

router
    .route("/")
    .post(createApplication)
    .get(getApplications);

router
    .route("/:id")
    .get(getApplicationById)
    .put(updateApplication)
    .delete(deleteApplication);

module.exports = router;