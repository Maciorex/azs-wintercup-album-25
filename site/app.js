'use strict';
const D = window.ALBUM_DATA;
const main = document.querySelector('#main');
const storageKey = 'azs-wintercup-album25-planning-v1';
const chapterPhotos = [
  {key:'layoutHero', label:'Otwarcie'},
  {key:'layoutAction', label:'Kronika sezonu'},
  {key:'layoutPortrait', label:'Chwila dla Ciebie z Winter Cupa'}
];
const chapterImageKeys = chapterPhotos.map((_, index)=>`albumImage${index + 1}`);
const maxChapterImageLength = 300_000;
const earlierPageNotes = [
  {key:'layoutStory', label:'Uwagi do kroniki'},
  {key:'layoutRanking', label:'Uwagi do karty wyników'},
  {key:'layoutMemory', label:'Uwagi do rubryki „Chwila dla Ciebie”'}
];
const interviewFields = ['personName','interviewStatus','interviewLead','interviewDate','interviewTopics','interviewQuestions','interviewNotes','interviewQuotes','interviewFollowup'];
const interviewStatuses = ['Do zaproszenia','Zaproszenie wysłane','Termin ustalony','Rozmowa odbyta','Opracowanie wywiadu','Gotowe'];
const interviewSeeds = [
  {name:'Adam Chrapek',role:'Rywalizacja i pamięć sezonów'},
  {name:'Filip Rzepecki',role:'Wyniki i wspomnienia uczestnika'},
  {name:'Jakub Ilewicz',role:'Wyniki i wspomnienia uczestnika'},
  {name:'Anna Berezik',role:'Wyniki i wspomnienia uczestniczki'},
  {name:'Karolina Klimek',role:'Wyniki i wspomnienia uczestniczki'},
  {name:'Katarzyna Ostrowska',role:'Perspektywa uczestniczki'},
  {name:'Juliusz Mitan',role:'Perspektywa uczestnika'}
];
const interviewAliases = {'ania berezik':'anna berezik','kasia ostrowska':'katarzyna ostrowska','julek mitan':'juliusz mitan'};
const openingTexts = {
  azs: {key:'albumIntroPiekut', author:'Dariusz Piekut'},
  authors: [
    {key:'albumIntroZalewski', author:'Antoni Zalewski'},
    {key:'albumIntroZabski', author:'Maciej Żabski'}
  ]
};
const posterSet=/* POSTER_DATA */[];
function posterGrid(notes,edit=false){
 return `<div class="poster-grid ${edit?'poster-edit':''}">${posterSet.map(({year,url,src})=>{
 const id='poster'+year, label=year+'/'+String(year+1).slice(-2),custom=isChapterImage(notes[id]);
 const pic=`<img src="${custom?notes[id]:src}" alt="Plakat AZS Winter Cup ${label}">`;
 return edit?`<fieldset><legend>${label}</legend>${pic}<a href="${url}" target="_blank" rel="noopener">Oryginał AZS ↗</a>
 <label>Wymień plakat<input type="file" accept="image/jpeg,image/png,image/webp" data-chapter-image="${id}" data-scope="global"></label>
 <span data-image-status role="status"></span><button type="button" class="secondary" data-remove-chapter-image ${custom?'':'hidden'}>Przywróć oryginał</button></fieldset>`:`<figure>${pic}<figcaption>${label}</figcaption></figure>`;
 }).join('')}</div>`;
}

const frontPages=[
 ['Zdjęcie otwierające i logo','albumCoverIdeas','Wybór kadru, plik logo i wskazówki do składu.',['Zdjęcie otwierające','Logo AZS Winter Cup']],
 ['Stopka redakcyjna','albumCredits','Autorzy, redakcja, wydawca i informacje o publikacji.'],
 ['Plakaty poprzednich edycji AZS Winter Cup','albumPosters','12 plakatów z sezonów 2014/15–2025/26. Każdy możesz wymienić osobno.',['Poprzednia plansza · archiwum']],
 ['Zdjęcie z zawodów','albumPhotoFour','Nazwa pliku, link lub opis kadru.',['Fotografia z zawodów']],
 ['Dariusz Piekut','albumIntroPiekut','Po co AZS organizuje ligę dla studentów i co chce zostawić następnemu pokoleniu?'],
 ['Zdjęcie z zawodów','albumPhotoSix','Nazwa pliku, link lub opis kadru.',['Fotografia z zawodów']],
 ['Antoni Zalewski i Maciej Żabski','albumIntro','Czym jest dla nas Winter Cup? Do czego zapraszamy czytelnika?'],
 ['Rafał „Baron” Jachimiak','albumBaron','Pierwsze zimy. Jak wyglądały zawody, zanim cykl się rozrósł?'],
 ['Michał Szypliński','albumSzyplinski','O fotografii i 25 latach z AZS Winter Cup.'],
 ['Andrzej Burzyński','albumBurzynski','Od ustawienia trasy po ostatni przejazd. Jeden dzień pracy na stoku.'],
 ['Robert Krebok','albumKrebok','Jak zmieniała się rywalizacja sportowa i sprzęt zawodników?'],
 ['Adam Olesiński','albumOlesinski','Co sprawia, że kolejne roczniki wracają? Przejście od pierwszej dekady do sezonu 2012/13.']
].map(([title,key,hint,pics=[]],i)=>({title,key,hint,n:i+1,pics:pics.map((label,j)=>({label,id:'frontImage'+(i+1)+(j?'Logo':'')}))}));
for(const n of [5,8,9,10,11,12]){
 const part=frontPages[n-1];
 part.copy=true;
 part.pics.push({id:'frontImage'+n,label:n===9?'Zdjęcie wybrane przez Michała':'Portret lub archiwalna scena'});
}
const galleryNames=['Kala Klimek','Maja Chyla','Ania Berezik','Jakub Ilewicz','Juliusz Mitan','Antek Szczepanik'];
function planned(n,title,hint,labels=['Zdjęcie'],copy=false){
 return {n,title,hint,key:'material'+n,copy,pics:labels.map((label,j)=>({label,id:'frontImage'+n+(j?'Logo':'')}))};
}
const covers=[
 planned('I','Przód okładki','Zdjęcie narciarskie, znak cyklu i oznaczenie jubileuszu.',['Zdjęcie narciarskie','Logo AZS Winter Cup']),
 planned('II','Wewnętrzna strona okładki','Lewa połowa zdjęcia. Wgraj prawą połowę i logo na str. 1.',['Lewy kadr rozkładówki']),
 planned('III','Wewnętrzna strona tylnej okładki','Prawa połowa fotografii ze strony 96. Wybierz ten sam kadr co przy podziękowaniach i wgraj jego prawą część.'),
 planned('IV','Tył okładki','Do ustalenia.')];
const themePairs=[
 ['Pierwszy start','Kto namówił Cię na start?','Co z debiutu pamiętasz lepiej niż wynik?'],
 ['Rywalizacja','Kogo szukało się na liście startowej?','Który pojedynek pamiętacie zupełnie inaczej?'],
 ['Anegdoty','Z czego śmialiście się na mecie?','Kto opowie drugą wersję tej historii?'],
 ['Kulisy','Jak wyglądała podróż na zawody?','Co działo się, zanim ruszył pierwszy zawodnik?'],
 ['Przyjaźnie','Kogo poznałeś na wyciągu?','Gdzie spotykacie się po latach?'],
 ['Co nam zostało','Za czym tęsknisz po ostatnim starcie?','Co powiedziałbyś komuś, kto jutro debiutuje?']
];
const firstYears=[
 ['2002/03','Pierwsza zima. Wśród zwycięzców Agnieszka Bernas i Jacek Rojewski.'],
 ['2003/04','Anna Sośnicka i Grzegorz Axentowicz dopisują po złocie.'],
 ['2004/05','Trzy złota Magdaleny Rumińskiej. W zestawieniu pojawia się dwubój.'],
 ['2005/06','Dorota Siedlecka zdobywa cztery złota. To drugi sezon z dwubojem.'],
 ['2006/07','Krzysztof Czaiński pięć razy staje na najwyższym stopniu podium.'],
 ['2007/08','Hanna Majlert i Marta Berezik kończą zimę z czterema złotami każda.'],
 ['2008/09','Karolina Klimek wygrywa siedem razy.'],
 ['2009/10','Klimek powtarza wynik. Znów siedem zwycięstw.'],
 ['2010/11','Kolejna zima i jeszcze jedno złoto więcej. Osiem zwycięstw Klimek.'],
 ['2011/12','Karolina dokłada sześć złotych medali. W cztery zimy uzbierała ich 28.']
];
const historyPages=['A','B'].map((n,i)=>planned(n,i?'2007/08–2011/12':'2002/03–2006/07','Zdjęcie z pierwszej dekady, miejsce, rok i autor.', ['Archiwum AZS']));
function pageNo(n){return n==='A'?12:n==='B'?13:n===12?14:n===69?71:typeof n==='number'&&n>=72?n+4:n}
function timeline(n,notes,edit=false){
 const offset=n==='A'?0:5;
 return firstYears.slice(offset,offset+5).map(([year,copy],i)=>{
 const k='yearStory'+(offset+i);
 return edit?field('global',k,year+' · '+copy,'Własny tekst zastąpi propozycję.'):`<div class="chrono"><b>${year}</b><span>${e(notes[k]?.trim()||copy)}</span></div>`;
 }).join('');
}
function contents(){
 return `<section class="book-index"><h3>Spis treści</h3><div>${[['Wprowadzenie',1],['Pierwsza dekada',12],...D.seasons.map(s=>[s.fullLabel||s.label,startPage(s)]),['Jubileusz',71],['Winter Cup w liczbach',72],['Tabela medalowa',74],['Legendy Winter Cupu',76],['Wspomnienia',84],['Podziękowania',96]].map(([label,n])=>`<a href="#page-${n}" onclick="event.preventDefault();document.getElementById('page-${n}').scrollIntoView()"><span>${e(label)}</span><b>${n}</b></a>`).join('')}</div></section>`
}
const skResults=/* RACE_DATA */{};
const skLogo='<img class="sk-logo" alt="Stalkant FM" src="data:image/jpeg;base64,STALKANT_LOGO">';
const skLine=`<svg class="sk-line" viewBox="0 0 300 260" aria-hidden="true"><g fill="none" stroke="#7cd8dd" stroke-width="2">${Array.from({length:11},(_,i)=>`<path transform="translate(${i*3} ${i*2})" d="M288 -12C247 40 32 12 74 77S326 120 213 172S-10 188 38 273"/>`).join('')}</g><g stroke="#ffbf00" fill="#ffbf00" stroke-width="3"><path d="M69 68l8 -44m-2 7 28 4 -2 14 -28 -4zM219 155l8 -44m-2 7 28 4 -2 14 -28 -4zM35 236l8 -44m-2 7 28 4 -2 14 -28 -4z"/></g></svg>`;
function skHead(kicker,title){return `<div class="sk-hero">${skLine}<div class="sk-kicker">${kicker}</div><h2>${title}</h2></div>`}
function skScore(){return `<div class="sk-match"><div>Maciej Żabski<strong>14</strong></div><i>VS</i><div>Antoni Zalewski<strong>48</strong></div></div><div class="sk-scoreline">Gigant 7–25　 /　 Slalom 7–23</div>`}
function skTop(size,interactive){
 return skResults.top.slice(0,size).map(([name,n,events,seasons,podium,years,races],i)=>{
 const row=`<span class="sk-num">${String(i+1).padStart(2,'0')}</span><span class="sk-name">${name}<span class="sk-bar"><i style="width:${n/104*100}%"></i></span></span><b>${n}</b><span>${events}</span><span>${podium}</span>`;
 return interactive?`<details name="sk-ranking"><summary class="sk-row">${row}</summary><div class="sk-drill"><b>${seasons} sezonów · starty w kolejnych zimach</b><div class="sk-years">${years.map(([year,k])=>`<span>${year}/${+year+1}<b>${k}</b></span>`).join('')}</div><div class="sk-list" tabindex="0">${races.map(([year,l,u])=>`<a href="${e(u)}" target="_blank" rel="noopener"><b>${year}/${+year+1}</b><span>${e(l)}</span><em>PDF ↗</em></a>`).join('')}</div></div></details>`:`<div class="sk-row">${row}</div>`;
 }).join('')
}
function skRank(size,interactive=false){return `<div class="sk-rank"><div class="sk-row sk-label"><span>#</span><span>Zawodnik</span><span>Starty</span><span>Imprezy</span><span>Podia</span></div>${skTop(size,interactive)}</div>`}
function skRival(){return `<p>Po 220 protokołach znaleźliśmy wreszcie klasyfikację, w której Maciek pokonał Kalę. Wystarczyło policzyć starty. W medalach jest 89 do zera. Przez grzeczność nie podamy dla kogo.</p>`}

function skHistory(){
 const early=[["Małgorzata Michalik", 1, 60], ["Adam Wójtowicz", 1, 58], ["Ludwik Sierpiński", 2, 55], ["Witold Danecki", 2, 48], ["Kasper Leonowicz", 7, 37], ["Michał Szypliński", 10, 33], ["Michał Pawlas", 8, 29], ["Hanna Łaszcz", 4, 33], ["Aleksander Pobikrowski", 1, 34], ["Agnieszka Sikorska", 1, 31], ["Agnieszka Bernas", 16, 10], ["Maciej Chylewski", 1, 21], ["Krzysztof Czaiński", 11, 10], ["Katarzyna Zawarska", 2, 18], ["Hanna Majlert", 12, 8], ["Marta Bosiak", 2, 18], ["Dorota Siedlecka", 9, 10], ["Michał Hellmann", 5, 10], ["Marta Berezik", 7, 8], ["Jakub Gałaszek", 3, 8], ["Małgorzata Cholawo", 2, 6], ["Marta Herda", 2, 6], ["Małgorzata Klepacka", 7, 0], ["Jacek Rojewski", 6, 0], ["Piotr Kalisz", 5, 0], ["Grzegorz Kurek", 5, 0], ["Bartłomiej Witowski", 5, 0], ["Grzegorz Axentowicz", 4, 0], ["Gabriela Bukowska", 4, 0], ["Wojciech Podgórny", 4, 0], ["Andrzej Olczak", 2, 2], ["Maciej Stanisławski", 4, 0], ["Magdalena Lipińska", 3, 0], ["Magdalena Rumińska", 3, 0], ["Agnieszka Schwenk", 1, 2], ["Magdalena Stylińska", 3, 0], ["Marcin Wilczkiewicz", 3, 0], ["Alicja Stępniewska", 1, 2], ["Agnieszka Pejko", 2, 0], ["Andrzej Marasek", 2, 0], ["Rafał Szymura", 2, 0], ["Edyta Nizioł", 1, 1], ["Weronika Wierusz", 2, 0], ["Katarzyna Urban", 2, 0], ["Alicja Gruhn", 2, 0], ["Anna Czempiel", 2, 0], ["Anna Dyląg", 1, 0], ["Fabiana Klofik", 1, 0], ["Zofia Gurba", 1, 0], ["Błażej Kalisz", 1, 0], ["Wojciech Bronowski", 1, 0], ["Anna Sośnicka", 1, 0], ["Grzegorz Całko", 1, 0], ["Lech Gurbiel", 1, 0], ["Maciej Nieć", 1, 0], ["Anna Mondzelewska", 1, 0], ["Dominika Derżecka", 1, 0], ["Iwona Gabriel", 1, 0], ["Katarzyna Szymczyk", 1, 0], ["Magdalena Jarosik", 1, 0], ["Monika Zielińska", 1, 0], ["Filip Peliszko", 1, 0], ["Kacper Puszkiel", 1, 0], ["Michał Przeciechowski", 1, 0], ["Michał Regiel", 1, 0], ["Mikołaj Żukowski", 1, 0], ["Piotr Górka", 1, 0], ["Łukasz Bielecki", 1, 0], ["Agata Siudak", 1, 0], ["Katarzyna Jaszowska", 1, 0], ["Jan Marcinkowski", 1, 0], ["Tomasz Dziedzicki", 1, 0], ["Justyna Dziedzicka", 1, 0], ["Katarzyna Kłopocińska", 1, 0], ["Ewa Axentowicz", 1, 0], ["Jacek Mieszczak", 1, 0]];
 return `<details class="sk-duels"><summary>＋ Od pierwszej zimy · 2002/03–2007/08 · 76 medalistów</summary>
 <p>Organizatorzy odnotowali 214 medali z pierwszych sześciu zim. Każdy potwierdza co najmniej jeden start. W dwóch sezonach (2004/05 i 2005/06) medal za dwubój liczymy ostrożnie tylko raz. Starty bez podium pozostają nieznane.</p>
 <p>W tabeli z albumu X-lecia (s. 36–37) Kala ma 28 złotych, 9 srebrnych i 4 brązowe medale. Wszystkie 41 znajdujemy w 42 startach od 2008/09 do 2011/12. Do tego dochodzi 57 późniejszych startów. Gdyby znalazło się jeszcze pięć wcześniejszych, byłby remis z Maćkiem.</p>
 <div class="sk-list sk-archive" tabindex="0"><div><b>Zawodnik</b><b>Medale do 07/08</b><b>Starty od 08/09</b><b>Minimum</b></div>${early.map(([n,v,t])=>`<div><span>${e(n)}</span><span>${v}</span><span>${t}</span><b>≥ ${v+t}</b></div>`).join('')}</div>
 <p class="sk-note">Połączenie według imienia i nazwiska. Zmiany nazwiska i różnice pisowni mogą zaniżać minimum. Pełne porównanie wymaga list wyników z miejscami poza podium, DNF i DSQ.</p></details>`
}
function skWood(){
 const ranks=[[1,'Katarzyna Ostrowska',15],[2,'Urszula Horeczy',14],[3,'Aleksandra Malinowska',10],[3,'Antoni Szczepanik',10],[3,'Paweł Jaksina',10]];
 return `<div class="sk-wood"><header><svg viewBox="0 0 100 110" aria-hidden="true"><path fill="#6000bc" d="M5 0h30l30 52H35z"/><path fill="#111019" d="M95 0H65L35 52h30z"/><circle cx="50" cy="65" r="42" fill="#f3a133" stroke="#111019" stroke-width="3"/>${[35,29,23,17].map(r=>`<ellipse cx="50" cy="65" rx="${r}" ry="${r-3}" transform="rotate(-32 50 65)" fill="none" stroke="#bf6f19" stroke-width="1.5"/>`).join('')}<text x="50" y="84" text-anchor="middle" style="font:italic 900 56px Stalkant,sans-serif">4</text></svg><h4>Drewniane medale</h4><small>Najwięcej czwartych miejsc<br>2008/09 – 2025/26</small></header><ol>${ranks.map(([place,name,n])=>`<li value="${place}"><b>${place}.</b><span>${name}</span><i aria-hidden="true"><span style="width:${100*n/15}%"></span></i><strong>${n}</strong></li>`).join('')}</ol></div>`
}
function skFinish(){
 const best=[['Zwycięstwa','Maja Chyla',24,'Jakub Ilewicz',30],['Miejsca na podium','Karolina Klimek',48,'Antoni Szczepanik',41],['Starty','Katarzyna Ostrowska',74,'Maciej Żabski',98]];
 return `<h3>Na mecie</h3><div>Około 1 116 osób z 82 uczelni</div><div class="sk-tally"><span><b>18 961</b>czasów</span><span><b>1 501</b>DNF</span><span><b>536</b>DSQ</span></div><div class="sk-finish">${best.map(([label,w,x,m,y])=>`<h5>${label}</h5><div>${w}<strong>${x}</strong></div><div>${m}<strong>${y}</strong></div>`).join('')}</div>`
}
function skClock(){
 return `<div class="sk-clock"><div><strong>4:09,09</strong><b>Nelli Levoniuk · GS 2012</b>Drugi przejazd o 88,98 s szybciej. Na mecie nadal +5:33,56.</div><div><strong>2:31,13</strong><b>Kajetan Szafran · GS 2017</b>Pierwszy przejazd w 48,53 s. Drugi trwał ponad trzy razy tyle. Strata +1:58,21.</div></div>`
}
function skGate(){
 return `<div class="sk-gate"><strong>30.</strong><div><h4>Ostatni gasi światło</h4>Szymon Szczerbik pięć razy ruszał do drugiego przejazdu z 30. czasem. Piotr Karolus i Maciek Żabski po cztery. Maciek zawsze awansował. Z trzydziestego na 27., 24., 29. i 25. miejsce.</div></div>`
}
function recordsPage(){
 const source=(url,txt)=>`<a href="https://wintercup.pl/wp-content/uploads/${url}.pdf" target="_blank" rel="noopener">${txt} ↗</a>`;
 return `<article class="sk sk-web"><div class="sk-sign">${skLogo} AZS Winter Cup × Stalkant FM <span>Album 25-lecia</span></div>
 ${skHead('18 zim　 /　 2008/09 – 2025/26','Zawsze<br><em>na starcie</em>')}
 <div class="sk-versus"><div><strong>104</strong>Maciej Żabski</div><i>VS</i><div><strong>99</strong>Karolina Klimek</div></div>
 ${skRival()}
 <p class="sk-note">Od 2002/03 znamy medalistów. Pełne protokoły mamy od 2008/09. Wynik 104 do 99 dotyczy tych 18 zim.</p>${skHistory()}
 ${skWood()}
 <div class="sk-sub">2012/13 – 2025/26　 /　 14 zim</div><h3>Najdłuższe przejazdy · Harenda</h3>
 ${skClock()}<p>${source('2014/11/1213_12_21_harenda_wyniki_k','Gigant kobiet 2012')}　 ${source('2017/02/170226_harenda_wyniki_m','Gigant mężczyzn 2017')}</p>
 ${skGate()}
 <h3>Statystyki, o które nikt nie prosił</h3>
 <div class="sk-cards">
 <section><strong>+5:33,56</strong><h4>Jeszcze jeden przejazd</h4>Po pierwszym przejeździe giganta Nelli Levoniuk traciła 3:31,02. Po dwóch przejazdach miała czas 6:49,20. Tego samego dnia ukończyła też slalom. ${source('2014/11/1213_12_21_harenda_wyniki_k','Wyniki')}</section>
 <section><strong>–72,25 s</strong><h4>Drugi raz już znał trasę</h4>Łukasz Martosz zaczął slalom od czasu 1:58,56. Za drugim razem wystarczyło 46,31 s. Zajął 25. miejsce. ${source('2016/02/2016_02_05_Zakopane_wyniki_m','Harenda 2016')}</section>
 <section><strong>0,01 s</strong><h4>Tyle do brązu</h4>O jedną setną z podium minęli się ${source('2014/11/20131220_harenda_wyniki_m','Szymon Mitan')}, ${source('2015/01/2015_01_16_kluszkowce_wyniki_k','Karolina Klimek')} i ${source('2026/01/260123_wintercup_wyniki_m','Maciej Schiele')}.</section>
 <section><strong>–88,98 s</strong><h4>Rozgrzewka się skończyła</h4>Największa poprawa między przejazdami też należy do Nelli. Z 4:09,09 zeszła na 2:40,11. Prawie półtorej minuty w jednym przejeździe. ${source('2014/11/1213_12_21_harenda_wyniki_k','Harenda 2012')}</section>
 <section><strong>30 → 28</strong><h4>Awans mimo wszystko</h4>Bartłomiej Derda wszedł do drugiego przejazdu ze stratą 26,60 s. Drugi slalom pojechał o 40,91 s wolniej. Awansował o dwa miejsca. ${source('2014/11/1213_02_08_harenda_wyniki_m','Harenda 2013')}</section>
 <section><strong>4 × 31.</strong><h4>Pierwszy do bufetu</h4>Bartłomiej Bobrzyński cztery razy miał 31. czas i nie pojechał w drugim przejeździe.</section>
 <section><strong>8 / 7 / 6</strong><h4>Zamykali stawkę</h4>Ostatnie numerowane miejsce zajmowali najczęściej Hanna Nykowska (8), Jakub Rutkowski (7) i Konrad Szwed (6). Liczymy wyłącznie miejsca w wynikach.</section>
 <section><strong>4 × 30.</strong><h4>Maciek na styk</h4>Cztery razy trzydziesty czas giganta i cztery awanse w drugim przejeździe. Na mecie kolejno 27., 24., 29. i 25. miejsce. Szymon Szczerbik miał 30. czas pięć razy.</section>
 </div><p class="sk-note">W zestawieniu awansów liczymy 30. czas, gdy pierwszy przejazd ukończyło ponad 30 osób i zawodnik ruszył do drugiego. Wyniki to obliczenia redakcji na podstawie <a href="https://wintercup.pl/wyniki/">archiwum AZS</a>. Połączyliśmy zapisy Kepa i Kępa oraz Antek i Antoni Zalewski.</p> <h3>Najwięcej startów w 18 sezonach</h3>
 <p>W 110 imprezach liczymy po jednym starcie za slalom i gigant. Rozwiń nazwisko, żeby zobaczyć sezony i wiersze z protokołów.</p>
 ${skRank(10,true)}
 <div class="sk-note">Pierwsze sześć sezonów nie ma pełnego zestawu protokołów. Ranking obejmuje 18 zim od 2008/09. Za start liczymy również DNF i DSQ, pomijamy DNS w pierwszym przejeździe, starty poza konkursem i imprezy specjalne.</div>
 <h3>Derby redakcji</h3>${skScore()}<p>Spotkali się na starcie 67 razy. W 62 konkurencjach obaj dostali miejsce. Pozostałe pięć zostawiamy do rozstrzygnięcia przy mikrofonie.</p>
 <details class="sk-duels"><summary>Wszystkie pojedynki · 67</summary><div class="sk-list" tabindex="0"><div><span>Data i trasa</span><b>Maciek</b><b>Antek</b><span></span></div>${skResults.duels.map(([label,a,b,u])=>`<a href="${e(u)}" target="_blank" rel="noopener"><span>${e(label)}</span><b class="${a&&b&&a<b?'sk-win':''}">${a||'–'}</b><b class="${a&&b&&b<a?'sk-win':''}">${b||'–'}</b><em>PDF ↗</em></a>`).join('')}</div></details>
<a class="sk-more" href="#jubileusz">Zobacz rozkładówkę i tabelę medalową →</a></article>`
}
function byNumbers(){
 const venues=[['Harenda',26],['Mosorny Groń',16],['Czorsztyn-Ski',14],['Palenica',11],['Grapa Ski',5],['Jaworzyna Krynicka',4],['RyterSki',2]];
 const page=(no,h,years,body)=>`<section class="proof-sheet sk sk-page" data-folio="${no}" id="page-${no}"><div class="sk-sign">${skLogo} AZS Winter Cup × Stalkant FM <span>${no}</span></div>${skHead(years,h)}${body}</section>`;
 return page(72,'Winter Cup <em>w liczbach</em>','14 sezonów　 /　 2012/13 – 2025/26',
 `<div class="sk-facts">${[['84','imprezy'],['13','stacji'],['334','konkurencje'],['1 004','miejsca na podium'],['13 806','startów'],['20 998','prób przejazdu']].map(([n,label])=>`<div><strong>${n}</strong>${label}</div>`).join('')}</div>
 <div class="sk-pair"><div><h3>Gdzie się ścigaliśmy?</h3>${venues.map(([name,count])=>`<div class="sk-venue"><span>${name}</span><i style="width:${100*count/26}%"></i><b>${count}</b></div>`).join('')}
 <p>Po jednym razie gościły nas Myślenice, Jurgów, Czarna Góra Resort, Szczyrk, Kasprowy Wierch i Złoty Groń.</p>
 </div><div>${skFinish()}</div></div><h3>Najdłuższe przejazdy · Harenda</h3>${skClock()}${skGate()}
 <p><b>O setną od brązu.</b> Szymon Mitan na Harendzie, Karolina Klimek w Kluszkowcach i Maciej Schiele w Myślenicach zajęli czwarte miejsce ze stratą 0,01 s do podium.</p><div class="sk-note">168 protokołów eliminacji i finałów SL i GS. Liczby osób i uczelni są szacunkowe. Remisy dały dwa dodatkowe miejsca na podium.</div>`)+
 page(73,'Zawsze <em>na starcie</em>','18 sezonów　 /　 2008/09 – 2025/26',
 `${skRank(7)}${skRival()}${skWood()}<h3>Derby redakcji</h3>${skScore()}
 <p>67 wspólnych startów. W 62 obaj mieli miejsce, pięć czeka na werdykt studia Stalkant FM.</p>
 <div class="sk-note">220 protokołów ze 110 imprez. Osobno liczymy starty w gigancie i slalomie, w tym DNF i DSQ. Od 2002/03 do 2007/08 znamy 214 medali, lecz brakuje pełnych wyników. Pięć wcześniejszych startów Kali dałoby remis.</div>`);
}

function features(n,notes,edit=false){
 const profile=n>=72&&n<=79;
 const labels=profile?['Sezony i uczelnia','Najważniejsze osiągnięcie','Medale i zwycięstwa sezonów','Własnymi słowami']:['Pierwszy głos · imię, nazwisko i wypowiedź','Drugi głos · imię, nazwisko i wypowiedź'];
 return labels.map((label,i)=>{
 const key='voice'+n+'x'+i;
 return edit?field('global',key,label):notes[key]?.trim()?`<div class="chrono"><b>${profile?label:'Wspomnienie'}</b><span>${e(notes[key])}</span></div>`:'';
 }).join('');
}

const milestone=[planned(69,'25 lat AZS Winter Cup','Fotografia otwierająca podsumowanie statystyczne.')];
const portraits=Array.from({length:8},(_,i)=>planned(72+i,galleryNames[i]||'Do ustalenia',i<6?'Sylwetka, osiągnięcia sportowe, statystyki i wypowiedź.':'Dodatkowa sylwetka, fotografia lub inny pomysł.', ['Portret lub zdjęcie z zawodów'],true));
const memories=Array.from({length:12},(_,i)=>planned(80+i,themePairs[Math.floor(i/2)][0],themePairs[Math.floor(i/2)][1+i%2]+' · Rozkładówka '+(1+Math.floor(i/2))+' · '+(i%2?'prawa':'lewa')+' strona. Kto opowiada? Co działo się na trasie i po zawodach?', ['Fotografia archiwalna'],true));
const ending=[planned(92,'Podziękowania','Twórcy cyklu, organizatorzy, zawodnicy, partnerzy i wszyscy, którzy współtworzyli tę historię. Lewa połowa końcowej rozkładówki.',['Lewy kadr rozkładówki'],true)];
const allMaterials=[...frontPages,...historyPages,...covers,...milestone,...portraits,...memories,...ending];
const startPage=s=>15+4*D.seasons.findIndex(t=>t.id===s.id);
const spanPages=s=>startPage(s)+'–'+(startPage(s)+3);
const folio=n=>typeof n==='number'?'Str. '+n:'Okładka '+n;
function bookPlan(){
 return `<section class="book-plan"><h2>25 lat AZS Winter Cup</h2><p>96 stron środka + 4 strony okładki · 100 stron</p>
 ${[['okladka','I–IV','Okładka'],['wstep','1–14','Wprowadzenie'],['sezony','15–70','14 sezonów po 4 strony'],['jubileusz','71–75','Podsumowanie statystyczne'],['galeria','76–83','Legendy Winter Cupu'],['wspomnienia','84–95','Wspomnienia zawodników'],['koniec','96','Podziękowania']].map(([id,no,name])=>`<a href="#${id}"><b>${no}</b>${name}<span>↗</span></a>`).join('')}</section>`;
}
function seasonIndex(){
 return `<h1 class="route-title">Historia sezonów</h1><p>Otwarcie po prawej, rozkładówka ze zdjęciami i opowieścią, wyniki po lewej.</p><div class="book-plan">${D.seasons.map(s=>`<a href="#${s.id}:tresc"><b>${spanPages(s)}</b>${e(s.fullLabel||s.label)}<span>↗</span></a>`).join('')}</div>`;
}
function materialView(title,desc,items){
 return `<h1 class="route-title">${title}</h1><p>${desc}</p><p><a href="#podglad">Zobacz podgląd albumu →</a></p>${materialRows(items)}`;
}
function galleryView(){
 return `<details class="panel" open><summary>Proponowane kryteria wyboru</summary><p>Lista robocza. Kandydatów porównujemy w ramach ich epoki i kategorii. Punktem wyjścia jest zwycięstwo w klasyfikacji sezonu lub co najmniej pięć medali w minimum dwóch sezonach. Osobno dokumentujemy wkład w społeczność, podając świadków i źródła. Wyjątki uzasadniamy wspólnie przed publikacją. Sprawdzamy reprezentację obu płci i różnych pokoleń.</p>${field('global','legendCriteria','Ustalenia redakcji i uzasadnienia wyboru')}</details>`;
}
function memoryView(){
 return materialView('Wspomnienia zawodników','Strony 84–95 · sześć rozkładówek z opowieściami różnych pokoleń.',[])+memories.map((p,i)=> (i%2?'':`<h2>${p.n+4}–${p.n+5} · ${themePairs[i/2][0]}</h2>`)+materialRows([p])).join('');
}
function extraProof(items,notes){
 return items.map(({n,title,key,hint,pics,copy})=>{
 const name=notes['featureTitle'+n]?.trim()||title;
 const art=pics.map(({id,label})=>isChapterImage(notes[id])?`<img class="book-photo ${id.endsWith('Logo')?'book-logo':''}" src="${e(notes[id])}" alt="${e(label)}">`:`<div class="book-placeholder">${e(label)}</div>`).join('');
 return `<section class="proof-sheet book-extra" data-folio="${pageNo(n)}" id="page-${pageNo(n)}">
 <header class="proof-running-head"><span>${n>=72&&n<=79?'Legendy Winter Cupu':n>=80&&n<=91?'Wspomnienia zawodników':'AZS Winter Cup · 25 lat'}</span><span>${folio(pageNo(n))}</span></header>
 ${n==='I'?'<h2>25 lat AZS Winter Cup</h2><p>2012/2013–2025/2026</p>':copy||n===69?`<h2>${e(name)}</h2>`:''}
 ${art}${notes['frontCaption'+n]?`<p class="proof-credit">${e(notes['frontCaption'+n])}</p>`:''}
 ${n==='A'||n==='B'?timeline(n,notes):''}
 ${copy?proofText(notes[key],hint):''}
 ${n>=72&&n<=91?features(n,notes):''}
 </section>`;
 }).join('');
}
function medalSpread(){
 return ['K','M'].map((gender,i)=>{
 const rows=D.medalsUpdated?.tables.find(t=>t.gender===gender)?.rows||[],half=Math.ceil(rows.length/2);
 return `<section class="proof-sheet book-stats" data-folio="${74+i}" id="page-${74+i}"><header class="proof-running-head"><span>AZS Winter Cup · 25 lat</span><span>Str. ${74+i}</span></header>
 <h2>Medale · ${i?'mężczyźni':'kobiety'}</h2><p>Slalom i gigant · Z złote · S srebrne · B brązowe · Σ razem</p>
 <div>${[rows.slice(0,half),rows.slice(half)].map(part=>`<table><thead><tr><th>Nr</th><th>Imię i nazwisko</th><th>Z</th><th>S</th><th>B</th><th>Σ</th></tr></thead><tbody>${part.map(r=>`<tr>${[r.place,r.name,r.gold,r.silver,r.bronze,r.total].map(v=>`<td>${e(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`).join('')}</div></section>`
 }).join('');
}

const frontImages=allMaterials.flatMap(p=>p.pics.map(pic=>pic.id)).concat(posterSet.map(p=>'poster'+p.year));
const frontFields=allMaterials.flatMap(p=>[p.key,'featureTitle'+p.n,'frontNote'+p.n,...(p.pics.length?['frontCaption'+p.n]:[])]);
const publicationFields = [...frontFields,'albumMemoryTitle','albumQuote','albumQuoteAuthor','albumCaption1','albumCaption2','albumCaption3','albumIntro','albumAnniversary',openingTexts.azs.key,...openingTexts.authors.map(({key})=>key)];
const allowedFields = ['seasonPeople','seasonMoments','storyLayout','legendCriteria',...firstYears.map((_,i)=>'yearStory'+i),...portraits.concat(memories).flatMap(p=>[0,1,2,3].map(i=>'voice'+p.n+'x'+i)),'editionColor','pageOrder','heroPosition','storyPosition','memoryPosition','angle','writer','status','interviewees','questions','memories','draft','photos','todo','intro','albumCoverIdeas','hallRules','hallNotes','teamNotes','anniversary','layoutTitle',...chapterPhotos.map(({key})=>key),...earlierPageNotes.map(({key})=>key),...interviewFields,...publicationFields];
const chapterPages = [
  {id:'opening', title:'Otwarcie sezonu'},
  {id:'story', title:'Kronika i sport'},
  {id:'memory', title:'Chwila dla Ciebie z Winter Cupa'},
  {id:'results', title:'Karta wyników'}
];
const categoryLabels = {GS_K:'Gigant · kobiety',SL_K:'Slalom · kobiety',GS_M:'Gigant · mężczyźni',SL_M:'Slalom · mężczyźni',TEAM_K:'Uczelnie · kobiety',TEAM_M:'Uczelnie · mężczyźni'};
const categoryOrder = Object.keys(categoryLabels);
const seasonTabs = [{id:'tresc',label:'Treść i notatki'},{id:'podglad',label:'Podgląd'},{id:'archiwum',label:'Archiwum i wiedza'}];
const seasonTabAliases = {uklad:'podglad',tresc:'tresc',plan:'tresc',archiwum:'archiwum',wyniki:'archiwum',relacje:'archiwum',galerie:'archiwum',podglad:'podglad'};
const reconstructed = D.editorial;
const originalFrames = D.frames;
let planning = cleanPlanning(reconstructed);
let activeCategory = 'GS_K';
let pendingSeasonTabFocus = null;
let storageOk = true;
try {
  const saved = cleanPlanning(JSON.parse(localStorage.getItem(storageKey) || '{}'));
  for (const [scope, fields] of Object.entries(saved)) {
    planning[scope] = {...planning[scope], ...fields};
  }
}
catch { storageOk = false; }

function e(v) { return String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function personKey(name) {
  const key=String(name).normalize('NFKC').trim().replace(/\s+/gu,' ').toLocaleLowerCase('pl');
  return Object.hasOwn(interviewAliases,key)?interviewAliases[key]:key;
}
function personHref(key) { return `#osoba:${encodeURIComponent(key)}`; }
function interviewRequests(value) {
  const parts=[];let part='',depth=0;
  for(const char of String(value || '')){
    if (char === '\n') {
      parts.push(part);
      part = '';
      depth = 0;
      continue;
    }
    if(char==='(')depth++;
    if(char===')')depth=Math.max(0,depth-1);
    if(depth===0 && [',',';','/'].includes(char)){parts.push(part);part='';}
    else part+=char;
  }
  parts.push(part);
  const requests = new Map();
  for (const part of parts) {
    const noteStart = part.search(/\s+[-–—]\s+|[(:]/u);
    const names = noteStart === -1 ? part : part.slice(0, noteStart);
    const note = noteStart === -1 ? '' : part.slice(noteStart).trim();
    const memo = note.startsWith('(') ? note.replace(/^\(|\)$/gu, '').trim() : note.replace(/^[-–—:]\s*/u, '');
    for (const raw of names.split(/\s+i\s+/iu)) {
      const name = raw.replace(/^\s*[-*•]\s+/u,'').trim().replace(/\s+/gu,' ');
      if (!name || name.length > 160 || !/\p{L}/u.test(name)) continue;
      const key = personKey(name);
      if (!requests.has(key)) requests.set(key, {name, memos: []});
      const {memos} = requests.get(key);
      if (memo && !memos.includes(memo)) memos.push(memo);
    }
  }
  return [...requests.values()];
}
function cleanPlanning(input) {
  const out = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) return out;
  const scopes = new Set(['global', ...D.seasons.map(s=>s.id)]);
  for (const [scope, fields] of Object.entries(input)) {
    const personScope=scope.startsWith('person:') && scope.length<=167 && personKey(scope.slice(7))===scope.slice(7);
    if ((!scopes.has(scope) && !personScope) || !fields || typeof fields !== 'object' || Array.isArray(fields)) continue;
    if(personScope && typeof fields.personName==='string' && personKey(fields.personName)!==scope.slice(7))continue;
    out[scope] = {};
    for (const [key, value] of Object.entries(fields)) {
      if ((personScope?interviewFields:allowedFields).includes(key) && typeof value === 'string' && value.length <= 100000) out[scope][key] = value;
      if (scope==='global' && frontImages.includes(key) && (value===''||isChapterImage(value))) out[scope][key]=value;
      if (!personScope && scope !== 'global' && blockField(key) && typeof value === 'string' && value.length<=100000) out[scope][key]=value;
      if (!personScope && scope !== 'global' && (chapterImageKeys.includes(key)||blockImage(key)) && (value === '' || isChapterImage(value))) out[scope][key] = value;
    }
  }
  return out;
}
function url(value) { try { const u=new URL(value); return ['https:','http:'].includes(u.protocol)?e(u.href):'#'; } catch { return '#'; } }
function link(href,label,cls='') { return `<a href="${url(href)}" target="_blank" rel="noopener noreferrer" class="${e(cls)}">${e(label)} ↗</a>`; }
function list(items, cls='') { return `<ul class="${e(cls)}">${items.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`; }
function unique(items) { return [...new Set(items.filter(Boolean))]; }
function stats(items) { return `<div class="stats">${items.map(([n,t])=>`<div class="stat"><strong>${e(n)}</strong><span>${e(t)}</span></div>`).join('')}</div>`; }
function sectionTitle(title,aside='') { return `<div class="section-title"><h2>${e(title)}</h2><span>${e(aside)}</span></div>`; }
function interviewPeople() {
  const people=new Map();
  const add=(name,role='')=>{
    const key=personKey(name);if(!key)return null;
    if(!people.has(key))people.set(key,{key,name,role,requests:[]});
    return people.get(key);
  };
  interviewSeeds.forEach(p=>add(p.name,p.role));
  for(const [scope,fields] of Object.entries(planning))if(scope.startsWith('person:'))add(fields.personName || scope.slice(7));
  for (const season of D.seasons) {
    for (const request of interviewRequests(planning[season.id]?.interviewees)) {
      add(request.name).requests.push({season, memos:request.memos});
    }
  }
  return [...people.values()].sort((a,b)=>a.name.localeCompare(b.name,'pl'));
}
function interviewStatus(person) {
  const status=planning[`person:${person.key}`]?.interviewStatus;
  return interviewStatuses.includes(status)?status:interviewStatuses[0];
}
function updateInterviewCount() {
  const count = interviewPeople().filter(person => person.requests.length && interviewStatus(person) !== 'Gotowe').length;
  const badge = document.querySelector('#interview-count');
  badge.textContent = count;
  badge.hidden = count === 0;
  badge.setAttribute('aria-label', `Otwarte rozmowy: ${count}`);
}
function seasonInterviewLinks(s) {
  const people = interviewPeople().filter(person => person.requests.some(({season}) => season === s));
  return people.map(person => `<a class="person-chip" href="${e(personHref(person.key))}">${e(person.name)} <span>· karta rozmowy</span></a>`).join('');
}
function seasonInterviewField(s) {
  return `<div class="season-interview-field">
    ${field(s.id,'interviewees','Czyje słowo chcemy w tym sezonie?','Jedna osoba w wierszu. Np. Adam Chrapek (co zapamiętał z finału?)')}
    <p class="source-note">Osoba i temat z nawiasu trafią do <a href="#rozmowy">Do zrobienia → Do przepytania</a>.</p>
    <div id="season-interview-links" class="person-chip-list" aria-live="polite">${seasonInterviewLinks(s)}</div>
  </div>`;
}
function field(scope,key,label,placeholder='',type='textarea') {
  const value=planning[scope]?.[key] || (key==='status'?'Zbieramy materiały':key==='interviewStatus'?interviewStatuses[0]:'');
  const id=`${encodeURIComponent(scope)}-${key}`;
  const attrs=`id="${e(id)}" data-scope="${e(scope)}" data-field="${e(key)}" placeholder="${e(placeholder)}"`;
  let control;
  if (type === 'select') control=`<select ${attrs}>${(key==='interviewStatus'?interviewStatuses:['Do omówienia','Zbieramy materiały','Rozmowy w toku','Szkic tekstu','Do korekty','Gotowe do składu']).map(x=>`<option ${value===x?'selected':''}>${e(x)}</option>`).join('')}</select>`;
  else if (type === 'input') control=`<input ${attrs} value="${e(value)}">`;
  else control=`<textarea ${attrs} rows="4">${e(value)}</textarea>`;
  return `<label class="field ${type==='textarea'?'wide':''}" for="${e(id)}">${e(label)}${control}</label>`;
}
function totals() {
  return [D.seasons.length, D.seasons.reduce((a,s)=>a+s.classifications.length,0),D.seasons.reduce((a,s)=>a+s.articles.filter(a=>a.summary).length,0),new Set(D.seasons.flatMap(s=>s.galleries.map(g=>g.url))).size];
}
function markCurrentLink(link, current) {
  const active = link.hash === `#${current}`;
  link.classList.toggle('active', active);
  if (active) link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
}
function renderSeasonLinks() {
  const query = document.querySelector('#season-search').value.trim().toLocaleLowerCase('pl');
  const found = D.seasons.filter(s => !query || JSON.stringify(s).toLocaleLowerCase('pl').includes(query));
  const seasonNav = document.querySelector('#season-nav');
  seasonNav.innerHTML = found.map(s => `<a href="#${e(s.id)}"><span>${e(s.label)}</span><span aria-hidden="true">${spanPages(s)}</span></a>`).join('');
  const activeSeason = seasonNav.closest('details').dataset.currentSeason;
  seasonNav.querySelectorAll('a').forEach(link => markCurrentLink(link, activeSeason));
  document.querySelector('#search-count').textContent = query ? `${found.length} z ${D.seasons.length} sezonów` : '';
}
function renderNav(routeId, season) {
  const activeRoute = routeId === 'osoba' ? 'rozmowy' : (routeId || 'start');
  document.querySelectorAll('#main-nav > a, #task-nav > a').forEach(link => markCurrentLink(link, activeRoute));
  updateInterviewCount();

  const menu = document.querySelector('.nav-seasons');
  const seasonNav = document.querySelector('#season-nav');
  seasonNav.querySelectorAll('a').forEach(link => markCurrentLink(link, season?.id));

  if (!season) {
    delete menu.dataset.currentSeason;
    return;
  }
  if (menu.dataset.currentSeason === season.id) return;

  menu.dataset.currentSeason = season.id;
  menu.open = true;
  const activeLink = seasonNav.querySelector('[aria-current="page"]');
  if (!activeLink) return;
  const top = activeLink.offsetTop;
  const bottom = top + activeLink.offsetHeight;
  if (top < seasonNav.scrollTop) seasonNav.scrollTop = top;
  if (bottom > seasonNav.scrollTop + seasonNav.clientHeight) {
    seasonNav.scrollTop = bottom - seasonNav.clientHeight;
  }
}
function overview() {
  const ns=totals();
  return `<div class="hero"><div><span class="eyebrow">ALBUM 25-LECIA / TOM II</span><h1>Kolejne zimy.<br><em>Nasze historie.</em></h1><p class="intro">Od wyników na mecie do tego, co pamiętamy do dziś. Warsztat albumu AZS Winter Cup: 14 sezonów, ludzie i wspólne wspomnienia.</p><a class="button" href="#${D.seasons[0].id}">Zacznij od sezonu 2012/13 →</a></div><div class="hero-art" aria-label="25 lat AZS Winter Cup"><span class="art-caption">ATMOSFERA<br>ZABAWA<br>SPORT</span><span class="big">25<span class="red">.</span></span><span class="pole"></span></div></div>
  ${stats(ns.map((n,i)=>[n,['kart sezonów','tabele generalne','streszczenia NTN','adresy galerii'][i]]))}
  <a class="sk-more" href="#rekordy">AZS Winter Cup × Stalkant FM · Rekordy i derby →</a>
  ${bookPlan()}
  ${sectionTitle('Sezon po sezonie','Wyniki · relacje · zdjęcia · notatki')}
  <div class="season-grid">${D.seasons.map(s=>`<a class="season-card" href="#${s.id}"><div class="card-top"><span>SEZON ${e(s.roman)} · str. ${spanPages(s)}</span><span>↗</span></div><h3>${e(s.label)}</h3><p>${e(s.workingAngle || 'Wyniki, relacje i zdjęcia do odtworzenia historii sezonu.')}</p><span class="pill ${planning[s.id]?.status==='Gotowe do składu'?'':'plan'}">${e(planning[s.id]?.status || 'Zbieramy materiały')}</span><div class="mini-counts"><span>${s.classifications.length}/6 tabel</span><span>${s.articles.filter(a=>a.summary).length} streszczeń</span><span>${s.galleries.length} galerii</span></div></a>`).join('')}</div>
  ${sectionTitle('Jak pracujemy','Materiały → wspomnienia → tekst')}
  <div class="two-col"><div class="panel"><h3>Najpierw przypominamy sobie sezon</h3><ol><li>Otwórz generalki, relacje i galerie.</li><li>Dopisz luźne skojarzenia oraz nazwiska do rozmów.</li><li>Zapisz pomysł na tekst i wybór kadrów.</li></ol></div><div class="panel"><h3>Wspólna baza, lokalne notatki</h3><p>HTML działa po otwarciu pliku oraz na GitHub Pages. Materiały źródłowe są częścią pliku. Twoje dopiski zapisują się tylko w tej przeglądarce; przy przekazaniu pracy użyj „Eksport notatek”.</p><button class="secondary" id="download-research">Pobierz bazę materiałów JSON ↓</button></div></div>`;
}
function resultTable(c, heading=false) {
  if (!c) return '<div class="empty">Brak tabeli w bazie.</div>';
  const team=c.category.startsWith('TEAM');
  return `${heading?`<h3 class="table-heading">${e(categoryLabels[c.category])}</h3>`:''}<div class="table-wrap"><table><caption class="sr-only">${e(c.title)}</caption><thead><tr><th scope="col">Miejsce</th><th scope="col">${team?'Uczelnia':'Zawodniczka / zawodnik'}</th>${team?'':'<th scope="col">Uczelnia</th>'}<th scope="col">Punkty</th></tr></thead><tbody>${c.rows.map(r=>`<tr><td>${e(r.place)}.</td><td>${e(r.name)}</td>${team?'':`<td>${e(r.university)}</td>`}<td>${e(Number(r.points).toLocaleString('pl-PL'))}</td></tr>`).join('')}</tbody></table></div><p class="source-note">${link(c.source_url,'Oficjalny PDF klasyfikacji końcowej')} · Przepisane ze źródła; kolejność i pisownia źródłowa.${c.notes?.length?`<br>${c.notes.map(e).join(' ')}`:''}</p>`;
}
function articleCards(articles) {
  if (!articles.length) return '<div class="empty">Brak streszczenia w tym sezonie. Potrzebna kwerenda w archiwum NTN.</div>';
  return `<div class="article-list">${articles.map(a=>`<article class="article"><div class="article-meta"><strong>${e(a.type || 'RELACJA NTN')}</strong><span>${e(a.published || '')}<br>${e(a.author || 'Autor do potwierdzenia')}<br>${e(a.edition || '')}</span></div><div><h3>${e(a.title)}</h3><p>${e(a.summary || 'Artykuł odnaleziony; streszczenie do przygotowania.')}</p>${link(a.url,'Czytaj oryginał w NTN')}<span class="metadata">Autorskie streszczenie robocze na podstawie treści artykułu.</span></div></article>`).join('')}</div>`;
}
function galleryStatus(g) {
  const st=g.status || '';
  const labels={galeria_odczytana_http_200:'Galeria dostępna (HTTP 200)',link_z_katalogu_timeout:'Link z katalogu — timeout przy odczycie',link_z_relacji_album_nieodczytany:'Link z NTN — zawartość albumu nieodczytana'};
  if(labels[st])return labels[st];
  if (/konflikt|conflict|mismatch/.test(st)) return 'Konflikt przypisania';
  if (/404|stare_archiwum/.test(st)) return 'Stare archiwum — odzyskać pliki';
  if (/facebook|fb|login|ogranicz/.test(st)) return 'Link ze źródła — sprawdzić na Facebooku';
  if (/link_z_katalogu/.test(st)) return 'Link z katalogu SkiFoto';
  if (/potwierd|verified|dostepn|dostępn/.test(st)) return 'Zweryfikowano źródło';
  return st.replaceAll('_',' ') || 'Do sprawdzenia';
}
function galleryTable(s) {
  if(!s.galleries.length) return '<div class="empty">Nie znaleziono bezpośrednich albumów. Poprośmy Michała Szyplińskiego o indeks archiwum tego sezonu.</div>';
  return `<div class="table-wrap"><table class="edition-table"><thead><tr><th scope="col">Edycja / zdjęcia</th><th scope="col">Album</th><th scope="col">Status źródła</th></tr></thead><tbody>${s.galleries.map(g=>`<tr><td>${e(g.edition || 'Edycja do przypisania')}<span class="metadata">${e([g.date,g.venue].filter(Boolean).join(' · '))}</span></td><td>${link(g.url,g.title,'gallery-link')}<span class="metadata">${e(g.platform)} · ${e(g.photographer || 'Autor do potwierdzenia')}</span></td><td><span class="pending-label">${e(galleryStatus(g))}</span>${g.notes?`<span class="metadata">${e(g.notes)}</span>`:''}${g.source_url?`<span class="metadata">${link(g.source_url,'Skąd mamy link')}</span>`:''}</td></tr>`).join('')}</tbody></table></div>`;
}
function eventTable(s) {
  if(!s.events.length) return '<div class="empty">Kalendarz sezonu do odtworzenia z komunikatów organizatora.</div>';
  return `<div class="table-wrap"><table class="edition-table"><thead><tr><th scope="col">Data / zawody</th><th scope="col">Dokumentacja sportowa</th><th scope="col">Galerie tej edycji</th></tr></thead><tbody>${s.events.map(ev=>{const pe=s.photoEditions.find(p=>p.label===ev.label);const galleries=(pe?.gallery_urls||[]).map(u=>s.galleries.find(g=>g.url===u)).filter(Boolean);return `<tr><td>${e(ev.label)}${ev.notes?`<span class="metadata">${e(Array.isArray(ev.notes)?ev.notes.join(' '):ev.notes)}</span>`:''}</td><td>${(ev.results || []).map(r=>link(r.url,r.title,'gallery-link')).join('')}</td><td>${galleries.length?galleries.map(g=>`${link(g.url,g.platform,'gallery-link')}<span class="metadata">${e(galleryStatus(g))}</span>`).join(''):'<span class="pending-label">Brak przypisanego albumu — uzupełnić z archiwum</span>'}</td></tr>`;}).join('')}</tbody></table></div><p class="source-note">${link('https://wintercup.pl/wyniki/','Kalendarz według oficjalnego archiwum wyników')}. Galerie poniżej zachowują nazwy z archiwów zdjęć; niepewne przypisania wymagają uzgodnienia.</p>`;
}
function chapterTitle(season) {
  return `Edycja ${season.roman} – sezon ${season.fullLabel}`;
}
function seasonTab(section) {
  return Object.hasOwn(seasonTabAliases,section)?seasonTabAliases[section]:'tresc';
}
function openSeasonTab(button) {
  const s=D.seasons.find(s=>s.id===location.hash.slice(1).split(':')[0]);
  const selected=button.dataset.seasonTab;
  if(!s || !seasonTabs.some(t=>t.id===selected))return;
  if(button.getAttribute('aria-selected')==='true'){button.focus({preventScroll:true});return;}
  pendingSeasonTabFocus={season:s.id,tab:selected};
  location.hash=`${s.id}:${selected}`;
}
function seasonArchive(s) {
  return `${stats([[s.classifications.length,'tabel końcowych'],[s.articles.length,'streszczeń NTN'],[s.galleries.length,'adresów galerii'],[s.events.length,'wydarzeń w archiwum']])}
  <section id="wyniki">${sectionTitle('Klasyfikacje końcowe','Top 10 · SL / GS · uczelnie K i M')}<p class="source-note">To wyniki całego sezonu. Rankingi uczelni pozostają oddzielne dla kobiet i mężczyzn. W 2016/17 sklasyfikowano tylko 8 uczelni mężczyzn.</p><div class="category-tabs" role="group" aria-label="Klasyfikacja">${categoryOrder.map(cat=>`<button data-category="${cat}" aria-pressed="${cat===activeCategory}">${categoryLabels[cat]}</button>`).join('')}</div><div class="screen-table" id="active-result">${resultTable(s.classifications.find(c=>c.category===activeCategory))}</div><div class="print-only">${categoryOrder.map(cat=>resultTable(s.classifications.find(c=>c.category===cat),true)).join('')}</div></section>
  <section id="relacje">${sectionTitle('Co działo się w tym sezonie?','Streszczenia redakcyjne + oryginały NTN')}${articleCards(s.articles)}${s.articleIndex.length?`<details class="panel"><summary>Więcej odnalezionych materiałów NTN (${s.articleIndex.length})</summary><ul class="link-list">${s.articleIndex.map(a=>`<li>${link(a.url,a.title)}<small>${e(a.published || a.date || '')} · indeks uzupełniający; nie każdy materiał ma opracowane streszczenie</small></li>`).join('')}</ul></details>`:''}</section>
  <section id="galerie">${sectionTitle('Edycje i zdjęcia','Najpierw kalendarz, potem albumy')}${eventTable(s)}${sectionTitle('Katalog galerii','Link ≠ gotowy wybór zdjęć do druku')}${galleryTable(s)}</section>`;
}
function layoutControls(s) {
  function choose(key,label,choices) {
    const current=planning[s.id]?.[key]??(key==='storyPosition'?storySide(s):'');
    return `<label class="field">${label}<select data-scope="${s.id}" data-field="${key}">${Object.entries(choices).map(([v,t])=>`<option value="${v}" ${v===current?'selected':''}>${t}</option>`).join('')}</select></label>`;
  }
  return `<details class="layout-options"><summary>Układ rozdziału i zdjęć</summary>
    <div class="fields-grid">
    ${choose('heroPosition','Zdjęcie otwierające',{below:'Pod tytułem',above:'Nad tytułem'})}
    ${choose('storyPosition','Zdjęcie w kronice',{below:'Pod tekstem',above:'Nad tekstem',left:'Po lewej',right:'Po prawej',...(s.id==='s2013-14'?{harenda:'Miniatura przy Harendzie'}:{})})}
    ${choose('memoryPosition','Zdjęcie w rubryce „Chwila dla Ciebie”',{auto:'Domyślnie',left:'Po lewej',right:'Po prawej',above:'Nad tekstem',below:'Pod tekstem'})}
    </div><a class="button secondary" href="#${s.id}:podglad">Sprawdź układ w podglądzie</a>
  </details>`;
}
function zawojaStory(story,notes) {
  const key='box2014013100000053';
  const meta=notes[key+'Meta']?.split('|')||[];
  const img=notes[key+'Image'],caption=notes[key+'Credit'];
  const show=meta[1]==='story' && meta[2]==='zawoja' && meta[4]!=='1' && isChapterImage(img);
  const photo=show?`<figure class="zawoja-photo"><img src="${e(img)}" alt="Tomek Kępa w siatce na Mosornym Groniu">${caption?`<figcaption>${e(caption)}</figcaption>`:''}</figure>`:'';
  const heading=/<p>(W Zawoi na Mosornym Groniu[^<]*)<\/p>/iu;
  if(!heading.test(story))return story+photo;
  return story.replace(/<p>(W Zawoi na Mosornym Groniu[^<]*)<\/p>([\s\S]*?)(?=<p>21\s+lutego|<\/section>)/iu,
    (_,title,copy)=>`<section class="zawoja-story"><h4>${title}</h4>${photo}${copy}</section>`);
}
function harendaInset(story,photo) {
  const inset=`<aside class="harenda-inset">${photo}</aside>`;
  const anchor=story.search(/<p>[^<]*?21\s+lutego/iu);
  return anchor<0 ? story+inset : story.slice(0,anchor)+inset+story.slice(anchor);
}
function arrangedPhoto(s,n,body,position) {
  const img=proofPhoto(s,n);
  if(n===2 && position==='harenda')return harendaInset(body,img);
  if(position==='left'||position==='right')return `<div class="flow-photo flow-${position}">${img}${body}</div>`;
  return `<div class="flow-photo flow-full">${position==='above'?img+body:body+img}</div>`;
}
const blockTypes={text:'Tekst',photo:'Zdjęcie z podpisem',quote:'Cytat',anecdote:'Anegdota'};
function blockField(k){return /^box[a-f0-9]{16}(Meta|Title|Body|Credit)$/.test(k)}
function blockImage(k){return /^box[a-f0-9]{16}Image$/.test(k)}
function pageSequence(){return chapterPages}
function blockList(notes){
  const order=pageSequence(notes).map(p=>p.id);
  const items=[];
  for(const [key,value] of Object.entries(notes)){
    if(!blockField(key)||!key.endsWith('Meta')||!value)continue;
    const [type,page,side,rank,hidden]=value.split('|');
    if(!Object.hasOwn(blockTypes,type)||!order.includes(page)||!['before','after','zawoja'].includes(side)||!Number.isFinite(+rank))continue;
    items.push({id:key.slice(0,-4),type,page,side,rank:+rank,hidden:hidden==='1'});
  }
  return items.sort((a,b)=>order.indexOf(a.page)-order.indexOf(b.page)||b.side.localeCompare(a.side)||a.rank-b.rank||a.id.localeCompare(b.id));
}
function blockRecord(b){return [b.type,b.page,b.side,b.rank,+b.hidden].join('|')}
function blockOptions(items,selected){
  return Object.entries(items).map(([v,t])=>`<option value="${v}" ${v===selected?'selected':''}>${e(t)}</option>`).join('');
}
function blockEditor(s,contents=false){
  const notes=planning[s.id]||{}, all=blockList(notes), list=all.filter(b=>!b.hidden);
  const pages=Object.fromEntries(pageSequence(notes).map(p=>[p.id,p.title]));
  function card(b){
    const {id,type,page,side}=b, img=notes[id+'Image'];
    const siblings=list.filter(x=>x.page===page&&x.side===side);
    const i=siblings.indexOf(b);
    const photo=type==='photo'||type==='anecdote';
    return `<article class="extra-card" data-box="${id}" tabindex="-1">
      <header><strong>${blockTypes[type]}</strong>
        <button class="secondary" data-box-action="up" ${i===0?'disabled':''}>Wyżej</button>
        <button class="secondary" data-box-action="down" ${i===siblings.length-1?'disabled':''}>Niżej</button>
        <button class="secondary" data-box-action="hide">Odłóż</button>
      </header>
      <div class="extra-row">
        <label>Strona<select data-box-option="page">${blockOptions(pages,page)}</select></label>
        <label>Położenie<select data-box-option="side">${blockOptions({before:'Przed główną treścią',after:'Po głównej treści',...(s.id==='s2013-14'&&id==='box2014013100000053'&&page==='story'?{zawoja:'Przy relacji z Zawoi'}:{})},side)}</select></label>
      </div>
      ${['anecdote','text'].includes(type)?field(s.id,id+'Title','Nagłówek','Opcjonalnie','input'):''}
      ${type!=='photo'?field(s.id,id+'Body',type==='quote'?'Treść cytatu':'Treść bloku','Wpisz tekst…'):''}
      ${photo?`<fieldset class="chapter-photo-fields"><legend>Fotografia</legend>
        <img class="extra-thumb" ${isChapterImage(img)?`src="${img}"`:'hidden'} alt="Wybrany kadr">
        <input aria-label="Wybierz zdjęcie do bloku" type="file" accept="image/jpeg,image/png,image/webp" data-chapter-image="${id}Image" data-scope="${s.id}">
        <p data-image-status role="status">${img?'Zdjęcie w podglądzie':'Wybierz JPG, PNG lub WebP.'}</p>
        <button class="secondary" data-remove-chapter-image ${img?'':'hidden'}>Usuń zdjęcie</button></fieldset>`:''}
      ${type!=='text'?field(s.id,id+'Credit',type==='quote'?'Autor cytatu':'Podpis','Imię, nazwisko lub opis','input'):''}
    </article>`;
  }
  const html=`
    <div class="extra-row"><label>Nowy blok<select data-new-type>${blockOptions(blockTypes,'text')}</select></label>
    <label>Na stronie<select data-new-page>${blockOptions(pages,'story')}</select></label>
    <button data-box-action="add">Dodaj blok</button></div>
    ${list.length?`<p>Wyżej i niżej przesuwają blok w obrębie wybranego miejsca. Odłożone bloki znikają z wydruku i można je przywrócić.</p>`:''}
    ${list.map(card).join('')}
    ${all.filter(b=>b.hidden).map(b=>`<div class="shelved" data-box="${b.id}"><span>${blockTypes[b.type]} · ${e((notes[b.id+'Title']||notes[b.id+'Body']||notes[b.id+'Credit']||pages[b.page]).slice(0,55))}</span><button class="secondary" data-box-action="restore">Przywróć</button></div>`).join('')}
    ${list.length?`<a href="#${s.id}:podglad" class="button secondary">Sprawdź podgląd</a>`:''}
  `;
  return contents?html:`<section class="extras" data-extras="${s.id}">${html}</section>`;
}
function blockChange(target,action){
  const root=target.closest('[data-extras]'),s=D.seasons.find(x=>x.id===root.dataset.extras);
  const notes=planning[s.id]??={}, list=blockList(notes);
  const type=root.querySelector('[data-new-type]').value,page=root.querySelector('[data-new-page]').value;
  let b=list.find(x=>x.id===target.closest('[data-box]')?.dataset.box);
  const last=()=>Math.max(0,...list.map(x=>x.rank))+1024;
  if(action==='add'){
    const id='box'+crypto.randomUUID().replaceAll('-','').slice(0,16);
    b={id,type,page,side:'after',rank:last(),hidden:false};
  }else if(!b)return;
  else if(action==='page'||action==='side'){b[action]=target.value;if(b.page!=='story'&&b.side==='zawoja')b.side='after';b.rank=last()}
  else if(action==='hide'||action==='restore')b.hidden=action==='hide';
  else{
    const group=list.filter(x=>!x.hidden&&x.page===b.page&&x.side===b.side);
    const i=group.indexOf(b), dir=action==='up'?-1:1, next=group[i+dir];
    if(!next)return;
    const beyond=group[i+2*dir];
    b.rank=beyond?(next.rank+beyond.rank)/2:next.rank+dir*1024;
    if(beyond&&(b.rank===next.rank||b.rank===beyond.rank)){
      group.splice(i,1);group.splice(i+dir,0,b);
      group.forEach((v,j)=>{v.rank=(j+1)*1024;notes[v.id+'Meta']=blockRecord(v)});
    }
  }
  notes[b.id+'Meta']=blockRecord(b);
  save();
  root.innerHTML=blockEditor(s,true);
  root.querySelector('[data-new-type]').value=type;root.querySelector('[data-new-page]').value=page;
  const card=root.querySelector('[data-box="'+b.id+'"]');
  (action==='add'?card.querySelector('input,textarea'):card)?.focus({preventScroll:true});
  card?.scrollIntoView({block:'nearest'});
}
main.addEventListener('click',ev=>{
  const button=ev.target.closest('[data-box-action]');
  if(button)blockChange(button,button.dataset.boxAction);
});
main.addEventListener('change',ev=>{
  if(ev.target.dataset.boxOption)blockChange(ev.target,ev.target.dataset.boxOption);
});
function proofExtra(notes,b){
  const id=b.id, body=notes[id+'Body'],title=notes[id+'Title'],credit=notes[id+'Credit'],img=notes[id+'Image'];
  if(![body,title,credit,img].some(v=>v?.trim()))return '';
  const caption=credit?`<p class="proof-byline">${e(credit)}</p>`:'';
  const heading=title?`<h3>${e(title)}</h3>`:'';
  const picture=isChapterImage(img)?`<figure class="proof-photo"><img class="proof-photo-image" src="${img}" alt="${e(credit||'Zdjęcie')}"></figure>`:'';
  const copy=body?proofText(body,''):'';
  if(b.type==='quote')return `<aside class="extra-quote"><blockquote>${copy}</blockquote>${caption}</aside>`;
  return `<section class="${b.type==='anecdote'?'proof-anecdote':'extra-copy'}">${heading}${picture}${copy}${caption}</section>`;
}

function seasonContent(s) {
  const photoFields = chapterPhotos.map(({key,label}, index)=>{
    const number=index+1;
    const imageKey=chapterImageKeys[index];
    const hasImage=Boolean(planning[s.id]?.[imageKey] ?? (number===3 && originalFrames[s.id]));
    return `<fieldset class="chapter-photo-fields">
      <legend>Zdjęcie 0${number} · ${e(label)}</legend>
      ${field(s.id,key,`Kadr zdjęcia 0${number}`,'Nazwa pliku, link lub opis kadru.','textarea')}
      ${field(s.id,`albumCaption${number}`,`Podpis zdjęcia 0${number}`,'Osoby, miejsce, data i autor fotografii.','input')}
      <label class="field">Wczytaj zdjęcie 0${number}
        <input type="file" accept="image/jpeg,image/png,image/webp" data-chapter-image="${imageKey}" data-scope="${e(s.id)}">
      </label>
      <p class="source-note" data-image-status role="status">${hasImage?'Zdjęcie dodane do podglądu.':'Wybierz JPG, PNG lub WebP.'}</p>
      <button type="button" class="secondary" data-remove-chapter-image ${hasImage?'':'hidden'}>Usuń zdjęcie 0${number}</button>
    </fieldset>`;
  }).join('');
  return `<section class="planning season-content" aria-labelledby="${s.id}-content-heading">
    <div class="proof-controls">
      <h2 id="${s.id}-content-heading">Treść rozdziału · str. ${spanPages(s)}</h2>
      <a class="button secondary" href="#${s.id}:podglad">Zobacz podgląd →</a>
    </div>
    ${abtChoice(s,true)}
    <p>${startPage(s)} · otwarcie po prawej &nbsp; / &nbsp; ${startPage(s)+1}–${startPage(s)+2} · rozkładówka fotograficzna z kroniką i anegdotami &nbsp; / &nbsp; ${startPage(s)+3} · wyniki po lewej</p>
    <details class="panel"><summary>Historia przewodnia i kadry</summary><p>Motyw przewodni wpisz w notatkach sezonu. Tutaj wybierz wydarzenia i osoby, które mają pokazać zdjęcia.</p>${field(s.id,'seasonMoments','Najważniejsze wydarzenia i kadry')}${field(s.id,'seasonPeople','Bohaterowie sezonu i ich role')}</details>
    ${field(s.id,'editionColor','Kolor edycji · kod HEX',editionInk(s),'input')}

    ${layoutControls(s)}
    ${blockEditor(s)}
    <div class="fields-grid">
      ${field(s.id,'draft','Szkic tekstu do albumu','Tekst pojawi się na stronie kroniki sezonu.')}
      ${field(s.id,'layoutTitle','Podtytuł sezonu (opcjonalnie)','Krótki dopisek do nagłówka edycji.','input')}
      ${field(s.id,'writer','Autor / osoba prowadząca','Ty / Antoni / do ustalenia','input')}
      <section class="letter-editor" aria-labelledby="${s.id}-letter-heading">
        <h3 id="${s.id}-letter-heading">Chwila dla Ciebie z Winter Cupa</h3>
        <p class="source-note">Wasze historie · Stała rubryka sezonu. Portret i podpis dodasz poniżej w polach zdjęcia 03.</p>
        <div class="fields-grid">
          ${field(s.id,'albumMemoryTitle','Tytuł historii','Krótki tytuł do gazetowej winiety','input')}
          ${field(s.id,'albumQuoteAuthor','Podpis pod listem','Imię, nazwisko lub miejscowość','input')}
          ${field(s.id,'albumQuote','Wasza historia','Kochani, …')}
        </div>
      </section>
      <details class="chapter-detail-fields">
        <summary>Zdjęcia i podpisy</summary>
        ${photoFields}
        ${field(s.id,'photos','Dodatkowe propozycje zdjęć','Album, nazwa pliku albo opis zdjęcia.')}
      </details>
    </div>
  </section>`;
}
function seasonNotes(s) {
  const suggestedPeople=unique(s.articles.flatMap(a=>a.people || [])).slice(0,10);
  const angles=unique(s.articles.flatMap(a=>a.story_angles || [])).slice(0,4);
  const gaps=unique([...s.resultGaps,...s.articleGaps,...s.photoGaps]);
  const pageNotes=earlierPageNotes.filter(({key})=>planning[s.id]?.[key]?.trim());
  return `${seasonContent(s)}
  <section id="plan">
    ${sectionTitle('Notatnik sezonu')}
    <div class="planning fields-grid">
      ${field(s.id,'angle','Roboczy tytuł / główny temat','Co wyróżnia ten sezon?','input')}
      ${field(s.id,'status','Etap pracy','','select')}
      ${seasonInterviewField(s)}
      ${field(s.id,'memories','Luźne wspomnienia','Skojarzenia, sceny, anegdoty. Nie trzeba układać ich w tekst.')}
      ${field(s.id,'questions','Pytania do bohaterów','Co było stawką? Co pamiętasz spoza trasy? Kto ma inną wersję tej historii?')}
      ${field(s.id,'todo','Konkretne zadania','Co / kto / do kiedy. Np. Michał — odzyskać pełną galerię finału.')}
      ${pageNotes.length?`<details class="chapter-detail-fields"><summary>Uwagi do poszczególnych stron</summary>${pageNotes.map(({key,label})=>field(s.id,key,label)).join('')}</details>`:''}
    </div>
    <div class="two-col"><div class="panel"><h3>Tropy z przeczytanych relacji</h3>${angles.length?list(angles):'<p>Po lekturze zapiszcie najważniejszy konflikt sportowy, przełom albo scenę z tego sezonu.</p>'}${suggestedPeople.length?`<p class="source-note">Nazwiska pojawiające się w materiałach: ${suggestedPeople.map(e).join(', ')}.</p>`:''}${s.interviewCandidates.length?`<p class="source-note">Z Waszej kolejki rozmów: ${s.interviewCandidates.map(e).join(', ')}. Przypisanie do sezonu do ustalenia.</p>`:''}${s.editorialQuestions.length?`<details><summary>Pytania robocze do rozmów</summary>${list(s.editorialQuestions)}</details>`:''}</div><div class="panel"><h3>Do uzupełnienia w archiwum</h3>${gaps.length?list(gaps.slice(0,5)):'<p>Źródła znalezione. Kolejny etap: korekta, wspomnienia i wybór zdjęć.</p>'}${gaps.length>5?`<details><summary>Pozostałe braki (${gaps.length-5})</summary>${list(gaps.slice(5))}</details>`:''}</div></div>
  </section>`;
}
function seasonPage(s,selected='tresc') {
  const index=D.seasons.indexOf(s);
  const content=selected==='tresc'?seasonNotes(s):selected==='podglad'?seasonProof(s):seasonArchive(s);
  return `<header class="season-head"><div><span class="eyebrow">KARTA SEZONU / ${e(s.roman)} EDYCJA</span><h1>${e(s.label)}</h1><p class="description">${e(s.workingAngle || 'Kronika wyników i punkt wyjścia do wspomnień. Przejrzyj materiały, potem dopisz, co warto opowiedzieć.')}</p><span class="pill plan">${e(planning[s.id]?.status || 'Zbieramy materiały')}</span></div><div class="season-number" aria-hidden="true">${e(s.roman)}</div></header>
  <div class="season-tabs" role="tablist" aria-label="Widok sezonu">${seasonTabs.map(tab=>`<button type="button" role="tab" id="${s.id}-tab-${tab.id}" data-season-tab="${tab.id}" aria-selected="${tab.id===selected}" aria-controls="${s.id}-panel-${tab.id}" tabindex="${tab.id===selected?0:-1}">${e(tab.label)}</button>`).join('')}</div>
  ${seasonTabs.map(tab=>`<div class="season-tab-panel" role="tabpanel" id="${s.id}-panel-${tab.id}" aria-labelledby="${s.id}-tab-${tab.id}" tabindex="0" ${tab.id===selected?'':'hidden'}>${tab.id===selected?content:''}</div>`).join('')}
  <nav class="previous-next" aria-label="Sąsiednie sezony">${index>0?`<a href="#${D.seasons[index-1].id}:${selected}">← ${e(D.seasons[index-1].label)}</a>`:'<a href="#start">← Przegląd</a>'}${index<D.seasons.length-1?`<a href="#${D.seasons[index+1].id}:${selected}">${e(D.seasons[index+1].label)} →</a>`:'<a href="#jubileusz">Rozdział jubileuszowy →</a>'}</nav>`;
}
function proofText(value,placeholder) {
  const text=String(value || '').trim();
  return text?text.split(/\n\s*\n/u).map(p=>`<p>${e(p).replace(/\n/gu,'<br>')}</p>`).join(''):`<p class="proof-placeholder">${e(placeholder)}</p>`;
}
function proofPhoto(s,n,large=false) {
  const caption=planning[s.id]?.[`albumCaption${n}`];
  const image=planning[s.id]?.[chapterImageKeys[n - 1]];
  const originals=n===3 && image==null && originalFrames[s.id];
  const content=originals ? originals.map(([alt,src])=>`<img class="proof-photo-image" src="${src}" alt="${e(alt)}">`).join('') : isChapterImage(image)
    ? `<img class="proof-photo-image" src="${e(image)}" alt="${caption?'':`Zdjęcie 0${n}`}">`
    : `<div class="proof-photo-frame"><span>Zdjęcie 0${n}</span><small>Miejsce na wybrany kadr</small></div>`;
  return `<figure class="proof-photo ${large?'proof-photo-large':''}">${content}<figcaption>${caption?e(caption):'<span class="proof-placeholder">Podpis zdjęcia do uzupełnienia.</span>'}</figcaption></figure>`;
}
function proofRanking(c) {
  if(!c)return '';
  const team=c.category.startsWith('TEAM');
  return `<section class="proof-result"><h4>${e(categoryLabels[c.category])}</h4><table><thead><tr><th scope="col">M.</th><th scope="col">${team?'Uczelnia':'Zawodnik / zawodniczka'}</th><th scope="col">Pkt</th></tr></thead><tbody>${c.rows.map(r=>`<tr><td>${e(r.place)}</td><td>${e(r.name)}${team?'':`<small> · ${e(r.university)}</small>`}</td><td>${e(Number(r.points).toLocaleString('pl-PL'))}</td></tr>`).join('')}</tbody></table></section>`;
}
function editionInk(s){return ['#a92e27','#134776','#ed581e','#1875ad','#007376','#c2232e','#d69700','#dc342c','#c50b37','#207584','#be1464','#15a38a','#734582','#254490'][D.seasons.indexOf(s)]||'#a92e27'}
function storySide(s){return ['right','harenda','below','left','above','right'][D.seasons.indexOf(s)]||['left','right','above','below'][D.seasons.indexOf(s)%4]}
function proofSheet(s,label,content) {
 const offset=chapterPages.findIndex(p=>p.title===label),n=startPage(s)+offset;
 const color=planning[s.id]?.editionColor?.trim()||'';
 const accent=/^#[0-9a-f]{6}$/i.test(color)?color:editionInk(s);
 return `<section class="proof-sheet season-leaf" data-folio="${n}" id="page-${n}" style="--edition:${accent}"><header class="proof-running-head"><span>${e(s.label)} · ${content.includes('class="abt-cover"')?'Kronika towarzyska':e(label)}</span><span>Str. ${n}</span></header>${content}</section>`;
}
function proofLetter(s,notes) {
  const title=notes.albumMemoryTitle?.trim();
  const headline=title?`<h3><span>${e(title)}</span></h3>`:'';
  const byline=notes.albumQuoteAuthor?.trim()
    ? `<p class="proof-byline">${e(notes.albumQuoteAuthor.trim())}</p>`:'';
  const copy=`<div class="letter-copy">${proofText(notes.albumQuote,'Miejsce na historię z sezonu '+s.label+'.')}</div>`;
  const body=['above','below','left','right'].includes(notes.memoryPosition)
    ? arrangedPhoto(s,3,copy,notes.memoryPosition) : proofPhoto(s,3)+copy;
  return `<section class="reader-letter" aria-label="Chwila dla Ciebie z Winter Cupa">
    <div class="letter-band">
      <div class="letter-masthead">
        <div class="letter-brand">Chwila <em>dla<br>Ciebie</em></div>
        <span class="letter-edition">z Winter Cupa</span>
      </div>
      <div class="letter-label"><span>Wasze<br>historie</span>
        <svg aria-hidden="true" viewBox="0 0 60 44" fill="#fffdf3" stroke="#90132f" stroke-width="1.6" stroke-linejoin="round">
          <rect x="2" y="3" width="56" height="38" rx="2"/>
          <path d="M3 40L30 17 57 40M3 4L30 25 57 4" fill="none"/>
          <path d="M30 33C27 30 18 24 20 19Q23 12 30 18Q37 12 40 19C42 24 33 30 30 33Z" fill="#ffce36"/>
        </svg>
      </div>
    </div>
    <div class="letter-body">${headline}${body}${byline}</div>
  </section>`;
}
function abtMode(s){
  return s.id==='s2013-14' && typeof location!=='undefined' && location.hash==='#s2013-14:podglad:abt';
}
function abtCover(){
  return `<figure class="abt-cover"><img src="data:image/jpeg;base64,ABT_ART_1314" alt="American Boys Team. Trzech narciarzy na tle amerykańskiego orła. American Dream, made in Bielsko-Biała."><figcaption><b>Trzech Kubów, trzy uczelnie, jeden team.</b> Pisarek, Stryjewski i Wyporek. W wynikach każdy zbierał punkty dla swojej uczelni. W „Gadających głowach” z Harendy w grudniu 2013 r. mieli już wspólny szyld. I jak na Amerykanów przystało, wszyscy trzej byli z Bielska-Białej.<small>Ilustracja satyryczna • AZS Winter Cup 2013/14</small></figcaption></figure>`;
}
function abtChoice(s,editor=false){
  if(s.id!=='s2013-14')return '';
  const trial=abtMode(s);
  return `<aside class="abt-choice"><div><b>Kronika towarzyska · American Boys Team</b><p>${trial?'Oglądasz próbny wariant ABT. W pełnym albumie zostaje historia Ani.':'Zobacz, jak okładka ABT wygląda w miejscu historyjki Ani. Oba warianty zachowują cztery strony.'}</p>
  <a class="button secondary" href="#s2013-14:podglad${trial?'':':abt'}">${trial?'Wróć do historii Ani':'Pokaż wariant ABT'}</a> <a href="https://www.youtube.com/watch?v=xS2oibSzm3s&amp;t=413s" target="_blank" rel="noopener">Harenda · 6:53</a></div>
  ${editor?'<small>Do rozmowy z chłopakami. Kto wymyślił nazwę? Czy pamiętają inne ekipy spoza sekcji uczelnianych, które działały przed nimi?</small>':''}</aside>`;
}
function proofChapter(s,trial=false) {
  const notes = planning[s.id] || {};
  const subtitle = notes.layoutTitle?.trim();
  const opening = `
    ${notes.heroPosition==='above'?proofPhoto(s,1,true):''}
    <h2>${e(chapterTitle(s))}</h2>
    ${notes.heroPosition==='above'?'':proofPhoto(s,1,true)}
    ${subtitle ? `<p class="proof-subtitle">${e(subtitle)}</p>` : ''}
    ${notes.writer ? `<p class="proof-byline">Tekst: ${e(notes.writer)}</p>` : ''}`;
  let story=`<section class="proof-story"><h3>Kronika sezonu</h3>${notes.draft && notes.draft===reconstructed[s.id]?.draft ? "<p><small>Rekonstrukcja z rozmowy · szkic do weryfikacji</small></p>" : ""}${proofText(notes.draft,'Tu pojawi się tekst z pola „Szkic tekstu do albumu” w zakładce Treść i notatki.')}</section>`;
  if(s.id==='s2013-14')story=zawojaStory(story,notes);
  const memory=proofLetter(s,notes);
  const results=`<section class="proof-results"><h3>Karta wyników · ${e(s.label)}</h3><p class="proof-results-caption">Klasyfikacje końcowe sezonu. Top 10 SL/GS oraz uczelnie kobiet i mężczyzn.</p><div class="proof-results-grid">${categoryOrder.map(category=>proofRanking(s.classifications.find(c=>c.category===category))).join('')}</div><p class="proof-credit">Źródło: oficjalne archiwum wyników AZS Winter Cup. Nazwy i kolejność według dokumentów źródłowych.${s.label==='2016/17'?' W rankingu mężczyzn sklasyfikowano osiem uczelni.':''}</p></section>`;
  const content = {opening, story:arrangedPhoto(s,2,story,notes.storyPosition??storySide(s)), results, memory};
  if(trial===true && s.id==='s2013-14')content.memory=abtCover();
  const blocks=blockList(notes).filter(b=>!b.hidden);
  const extra=(page,side)=>blocks.filter(b=>b.page===page&&b.side===side).map(b=>proofExtra(notes,b)).join('');
  const pages=pageSequence(notes).map(page=>proofSheet(s,page.title,extra(page.id,'before')+content[page.id]+extra(page.id,'after'))).join('');
  return `<article class="proof-chapter" aria-label="Podgląd rozdziału ${e(s.label)}">${pages}</article>`;
}
function proofControls(s) {
  return `<div class="proof-controls"><div><span class="eyebrow">PODGLĄD DO KOREKTY</span><h2>${s?`Rozdział ${e(s.label)}`:'Cały album'}</h2></div><div class="proof-actions"><button data-proof-print>Drukuj / zapisz PDF</button><button class="secondary" data-proof-html>Pobierz podgląd HTML ↓</button></div></div><p class="proof-help">Wydruk roboczy ma format 220 × 250 mm. Ramki wskazują miejsca na zdjęcia, a dłuższe teksty przechodzą na kolejne strony.${s?` <a href="#${s.id}:tresc">Edytuj treść →</a>`:''}</p>`;
}
function seasonProof(s) {
  return `<section class="proof-workspace">${proofControls(s)}${abtChoice(s)}<div class="proof-document" data-output-name="azs-wintercup-rozdzial-${e(s.label.replace('/','-'))}.html" data-output-title="AZS Winter Cup — rozdział ${e(s.label)}">${proofChapter(s,abtMode(s))}</div></section>`;
}
function openingProof(notes) {
  return frontPages.map(({n,title,key,hint,pics})=>{
    const legacy=n===7&&!notes[key]?.trim()?openingTexts.authors.filter(a=>notes[a.key]?.trim()):[];
    const copy=legacy.length?legacy.map(a=>`<h3>${e(a.author)}</h3>${proofText(notes[a.key],'')}`).join(''):proofText(notes[key],hint);
    const art=n===3?posterGrid(notes):pics.map(({id,label})=>`<div class="front-art ${id.endsWith('Logo')?'front-logo':''}">${isChapterImage(notes[id])?`<img src="${e(notes[id])}" alt="${e(label)}">`:e(label)}</div>`).join('');
    return (n===12?extraProof(historyPages,notes):'')+`<section class="proof-sheet opening-sheet"  data-opening="${pageNo(n)}" data-folio="${pageNo(n)}" id="page-${pageNo(n)}">
      <header class="proof-running-head"><span>AZS WINTER CUP / 25 LAT</span><span>${String(pageNo(n)).padStart(2,'0')}</span></header>
      ${!pics.length||frontPages[n-1].copy||n===3?`<h2>${e(title)}</h2>`:''}
      ${frontPages[n-1].copy?`<div class="opening-text author-note">${copy}</div>`:''}
      ${pics.length?art+(notes['frontCaption'+n]?.trim()?`<p class="proof-credit">${e(notes['frontCaption'+n])}</p>`:''):`<div class="opening-text">${copy}</div>`}
      ${n===2?contents():''}
    </section>`;
  }).join('');
}
function albumPreviewPage() {
  const global=planning.global || {};
  return `<section class="proof-workspace">
    ${proofControls()}
    <label class="book-toggle"><input type="checkbox"> Pokaż rozkładówki</label><p class="proof-help">100 stron planu · <a href="#start">Plan albumu</a> · <a href="#wstep">Wprowadzenie</a> · Teksty sezonów: ${D.seasons.filter(s=>planning[s.id]?.draft?.trim()).length}/${D.seasons.length}.</p>
    <div class="proof-document" data-output-name="azs-wintercup-album-podglad.html" data-output-title="AZS Winter Cup — podgląd albumu 25-lecia">
      ${extraProof(covers.slice(0,2),global)}${openingProof(global)}
      ${D.seasons.map(proofChapter).join('')}
      ${extraProof(milestone,global)}${byNumbers()}${medalSpread()}
      ${extraProof([...portraits,...memories,...ending,...covers.slice(2)],global)}
    </div>
  </section>`;
}
function downloadProof() {
  const proof=document.querySelector('.proof-document');if(!proof)return;
  const styles=document.querySelector('head style').textContent;
  const title=proof.dataset.outputTitle || 'AZS Winter Cup — podgląd';
  const html=`<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(title)}</title><style>${styles}</style></head><body class="proof-mode proof-snapshot"><header class="proof-snapshot-header">${e(title)} · robocza wersja do korekty. Wydruk / zapis PDF: menu przeglądarki.</header><main>${proof.outerHTML}</main></body></html>`;
  const blob=new Blob([html],{type:'text/html;charset=utf-8'});
  const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=proof.dataset.outputName;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);
}
function materialRows(items){
  const notes=planning.global||{};
  const legacy=openingTexts.authors.filter(a=>notes[a.key]?.trim());
  return items.map(({n,title,key,hint,pics,copy})=>`<details class="layout-options front-row" ${n===1?'open':''}>
    <summary><span>${folio(pageNo(n))}</span> ${e(notes['featureTitle'+n]?.trim()||title)}</summary>
    <p>${e(hint)}</p>
    ${n==='A'||n==='B'?timeline(n,notes,true):''}
    ${n>=72&&n<=91?features(n,notes,true):''}
    ${copy&&pics.length&&n>=72&&n<=91?field('global','featureTitle'+n,'Tytuł lub imię i nazwisko',title,'input'):''}
    ${n===3?posterGrid(notes,true):""}
    ${(n===3&&!notes.frontImage3?[]:pics).map(({id,label})=>`<fieldset class="chapter-photo-fields"><legend>${e(label)}</legend>
    <img class="extra-thumb" alt="${e(label)}" ${isChapterImage(notes[id])?'src="'+e(notes[id])+'"':'hidden'}>
    <label class="field">Wybierz plik<input type="file" accept="image/jpeg,image/png,image/webp" data-chapter-image="${id}" data-scope="global"></label>
    <p data-image-status role="status">${notes[id]?'Dodano do podglądu.':'JPG, PNG lub WebP'}</p>
    <button class="secondary" data-remove-chapter-image ${notes[id]?'':'hidden'}>Usuń grafikę</button></fieldset>`).join('')}
    ${field('global',key,copy?'Tekst do albumu':pics.length?'Materiały do składu':n===7?'Wspólny tekst autorów':title,hint)}
    ${pics.length?field('global','frontCaption'+n,'Podpis i autorstwo','','input'):''}
    ${n===7&&legacy.length?`<details><summary>Wcześniejsze teksty autorów</summary><p>Podgląd pokazuje te teksty, dopóki wspólne pole jest puste.</p>${legacy.map(a=>field('global',a.key,a.author)).join('')}</details>`:''}
    ${field('global','frontNote'+n,'Uwagi do składu · str. '+pageNo(n),'Kadrowanie, układ, ustalenia z autorem…')}
  </details>`).join('');
}
function introPage() {
  return `<h1 class="route-title">Wprowadzenie do albumu</h1>
  <p>Strony 1–14 · <a href="#podglad">Zobacz podgląd albumu →</a></p>
  <p class="muted">Rozwiń stronę, żeby dodać materiał. Do podglądu trafiają teksty, grafiki i podpisy. Opisy kadrów i uwagi do składu zostają w redakcji. Zachowaj oryginały zdjęć do druku.</p>
  <p>Strona 1 to prawa połowa rozkładówki z <a href="#okladka">wewnętrzną stroną okładki</a>. Na stronie 2 pod stopką pojawi się automatyczny spis treści. Tematy autorów są propozycjami. Planujemy krótkie teksty i archiwalne zdjęcia.</p>
  ${materialRows(frontPages.slice(0,11))}
  <h2>Pierwsza dekada · 12–13</h2><p>Oś czasu powstała na podstawie historycznej tabeli AZS. W latach 2004/05 i 2005/06 uwzględnia dwubój. Sezon 2012/13 otwiera już część szczegółową.</p>
  ${materialRows(historyPages)}${materialRows(frontPages.slice(11))}
  ${field('global','intro','Uwagi do całego wprowadzenia')}
  ${sectionTitle('Rytm rozdziału sezonowego','Wspólny układ')}
  <div class="panel"><ol>
    <li>Otwarcie z nazwą edycji, latami sezonu i dużym zdjęciem.</li>
    <li>Lewa strona rozkładówki ze zdjęciem i kroniką sezonu.</li>
    <li>Prawa strona rozkładówki ze zdjęciem i historią „Chwila dla Ciebie z Winter Cupa”.</li>
    <li>Karta wyników z sześcioma klasyfikacjami.</li>
  </ol></div>
  <p class="source-note">Plan obejmuje 96 stron środka i 4 strony okładki. Ten układ służy do planowania; zakres zdjęć oraz rozkład stron zmienimy po zebraniu materiałów.</p>
  ${sectionTitle('Co bierzemy z pierwszego albumu?','Analiza wzorca: 60 stron PDF')}
  <div class="panel"><p>Wzorzec łączy edytorial, kroniki sezonów, „kartę sławy” z wynikami, fotograficzne rozkładówki, tabelę medalową i osobiste wspomnienia w „Gadających głowach”. Nowy tom zachowuje ten rytm, a historie i rozmówców przypisujemy już przy zbieraniu materiałów do sezonów.</p><p class="source-note">Źródło: album X-lecia AZS Winter Cup, 2013; PDF s. 4, 6, 8–39 i 48–57. Oryginał w plikach użytkownika, nie jest dołączany do publikacji.</p></div>`;
}
function interviewRequestList(requests) {
  return `<ul class="interview-requests">
    ${requests.map(({season,memos}) => `<li>
      <a href="#${e(season.id)}:tresc">${e(season.label)}</a>
      ${memos.length ? `<div>${memos.map(e).join('<br>')}</div>` : ''}
    </li>`).join('')}
  </ul>`;
}
function interviewCard(person) {
  const lead = planning[`person:${person.key}`]?.interviewLead?.trim();
  return `<article class="person person-card">
    <p class="role">${e(interviewStatus(person))}</p>
    <h3><a href="${e(personHref(person.key))}">${e(person.name)}</a></h3>
    ${lead ? `<p>Prowadzi ${e(lead)}</p>` : ''}
    ${person.requests.length ? interviewRequestList(person.requests) : `<p>${e(person.role || 'Sezon do ustalenia.')}</p>`}
  </article>`;
}
function interviewsPage() {
  const people = interviewPeople();
  const assigned = people.filter(person => person.requests.length);
  const open = assigned.filter(person => interviewStatus(person) !== 'Gotowe');
  const done = assigned.filter(person => interviewStatus(person) === 'Gotowe');
  const unassigned = people.filter(person => !person.requests.length);
  return `<span class="eyebrow">DO ZROBIENIA</span><h1 class="route-title">Do przepytania</h1>
  <p class="muted">Wpisz rozmówcę w polu „Czyje słowo chcemy w tym sezonie?” w zakładce Treść i notatki. Tutaj zobaczysz, z kim porozmawiać i o czym.</p>
  ${sectionTitle('Rozmowy do ogarnięcia', `Otwarte: ${open.length}`)}
  ${open.length ? `<div class="person-grid">${open.map(interviewCard).join('')}</div>` : '<p class="empty">Kolejka jest pusta. Dodaj osobę w planie sezonu.</p>'}
  ${done.length ? `<details class="panel interview-group"><summary>Gotowe rozmowy (${done.length})</summary><div class="person-grid">${done.map(interviewCard).join('')}</div></details>` : ''}
  ${unassigned.length ? `<details class="panel interview-group"><summary>Karty bez przypisanego sezonu (${unassigned.length})</summary><div class="person-grid">${unassigned.map(interviewCard).join('')}</div></details>` : ''}
  ${sectionTitle('Redakcja i archiwa','Podział pracy')}
  <div class="two-col"><div class="panel"><h3>Redakcja</h3><p><strong>Ty + Antoni Zalewski</strong> — autorzy albumu i redakcja wspomnień.</p><p><strong>Adam Smolik + Kuba Jasiński</strong> — pomoc w odtworzeniu ostatnich sezonów; dokładny podział uzgodnicie.</p></div><div class="panel"><h3>Archiwa i organizacja</h3><p><strong>Michał Szypliński</strong> — dostęp do wszystkich zdjęć potwierdzony przez Was. Do pozyskania indeks plików, nazwy galerii i kadry do składu.</p><p><strong>Organizatorzy AZS</strong> — dostęp do rozmów potwierdzony. Prosimy o pomoc przy korektach chronologii i tabeli medalowej.</p></div></div>
  ${sectionTitle('Krótki scenariusz rozmowy','Pytamy o sceny i szczegóły')}
  <div class="panel"><ol><li>Który sezon i który dzień pamiętasz najmocniej? Co pomaga go datować?</li><li>Co działo się tuż przed albo po przejeździe, czego nie widać w wynikach?</li><li>Kto jeszcze był przy tej historii i może dopowiedzieć szczegóły?</li><li>Które zdjęcie z galerii najlepiej przywołuje tę scenę?</li><li>Jak ta ekipa i ściganie wpłynęły na Twoje dalsze życie?</li></ol></div>
  <div class="planning"><div class="fields-grid">${field('global','teamNotes','Podział pracy i ustalenia z rozmówcami','Kto prowadzi rozmowę / sezony / materiały do pokazania / termin / status. Dane kontaktowe przechowujcie w swoim wspólnym notesie.')}</div></div>`;
}
function interviewPersonPage(person) {
  if(!person)return `<a class="back-link" href="#rozmowy">← Do przepytania</a><h1 class="route-title">Karta nie jest<br>jeszcze dostępna.</h1><p>Otwórz kartę w przeglądarce, w której dodano tę osobę, albo zaimportuj eksport notatek. Osobę można też dopisać w polu „Czyje słowo chcemy w tym sezonie?”.</p>`;
  const scope=`person:${person.key}`;
  if(!planning[scope])planning[scope]={};
  if(!planning[scope].personName){planning[scope].personName=person.name;save();}
  const seasons = person.requests.map(({season}) => season);
  return `<a class="back-link" href="#rozmowy">← Do przepytania</a><header class="interview-person-header"><span class="eyebrow">KARTA WYWIADU</span><h1 class="route-title">${e(person.name)}</h1><span class="pill plan" id="interview-person-status">${e(interviewStatus(person))}</span><p class="muted">${e(person.role || 'Pytania, wspomnienia i materiały do opracowania rozmowy.')}</p></header>
  ${sectionTitle('Sezony do omówienia',seasons.length?'Połączone automatycznie z planami sezonów':'Przypisz osobę w planie wybranego sezonu')}
  <div class="interview-season-links">${seasons.length ? interviewRequestList(person.requests) : '<p class="source-note">Ta karta nie ma jeszcze przypisanego sezonu. Pytania i notatki możesz przygotować już teraz.</p>'}</div>
  <div class="planning interview-notebook"><h2>Przygotowanie i zapis rozmowy</h2><p class="source-note">Zapis lokalny i eksport działają tak samo jak w planach sezonów. Dane tej osoby są wspólne dla wszystkich przypisanych sezonów.</p><div class="fields-grid">${field(scope,'interviewStatus','Status rozmowy','','select')}${field(scope,'interviewLead','Kto prowadzi?','Ty / Antoni / Adam / Kuba','input')}${field(scope,'interviewDate','Termin rozmowy','Data, godzina lub robocze ustalenie','input')}${field(scope,'interviewTopics','Tematy i kontekst','O czym chcemy porozmawiać? Jakie sezony, wydarzenia lub zdjęcia pokazać?')}${field(scope,'interviewQuestions','Pytania do wywiadu','Wpisz pytania, najlepiej po jednym w wierszu.')}${field(scope,'interviewNotes','Odpowiedzi i notatki z rozmowy','Zapis rozmowy, anegdoty, szczegóły do sprawdzenia i nazwiska innych świadków.')}${field(scope,'interviewQuotes','Cytaty i fragmenty do albumu','Wybrane wypowiedzi, kontekst oraz miejsce w albumie.')}${field(scope,'interviewFollowup','Dalsze kroki','O co dopytać? Jakie zdjęcia lub dokumenty ma dosłać rozmówca?')}</div></div>
  ${seasons.length?`${sectionTitle('Kontekst z planów sezonów','Materiały pomocnicze do wywiadu')}${seasons.map(s=>`<details class="panel interview-season-context"><summary>${e(s.label)} · pytania i tropy</summary>${planning[s.id]?.questions?`<h3>Pytania zapisane w planie sezonu</h3><p class="note-readonly">${e(planning[s.id].questions)}</p>`:''}${planning[s.id]?.memories?`<h3>Wspomnienia z planu</h3><p class="note-readonly">${e(planning[s.id].memories)}</p>`:''}${s.editorialQuestions.length?`<h3>Robocze pytania na podstawie relacji</h3>${list(s.editorialQuestions)}`:''}<p class="source-note"><a href="#${e(s.id)}:archiwum">Przejdź do relacji i galerii sezonu →</a></p></details>`).join('')}`:''}
  <nav class="previous-next"><a href="#rozmowy">← Wszyscy rozmówcy</a></nav>`;
}
function anniversaryPage(){
 return materialView('Podsumowanie statystyczne','Strona 71 otwiera część jubileuszową. Strona 72 obejmuje 14 zim od 2012/13. Na stronie 73 porównujemy frekwencję od 2008/09. Na stronach 74–75 prezentujemy wszystkie medale SL i GS kobiet i mężczyzn.',milestone)+
 `<a class="sk-more" href="#rekordy">Stalkant FM · Rekordy, derby i wszystkie pojedynki →</a><p><a href="#hall">Baza medalowa i źródła</a></p>${field('global','anniversary','Uwagi do rozkładówki medalowej')}${field('global','albumAnniversary','Szkic jubileuszowy · do wykorzystania we wstępie lub wspomnieniach')}<details class="panel"><summary>Jak liczymy?</summary><p>Jedna impreza to eliminacje lub finał. Stacje rozróżniamy nawet w obrębie jednej miejscowości. SL i GS liczymy osobno dla obu płci. Pomijamy imprezy specjalne i WOŚP. Przejazd oznacza czas, DNF lub DSQ w protokole. Powtórki bez osobnego wyniku są niewidoczne. Przy remisie liczymy wszystkie miejsca medalowe. Rekordy startów dotyczą nazwisk po ujednoliceniu pisowni i kolejności. Uczelnie grupujemy według nazw i skrótów, część wpisów wymaga potwierdzenia. Tabela medalowa obejmuje także pierwszą dekadę.</p><a href="https://wintercup.pl/wyniki/">Protokoły AZS ↗</a></details>${byNumbers()}${medalSpread()}`;
}
function medalTable(rows,breakdown=false) {
  const medals=v=>`${v?.gold || 0} / ${v?.silver || 0} / ${v?.bronze || 0}`;
  const previousName=name=>{const previous=(D.medalsUpdated?.aliases || []).find(a=>a.canonical_name===name)?.previous_names || [];return previous.length?`<span class="metadata">wcześniej: ${previous.map(e).join(', ')}</span>`:'';};
  return `<div class="table-wrap"><table><thead><tr><th scope="col">M.</th><th scope="col">Osoba</th><th scope="col">Złote</th><th scope="col">Srebrne</th><th scope="col">Brązowe</th><th scope="col">Suma</th>${breakdown?'<th scope="col">Pierwsze 10 sezonów<br>Z / S / B</th><th scope="col">Od 2012/13<br>Z / S / B</th>':''}</tr></thead><tbody>${rows.map(r=>`<tr><td>${e(r.place)}.</td><td>${e(r.name)}${breakdown?previousName(r.name):''}</td><td>${e(r.gold)}</td><td>${e(r.silver)}</td><td>${e(r.bronze)}</td><td>${e(r.total)}</td>${breakdown?`<td>${e(medals(r.baseline))}</td><td>${e(medals(r.added))}</td>`:''}</tr>`).join('')}</tbody></table></div>`;
}
function podiumSources() {
  const races=D.medalPodium?.races || [];
  if(!races.length)return '';
  return `${sectionTitle('Skąd pochodzą dopisane medale?','Podium każdej konkurencji + dokument źródłowy')}
    <p class="source-note">Miejsca i pisownia nazwisk w poniższym rejestrze pochodzą bezpośrednio z PDF-ów. Remisy zachowano. Nie dopisano medali za odwołane konkurencje.</p>
    ${D.seasons.map(s=>{const seasonRaces=races.filter(r=>r.season===s.label);return `<details class="panel podium-season"><summary>${e(s.label)} · ${seasonRaces.filter(r=>r.status!=='cancelled').length} rozegranych konkurencji · ${seasonRaces.reduce((n,r)=>n+r.rows.length,0)} medali</summary><div class="table-wrap"><table><thead><tr><th scope="col">Zawody</th><th scope="col">Konkurencja</th><th scope="col">Podium</th><th scope="col">Źródło</th></tr></thead><tbody>${seasonRaces.map(r=>`<tr><td>${e(r.event_label)}</td><td>${e(categoryLabels[r.category])}</td><td>${r.status==='cancelled'?`Odwołana. ${e((r.notes || []).join(' '))}`:r.rows.map(row=>`${e(row.place)}. ${e(row.name)}`).join('<br>')}</td><td>${link(r.source_url,`PDF, strona ${r.source_page}`)}</td></tr>`).join('')}</tbody></table></div></details>`;}).join('')}`;
}
function hallPage() {
  const winners=D.seasons.flatMap(s=>s.classifications.filter(c=>!c.category.startsWith('TEAM')).map(c=>({season:s.label,category:c.category,row:c.rows[0],source:c.source_url})));
  const updated=D.medalsUpdated;
  const coverage=D.medalPodium?.coverage || {};
  return `<span class="eyebrow">HALL OF FAME / 2002/03–2025/26</span><h1 class="route-title">Ludzie.<br>Medale. Sezony.</h1>
  <div class="notice"><strong>${updated?'Jedna tabela całej historii':'Uzgodnione: jedna tabela całej historii'}</strong>${updated?'Do dorobku z pierwszych 10 sezonów dodano medale eliminacji i finałów SL/GS z sezonów 2012/13–2025/26. W kolumnach obok sumy widać wkład obu okresów.':'Baza pierwszego tomu jest gotowa. Trwa dodawanie medali zawodów z kolejnych sezonów.'} Zwycięstwa w generalkach pozostają oddzielnym zestawieniem.</div>
  ${updated?`${stats([[coverage.downloaded_sources || 0,'PDF-ów wyników'],[coverage.completed_races || 0,'rozegrane konkurencje'],[coverage.podium_rows || 0,'dopisane medale'],[coverage.gaps || 0,'braki źródeł']])}
    ${sectionTitle('Najbardziej utytułowani','Łącznie: 2002/03–2025/26')}
    <p class="source-note">Kolejność według złotych, srebrnych i brązowych medali. Takie same dorobki dają wspólne miejsce. Tabela obejmuje eliminacje i finały SL/GS; nie wlicza jubileuszowych pucharów, slalomu równoległego ani team event. Liczby wymagają korekty redakcyjnej przed drukiem.</p>
    ${(updated.unresolved_identities || []).length?`<div class="notice"><strong>Nazwiska do wyjaśnienia z redakcją</strong>${updated.unresolved_identities.map(g=>`${g.names.map(e).join(' / ')} — na razie osobne rekordy; nie potwierdzono, czy dotyczą tej samej osoby.`).join('<br>')}</div>`:''}
    ${updated.tables.map(t=>`<h3 class="table-heading">${t.gender==='K'?'Kobiety':'Mężczyźni'} · top 10 całej historii</h3>${medalTable(t.rows.filter(r=>r.place<=10),true)}<details class="panel"><summary>Pełna tabela · ${t.rows.length} osób</summary>${medalTable(t.rows,true)}</details>`).join('')}
    ${(updated.aliases || []).length?`<details class="panel"><summary>Potwierdzone warianty imion i nazwisk (${updated.aliases.length})</summary><ul class="link-list">${updated.aliases.map(a=>`<li><strong>${e(a.canonical_name)}</strong><small>${a.variants.map(e).join(' / ')}. ${e(a.evidence)}</small>${a.source_urls.map((u,i)=>link(u,`Źródło ${i+1}`)).join(' · ')}</li>`).join('')}</ul></details>`:''}`:''}
  <details class="panel"><summary>Historyczna baza z pierwszego tomu · 2002/03–2011/12</summary><p class="source-note">Źródło: album X-lecia, PDF s. 38–39. Zachowano miejsca i pisownię tabeli. W 2004/05 i 2005/06 liczy się wynik dwuboju slalomowego; w pozostałych sezonach osobno GS i SL.</p>${D.medals.tables.map(t=>`<h3 class="table-heading">${t.gender==='K'?'Kobiety':'Mężczyźni'}</h3>${medalTable(t.rows)}`).join('')}</details>
  ${updated?podiumSources():''}
  ${sectionTitle('Triumfatorzy nowych sezonów','SL / GS · K i M · klasyfikacje końcowe')}
  <p class="source-note">Lista z odczytanych generalek sezonów 2012/13–2025/26. Nie doliczamy tych zwycięstw do medali pojedynczych zawodów. Nazwiska zachowano w kolejności zapisu oficjalnych PDF-ów.</p>
  <div class="table-wrap"><table><thead><tr><th scope="col">Sezon</th><th scope="col">Klasyfikacja</th><th scope="col">Zwycięzca</th><th scope="col">Źródło</th></tr></thead><tbody>${winners.map(w=>`<tr><td><a href="#s${w.season.replace('/','-')}">${e(w.season)}</a></td><td>${e(categoryLabels[w.category])}</td><td>${e(w.row?.name)}</td><td>${link(w.source,'PDF')}</td></tr>`).join('')}</tbody></table></div>
  ${sectionTitle('Przed zamknięciem albumu','Korekta dorobku i portrety bohaterów')}
  <div class="panel"><p>Sprawdźmy z organizatorami warianty pisowni i ewentualne zmiany nazwisk. Zmian nazwiska nie łączymy automatycznie bez potwierdzenia. Wyjątki historyczne z pierwszego tomu są zachowane; dodatkowe puchary jubileuszowe, równoległe i drużynowe pozostają poza tą tabelą.</p></div>
  <div class="planning"><div class="fields-grid">${field('global','hallRules','Szczegóły zasad tabeli medalowej','Uzgodnione: medale zawodów SL/GS + osobno zwycięstwa sezonów. Doprecyzować finały, jubileuszowe, remisy i ewentualne wyjątki.')}${field('global','hallNotes','Osoby, portrety i tropy do Hall of Fame','Kto powinien dostać osobny portret? Jakie zdjęcie i cytat?')}</div></div>`;
}
function route() {
  const [id,section]=(location.hash.slice(1)||'s2012-13:podglad').split(':');
  const s=D.seasons.find(x=>x.id===id);
  let key='';try{key=decodeURIComponent(section || '');}catch{}
  const person=id==='osoba'?interviewPeople().find(p=>p.key===key):null;
  const pages={rekordy:recordsPage,start:overview,sezony:seasonIndex,okladka:()=>materialView('Okładka','Cztery strony poza numeracją środka. Wewnętrzna strona przedniej okładki i strona 1 tworzą jedną fotografię z logo po prawej.',covers),galeria:()=>galleryView()+materialView('Legendy Winter Cupu','Strony 76–83 · sześć proponowanych sylwetek i dwie otwarte strony. Własny tytuł zastępuje propozycję.',portraits),wspomnienia:memoryView,koniec:()=>materialView('Zakończenie','Strona 96 · ostatnia strona środka.',ending),wstep:introPage,rozmowy:interviewsPage,jubileusz:anniversaryPage,hall:hallPage,podglad:albumPreviewPage};
  main.innerHTML=id==='osoba'?interviewPersonPage(person):s?seasonPage(s,seasonTab(section)):(pages[id] || overview)();
  main.querySelectorAll('.proof-document [data-folio]').forEach(el=>el.id='page-'+el.dataset.folio);
  document.title=`${id==='osoba'?(person?.name || 'Karta wywiadu'):s?s.label:({rekordy:'Rekordy i derby',okladka:'Okładka',galeria:'Legendy Winter Cupu',wspomnienia:'Wspomnienia',koniec:'Podziękowania',sezony:'Historia sezonów',wstep:'Wstęp',rozmowy:'Do przepytania',jubileusz:'Jubileusz',hall:'Hall of Fame',podglad:'Podgląd albumu'}[id] || 'Warsztat albumu')} · AZS Winter Cup 25`;
  document.body.classList.toggle('proof-mode',id==='podglad' || Boolean(s && seasonTab(section)==='podglad'));
  renderNav(id, s);
  window.scrollTo({top:0});
  if(s && pendingSeasonTabFocus?.season===s.id)document.getElementById(`${s.id}-tab-${pendingSeasonTabFocus.tab}`)?.focus({preventScroll:true});
  pendingSeasonTabFocus=null;
}
function download(filename, data) {
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'});
  const u=URL.createObjectURL(blob),a=document.createElement('a'); a.href=u; a.download=filename; a.click(); setTimeout(()=>URL.revokeObjectURL(u),1000);
}
function save() {
  try {const edits = {};
    for (const [scope, fields] of Object.entries(planning)) {
      const changes = Object.entries(fields).filter(([k,v])=>v!==reconstructed[scope]?.[k]);
      if (changes.length) edits[scope]=Object.fromEntries(changes);
    }
    localStorage.setItem(storageKey,JSON.stringify(edits)); storageOk=true; document.querySelector('#save-status').textContent='Zapisano w tej przeglądarce. Eksportuj notatki, aby przekazać je zespołowi.';}
  catch {storageOk=false;document.querySelector('#save-status').textContent='Przeglądarka nie pozwala na trwały zapis. Użyj eksportu, zanim zamkniesz stronę.';}
}
function isChapterImage(value) {
  return typeof value === 'string' && value.length <= maxChapterImageLength && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value);
}
async function prepareChapterImage(file) {
  if (!['image/jpeg','image/png','image/webp'].includes(file.type)) throw new Error('Wybierz JPG, PNG lub WebP.');
  const bitmap=await createImageBitmap(file).catch(()=>{throw new Error('Nie udało się odczytać zdjęcia.');});
  try {
    const scale=Math.min(1,1024 / Math.max(bitmap.width,bitmap.height));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(bitmap.width * scale));
    canvas.height=Math.max(1,Math.round(bitmap.height * scale));
    const context=canvas.getContext('2d',{alpha:false});
    context.fillStyle='white';
    context.fillRect(0,0,canvas.width,canvas.height);
    context.drawImage(bitmap,0,0,canvas.width,canvas.height);
    const preview=canvas.toDataURL('image/jpeg',0.82);
    return isChapterImage(preview)?preview:canvas.toDataURL('image/jpeg',0.62);
  } finally {bitmap.close();}
}
function setChapterImage(input,image) {
  const {scope,chapterImage:key}=input.dataset;
  const previous=planning[scope] || {};
  planning[scope]={...previous,[key]:image};
  save();
  const group=input.closest('fieldset');
  const status=group.querySelector('[data-image-status]');
  if(!storageOk){
    planning[scope]=previous;
    status.textContent='Za mało miejsca na zapis zdjęcia w tej przeglądarce.';
    return;
  }
  status.textContent=image?'Zdjęcie dodane do podglądu.':'Usunięto zdjęcie z podglądu.';
  const thumb=group.querySelector('.extra-thumb');
  if(thumb){thumb.hidden=!image;if(image)thumb.src=image;else thumb.removeAttribute('src')}
  const poster=posterSet.find(p=>'poster'+p.year===key);
  if(poster){group.querySelector('img').src=image||poster.src;status.textContent=image?'Wymieniono plakat.':'Przywrócono oryginał.'}
  group.querySelector('[data-remove-chapter-image]').hidden=!image;
}
document.querySelector('#season-search').addEventListener('input',renderSeasonLinks);
document.querySelector('.skip').addEventListener('click',ev=>{ev.preventDefault();main.focus();});
document.querySelector('#import-trigger').addEventListener('click',()=>document.querySelector('#import').click());
main.addEventListener('click',ev=>{
  if(ev.target.closest('[data-proof-print]')){window.print();return;}
  if(ev.target.closest('[data-proof-html]')){downloadProof();return;}
  const removeImage=ev.target.closest('[data-remove-chapter-image]');
  if(removeImage){
    const input=removeImage.closest('fieldset').querySelector('[data-chapter-image]');
    input.value='';
    setChapterImage(input,'');
    input.focus();
    return;
  }
  const seasonButton=ev.target.closest('[data-season-tab]');
  if(seasonButton){openSeasonTab(seasonButton);return;}
  const button=ev.target.closest('[data-category]');
  if(button){activeCategory=button.dataset.category;const s=D.seasons.find(s=>s.id===location.hash.slice(1).split(':')[0]);if(!s)return;document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===activeCategory)));document.querySelector('#active-result').innerHTML=resultTable(s.classifications.find(c=>c.category===activeCategory));}
  if(ev.target.closest('#download-research')) download('azs-wintercup-materialy-2026-11-05.json',D);
});
main.addEventListener('change',async ev=>{
  const input=ev.target;
  if(!input.matches('[data-chapter-image]') || !input.files.length)return;
  const file=input.files[0];
  const status=input.closest('fieldset').querySelector('[data-image-status]');
  status.textContent='Przygotowuję zdjęcie do podglądu…';
  try{
    const image=await prepareChapterImage(file);
    if(!isChapterImage(image))throw new Error('Zdjęcie jest za duże do zapisu w podglądzie.');
    if(input.files[0]===file)setChapterImage(input,image);
  }catch(err){
    if(input.files[0]===file)status.textContent=err.message;
  }finally{
    if(input.files[0]===file)input.value='';
  }
});
main.addEventListener('keydown',ev=>{
  const button=ev.target.closest('[data-season-tab]');
  if(!button || !['ArrowLeft','ArrowRight','Home','End'].includes(ev.key))return;
  const buttons=[...main.querySelectorAll('[data-season-tab]')];
  const current=buttons.indexOf(button);
  const next=ev.key==='Home'?0:ev.key==='End'?buttons.length-1:(current+(ev.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
  ev.preventDefault();openSeasonTab(buttons[next]);
});
main.addEventListener('input',ev=>{
  const t=ev.target;if(!t.dataset.field)return;
  const {scope,field:key}=t.dataset;if(!allowedFields.includes(key)&&!blockField(key))return;
  if(!planning[scope])planning[scope]={};planning[scope][key]=t.value;save();
  if (key === 'interviewees') {
    const season = D.seasons.find(s => s.id === scope);
    if (season) document.querySelector('#season-interview-links').innerHTML = seasonInterviewLinks(season);
    updateInterviewCount();
  }
  if (key === 'interviewStatus') {
    const person = interviewPeople().find(p => `person:${p.key}` === scope);
    if (person) document.querySelector('#interview-person-status').textContent = interviewStatus(person);
    updateInterviewCount();
  }
});
document.querySelector('#export').addEventListener('click',()=>download(`azs-wintercup-notatki-${new Date().toISOString().slice(0,10)}.json`,{format:'azs-wintercup-planning',version:1,exported_at:new Date().toISOString(),planning}));
document.querySelector('#import').addEventListener('change',async ev=>{
  const file=ev.target.files[0];if(!file)return;
  try{
    if(file.size>5_000_000)throw new Error('Plik jest za duży (limit 5 MB).');
    const imported=JSON.parse(await file.text());
    if(imported.format!=='azs-wintercup-planning' || imported.version!==1 || !imported.planning || typeof imported.planning!=='object' || Array.isArray(imported.planning))throw new Error('To nie jest eksport notatek tego albumu.');
    const cleaned=cleanPlanning(imported.planning);
    const existing=Object.keys(planning).some(scope=>Object.keys(planning[scope]).length);
    if(existing)download('azs-wintercup-notatki-przed-importem.json',{format:'azs-wintercup-planning',version:1,exported_at:new Date().toISOString(),planning});
    for(const [scope,fields] of Object.entries(cleaned))planning[scope]={...(planning[scope]||{}),...fields};
    save();route();document.querySelector('#save-status').textContent=`Wczytano notatki. ${existing?'Pobrano kopię dotychczasowych dopisków. ':''}${storageOk?'Zapisano lokalnie.':'Zapis lokalny niedostępny — wykonaj eksport.'}`;
  }catch(err){document.querySelector('#save-status').textContent=`Import nie powiódł się: ${err.message}`;}
  ev.target.value='';
});
document.querySelector('#print').addEventListener('click',()=>window.print());
window.addEventListener('hashchange',route);
if(!storageOk)document.querySelector('#save-status').textContent='Zapis lokalny jest niedostępny. Eksportuj notatki przed zamknięciem strony.';
renderSeasonLinks();
route();
