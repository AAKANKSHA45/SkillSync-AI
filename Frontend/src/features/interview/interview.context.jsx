import {createContext, useState} from "react";

export const InterviewContext = createContext();

export const InterviewProvider = ({children}) => {
    const [loading, setLoading] = useState(false); //initially loading is false because we are not making any api call to get the interview report when the app starts
    const [report, setReport] = useState(null); //initially Report is null because we don't have any interview report when the app starts
    const [reports, setReports] = useState([]); //initially reports is an empty array because we don't have any interview reports when the app starts
    return (
        <InterviewContext.Provider value={{loading, setLoading, report, setReport, reports, setReports}}>
            {children}
        </InterviewContext.Provider>
    )
}