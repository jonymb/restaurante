class Logger {
    constructor() {
        if (Logger.instance) {
            return Logger.instance;
        }

        Logger.instance = this;
    }

    log(message) {
        console.log(`[LOG]: ${message}`);
    }
}

const instance = new Logger();

export default instance;