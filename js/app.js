

function getMinutes(seconds) {
    const s = seconds % 60;
    const m = (seconds - s) / 60;
    return `${m}daqiqa ${s} soniya`
}


function n (num){
    const id = setInterval(() => {
        console.log(getMinutes(num));
        num--;
        if (num === 0) {
            clearInterval(id);
        }
    }, 1000);
}
n(120)