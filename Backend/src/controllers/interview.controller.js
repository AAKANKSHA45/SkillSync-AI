
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const {
    generateInterviewReport,
    generateResumePdf
} = require("../services/ai.service.js");

const interviewReportModel = require("../models/report.model.js");


/**
 * Extract text from uploaded PDF or DOCX resume
 */
async function extractResumeText(file) {

    if (!file) {
        return "";
    }

    const extension = file.originalname
        .split(".")
        .pop()
        .toLowerCase();

    // PDF parsing
    if (extension === "pdf") {

        const parser = new pdfParse.PDFParse({
            data: new Uint8Array(file.buffer)
        });

        const result = await parser.getText();

        return result.text || "";
    }

    // DOCX parsing
    if (extension === "docx") {

        const result = await mammoth.extractRawText({
            buffer: file.buffer
        });

        return result.value || "";
    }

    throw new Error("Only PDF and DOCX files are supported.");
}


/**
 * Generate Interview Report
 */
async function generateInterviewReportController(req, res) {

    try {

          // Check whether user is logged in
        if (!req.user) {
            return res.status(401).json({
                message: "User authentication required."
            });
        }


        const { selfDescription, jobDescription } = req.body;

        // Validate job description
        if (!jobDescription || !jobDescription.trim()) {

            return res.status(400).json({
                message: "Job description is required."
            });

        }

        // Extract resume text only if a file exists
        const resumeContent = await extractResumeText(req.file);

        // Validate resume or self description
        if (!resumeContent.trim() && !selfDescription?.trim()) {

            return res.status(400).json({
                message: "Please upload your resume or enter your self description."
            });

        }

        // Generate report using Gemini AI
        const interviewReportByAi = await generateInterviewReport({

            resume: resumeContent,

            selfDescription: selfDescription || "",

            jobDescription

        });

        // Check Gemini's complete response
console.log(
    "========== GEMINI RAW RESPONSE =========="
);

console.log(
    JSON.stringify(interviewReportByAi, null, 2)
);

console.log(
    "========== END GEMINI RESPONSE =========="
);

        // Validate AI response
        if (!interviewReportByAi) {

            return res.status(500).json({
                message: "AI failed to generate the interview report."
            });

        }

        // Prepare report data
       
const reportData = {

    user: req.user._id || req.user.id,

    resume: resumeContent,

    selfDescription: selfDescription || "",

    jobDescription,

    title: interviewReportByAi.title ||
        `${jobDescription.slice(0, 60)} Interview Preparation`,

    matchScore: interviewReportByAi.matchScore,

    technicalQuestions: interviewReportByAi.technicalQuestions || [],

    behavioralQuestions: interviewReportByAi.behavioralQuestions || [],

    skillGaps: interviewReportByAi.skillGaps || [],

    preparationPlan: interviewReportByAi.preparationPlan || []

};


        // Save report in MongoDB
        const interviewReport = await interviewReportModel.create(
            reportData
        );

        return res.status(201).json({

            message: "Interview report generated successfully",

            interviewReport

        });

    } catch (error) {

        console.error("Interview Report Error:", error);

        return res.status(500).json({

            message: "Unable to generate interview report.",

            error: error.message

        });

    }

}


/**
 * Get Interview Report By ID
 */
async function getInterviewReportByIdController(req, res) {

    try {

        const { interviewId } = req.params;

        const interviewReport = await interviewReportModel.findOne({

            _id: interviewId,

            user: req.user._id || req.user.id

        });

        if (!interviewReport) {

            return res.status(404).json({
                message: "Interview report not found."
            });

        }

        return res.status(200).json({

            message: "Interview report fetched successfully",

            interviewReport

        });

    } catch (error) {

        console.error("Get Report Error:", error);

        return res.status(500).json({
            message: error.message
        });

    }

}


/**
 * Get All Interview Reports
 */
async function getAllInterviewReportByIdController(req, res) {

    try {

        const interviewReports = await interviewReportModel
            .find({
                user: req.user._id || req.user.id
            })
            .sort({ createdAt: -1 })
            .select("-resume -selfDescription -jobDescription -__v");

        return res.status(200).json({

            message: "Interview reports fetched successfully",

            interviewReports

        });

    } catch (error) {

        console.error("Get All Reports Error:", error);

        return res.status(500).json({
            message: error.message
        });

    }

}


/**
 * Generate Resume PDF
 */
async function generateResumePdfController(req, res) {

    try {

        const { interviewReportId } = req.params;

        const interviewReport = await interviewReportModel.findOne({

            _id: interviewReportId,

            user: req.user._id || req.user.id

        });

        if (!interviewReport) {

            return res.status(404).json({
                message: "Interview report not found."
            });

        }

        const pdfBuffer = await generateResumePdf({

            resume: interviewReport.resume,

            selfDescription: interviewReport.selfDescription,

            jobDescription: interviewReport.jobDescription

        });

        res.set({
            "Content-Type": "application/pdf",

            "Content-Disposition":
                `attachment; filename=resume_${interviewReportId}.pdf`

        });

        return res.send(pdfBuffer);

    } catch (error) {

        console.error("Resume PDF Error:", error);

        return res.status(500).json({
            message: "Unable to generate resume PDF.",
            error: error.message
        });

    }

}


module.exports = {

    generateInterviewReportController,

    getInterviewReportByIdController,

    getAllInterviewReportByIdController,

    generateResumePdfController

};
