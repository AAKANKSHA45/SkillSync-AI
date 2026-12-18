import axios from "axios"

const api = axios.create({ //creating axios instance so that repeated code can be witten one time only  
    baseURL: "http://localhost:3000",
    withCredentials: true //Allow Axios to send cookies("Include the authentication cookies with this request) along with requests and accept cookies from the backend.Beacuse by default, axios can't send cokkies with req to backend 

})


/**
 * 
 * @description Service to generate interview report by sending jobDescription, selfDescription and resume file to the backend
 */

export const generateInterviewReport = async (
    jobDescription,
    selfDescription,
    resumeFile
) => {

    const formData = new FormData();

    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);

    if (resumeFile) {
        formData.append("resume", resumeFile);
    }

    const response = await api.post(
        "/api/interview/",
        formData
    );

    return response.data;
};



/**
 * @description Service to get interview report by interviewId
 */
export const getInterviewReportById = async (interviewId) => {
    try{
        const response = await api.get(`/api/interview/report/${interviewId}`);
        return response.data;
    }catch(err){
        console.log("Error fetching interview report:", err);
    }
};


/**
 * @description Service to get all interview reports 
 */
export const getAllInterviewReports = async () => {// this function doesn't need an ID.Because the backend should identify the logged-in user through the authentication middleware and fetch all reports belonging to that user.
    try{
        const response = await api.get("/api/interview/");
        return response.data;
    }catch(err){
        console.log("Error fetching interview reports:", err);
    }
};


/**
 * @description Service to generate resume pdf based on interview report ID
 */

export const generateResumePdf = async (interviewReportId) => {
    try {
        const response = await api.get(
            `/api/interview/resume/pdf/${interviewReportId}`,
            {
                responseType: "blob"
            }
        );

        return response.data;

    } catch (error) {
        console.error(
            "Error generating resume PDF:",
            error.response?.data || error.message
        );

        throw error;
    }
};