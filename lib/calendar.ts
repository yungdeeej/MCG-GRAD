export function generateIcsFile(name: string): string {
  const event = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MCG Career College//Graduation 2026//EN',
    'BEGIN:VEVENT',
    'DTSTART:20260601T160000Z',
    'DTEND:20260601T200000Z',
    'SUMMARY:MCG Career College Graduation Ceremony 2026',
    'DESCRIPTION:Congratulations ' + name + '! MCG Career College Graduation Ceremony. Doors open at 10:00 AM MST.',
    'LOCATION:SAIT Heritage Hall (Irene Lewis Atrium)\\, 1301 16 Ave NW\\, Calgary\\, AB',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  return event;
}
