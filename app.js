import { MyCustomPromise } from "./promise.js";

const promise = new MyCustomPromise((resolve, reject) => {
    setTimeout(() => {
        resolve("Success!");
        reject(new Error("Error"));
    }, 1000);
});

promise
    .then((data) => {
        console.log(data);
        throw new Error("Error!");
    })
    .catch((err) => console.log(err.message ?? err));