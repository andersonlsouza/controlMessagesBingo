import fs from "fs";

let contacts;

try {
  contacts = fs.readFileSync('contacts.txt', 'utf8');
} catch (err) {
  console.error('Erro ao ler o arquivo:', err);
}

const contactAndName = contacts.split("\r\n");

export const ContactsMap = new Map(contactAndName.map(element => element.split(", ")));