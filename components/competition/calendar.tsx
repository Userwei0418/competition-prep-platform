'use client';

import { useRef, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { dayOffset, eventOrder, recordMilestones, shortDate, type LedgerRecord, type Milestone } from '../../lib/ledger';

export interface CalendarEvent extends Milestone {
  record: LedgerRecord;
}

export function eventsFor(records: LedgerRecord[]): CalendarEvent[] {
  return records
    .filter(record => !record.archived)
    .flatMap(record => recordMilestones(record).map(event => ({ ...event, record })))
    .sort(eventOrder);
}

function firstEventDay(events: CalendarEvent[], month: string, from = `${month}-01`) {
  return events.find(event => event.date >= from && event.date.startsWith(month))?.date;
}

function eventTitle(record: LedgerRecord) {
  const [title, track] = record.title.split('｜');
  return title === '蓝桥杯' && track ? `蓝桥杯 · ${track}` : title;
}

function monthMove(month: string, step: number) {
  const date = new Date(`${month}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + step);
  return date.toISOString().slice(0, 7);
}

export function MonthCalendar({
  records,
  today,
  onOpen,
}: {
  records: LedgerRecord[];
  today: string;
  onOpen: (record: LedgerRecord) => void;
}) {
  const schedule = eventsFor(records);
  const [month, setMonth] = useState(today.slice(0, 7));
  const [selected, setSelected] = useState(() => firstEventDay(schedule, today.slice(0, 7), today) ?? today);
  const [kind, setKind] = useState('all');
  const dayPanelRef = useRef<HTMLDivElement>(null);

  const first = `${month}-01`;
  const firstDay = new Date(`${first}T00:00:00Z`).getUTCDay();
  const gridStart = dayOffset(first, -((firstDay + 6) % 7));
  const dates = Array.from({ length: 42 }, (_, index) => dayOffset(gridStart, index));
  const events = schedule.filter(event => kind === 'all' || event.kind === kind);

  const eventsByDay = new Map<string, CalendarEvent[]>();
  for (const event of events) {
    const day = eventsByDay.get(event.date) ?? [];
    day.push(event);
    eventsByDay.set(event.date, day);
  }

  function changeMonth(step: number) {
    const next = monthMove(month, step);
    setMonth(next);
    const from = next === today.slice(0, 7) ? today : `${next}-01`;
    setSelected(firstEventDay(events, next, from) ?? from);
  }

  const dayEvents = eventsByDay.get(selected) ?? [];

  return (
    <section className="calendar-layout">
      <div className="calendar-panel">
        <div className="calendar-toolbar">
          <h2>
            <strong>{Number(month.slice(5, 7))} 月</strong>
            <span>{month.slice(0, 4)} 年</span>
          </h2>
          <div className="calendar-controls">
            <button className="icon-button" aria-label="上个月" onClick={() => changeMonth(-1)}>
              <ChevronLeft size={19} />
            </button>
            <button
              className="button small"
              onClick={() => {
                setMonth(today.slice(0, 7));
                setSelected(today);
              }}
            >
              今天
            </button>
            <button className="icon-button" aria-label="下个月" onClick={() => changeMonth(1)}>
              <ChevronRight size={19} />
            </button>
          </div>
        </div>

        <div className="calendar-legend">
          {[
            ['all', '全部节点'],
            ['deadline', '报名／交稿截止'],
            ['competition', '比赛／评审日'],
          ].map(([id, label]) => (
            <button key={id} className="mini-tab" aria-pressed={kind === id} onClick={() => setKind(id)}>
              {id !== 'all' && <i className={`dot ${id}`} aria-hidden="true" />}
              {label}
            </button>
          ))}
        </div>

        <div className="calendar-grid" aria-label="赛事月历">
          {['一', '二', '三', '四', '五', '六', '日'].map(day => (
            <div key={day} className="weekday">
              {day}
            </div>
          ))}
          {dates.map(date => {
            const entries = eventsByDay.get(date) ?? [];
            return (
              <button
                type="button"
                key={date}
                className={`day ${date.startsWith(month) ? '' : 'other-month'}`}
                aria-pressed={date === selected}
                aria-label={`${date}，${entries.length} 个节点`}
                onClick={() => {
                  setSelected(date);
                  if (!date.startsWith(month)) setMonth(date.slice(0, 7));
                  if (entries.length > 0 && window.innerWidth <= 900) {
                    requestAnimationFrame(() => {
                      dayPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    });
                  }
                }}
              >
                <span className={date === today ? 'today-number' : ''}>{Number(date.slice(8))}</span>
                {entries.length > 0 && (
                  <>
                    <span className="day-markers" aria-hidden="true">
                      {entries.some(event => event.kind === 'deadline') && <i className="dot deadline" />}
                      {entries.some(event => event.kind === 'competition') && <i className="dot competition" />}
                    </span>
                    <span className="day-previews" aria-hidden="true">
                      {entries.slice(0, 2).map((event, index) => (
                        <span key={index} className={`day-preview ${event.kind}`}>
                          {eventTitle(event.record)}
                        </span>
                      ))}
                      {entries.length > 2 && <span className="day-more">另 {entries.length - 2} 条</span>}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div ref={dayPanelRef} className="calendar-panel day-panel" aria-live="polite">
        <div className="card-heading">
          <span className="section-icon">
            <CalendarDays size={19} />
          </span>
          <h2>{shortDate(selected)}</h2>
          {dayEvents.length > 0 && <span className="day-count">{dayEvents.length} 个节点</span>}
        </div>
        {dayEvents.length ? (
          <div className="day-events">
            {dayEvents.map((event, index) => (
              <button
                className="day-event"
                key={`${event.record.id}-${event.date}-${index}`}
                onClick={() => onOpen(event.record)}
              >
                <span className={`event-type ${event.kind}`}>
                  {event.kind === 'deadline' ? '截止' : '比赛'}
                  {event.tentative ? ' · 暂定' : ''}
                  {event.time ? ` · ${event.time}` : ''}
                </span>
                <strong>{event.record.title}</strong>
                <span>{event.label} · 点击查看备赛指南</span>
              </button>
            ))}
          </div>
        ) : (
          <p className="empty compact">当天暂无已公布日期的报名或比赛节点。</p>
        )}
      </div>
    </section>
  );
}
