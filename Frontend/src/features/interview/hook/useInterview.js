
import {
    getAllInterviewReports,
    getInterviewReportById,
    generateInterviewReport,
    generateResumePdf
} from "../services/interview.api.js";

import { useContext, useEffect } from "react";
import { useParams } from "react-router";
import { InterviewContext } from "../interview.context.jsx";

export const useInterview = () => {

    const context = useContext(InterviewContext);

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider");
    }

    const {
        loading,
        setLoading,
        report,
        setReport,
        reports,
        setReports
    } = context;

    const { interviewId } = useParams();

    // Generate a new interview report
    const generateReport = async (
        jobDescription,
        selfDescription,
        resumeFile
    ) => {

        setLoading(true);

        try {
            const response = await generateInterviewReport(
                jobDescription,
                selfDescription,
                resumeFile
            );

            const generatedReport = response?.interviewReport;

            if (!generatedReport) {
                throw new Error("Interview report was not returned by the server.");
            }

            setReport(generatedReport);

            return generatedReport;

        } catch (error) {
            console.error(
                "Error generating interview report:",
                error.response?.data || error.message
            );

            throw error;

        } finally {
            setLoading(false);
        }
    };

    // Get a single report by ID
    const getReportById = async (id) => {

        setLoading(true);

        try {
            const response = await getInterviewReportById(id);

            const fetchedReport = response?.interviewReport;

            setReport(fetchedReport);

            return fetchedReport;

        } catch (error) {
            console.error("Error fetching interview report:", error);
            return null;

        } finally {
            setLoading(false);
        }
    };

    // Get all interview reports
    const getReports = async () => {

        setLoading(true);

        try {
            const response = await getAllInterviewReports();

            const fetchedReports = response?.interviewReports || [];

            setReports(fetchedReports);

            return fetchedReports;

        } catch (error) {
            console.error("Error fetching all interview reports:", error);
            return [];

        } finally {
            setLoading(false);
        }
    };

    // Generate and download resume PDF
    const generateResumePdfById = async (interviewReportId) => {

    setLoading(true);

    try {
        const pdfBlob = await generateResumePdf(interviewReportId);

        if (!(pdfBlob instanceof Blob) || pdfBlob.size === 0) {
            throw new Error("Invalid or empty PDF received from server.");
        }

        const url = window.URL.createObjectURL(pdfBlob);

        const link = document.createElement("a");

        link.href = url;
        link.download = `resume_${interviewReportId}.pdf`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        // Give the browser time to start downloading.
        window.setTimeout(() => {
            window.URL.revokeObjectURL(url);
        }, 1000);

        return true;

    } catch (error) {
        console.error("Error generating resume PDF:", error);
        alert("Unable to download resume. Please check the console.");

        return false;

    } finally {
        setLoading(false);
    }
};

    // Fetch report when interviewId changes
    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId);
        }
    }, [interviewId]);

    return {
        loading,
        report,
        reports,
        generateReport,
        getReportById,
        getReports,
        generateResumePdfById
    };
};























// import {getAllInterviewReports , getInterviewReportById , generateInterviewReport , generateResumePdf } from "../services/interview.api.js"
// import { useContext, useEffect } from "react";
// import {InterviewContext} from "../interview.context.jsx";

// export const useInterview = () => {

//     const context = useContext(InterviewContext);

//     if (!context) {
//         throw new Error("useInterview must be used within an InterviewProvider");
//     }

//     const { loading, setLoading, report, setReport, reports, setReports } = context;

//     const generateReport = async (jobDescription , selfDescription , resumeFile) => {
//         setLoading(true);
//         let response = null;
//         try{
//              response = await generateInterviewReport(jobDescription, selfDescription, resumeFile);
//             setReport(response.interviewReports);
//         } catch (error) {
//             console.log("Error generating interview report:", error);
//         } finally {
//             setLoading(false);
//         }
//         return response.interviewReports;
//     }

//     const getReportById = async (interviewId) => {
//         setLoading(true);
//         let response = null;
//         try{
//              response = await getInterviewReportById(interviewId);
//             setReport(response.interviewReport);
//         } catch (error) {
//             console.log("Error fetching interview report:", error);
//         } finally {
//             setLoading(false);
//         }
//         return response.interviewReport;
//     }

//     const getReports = async () => {
//         setLoading(true);
//         let response = null;
//         try{
//            response = await getAllInterviewReports();
//             setReports(response.interviewReports);
//         } catch (error) {
//             console.log("Error fetching all interview reports:", error);
//         } finally {
//             setLoading(false);
//         }
//         return response.interviewReports;
//     }

//     const generateResumePdfById = async (interviewReportId) => {
//         setLoading(true);
//         let response = null;
//         try{
           
//             response = await generateResumePdf(interviewReportId);
           
//             // Create a Blob from the response data and create a download link for the PDF
//             const url = window.URL.createObjectURL(new Blob([response], { type: 'application/pdf' }));
//             const link = document.createElement('a');
//             link.href = url;
//             link.setAttribute('download', `resume_${interviewReportId}.pdf`); // Set the desired file name for the downloaded PDF
//             document.body.appendChild(link);
//             link.click();
           

//         } catch (error) {
//             console.log("Error generating resume pdf:", error);
//         } finally {
//             setLoading(false);
//         }
//         return response;
//     }

//      useEffect(() => { // this useEffect hook is used to fetch the interview report when the component mounts or when the interviewId changes. It calls the getReportById function from the useInterview hook, passing in the interviewId. This ensures that the correct report is fetched based on the current URL parameter.
//             if (interviewId) {
//                 getReportById(interviewId)
//             }
//         }, [ interviewId ])

//     return {
//         loading, report , reports, generateReport, getReportById, getReports, generateResumePdfById
//     }


// }