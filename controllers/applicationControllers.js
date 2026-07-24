const Application = require("../models/Application");

// Add a new application
const createApplication = async (req, res) => {
    try {
        const application = await Application.create(req.body);

        return res.status(201).json({
            success: true,
            message: "Application added successfully",
            data: application
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Get all applications with search and status filter
const getApplications = async (req, res) => {
    try {
        const search =
            typeof req.query.search === "string"
                ? req.query.search.trim()
                : "";

        const status =
            typeof req.query.status === "string"
                ? req.query.status.trim()
                : "";

        const filter = {};

        if (search) {
            const searchRegex = new RegExp(search, "i");

            filter.$or = [
                { companyName: searchRegex },
                { role: searchRegex }
            ];
        }

        if (status) {
            filter.status = status;
        }

        const applications = await Application.find(filter)
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get one application by ID
const getApplicationById = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: application
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid application ID"
        });
    }
};

// Update an application
const updateApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application updated successfully",
            data: application
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete an application
const deleteApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndDelete(req.params.id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application deleted successfully"
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid application ID"
        });
    }
};

module.exports = {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
};