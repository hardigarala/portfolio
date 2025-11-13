// server.js
const express = require('express');
const path = require('path');
const fs = require('fs');
const XLSX = require('xlsx');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const FILE = path.join(__dirname, 'bookings.xlsx');

function readBookings(){
  if(!fs.existsSync(FILE)) return [];
  const wb = XLSX.readFile(FILE);
  const ws = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils.sheet_to_json(ws) || [];
}

function writeBookings(rows){
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Bookings');
  XLSX.writeFile(wb, FILE);
}

app.post('/api/bookings', (req, res) => {
  try {
    const { eventId, eventName, date, location, name, email, seats, total } = req.body;
    if(!eventId || !eventName || !date || !name || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    // Ensure seats is array
    const seatList = Array.isArray(seats) ? seats : [];

    // append
    const rows = readBookings();
    const newBooking = {
      BookingId: Date.now(),
      EventId: eventId,
      EventName: eventName,
      Date: date,
      Location: location,
      Name: name,
      Email: email,
      Seats: seatList.join(', '),
      Total: total || 0,
      CreatedAt: new Date().toISOString()
    };
    rows.push(newBooking);
    writeBookings(rows);

    return res.json({ success: true, bookingId: newBooking.BookingId });
  } catch(err) {
    console.error('POST /api/bookings error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.get('/download/bookings.xlsx', (req,res) => {
  if(!fs.existsSync(FILE)) return res.status(404).send('No bookings yet');
  res.download(FILE);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));
