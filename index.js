import fs from "fs";
import { ContactsMap } from "./contacts.js";
import { convertDate } from "./convertDate.js";
import { formatResultMessage } from "./formatResultMessage.js";
import { groupMessagesByPersonAndShift } from "./groupMessagesByPersonAndShift.js";
import { sortPersonsByTotalShifts } from "./sortPersonsByTotalShifts.js";

let messages;

try {
  messages = fs.readFileSync('messages.txt', 'utf8');
} catch (err) {
  console.error('Erro ao ler o arquivo:', err);
}

const arrayMessages = messages.split('\n');

const messageHandling = arrayMessages.map(message => message.slice(0, -2));

const objectMessages = messageHandling.map(message => {
    const dateAndMessage = message.split(" - ");
    
    const time = convertDate(dateAndMessage[0]);
    
    const dateAndHour = dateAndMessage[0].split(" ");
    const date = dateAndHour[0];
    const hour = Number(dateAndHour[1].substring(0,2));
    const hourAndMinute = dateAndHour[1];

    const person = dateAndMessage[1].substring(0, dateAndMessage[1].indexOf(":"));

    const personName = ContactsMap.get(person) ?? person;

    return {
        time,
        date,
        hour,
        hourAndMinute,
        personName,
    }
});

const messageWithoutAdmin = objectMessages.filter(message => message.personName !== "admin");

const result = groupMessagesByPersonAndShift(messageWithoutAdmin);
const resultOrder = sortPersonsByTotalShifts(result);
const formatText = formatResultMessage(resultOrder, false);

console.log(formatText);
