export const groupMessagesByPersonAndShift = (messages) => {
  const result = {};

  messages.forEach(message => {
    const person = message.personName;
    const date = message.date; // "DD/MM/YYYY"
    const hour = message.hour; // Get just the hour as an integer
    const hourAndMinute = message.hourAndMinute;

    let shift;
    if (hour >= 6 && hour < 12) {
      shift = 'manhã';
    } else if (hour >= 12 && hour < 18) {
      shift = 'tarde';
    } else {
      shift = 'noite';
    }

    // Initialize person if not already present
    if (!result[person]) {
      result[person] = {};
    }

    // Initialize date for the person if not already present
    if (!result[person][date]) {
      result[person][date] = {
        manhã: null,
        tarde: null,
        noite: null
      };
    }

    // Only record the first message for that shift and person on that date
    if (result[person][date][shift] === null) {
      result[person][date][shift] = hourAndMinute;
    }
  });

  // Clean up the result to remove nulls and count the shifts
  const finalResult = {};
  for (const person in result) {
    finalResult[person] = {};
    let totalMessages = 0; // Counter for total shifts with messages for this person

    for (const date in result[person]) {
      const dailyShifts = result[person][date];
      const validShifts = {};

      if (dailyShifts.manhã) {
        validShifts.manhã = dailyShifts.manhã;
        totalMessages++;
      }
      if (dailyShifts.tarde) {
        validShifts.tarde = dailyShifts.tarde;
        totalMessages++;
      }
      if (dailyShifts.noite) {
        validShifts.noite = dailyShifts.noite;
        totalMessages++;
      }

      if (Object.keys(validShifts).length > 0) {
        finalResult[person][date] = validShifts;
      }
    }
    // Add a total count for messages across all shifts and days for this person
    finalResult[person].total = totalMessages;
  }

  return finalResult;
}