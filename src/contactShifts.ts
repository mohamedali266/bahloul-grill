const berlinHour = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin',
  hour: '2-digit',
  hourCycle: 'h23',
});

export const eveningContact = { countryCode: '+49', phoneNumber: '176 80031847' };

export function getContactShift(date: Date): 'morning' | 'evening' | 'closed' {
  const hour = Number(berlinHour.format(date));
  if (hour >= 16) return 'evening';
  if (hour >= 10) return 'morning';
  return 'closed';
}
