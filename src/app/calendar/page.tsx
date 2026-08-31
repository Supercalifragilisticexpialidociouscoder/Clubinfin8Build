'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, List } from 'lucide-react';
import { motion } from 'framer-motion';
import { events } from '@/data/events';
import { clubThemes } from '@/app/clubs/clubThemes';
import styles from './page.module.css';

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function CalendarPage() {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(7); // August

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  const getEventsForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date === dateStr || (e.endDate && dateStr >= e.date && dateStr <= e.endDate));
  };

  const prevMonth = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); };
  const nextMonth = () => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); };
  const goToToday = () => { const now = new Date(); setMonth(now.getMonth()); setYear(now.getFullYear()); };

  const today = new Date();
  const isToday = (day: number) => today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className={styles.container}>
          <h1 className={styles.pageTitle}>EVENT CALENDAR</h1>
          <p className={styles.pageSubtitle}>Stay on top of all events across Club Infin8.</p>
        </div>
      </div>
      
      <div className={styles.container}>
        <div className={styles.calendarCard}>
          <div className={styles.calNav}>
            <div className={styles.navGroup}>
              <button className={styles.navBtn} onClick={prevMonth}><ChevronLeft size={20} /></button>
              <button className={styles.navBtnText} onClick={goToToday}>TODAY</button>
              <button className={styles.navBtn} onClick={nextMonth}><ChevronRight size={20} /></button>
            </div>
            <h2 className={styles.monthTitle}>{monthNames[month]} {year}</h2>
            <div className={styles.navGroup}>
              <button className={styles.navBtn}><CalendarIcon size={18} /></button>
              <button className={styles.navBtn}><List size={18} /></button>
            </div>
          </div>
          
          <div className={styles.calGrid}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className={styles.dayHeader}>{d}</div>
            ))}
            {blanks.map(b => <div key={`b-${b}`} className={`${styles.dayCell} ${styles.emptyDay}`} />)}
            {days.map(day => {
              const dayEvents = getEventsForDay(day);
              const isCurrentDay = isToday(day);
              return (
                <div 
                  key={day} 
                  className={`${styles.dayCell} ${isCurrentDay ? styles.today : ''} ${dayEvents.length === 0 ? styles.emptyDay : ''}`}
                >
                  <span className={styles.dayNumber}>{day}</span>
                  
                  <div className={styles.eventListContainer}>
                    {dayEvents.map(e => {
                      const theme = clubThemes[e.clubId] || { primary: '#5B8CFF' }; // fallback to technical blue
                      const eventColor = theme.primary;
                      return (
                        <div 
                          key={e.id} 
                          className={styles.eventBlock}
                          style={{ '--event-color': eventColor } as React.CSSProperties}
                        >
                          <span className={styles.eventClubName}>
                            <span className={styles.eventIndicator} /> {e.clubName}
                          </span>
                          <span className={styles.eventTitle}>{e.title}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
