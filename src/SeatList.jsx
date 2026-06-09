import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const initialSeats = [
  { id: 1, seatNumber: "A1", isReserved: false, reservedUntil: null },
  { id: 2, seatNumber: "A2", isReserved: false, reservedUntil: null },
  { id: 3, seatNumber: "A3", isReserved: false, reservedUntil: null },
  { id: 4, seatNumber: "A4", isReserved: false, reservedUntil: null },
  { id: 5, seatNumber: "A5", isReserved: false, reservedUntil: null },
  { id: 6, seatNumber: "B1", isReserved: false, reservedUntil: null },
  { id: 7, seatNumber: "B2", isReserved: false, reservedUntil: null },
  { id: 8, seatNumber: "B3", isReserved: false, reservedUntil: null },
  { id: 9, seatNumber: "B4", isReserved: false, reservedUntil: null },
  { id: 10, seatNumber: "B5", isReserved: false, reservedUntil: null },
  { id: 11, seatNumber: "B6", isReserved: false, reservedUntil: null },
  { id: 12, seatNumber: "B7", isReserved: false, reservedUntil: null },
  { id: 13, seatNumber: "B8", isReserved: false, reservedUntil: null },
  { id: 14, seatNumber: "B9", isReserved: false, reservedUntil: null },
  { id: 15, seatNumber: "B10", isReserved: false, reservedUntil: null },
];

export default function SeatList() {
  const [seats, setSeats] = useState(() => {
    const saved = localStorage.getItem("library-seats");
    return saved ? JSON.parse(saved) : initialSeats;
  });

  useEffect(() => {
    localStorage.setItem("library-seats", JSON.stringify(seats));
  }, [seats]);

  const navigate = useNavigate();
  const availableSeats = seats.filter((seat) => !seat.isReserved).length;

  return (
    <div style={{ margin: 10 }}>
      <h2>도서관 좌석 예약 시스템</h2>
      <p>빈 좌석: {availableSeats} / {seats.length}</p>

      <div>
        {seats.map((seat) => (
          <button
            key={seat.id}
            style={{
              margin: "5px",
              backgroundColor: seat.isReserved ? "purple" : "green",
              color: "white",
              padding: "10px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
            onClick={() => navigate("/seats/" + seat.seatNumber)}
          >
            {seat.seatNumber}
          </button>
        ))}
      </div>
    </div>
  );
}