import { useState } from "react";
import API from "../services/api";

function LabReportUpload() {
    const [visitId, setVisitId] = useState("");
    const [reportName, setReportName] = useState("");
    const [filePath, setFilePath] = useState("");

    const saveReport = async () => {
        if (!visitId || !reportName || !filePath) {
            alert("Please fill all fields");
            return;
        }

        try {
            const response = await API.post("/labreports", {
                visit_id: visitId,
                report_name: reportName,
                file_path: filePath
            });

            alert(response.data.message || "Report Saved Successfully");
        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Saving Report Failed");
        }
    };

    return (
        <div>
            <h2>Lab Report Form</h2>

            <input
                type="number"
                placeholder="Visit ID"
                value={visitId}
                onChange={(e) => setVisitId(e.target.value)}
            />

            <br /><br />

            <input
                placeholder="Report Name"
                value={reportName}
                onChange={(e) => setReportName(e.target.value)}
            />

            <br /><br />

            <input
                placeholder="File Path"
                value={filePath}
                onChange={(e) => setFilePath(e.target.value)}
            />

            <br /><br />

            <button onClick={saveReport}>
                Save Report
            </button>
        </div>
    );
}

export default LabReportUpload;
