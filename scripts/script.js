// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set } from "firebase/database";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCayBWCR4ymkzM7PTMr6KWIfBgu5pkGcIo",
  authDomain: "farvella-3fdf2.firebaseapp.com",
  databaseURL: "https://farvella-3fdf2-default-rtdb.firebaseio.com",
  projectId: "farvella-3fdf2",
  storageBucket: "farvella-3fdf2.firebasestorage.app",
  messagingSenderId: "1035440854636",
  appId: "1:1035440854636:web:412070063e64e150daaa49",
  measurementId: "G-N92JLGENTV",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

/**
 * Writes a new travel app ticket to Firebase Database
 * @param {string} ticketId - Unique ticket ID
 * @param {string} subject- User's name
 * @param {string} category - User's email
 * @param {string} email - Ticket subject
 * @param {string} description - Ticket description
 */
export function writeTicketData(
  ticketId,
  subject,
  category,
  email,
  description
) {
  const ticketsRef = ref(db, "tickets/" + ticketId);

  set(ticketsRef, {
    ticketId,
    subject,
    category,
    email,
    description,
    createdAt: new Date().toISOString(), // optional timestamp
  })
    .then(() => {
      console.log("Ticket successfully submitted to Firebase!");
    })
    .catch((error) => {
      console.error("Error writing ticket to Firebase:", error);
    });
}
