import { EventEmitter } from './EventEmitter';

export const obj = {
    count: 0,
    subscribe() {
        this.handleClick = () => {
            this.count++;
        };
        EventEmitter.on('click', this.handleClick);
    },
    unsubscribe() {
        EventEmitter.off('click', this.handleClick);
    },
};

export const obj1 = {
    first(...args) {
        this.second(...args.reverse());
    },
    second() {
        // здесь ничего писать не нужно
    },
};
