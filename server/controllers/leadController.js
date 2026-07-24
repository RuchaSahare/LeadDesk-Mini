import Lead from "../models/Lead.js";


// Create Lead
export const createLead = async (req, res) => {
  try {
    const { name, email, budget, message } = req.body;

    // Server-side validation
    if (!name || !email || !budget || !message) {
      return res.json({
        success: false,
        message: "All fields are required",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.json({
        success: false,
        message: "Invalid email address",
      });
    }

    if (budget <= 0) {
      return res.json({
        success: false,
        message: "Budget must be greater than 0",
      });
    }

    const lead = await Lead.create({
      name,
      email,
      budget,
      message,
    });

    res.json({
      success: true,
      message: "Lead submitted successfully",
      lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// Get all Leads
export const getLeads = async (req, res) => {
  try {
    const { search = "" } = req.query;

    const leads = await Lead.find({
      $or: [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          email: {
            $regex: search,
            $options: "i",
          },
        },
      ],
    }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      leads,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// Update Lead Status
export const updateLeadStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      {
        status,
      },
      {
        new: true,
      }
    );

    if (!lead) {
      return res.json({
        success: false,
        message: "Lead not found",
      });
    }

    res.json({
      success: true,
      message: "Status updated",
      lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};