var btc = document.getElementById("bitcoin");
var eth = document.getElementById("ethereum");
var doge = document.getElementById("dogecoin");

var settings = {
    "async": true,
    "crossDomain": true,
    "url": "https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&ids=bitcoin,ethereum,dogecoin&include_24hr_change=true",
    "method": "GET",
    "headers": {}
}

function priceColor(element, data) {
    var change = data.usd_24h_change;
    var changeS = element.parentElement.querySelector(".changeS");

    if (change >= 0) {
        element.classList.add("up");
        changeS.classList.add("up");
        changeS.textContent = "▲";
    } else {
        element.classList.add("down");
        changeS.classList.add("down");
        changeS.textContent = "▼";
    }
}

$.ajax(settings).done(function (response) {
    btc.innerHTML = response.bitcoin.usd;
    eth.innerHTML = response.ethereum.usd;
    doge.innerHTML = response.dogecoin.usd;

    priceColor(btc, response.bitcoin);
    priceColor(eth, response.ethereum);
    priceColor(doge, response.dogecoin);
});