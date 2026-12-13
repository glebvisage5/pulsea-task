import { useState } from "react";

const WORKOUTS = [
  { id: 1, title: "Йога", coach: "Анна", time: "09:00", spots: 3 },
  { id: 2, title: "Кроссфит", coach: "Игорь", time: "11:00", spots: 0 },
  { id: 3, title: "Пилатес", coach: "Мария", time: "13:00", spots: 5 },
  { id: 4, title: "Бокс’, coach: ‘Игорь’, time: ‘18:00", spots: 1 },
  { id: 5, title: "Йога", coach: "Мария", time: "20:00", spots: 2 },
];

export default function App() {
  const [booked, setBooked] = useState<number[]>([]);
  const [coach, setCoach] = useState('Все');

  const toggleBooking = (id: number) => {
    setBooked((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);
  };
  
  const filteredWorkouts = WORKOUTS.filter((workout) => coach === "Все" || workout.coach === coach);

  return (
    <div>
      <h1>Расписание на сегодня</h1>
      <select value={coach} onChange={(e) => setCoach(e.target.value)}>
        <option>Все</option>
        <option>Анна</option>
        <option>Игорь</option>
        <option>Мария</option>
      </select>

      <p>Вы записаны: {booked.length}</p>

      {filteredWorkouts.map((workout) => {
        const isBooked = booked.includes(workout.id);
        const spots = workout.spots - (isBooked ? 1 : 0);
        return (
          <div key={workout.id}>
            <h2>{workout.title} — {workout.time}</h2>
            <p>Тренер: {workout.coach}</p>
            <p>{spots === 0 ? "Мест нет" : `Мест: ${spots}`}</p>
            <button disabled={spots === 0 && !isBooked} onClick={() => toggleBooking(workout.id)}>{isBooked ? "Отменить запись" : "Записаться"}</button>
            <hr />
          </div>
        );
      })}
    </div>
  );
}
