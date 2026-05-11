window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script23 = function()
{
  const url = "https://script.google.com/macros/s/AKfycbynGyjv4X8fs3vqiR9QXXSLRWeGnTP7UelEOCl8NFAkr683e8RvSn2poAbH_C25ahg-sg/exec";

const player = GetPlayer();
let teamName = player.GetVar("TeamName");  // Get team name

// Get individual score variables
let score_1 = player.GetVar("Score_1");
let score_2 = player.GetVar("Score_2");
let score_3 = player.GetVar("Score_3");
let score_4 = player.GetVar("Score_4");
let score_5 = player.GetVar("Score_5");
let score_6 = player.GetVar("Score_6");
let score_7 = player.GetVar("Score_7");
let score_8 = player.GetVar("Score_8");
let score_9 = player.GetVar("Score_9");

fetch(url, {
  method: 'POST',
  mode: 'no-cors',
  cache: 'no-cache',
  headers: { 'Content-Type': 'application/json' },
  redirect: 'follow',
  body: JSON.stringify({
    team: teamName,
    score1: score_1,
    score2: score_2,
    score3: score_3,
    score4: score_4,
    score5: score_5,
    score6: score_6,
    score7: score_7,
    score8: score_8,
    score9: score_9
  })
});
}

window.Script24 = function()
{
  const url = "https://script.google.com/macros/s/AKfycbyQlCG8sCWHajIDcV8kQpchNcHAW3np6lGcwjdONM_DPnnTM_FZXj0lru1C_Wx1oXLi5A/exec";

const player = GetPlayer();

let teamName = player.GetVar("TeamName");
let score = player.GetVar("Score_3"); // your existing variable

fetch(url, {
  method: 'POST',
  mode: 'no-cors',
  cache: 'no-cache',
  headers: { 'Content-Type': 'application/json' },
  redirect: 'follow',
  body: JSON.stringify({
    team: teamName,
    station: "Website",
    score: score
  })
});
}

window.Script25 = function()
{
  const url = "https://script.google.com/macros/s/AKfycbyQlCG8sCWHajIDcV8kQpchNcHAW3np6lGcwjdONM_DPnnTM_FZXj0lru1C_Wx1oXLi5A/exec";

const player = GetPlayer();

let teamName = player.GetVar("TeamName");
let score = player.GetVar("Score_5"); // your existing variable

fetch(url, {
  method: 'POST',
  mode: 'no-cors',
  cache: 'no-cache',
  headers: { 'Content-Type': 'application/json' },
  redirect: 'follow',
  body: JSON.stringify({
    team: teamName,
    station: "Dos Donts",
    score: score
  })
});
}

window.Script26 = function()
{
  const url = "https://script.google.com/macros/s/AKfycbyQlCG8sCWHajIDcV8kQpchNcHAW3np6lGcwjdONM_DPnnTM_FZXj0lru1C_Wx1oXLi5A/exec";

const player = GetPlayer();

let teamName = player.GetVar("TeamName");
let score = player.GetVar("Score_6"); // your existing variable

fetch(url, {
  method: 'POST',
  mode: 'no-cors',
  cache: 'no-cache',
  headers: { 'Content-Type': 'application/json' },
  redirect: 'follow',
  body: JSON.stringify({
    team: teamName,
    station: "LibCAL",
    score: score
  })
});
}

window.Script27 = function()
{
  const url = "https://script.google.com/macros/s/AKfycbyQlCG8sCWHajIDcV8kQpchNcHAW3np6lGcwjdONM_DPnnTM_FZXj0lru1C_Wx1oXLi5A/exec";

const player = GetPlayer();

let teamName = player.GetVar("TeamName");
let score = player.GetVar("Score_7"); // your existing variable

fetch(url, {
  method: 'POST',
  mode: 'no-cors',
  cache: 'no-cache',
  headers: { 'Content-Type': 'application/json' },
  redirect: 'follow',
  body: JSON.stringify({
    team: teamName,
    station: "Book Hunt",
    score: score
  })
});
}

window.Script28 = function()
{
  const url = "https://script.google.com/macros/s/AKfycbyQlCG8sCWHajIDcV8kQpchNcHAW3np6lGcwjdONM_DPnnTM_FZXj0lru1C_Wx1oXLi5A/exec";

const player = GetPlayer();

let teamName = player.GetVar("TeamName");
let score = player.GetVar("Score_7"); // your existing variable

fetch(url, {
  method: 'POST',
  mode: 'no-cors',
  cache: 'no-cache',
  headers: { 'Content-Type': 'application/json' },
  redirect: 'follow',
  body: JSON.stringify({
    team: teamName,
    station: "Book Hunt",
    score: score
  })
});
}

window.Script29 = function()
{
  const url = "https://script.google.com/macros/s/AKfycbyQlCG8sCWHajIDcV8kQpchNcHAW3np6lGcwjdONM_DPnnTM_FZXj0lru1C_Wx1oXLi5A/exec";

const player = GetPlayer();

let teamName = player.GetVar("TeamName");
let score = player.GetVar("Score_7"); // your existing variable

fetch(url, {
  method: 'POST',
  mode: 'no-cors',
  cache: 'no-cache',
  headers: { 'Content-Type': 'application/json' },
  redirect: 'follow',
  body: JSON.stringify({
    team: teamName,
    station: "Book Hunt",
    score: score
  })
});
}

window.Script30 = function()
{
  const url = "https://script.google.com/macros/s/AKfycbyQlCG8sCWHajIDcV8kQpchNcHAW3np6lGcwjdONM_DPnnTM_FZXj0lru1C_Wx1oXLi5A/exec";

const player = GetPlayer();

let teamName = player.GetVar("TeamName");
let score = player.GetVar("Score_7"); // your existing variable

fetch(url, {
  method: 'POST',
  mode: 'no-cors',
  cache: 'no-cache',
  headers: { 'Content-Type': 'application/json' },
  redirect: 'follow',
  body: JSON.stringify({
    team: teamName,
    station: "Book Hunt",
    score: score
  })
});
}

window.Script31 = function()
{
  const url = "https://script.google.com/macros/s/AKfycbyQlCG8sCWHajIDcV8kQpchNcHAW3np6lGcwjdONM_DPnnTM_FZXj0lru1C_Wx1oXLi5A/exec";

const player = GetPlayer();

let teamName = player.GetVar("TeamName");
let score = player.GetVar("Score_7"); // your existing variable

fetch(url, {
  method: 'POST',
  mode: 'no-cors',
  cache: 'no-cache',
  headers: { 'Content-Type': 'application/json' },
  redirect: 'follow',
  body: JSON.stringify({
    team: teamName,
    station: "Book Hunt",
    score: score
  })
});
}

window.Script32 = function()
{
  const url = "https://script.google.com/macros/s/AKfycbyQlCG8sCWHajIDcV8kQpchNcHAW3np6lGcwjdONM_DPnnTM_FZXj0lru1C_Wx1oXLi5A/exec";

const player = GetPlayer();

let teamName = player.GetVar("TeamName");
let score = player.GetVar("Score_7"); // your existing variable

fetch(url, {
  method: 'POST',
  mode: 'no-cors',
  cache: 'no-cache',
  headers: { 'Content-Type': 'application/json' },
  redirect: 'follow',
  body: JSON.stringify({
    team: teamName,
    station: "Book Hunt",
    score: score
  })
});
}

window.Script33 = function()
{
  const url = "https://script.google.com/macros/s/AKfycbyQlCG8sCWHajIDcV8kQpchNcHAW3np6lGcwjdONM_DPnnTM_FZXj0lru1C_Wx1oXLi5A/exec";

const player = GetPlayer();

let teamName = player.GetVar("TeamName");
let score = player.GetVar("Score_7"); // your existing variable

fetch(url, {
  method: 'POST',
  mode: 'no-cors',
  cache: 'no-cache',
  headers: { 'Content-Type': 'application/json' },
  redirect: 'follow',
  body: JSON.stringify({
    team: teamName,
    station: "Book Hunt",
    score: score
  })
});
}

};
