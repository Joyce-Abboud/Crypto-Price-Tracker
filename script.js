var btc = document.getElementById("bitcoin");
var eth = document.getElementById("ethereum");
var doge = document.getElementById("dogecoin");
var top100Coins = [];

const body = document.querySelector("body");

var settings = {
    "async": true,
    "crossDomain": true,
    "url": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&price_change_percentage=24h",
    "method": "GET",
    "headers": {}
};

function priceColor(element, change, changeEl) { // CHANGED: accept change number + optional changeEl
    var changeS = changeEl || (element && element.parentElement && element.parentElement.querySelector(".changes")); // CHANGED: fallback to parent lookup

    element.classList.remove("up", "down"); // CHANGED: clear previous state
    if (changeS) { // CHANGED: guard when no .changes element exists
        changeS.classList.remove("up", "down"); // CHANGED: clear previous state
    }

    if (change >= 0) {
        element.classList.add("up");
        if (changeS) { // CHANGED: guard
            changeS.classList.add("up");
            changeS.textContent = "▲";
        }
    } else {
        element.classList.add("down");
        if (changeS) { // CHANGED: guard
            changeS.classList.add("down");
            changeS.textContent = "▼";
        }
    }
}

$.ajax(settings).done(function (response) {
    top100Coins = response;

    var byId = {};
    for (var i = 0; i < response.length; i++) {
        byId[response[i].id] = response[i];
    }

    btc.innerHTML = byId.bitcoin.current_price;
    eth.innerHTML = byId.ethereum.current_price;
    doge.innerHTML = byId.dogecoin.current_price;

    priceColor(btc, byId.bitcoin.price_change_percentage_24h);
    priceColor(eth, byId.ethereum.price_change_percentage_24h);
    priceColor(doge, byId.dogecoin.price_change_percentage_24h);
});

document.getElementById("explore").addEventListener('click', () => {
    if (document.querySelector(".section")) {
        return;
    }

    const section = document.createElement('section');
    section.classList.add("section");

    const search = document.createElement("div");
    search.classList.add("search");

    const input = document.createElement("input");
    input.classList.add("input");
    input.type = "text";
    input.placeholder = "Search for Cryptocurrency:";

    const searchbtn = document.createElement("button");
    searchbtn.classList.add("searchbtn");
    searchbtn.textContent = "search";

    const searchcontent = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = "Search for top Cryptocurrencies";
    title.classList.add("title");

    const resultcard = document.createElement("div");
    resultcard.classList.add("result");

    const result = document.createElement("p");


    const arrow = document.createElement("span"); // CHANGED: added .changes element for search result
    arrow.classList.add("changes"); // CHANGED

    searchbtn.addEventListener("click", function () {
        var text = input.value.toLowerCase().trim();
        var found = null;

        for (var i = 0; i < top100Coins.length; i++) {
            var coin = top100Coins[i];
            if (
                coin.name.toLowerCase() === text ||
                coin.symbol.toLowerCase() === text ||
                coin.id.toLowerCase() === text
            ) {
                found = coin;
                break;
            }
        }

        if (found) {
            result.classList.add("changeS");
            result.textContent = found.id + " (" + found.symbol.toUpperCase() + "): $" + found.current_price;
            priceColor(result, found.price_change_percentage_24h, arrow); // CHANGED: pass result element, found's own %, and arrow
        } else {
            result.textContent = "Not in the top 100 list.";
            result.classList.remove("up", "down"); // CHANGED: reset stale color on miss
            arrow.textContent = ""; // CHANGED: clear stale arrow on miss
            arrow.classList.remove("up", "down"); // CHANGED
        }
    });
    resultcard.append(result, arrow)
    searchcontent.append(title, resultcard);
    search.append(input, searchbtn);
    section.append(search, searchcontent);
    body.append(section);
});