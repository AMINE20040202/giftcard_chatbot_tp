import fs from "fs";



export const usersPath = "src/data/users.json";
export const giftCardsPath = "src/data/giftcards.json";
export const faqsPath = "src/data/faqs.json";

export const readJSON = (file) => JSON.parse(fs.readFileSync(file, "utf-8"));
export const writeJSON = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

export const getUsers = () => readJSON(usersPath);
export const saveUsers = (users) => writeJSON(usersPath, users);

export const getGiftCards = () => readJSON(giftCardsPath);
export const saveGiftCards = (cards) => writeJSON(giftCardsPath, cards);


export function validateUser(email) {
    const users = getUsers();
    const user = users.find(u => u.email === email);
    if (user) {
        user.isValidated = true;
        writeJSON(usersPath, users);
        return true;
    }
    return false;
}
export const getFAQs = () => readJSON(faqsPath);