
let box = document.querySelector("#output");

const promise = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([1, 2, 3, 4]);
        }, 3000);
    });
};

promise()
.then((data) => {
    let filterarr = data.filter((num) => num % 2 === 0);

    return new Promise((resolve) => {
        setTimeout(() => {
            box.textContent = filterarr;
            resolve(filterarr);
        }, 1000);
    });
})
.then((even) => {
    let mularr = even.map((num) => num * 2);

    return new Promise((resolve) => {
        setTimeout(() => {
            box.textContent = mularr;
            resolve(mularr);
        }, 2000);
    });
});
