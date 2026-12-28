# AZS Winter Cup — warsztat albumu 25-lecia

Gotowy punkt startowy: **[index.html](index.html)**. Jeden samowystarczalny plik HTML, bez instalowania bibliotek i bez połączenia z internetem do przeglądania bazy. Oryginały artykułów i galerie otwierają się w internecie.

Strona: **https://maciorex.github.io/azs-wintercup-album-25/**  
Repozytorium: **https://github.com/Maciorex/azs-wintercup-album-25**

## Ustalenia redakcyjne z 5 listopada 2026

- Zakres: **2012/13–2025/26**, czyli 14 sezonów po pierwszym tomie, oraz rozdział jubileuszowy. Nie dopisujemy przyszłego sezonu 2026/27.
- Charakter: sportowa kronika i wyniki oraz barwne wspomnienia uczestników. Objętość i termin druku ustalimy później.
- Autorzy: Maciej (użytkownik) i Antoni Zalewski. Adam Smolik i Kuba Jasiński pomogą przy najnowszych sezonach; dokładny podział nieustalony.
- Archiwa: użytkownik potwierdził dostęp do wszystkich zdjęć Michała Szyplińskiego i do organizatorów AZS. Nie kontaktowano nikogo w imieniu redakcji.
- Hall of Fame: jedna tabela medalowa całej historii — baza pierwszych 10 sezonów plus medale eliminacji i finałów SL/GS z 2012/13–2025/26. **Oddzielnie** pozostają zwycięstwa sezonów.

## Co jest gotowe

Na każdej karcie sezonu: cztery indywidualne top 10 (GS/SL K/M), osobne rankingi uczelni K/M, streszczenia i linki NTN, kalendarz edycji z wynikami, galerie z przypisaniem i statusami, tropy do rozmów oraz edytowalny notatnik. Do tego koncepcja wstępu, miejsca na zdjęcia, rozdział jubileuszowy i Hall of Fame.

Widok sezonu otwiera zakładkę **Treść i notatki** ze szkicem, wspomnieniem, zdjęciami i zadaniami redakcyjnymi. **Podgląd** składa rozdział z zapisanych treści i wyników. **Archiwum i wiedza** zawiera generalki, relacje NTN i galerie. Adres wskazuje wybraną zakładkę. Przyciski Wstecz/Dalej przeglądarki działają, a zakładki obsługują strzałki oraz Home/End. Przejście do sąsiedniego sezonu zachowuje rodzaj zakładki. Dawny adres `:uklad` otwiera podgląd, `:plan` prowadzi do treści, a `:wyniki`, `:relacje` i `:galerie` do archiwum. Drukowana jest aktywna zakładka.

Zakładka **Podgląd** pokazuje rozdział do czytania i korekty. Globalny **Podgląd albumu** łączy cztery strony okładki i 96 stron środka. Wprowadzenie zajmuje strony 1–14, sezony 15–70, zdjęcie i statystyki 71–75, Legendy Winter Cupu 76–83, wspomnienia 84–95 i podziękowania 96. Podglądy pobierają tekst z pola „Szkic tekstu do albumu”, list do rubryki „Chwila dla Ciebie z Winter Cupa”, jego podpis, podpisy fotografii i klasyfikacje końcowe. Luźne wspomnienia, pytania do rozmówców oraz instrukcje redakcyjne pozostają w notatniku. Wstęp i tekst jubileuszowy mają osobne pola przeznaczone do publikacji.

Przycisk **Drukuj / zapisz PDF** otwiera wydruk przeglądarkowy samego podglądu; format 220 × 250 mm odpowiada poprzedniemu albumowi i służy korekcie. **Pobierz podgląd HTML** zapisuje samowystarczalną, statyczną kopię bieżącego podglądu z wpisaną treścią; ten plik można przekazać do korekty bez udostępniania wszystkich notatek projektu. Kopia pokazuje stan z chwili pobrania. Zdjęcia pozostają ramkami do czasu przypisania plików. Każdy rozdział ma te same cztery części. Długi tekst automatycznie przechodzi na dodatkowe strony wydruku. Nie jest to jeszcze finalny skład produkcyjny: format 220 × 250 mm jest ustalony; typografię, ilustracje oraz parametry PDF ustalimy na podstawie wytycznych graficznych i drukarni. Styl podglądu i wydruku znajduje się w `site/proof.css`.

**Wstęp i układ** obejmuje strony 1–14. Zdjęcie i logo otwierają album. Dalej są stopka, plansza plakatów, zdjęcie, edytorial Dariusza Piekuta, zdjęcie, wspólny tekst Antoniego Zalewskiego i Macieja Żabskiego oraz teksty Rafała „Barona” Jachimiaka, Michała Szyplińskiego, Andrzeja Burzyńskiego, Roberta Kreboka i Adama Olesińskiego. Uwagi do składu zostają poza wydrukiem. Wcześniejsze teksty autorów są widoczne na stronie 7 do czasu wpisania wspólnego tekstu.

Każdy rozdział otwiera duże zdjęcie i nagłówek w formacie „Edycja XII – sezon 2012/2013”. Domyślnie po kronice następuje stała rubryka **Chwila dla Ciebie z Winter Cupa**, a rozdział zamyka karta wyników. Stały układ zachowuje otwarcie po prawej i wyniki po lewej. Tytuł historii, list i podpis uzupełniamy w sekcji rubryki w zakładce **Treść i notatki**. Na portret i podpis pod zdjęciem przeznaczone są pola zdjęcia 03. Uwagi o autoryzacji wpisujemy w zadaniach redakcyjnych. Numeracja redakcyjna biegnie od XII do XXV. Podtytuł, propozycje kadrów i podpisy edytuje się w zakładce **Treść i notatki**. Zapisane wcześniej uwagi do makiety są dostępne w sekcji **Wytyczne graficzne do składu** w notatniku sezonu. Wszystkie te pola wchodzą do eksportu i importu notatek.

W sekcji **Do zrobienia → Do przepytania** pojawiają się osoby wpisane w polu **Czyje słowo chcemy w tym sezonie?** w zakładce **Treść i notatki**. Wpisuj jedną osobę w wierszu. Temat rozmowy dopisz w nawiasie. Lista pokazuje sezon i temat oraz prowadzi do karty rozmówcy. Jedna karta zbiera wszystkie przypisane sezony oraz status, prowadzącego, termin, pytania, notatki i cytaty. Początkowe propozycje oraz karty odłączone od sezonów znajdziesz pod **Karty bez przypisanego sezonu**. Status **Gotowe** przenosi przypisaną kartę do gotowych rozmów.

Karty wywiadów są częścią lokalnego zapisu oraz eksportu/importu notatek. Dotychczasowe eksporty i plany sezonów pozostają obsługiwane. Sam link do nowo dodanej osoby nie przesyła jej pytań do innej przeglądarki — do przekazania całej karty służy eksport notatek.

1. **84 tabele / 838 rekordów** z 28 oficjalnych PDF-ów klasyfikacji końcowych. W 2016/17 sklasyfikowano tylko osiem uczelni mężczyzn; tabela nie jest uzupełniana fikcyjnymi pozycjami.
2. **39 streszczeń** z 14 sezonów. Autorstwo Michała Szyplińskiego potwierdzono w metadanych HTML wszystkich opracowanych wpisów. Każdy sezon ma relację finałową; 2024/25 i 2025/26 także każdą eliminację i równoległe. W dwóch materiałach wideo streszczono opis wpisu, nie obejrzano filmu.
3. **197 linków NTN łącznie**, w tym powyższe 39. Pozostałe 158 to indeks do dalszej lektury; autorstwo nie jest automatycznie przypisane.
4. **97 adresów galerii**: 42 SkiFoto, 49 Facebook i sześć historycznych SkiFoto. Facebook jest wskazany odnośnikami z relacji; zawartość albumów nie została odczytana. 32 SkiFoto zwróciły HTTP 200, 10 prób odczytu skończyło się timeoutem.
5. **98 wydarzeń** w kalendarzu, **119 osób** w historycznej tabeli medalowej 2002/03–2011/12 i **56 zwycięskich pozycji** w generalkach 2012/13–2025/26. To trzy różne zbiory; nie sumujemy ich jako jednego dorobku.

Hall of Fame łączy historyczną bazę z **1004 medalami** z 334 rozegranych konkurencji nowych sezonów, na podstawie 168 oficjalnych PDF-ów wyników 84 zwykłych imprez. Dwie konkurencje gigantowe 27.01.2023 zostały odwołane i nie dostały medali. Uwzględniono remisy. Wyłączono puchary jubileuszowe, slalom równoległy i team event. Kolumny pokazują osobno wkład pierwszego tomu i dalszych sezonów. Niepotwierdzone zmiany nazwisk pozostają osobnymi rekordami z jawną adnotacją. Rejestr podium z linkami do konkretnych PDF-ów jest widoczny w Hall of Fame; pełna metoda w `research/medals-notes.md`.

## Jak dopisywać notatki

1. Otwórz `index.html` w przeglądarce i wybierz sezon.
2. Szkic, podpisy i uwagi dopisuj w **Treść i notatki**. Gotowy rozdział do korekty zobaczysz w **Podglądzie**. Dopiski zapisują się **tylko w lokalnej pamięci tej przeglądarki**. Same pliki projektu nie są zmieniane.
3. Użyj **Eksport notatek**, żeby przekazać dopiski Antoniemu lub zachować kopię. **Import notatek** scala dane; pola obecne w imporcie zastępują odpowiadające pola lokalne. Przed importem do istniejących notatek strona pobiera kopię starego stanu.
4. Baza materiałów jest osobnym eksportem JSON na stronie głównej. Publiczny hosting nie daje wspólnej edycji w czasie rzeczywistym.

Przy zmianie przeglądarki, nazwy lub lokalizacji pliku oraz przejściu z pliku do hostingu pamięć lokalna może być oddzielna — najpierw wykonaj eksport. Notatki nie są wysyłane do serwera.

## Struktura projektu

- `index.html` — gotowy, samowystarczalny warsztat; można wysłać go jako plik.
- `site/` — źródła HTML, CSS i JavaScript; `tools/build.py` łączy je z materiałami.
- `research/results.json`, `result-events.json` — generalki oraz kalendarz i PDF-y edycji.
- `research/articles.json`, `articles-index.json`, `photos.json` — streszczenia, indeks NTN i galerie.
- `research/medals-baseline.json`, `medals-updated.json`, `medals-podium.json` oraz pliki `*-notes.md` — historyczna i łączna tabela Hall of Fame, rejestr podium, metoda kwerendy i rozbieżności.

Po zmianie danych lub wyglądu:

```sh
rtk proxy python3 tools/build.py
rtk proxy node --check site/app.js
```

## GitHub Pages

Redakcja wyraziła zgodę na publiczne repozytorium i publiczną stronę GitHub Pages. Publikowany jest sam warsztat i zebrana baza; lokalne dopiski użytkowników nie trafiają do repozytorium.

1. Hosting korzysta z `index.html` i `.nojekyll` w katalogu głównym gałęzi `main`.
2. Po zmianie źródeł lub danych uruchomić `rtk proxy python3 tools/build.py`, sprawdzić wynik i wysłać zmiany. Pages aktualizuje stronę po pushu.
3. Notatki są wymieniane eksportem/importem. HTML nie ma wspólnej edycji w czasie rzeczywistym.

## Następny etap redakcyjny

Przegląd sezonów i luźne notatki, następnie rozmowy z: Adamem Chrapkiem, Filipem Rzepeckim, Jakubem Ilewiczem, Anią Berezik, Karoliną Klimek, Kasią Ostrowską i Julkiem Mitanem. Użytkownik wskazał tę kolejkę; terminy i prowadzący nie są ustalone.

Priorytet archiwalny: indeks prywatnych zdjęć Michała/AZS, brakujące galerie IV/V eliminacji 2012/13 i pięciu eliminacji 2025/26 oraz konflikty linków FB. Dalej: druga korekta wyników i identyfikacja zmian nazwisk w Hall of Fame. Nie traktować nieodczytanych albumów ani indeksu artykułów jako opracowanych materiałów.

**Następne kroki:** przegląd kart, planowanie stron i dopisywanie wspomnień; uzupełnienie luk oraz korekta nazwisk.

## Wersja robocza z 28 grudnia 2026

[Warsztat i wytyczne](Start.html) prowadzą do kart sezonów. Plik site/seasons.json zawiera szkice i notatki redakcji na sezony 2012/13–2016/17. Grafiki z site/frames są osadzane bezpośrednio w index.html przez python3 tools/build.py. Własne zmiany w przeglądarce mają pierwszeństwo przed opublikowanymi polami. Eksport notatek zawiera treść i własne zdjęcia, odzyskane kadry są częścią strony. Nowe dopiski nie są automatycznie publikowane.

## Wariant 100 stron

Na stronie 2 pod stopką jest spis treści. Strony 12–13 obejmują pierwsze dziesięć sezonów z tomu X-lecia. Jedenasty sezon otwiera już serię rozdziałów od 2012/13. Wewnętrzna strona tylnej okładki i strona 96 są przeznaczone na wspólne zdjęcie.

Rozkładówka 72–73 opisuje wyłącznie sezony 2012/13–2025/26. Zestawienie medalowe 74–75 obejmuje także pierwszą dekadę. Dane do weryfikacji są w research/statystyki. Zestawienie jest migawką redakcyjną. Zmiany w archiwum należy sprawdzić przed drukiem. Warianty nazwisk, uczelni i liczby uczestników nie mają statusu oficjalnych danych AZS.

## Rekordy i derby

Widok [Rekordy i derby](https://maciorex.github.io/azs-wintercup-album-25/#rekordy) pokazuje 10 osób z największą liczbą startów w dostępnych protokołach z sezonów 2008/09–2025/26 oraz 67 wspólnych konkurencji autorów. W site/records.json pole top zawiera nazwisko, starty, imprezy, sezony, podia, liczbę startów w sezonach i wiersze z odnośnikami do PDF. Pole duels przechowuje opis konkurencji, miejsca Macieja i Antoniego oraz URL protokołu. Brak miejsca wyklucza pojedynek z bilansu. Statystyki strony 72 dotyczą 14 sezonów od 2012/13, a frekwencja i pojedynki na stronie 73 obejmują 18 sezonów. Pliki graficzne i licencja kroju Barlow Condensed są w site/brand.
