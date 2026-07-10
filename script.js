

const dob = new Date('2002-06-15');
const today = new Date();
let age = today.getFullYear() - dob.getFullYear();
const monthDifference = today.getMonth() - dob.getMonth();
if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < dob.getDate())) {
    age--;
}
console.log(`Employee Age: ${age} Years`);

const appointment = new Date();
appointment.setFullYear(2027);
appointment.setMonth(11);
appointment.setDate(15);
appointment.setHours(10);
appointment.setMinutes(30);
appointment.setSeconds(0);
console.log("Updated Appointment:", appointment.toString());

const currentTime = new Date();
const indiaTime = currentTime.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
console.log("India Time:", indiaTime);
const nyTime = currentTime.toLocaleString("en-US", { timeZone: "America/New_York" });
console.log("New York Time:", nyTime);
const tokyoTime = currentTime.toLocaleString("en-US", { timeZone: "Asia/Tokyo" });
console.log("Tokyo Time:", tokyoTime);

const purchaseDate = new Date();
const expiryDate = new Date(purchaseDate);
expiryDate.setFullYear(purchaseDate.getFullYear() + 2);
console.log("Purchase Date :", purchaseDate.toDateString());
console.log("Warranty Expiry :", expiryDate.toDateString());

setInterval(() => {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    console.log(timeString);
}, 1000);