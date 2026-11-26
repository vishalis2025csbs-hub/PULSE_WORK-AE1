
alert("Welcome to System Status Checker!");

const updateBanner = (message, status) => {
    const banner = document.getElementById("banner");

    banner.innerText = message;
    banner.className = status;
};

const checkStatus = () => {

    updateBanner("System is Checking...", "checking");

    new Promise((resolve, reject) => {

        setTimeout(() => {

            let online = Math.random() > 0.5;

            if (online) {
                resolve("System is Online");
            } else {
                reject("System is Offline");
            }

        }, 2000);

    })
    .then((message) => {
        updateBanner(message, "online");
    })
    .catch((message) => {
        updateBanner(message, "offline");
    });
};
