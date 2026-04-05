import { createLocalStorage } from "localstorage-ponyfill";

class LocalStorage {
    constructor() {
        this.localStorage = createLocalStorage();
    }

    getItem(key) {
        return this.localStorage.getItem(key);
    }

    setItem(key, value) {
        this.localStorage.setItem(key, value);
    }

    removeItem(key) {
        this.localStorage.removeItem(key);
    }

    getItemBoolean(key) {
        const value = this.localStorage.getItem(key);
        return value === "true";
    }

    setItemBoolean(key, value) {
        this.localStorage.setItem(key, value ? "true" : "false");
    }

    getItemNumber(key) {
        const value = this.localStorage.getItem(key);
        return Number(value);
    }

    setItemNumber(key, value) {
        this.localStorage.setItem(key, value);
    }

    getItemDate(key) {
        const value = this.localStorage.getItem(key);
        return new Date(value);
    }

    setItemDate(key, value) {
        this.localStorage.setItem(key, value.toString());
    }
}

export default new LocalStorage();