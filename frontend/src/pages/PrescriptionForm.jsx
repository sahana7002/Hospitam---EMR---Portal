import { useState } from "react";
import API from "../services/api";

function PrescriptionForm() {
    const [visitId, setVisitId] = useState("");
    const [medicine, setMedicine] = useState({
        medicine_name: "",
        dosage: "",
        duration: "",
        instructions: ""
    });

    const savePrescription = async () => {
        if (!visitId || !medicine.medicine_name || !medicine.dosage) {
            alert("Please enter Visit ID, Medicine Name and Dosage");
            return;
        }

        try {
            const response = await API.post("/prescriptions", {
                visit_id: visitId,
                ...medicine
            });

            alert(response.data.message || "Prescription Saved Successfully");

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Error Saving Prescription");
        }
    };

    return (
        <div>
            <h2>Prescription Form</h2>

            <label>Visit ID</label>
            <br />
            <input
                type="number"
                value={visitId}
                onChange={(e) => setVisitId(e.target.value)}
            />

            <hr />

            <h3>Medicine Details</h3>

            <label>Medicine Name</label>
            <br />
            <input
                value={medicine.medicine_name}
                onChange={(e) => setMedicine({
                    ...medicine,
                    medicine_name: e.target.value
                })}
            />

            <br /><br />

            <label>Dosage</label>
            <br />
            <input
                value={medicine.dosage}
                onChange={(e) => setMedicine({
                    ...medicine,
                    dosage: e.target.value
                })}
            />

            <br /><br />

            <label>Duration</label>
            <br />
            <input
                value={medicine.duration}
                onChange={(e) => setMedicine({
                    ...medicine,
                    duration: e.target.value
                })}
            />

            <br /><br />

            <label>Instructions</label>
            <br />
            <textarea
                value={medicine.instructions}
                onChange={(e) => setMedicine({
                    ...medicine,
                    instructions: e.target.value
                })}
            />

            <br /><br />

            <button onClick={savePrescription}>
                Save Prescription
            </button>
        </div>
    );
}

export default PrescriptionForm;
