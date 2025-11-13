const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const XLSX = require('xlsx');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const FILE = path.join(__dirname, 'bookings.xlsx');

// Helper: read bookings
function readBookings() {
  if (!fs.existsSync(FILE)) return [];
  const wb = XLSX.readFile(FILE);
  const ws = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils.sheet_to_json(ws) || [];
}

// Helper: write bookings
function writeBookings(rows) {
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Bookings');
  XLSX.writeFile(wb, FILE);
}

// POST endpoint to receive bookings
app.post('/api/bookings', (req, res) => {
  const { eventId, eventName, date, location, name, email, count, price } = req.body;

  if (!eventId || !eventName || !date || !name || !email) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const eventDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (eventDate < today) {
    return res.status(400).json({ error: 'Cannot book past events' });
  }

  const rows = readBookings();
  const newBooking = {
    BookingId: Date.now(),
    EventId: eventId,
    EventName: eventName,
    Date: date,
    Location: location,
    Name: name,
    Email: email,
    Tickets: count,
    Price: price,
  };
  rows.push(newBooking);
  writeBookings(rows);

  res.json({ message: 'Booking saved successfully', bookingId: newBooking.BookingId });
});

// download endpoint
app.get('/download/bookings.xlsx', (req, res) => {
  if (!fs.existsSync(FILE)) return res.status(404).send('No bookings yet');
  res.download(FILE);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
