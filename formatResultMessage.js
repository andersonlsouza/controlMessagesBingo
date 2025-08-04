export const formatResultMessage = (result, writeDates) => {
    const personsArray = Object.keys(result).map(personName => {
    const { total, ...dates} = result[personName];

    return {
      name: personName,
      dates: Object.entries(dates),
      total,
    };
  });

  let formatText = ""; 

  personsArray.forEach(person => {
    let textDate = "";

    person.dates.forEach(data => {
        const formatTextDate = `- ${data[0]}`;
        const formatTextHourDay = `\nManhã: ${data[1]["manhã"] || "Não teve"}, Tarde: ${data[1]["tarde"] || "Não teve"}, Noite: ${data[1]["noite"] || "Não teve"}\n`;
        
        textDate = textDate.concat(formatTextDate, formatTextHourDay);
    });

    const allDates = writeDates ? `*Datas:*\n${textDate}`: "";

    const text = `*Nome:* ${person.name}\n${allDates}*Total:* ${person.total}\n\n`

    formatText = formatText.concat(text);
  })

  return formatText;
}