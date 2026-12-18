const express = require("express");
const { authMiddleware } = require("../middlewares/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const { upload } = require("../middlewares/file.middleware");

const interviewRouter = express.Router();


/**
 * @route POST /api/interview/
 * @description generate interview questions based on the user resume , selfdescription and job description 
 * @access private // means user should be logged in to access this route , so we will use authMiddleware to check if the user is logged in or not
 */


interviewRouter.post("/" , authMiddleware ,upload.single("resume"), interviewController.generateInterviewReportController);//The frontend must use the matching field name "resume" when sending the file.


/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interviewId
 * @access private
 */

interviewRouter.get("/report/:interviewId" , authMiddleware , interviewController.getInterviewReportByIdController); 


/**
 * @route GET /api/interview
 * @description get all interview reports of  logged in user
 * @access private
 */
interviewRouter.get("/" , authMiddleware , interviewController.getAllInterviewReportByIdController); 


/**
 * @route GET /api/interview/resume/pdf/:interviewReportId
 * @description generate resume pdf based on user self description , resume and job description . This resume pdf will be generated based on the interview report that was generated earlier and saved in the database. the interview report will be fetched from the database using the interviewReportId sent in the request params by the frontend. then the generateResumePdf function from ai.service.js will be called to generate the resume pdf based on the interview report. finally the resume pdf will be sent back to the frontend as a response.
 * @access private
*/

interviewRouter.get("/resume/pdf/:interviewReportId" , authMiddleware , interviewController.generateResumePdfController);


module.exports = interviewRouter;