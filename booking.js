console.log("CRM Booking Automation running...");

function createAppointment(name, date) {
    return {
        customer: name,
        appointmentDate: date,
        status: "Booked"
    };
}

console.log(createAppointment("Sarah", "2026-05-20"));
