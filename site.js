"use strict";
const page = document.body.dataset.page;
const $ = s => document.querySelector(s);
const esc = value => String(value ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const photo = name => "images/" + encodeURIComponent(name);
const nav = {index:"ホーム",Prog:"プログラム",Modeling:"モデリング",TutorialGame:"ゲーム",Event:"イベント",Activities:"活動場所",Equipment:"機材"};
const star = '<svg viewBox="0 0 48 48" width="42" height="42" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="24" cy="24" r="16"/><path d="M24 1L27 21 47 24 27 27 24 47 21 27 1 24 21 21Z" fill="currentColor"/><path d="M10 10L38 38M38 10L10 38"/><circle cx="38" cy="10" r="2" fill="currentColor"/></svg>';
const logo = '<a class="logo" href="index.html">'+star+'氷堂館</a>';
const all = [...programs,...models];
const gallery = [...all,...reports];
const featured = all.filter(w=>w.featured).sort((a,b)=>a.featured-b.featured);
const link = ([label,url]) => /^https?:\/\//.test(url)
  ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`
  : `<a href="${esc(url)}">${esc(label)} →</a>`;
const heading = (en,ja) => `<div class="heading"><small>${en}</small><h2>${ja}</h2></div>`;
function cards(items) {
  return items.map(w=>`<button class="card" data-id="${gallery.indexOf(w)}">
    <img loading="lazy" src="${photo(w.images[0])}" alt="">
    <span><small>${programs.includes(w)?"PROGRAM":models.includes(w)?"3D MODEL":"ACTIVITY"}${w.category?"　/　"+esc(w.category):""}</small>
    <strong>${esc(w.title)}</strong></span></button>`).join("");
}
function timeline(items) {
  return items.map(e=>{
    const date=e.match(/^\d{4}年(?:~\d{4}年|\s*\d+月)?/)?.[0] || "";
    return `<li><time>${esc(date)}</time><div>${esc(e.slice(date.length))}</div></li>`;
  }).join("");
}
function home() {
  return `<div class="hero">
    <div class="bio"><small>AKINO’S PORTFOLIO</small>
      <h1>${esc(profile.name)}</h1><div class="roman">${esc(profile.english)}</div>
      <p>${esc(profile.intro)}</p>
      <div class="actions"><a class="primary" href="Works.html">作品一覧を見る　→</a><a href="#profile">自己紹介　↓</a></div>
    </div>
    <div class="orbit"><img src="${photo(profile.photo)}" alt="${esc(profile.name)}のアバター"><i>✦</i><i>✦</i></div>
  </div>
  <section><div class="row">${heading("SELECTED WORKS","ピックアップ")}<a href="Works.html">すべての作品　→</a></div>
    <div class="grid">${cards(featured)}</div></section>
  <section><div class="row">${heading("RECENT EVENTS","最近の活動")}<a href="Event.html">活動履歴　→</a></div>
    <ol>${timeline(events.slice(0,3))}</ol></section>
  <section id="profile">${heading("ABOUT ME","自己紹介")}<p>${esc(profile.about)}</p>
    <dl><dt>好きなもの</dt><dd>${esc(profile.interests)}</dd><dt>使用言語</dt><dd>${esc(profile.skills)}</dd></dl>
    <div class="actions">${link(["2021年末の進捗動画",profile.video])}<a href="Activities.html">活動場所　→</a></div>
  </section>
  ${profile.mission?.length ? `<section id="mission">${heading("MY VISION","活動に込める思い")}
    ${profile.mission.map(line => `<p>${esc(line)}</p>`).join("")}
  </section>` : ""}`;
}
function content() {
  if(page==="index") return home();
  if(page==="Event") return `<ol>${timeline(events)}</ol>`;
  if(page==="Activities") return `<div class="links">${activities.map(link).join("")}</div><section>${heading("ON SITE","配信・展示の記録")}<div class="grid">${cards(reports)}</div></section>`;
  if(page==="Equipment") return equipment.map(w=>`<details><summary>${esc(w.title)}</summary><p>${esc(w.lines.join("\n"))}</p></details>`).join("")+
    '<div class="actions"><a href="images/Server@2x.JPG">サーバー写真 ↗</a><a href="images/2024統合システム@2x.jpg">メインPCの統合システム図 ↗</a></div>';
  if(page==="TutorialGame") return `<h2>Unity_VRM_Move_Test00</h2><p>UnityとVRMを使ったチュートリアルゲームです。PCでのプレイをおすすめします。</p>
    <div class="actions"><button class="primary" id="play">ゲームを起動　▶</button><a href="Game/index.html" target="_blank" rel="noopener">別タブで開く ↗</a></div><div id="stage"></div>`;
  return '<div class="tools"><div id="filters"></div><input type="search" placeholder="作品名・説明で検索" aria-label="作品を検索"></div><p aria-live="polite" id="count"></p><div class="grid" id="results"></div>';
}
document.body.insertAdjacentHTML("beforeend",`<header><div class="wrap row">${logo}
  <button id="menu" aria-controls="nav" aria-expanded="false">メニュー ☰</button>
  <nav id="nav">${Object.entries(nav).map(([id,name])=>`<a href="${id}.html" ${id===page?'aria-current="page"':""}>${name}</a>`).join("")}</nav></div></header>
  <main class="wrap">${page==="index"?"":`<small>${({Prog:"PROGRAMS",Modeling:"3D MODELING",TutorialGame:"UNITY WEBGL",Activities:"LINKS",Equipment:"EQUIPMENT",Event:"EVENTS",Works:"ALL WORKS"})[page]}</small><h1>${nav[page]||"作品一覧"}</h1>`}${content()}</main>
  <footer class="wrap row">${logo}<a href="#">ページ上部へ ↑</a></footer>
  <dialog aria-labelledby="workTitle"><form method="dialog"><button aria-label="閉じる">✕</button></form><article></article></dialog>`);
$("#menu").onclick=e=>{
  const open=$("#nav").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded",open);
  e.currentTarget.textContent=open?"閉じる ✕":"メニュー ☰";
};
if($("#results")){
  const items=page==="Prog"?programs:page==="Modeling"?models:all;
  const cats=["すべて",...new Set(items.map(w=>w.category))];
  let chosen=0;
  function filter(){
    const q=$("input").value.trim().toLowerCase();
    const list=items.filter(w=>(!chosen||w.category===cats[chosen])&&
      [w.title,w.description,w.category].join(" ").toLowerCase().includes(q));
    $("#results").innerHTML=cards(list);
    $("#count").textContent=list.length?list.length+" 件の作品":"該当する作品がありません。検索条件を変更してください。";
    document.querySelectorAll("#filters button").forEach((b,i)=>b.setAttribute("aria-pressed",i===chosen));
  }
  $("#filters").innerHTML=cats.map(c=>`<button>${esc(c)}</button>`).join("");
  document.querySelectorAll("#filters button").forEach((b,i)=>b.onclick=()=>{chosen=i;filter()});
  $("input").oninput=filter;
  filter();
}
const modal=$("dialog");
modal.onclick=e=>{if(e.target===modal)modal.close()};
$("main").onclick=e=>{
  const card=e.target.closest(".card");
  if(!card)return;
  const w=gallery[card.dataset.id];
  $("article").innerHTML=`<h2 id="workTitle">${esc(w.title)}</h2><p>${esc(w.description)}</p>
    <div class="actions">${(w.links||[]).map(link).join("")}</div>
    ${w.images.map(n=>`<a href="${photo(n)}" target="_blank" rel="noopener"><img src="${photo(n)}" alt="${esc(w.title)}を原寸で開く"></a>`).join("")}`;
  modal.showModal();
  modal.scrollTop=0;
};
if($("#play"))$("#play").onclick=()=>{
  $("#stage").innerHTML='<iframe title="Unity VRM" src="Game/index.html" allowfullscreen></iframe>';
  $("#play").textContent="再起動";
};
