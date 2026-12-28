import { useEffect, useRef, useState } from "react";
import overview from "./courses/overview.js";
import { overviewListsCourse } from "./overviewLists.js";
import { localISODate } from "./quizLogic.js";
import { STUDY_END, STUDY_START, studySchedule } from "./studySchedule.js";
import "./TodaysDrills.css";

const questions = new Map();
for (const course of [overview, overviewListsCourse]) {
  for (const subject of course.subjects) {
    for (const question of subject.questions) {
      questions.set(question.id, { course, subject, question });
    }
  }
}

const weeks = [];
for (const day of studySchedule) (weeks[day.week - 1] ??= []).push(day);

// Dates are calendar labels. Use UTC only for formatting and subtracting them,
// so daylight saving and the device's offset never shift a schedule entry.
const fullDate = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", dateStyle: "full" });
const shortDate = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric" });
const formatDay = (day) => fullDate.format(Date.parse(day.date));

function useToday() {
  const [today, setToday] = useState(() => localISODate());
  useEffect(() => {
    let timer;
    function refresh() {
      const now = new Date();
      setToday(localISODate(now));
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      clearTimeout(timer);
      timer = setTimeout(refresh, midnight - now);
    }
    refresh();
    window.addEventListener("focus", refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  return today;
}

function taskTitle({ id }, day) {
  const { subject, question } = questions.get(id);
  if (!day.topic.includes(subject.title.replace(/^Florida /, ""))) return question.title;
  const prefix = subject.title + ": ";
  return question.title.startsWith(prefix) ? question.title.slice(prefix.length) : question.title;
}

function ScheduleDialog({ selected, onChoose, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current.showModal();
    const list = dialog.current.querySelector(".schedule-weeks");
    list.scrollTop = list.querySelector("details[open]").offsetTop;
  }, []);

  return (
    <dialog ref={dialog} className="schedule-dialog" aria-labelledby="schedule-heading" onClose={onClose}>
      <div className="daily-row">
        <h2 id="schedule-heading">Study schedule</h2>
        <button type="button" className="daily-link" onClick={() => dialog.current.close()}>Close</button>
      </div>
      <div className="schedule-weeks">
        {weeks.map((days) => {
          const first = days[0];
          const range = shortDate.formatRange(Date.parse(first.date), Date.parse(days.at(-1).date));
          return (
            <details key={first.week} open={first.week === selected.week}>
              <summary>
                Week {first.week} · {range}
                <span>{first.phase} · {first.topic}</span>
              </summary>
              {days.map((day) => (
                <button type="button" key={day.date} aria-current={selected === day ? "date" : undefined}
                  onClick={() => { onChoose(day); dialog.current.close(); }}>
                  {formatDay(day)}
                  <span>{day.tasks.length ? day.tasks.map((task) => taskTitle(task, day)).join(" · ") : day.note}</span>
                </button>
              ))}
            </details>
          );
        })}
      </div>
    </dialog>
  );
}

export default function TodaysDrills({ assignment, onOpen, onExit }) {
  const today = useToday();
  const [preview, setPreview] = useState(null);
  const [showSchedule, setShowSchedule] = useState(false);
  const heading = useRef(null);
  const initialDate = today < STUDY_START ? STUDY_START : today > STUDY_END ? STUDY_END : today;
  const day = assignment?.day ?? preview ?? studySchedule.find((item) => item.date === initialDate);
  const dayIndex = studySchedule.indexOf(day);
  const isToday = day.date === today;
  const daysLeft = (Date.parse("2027-07-27") - Date.parse(today)) / 86400000;
  const choose = (next) => setPreview(next.date === initialDate ? null : next);
  const start = (index) => onOpen(questions.get(day.tasks[index].id), day, index);

  if (assignment) {
    const next = assignment.index + 1;
    const last = next === day.tasks.length;
    const exit = () => {
      choose(day);
      onExit();
      requestAnimationFrame(() => heading.current?.focus());
    };
    return (
      <section className="panel daily-session daily-row" aria-label="Today's Drills">
        <button type="button" className="daily-link" onClick={exit}>← Back to schedule</button>
        <strong aria-live="polite">{shortDate.format(Date.parse(day.date))} · {next} of {day.tasks.length}</strong>
        <button type="button" onClick={last ? exit : () => start(next)}>
          {last ? "Finish session" : "Next drill →"}
        </button>
      </section>
    );
  }

  return (
    <section className="panel daily-panel" aria-label="Today's Drills">
      <div className="daily-row">
        <h2 ref={heading} tabIndex={-1}>Today's Drills</h2>
        <span className="daily-count">
          {today < STUDY_START ? "Starts January 4, 2027" : today > STUDY_END ? "Plan ended July 26, 2027"
            : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} until the Florida Bar`}
        </span>
        <button type="button" className="daily-link" aria-haspopup="dialog"
          onClick={() => setShowSchedule(true)}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M7 3v4M17 3v4M3 10h18" />
          </svg>
          View schedule
        </button>
      </div>
      <div className="daily-body">
        <div className="daily-date">
          <div className="daily-row">
            <button type="button" className="day-arrow" aria-label="Previous day" disabled={!dayIndex}
              onClick={() => choose(studySchedule[dayIndex - 1])}>‹</button>
            <strong aria-live="polite">{formatDay(day)}</strong>
            <button type="button" className="day-arrow" aria-label="Next day"
              disabled={dayIndex === studySchedule.length - 1}
              onClick={() => choose(studySchedule[dayIndex + 1])}>›</button>
          </div>
          <p>Week {day.week} · {day.phase} · {day.topic}</p>
          <div className="daily-actions">
            {day.tasks.length > 0 && (
              <button type="button" onClick={() => start(0)}>{isToday ? "Start Today's Drills" : "Start drills"}</button>
            )}
            {preview && (
              <button type="button" className="daily-link" onClick={() => setPreview(null)}>
                {initialDate === today ? "Today" : "Reset date"}
              </button>
            )}
          </div>
        </div>
        <div className="daily-agenda">
          {day.tasks.length > 0 && (
            <ol>
              {day.tasks.map((task, index) => (
                <li key={task.id}>
                  <button type="button" onClick={() => start(index)}>
                    <span aria-hidden="true">{index + 1}</span>
                    {taskTitle(task, day)}
                    {task.kind !== "new" && <small>{task.kind === "list" ? "List" : "Review"}</small>}
                  </button>
                </li>
              ))}
            </ol>
          )}
          {day.note && <p>{day.note}</p>}
        </div>
      </div>
      {showSchedule && <ScheduleDialog selected={day} onChoose={choose} onClose={() => setShowSchedule(false)} />}
    </section>
  );
}
