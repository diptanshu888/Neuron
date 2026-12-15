
function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];
    });
}


export function pdfSuccessEmail(noteTitle) {
    return `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>Your PDF has been processed successfully!</h2>
            <p>Your uploaded note <strong>${escapeHtml(noteTitle)}</strong> has been processed successfully.</p>
            <p>It has now been submitted for admin approval.</p>
            <p>You will receive another email once the admin reviews your note.</p>
            <br/>
            <p>Thank you for contributing to Neuron!</p>
            <p>Team Neuron</p>
        </div>
    `;
}


export function pdfFailureEmail(noteTitle) {
    return `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>We couldn't process your PDF.</h2>
            <p>Your uploaded note <strong>${escapeHtml(noteTitle)}</strong> could not be processed.</p>
            <p>This could be due to a corrupted or invalid PDF file.</p>
            <p>Please upload the PDF again.</p>
            <p>Sorry for the inconvenience!</p>
            <p>Team Neuron</p>
        </div>
    `;
}

export function noteApprovedEmail(noteTitle) {
    return `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>Your note has been approved!</h2>
            <p>Your note <strong>${escapeHtml(noteTitle)}</strong> has been approved by the Neuron admin.</p>
            <p>It can now be made available to students on Neuron.</p>
            <p>Thank you for contributing!</p>
            <p>Team Neuron</p>
        </div>
    `;
}


export function noteRejectedEmail(noteTitle, reason) {
    return `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>Your note has been rejected.</h2>
            <p>Your note <strong>${escapeHtml(noteTitle)}</strong> was reviewed by the Neuron admin and could not be approved.</p>

            <h3>Reason for rejection:</h3>
            <p>${escapeHtml(reason)}</p>

            <p>Please address the issue and upload your note again.</p>
            <p><strong>Note:</strong> This rejected note will be automatically deleted from Neuron after 7 days.</p>

            <br/>
            <p>Team Neuron</p>
        </div>
    `;
}

