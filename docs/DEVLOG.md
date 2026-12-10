# Devlog — Contineo

> Denník práce. **Nie je to `CHANGELOG.md`.** Changelog hovorí, *čo sa zmenilo*
> a je písaný pre toho, kto sa na projekt pozrie o rok. Devlog hovorí, *ako to
> šlo* — čo sa rozhodlo a prečo, čo nevyšlo, čo stálo čas a čo by som nabudúce
> urobil inak. Zápis vzniká na konci pracovného dňa.
>
> Založené 2026-09-15. Staršie dni zapísané nie sú; ich stopa je v `CHANGELOG.md`
> a v `git log`.

---

## 2026-12-10 — Poupratanie po piatich týždňoch bez kódu

Od 4. 11. do `main` neprišla žiadna zmena kódu; jediný commit je #558
(TODO: podnet LPO odoslaný 27. 10., otázka pre ŠTK k zápisom pre laikov).
Otvorený zostáva len návrh #423 (ORG-ai-prehlad, Design artefakt).

**`NEXT.md` po piatich týždňoch klamal na troch miestach**, overené proti
gitu a knižnici cez MCP Contineo (len čítanie):

- ISSF-00 a ISSF-05 s Videoarchívom už nie sú „na schválení" — sú
  zverejnené v znení účinnom od 4. 11.
- Podnet LPO nie je „poslať", ale odoslaný 27. 10. (#558).
- Otázka pre ŠTK nie je „poslaná, čaká sa na odpoveď" — podľa #558 je len
  pripravená a odoslanie nie je potvrdené.

V `docs/TODO.md` bola ešte otvorená odrážka „o" v kontrole slov, hoci ju
opravil #551 už 3. 11.

**Čo si odniesť:** stav schvaľovania sa dá overiť z knižnice za pár sekúnd;
pri „Zorientuj sa" po dlhšej pauze sa oplatí pozrieť ho tam, nie veriť
`NEXT.md`. Najbližší termín je `/design-sync` pred 14. 12.

## 2026-11-04 — Videoarchív v manuáloch ISSF a predvyplnené nové znenie

Do manuálu ISSF-05 pribudla časť 6 „Videoarchív zápasov" podľa pomocníka
Sportnet a do ISSF-00 zmienka o nej. Text Ján schválil po rozdiele vo
Wordovom štýle; obe nové znenia sú predložené na schválenie s účinnosťou
4. 11. (Agáta Galková). Zároveň sa opravil „Stav k" v ich hlavičke.

**Sportnet nie je ISSF** — v texte to zaznieva výslovne: Videoarchív sa
prihlasuje kontom Sportnet a osoba je v ňom SportnetID, nie registračné číslo.
Zdroje si v jednom protirečili (článok z 2017: klubové práva len na domáce
zápasy; novší: všetky zápasy klubu v súťaži) — použitý novší.

**Nahrávanie cez obrazovku, nie skriptom.** Vstavaný prehliadač nemá
nahratie súboru; súbor sa do poľa dostal cez `fetch` z lokálneho servera
a `DataTransfer`, overený odtlačkom SHA-256. Pri tom sa ukázala chyba
tlačidla („Najprv vyber PDF" aj pri `.md`) — v `docs/TODO.md`.

**Na detaile ostala zodpovedná osoba prázdna**, hoci predošlé znenie ju
malo — D91 ju zámerne nededil. Ján: predvyplniť všetko dostupné z platného.
**#556** predvypĺňa osobu (len aktívnu) a právny základ (len z dnešnej
ponuky číselníka); autor, schválil a schvaľovatelia sa predvypĺňali už.
Obava z D91 — kontakt na človeka, ktorý odišiel — rieši kontrola aktívnej
osoby, nie zákaz prenosu. D91 má dodatok.

**Čo si odniesť:** pravidlo „nededí sa" chránilo pred jedným zlyhaním
(odišlý garant) za cenu iného (zabudnutá osoba zastaví zverejnenie až na
konci). Lepšie je prenos s kontrolou platnosti než zákaz prenosu.

Večer 3. 11. (#545–#555, iné sessions): citácia vedie na stranu PDF
s náhľadom, aj vo widgete ISSF a pri schémach; prehliadač strán v plachte;
„Len uložiť" si pamätá schvaľovateľov; import skriptom s kľúčom UUID.

## 2026-11-03 — Kontrola slov, ktorej nikto nerozumel

Pri rozpise ÚLK prešiel prevod modelom bez chyby, ale kontrola slov ukázala
27 riadkov typu „V PDF: `Bratislava` · V texte: nič" a Ján nevedel, čo má
potvrdiť. Väčšina boli presuny buniek tabuľky na stranách 11–12 — tie isté
slová raz ako „chýba", raz ako „navyše". Stroj to vedel, obrazovka to nepovedala.

Najprv návrh v artefakte *Design* (KNIZ-kontrola-slov), potom kód. Párovanie
presunov je čisto zobrazovacie — potvrdzuje sa ďalej po odtlačkoch nezhôd,
takže uložené potvrdenia a brána schválenia sa nemenia.

**Prvá verzia nestačila (#541, #542).** Zoskupenie podľa strany a presun ako
jedna položka pomohli, ale pri presunoch v tabuľke Ján stále nevedel
rozhodnúť: „toto naozaj neviem ako mám rozhodnúť". Prečo: PDF číta zalomenú
bunku po riadkoch strany, takže telefón vedľa prvého riadku adresy vyzerá ako
presunutý. Model bunky zložil správne; chyba bola v porovnávanom poradí, nie
v texte. **#543** — presun v jednom riadku tabuľky nie je na rozhodnutie, ide
medzi drobnosti s hromadným potvrdením (7 zo 14 položiek ÚLK).

**Druhý raz to isté pri doplnených hlavičkách tabuliek.** Úryvok „…pár slov ·
`Priezvisko a meno Bydlisko` · pár slov…" nehovoril, že je to hlavička nad
zoznamom mien, ktorú si Markdown vyžaduje. Ján: ukázať to „ako Microsoft Word
— zelené verzus červené prečiarknuté", v celom bloku. **#544** — každá položka
kreslí celý odsek alebo tabuľku (dlhú skrátenú na ±3 riadky) so značkami
`ins`/`del`. Po nasadení Ján všetko rozhodol: „bolo to čitateľné".

**Čo si odniesť:** stroj vedel, *čo* sa líši, človek potreboval *kde v celku*.
Pri ďalšom zobrazení rozdielov dvoch textov začať blokom so značkami, nie
úryvkom. A čo je artefakt textovej vrstvy PDF (poradie buniek, opakovaná
hlavička po zlome strany, odrážka „o" z Wordu), to človeku na rozhodnutie
nedávať. Zvyšné nápady sú v `docs/TODO.md`, „Prevod PDF modelom a kontrola
slov".

Ráno pred tým (#536–#540, iné sessions): prevod PDF modelom s kontrolou slov
(ADR-046), priebeh bez obnovovania, HTML značky v kontrole (31 → 22 nezhôd na
ÚLK), „Prečistiť členenie" preč.

## 2026-11-02 — Kľúč dokumentu UUID, rola Administrátor

Slug z dlhého úradného názvu sa usekal a po premenovaní klamal — ADR-043
(nový dokument UUID) a hneď ADR-044 (prepísať aj existujúce, jednorazová
výnimka z D24 len pre identifikátor). Migrácia skenovala dáta, nie zoznam polí
z kódu: 4 609 záznamov v 17 kolekciách; Ján ju spustil, všetkých 24 dokumentov
má UUID. Rola `people-admin` → `admin` „Administrátor" (ADR-045) v dvoch
krokoch: najprv kód uznáva obe označenia, po migrácii troch osôb starý kľúč
vypadol. Pribudol nový druh priamo vo formulári a chyba povinného poľa pod
poľom (ZAKLAD-chyba-povinneho-pola).

## 2026-11-01 — Tlačidlo prepisu skenu sľubovalo, čo akcia nesplní

Pri hľadaní dokumentu na overenie Sonnetu 5.5 vyšlo najavo, že editor textu
a akcia sa pýtajú na iný súbor. Stránka ukazovala „Prepísať zo skenu", keď
bolo vľavo PDF — a vľavo je od ADR-011 najprv PDF konceptu. Akcia však
prepisuje pôvodný súbor. Skúšobný poriadok má koncept z Markdownu
s vygenerovaným PDF, takže by tlačidlo dostal a kliknutie by skončilo chybou.

Podmienka je teraz jedna funkcia (`canRewritePdf`) pre obe miesta. Na
overenie modelu poslúži Revízny poriadok — najmenšie pôvodné PDF v SFZ.

---

## 2026-11-01 — Koniec claude.ai projektu, know-how z pamäte do repa

Podnet: Jánova otázka, či claude.ai projekt „Contineo" ešte treba, keď
všetko beží cez repozitár a Claude Code. Overené: 12 projektových
dokumentov boli stavové snímky zo 17.–27. 9. s novším protějškom v `docs/`,
26 pamäťových súborov projektu sa od 27. 9. nemenilo. Rozhodnutie Jána:
projekt zmazať, obsah predtým archivovať do repa (nie do lokálneho
priečinka — tam by ho nikto nenašiel).

**#519** — `docs/archiv/projekt-claude-2026-11-01/`: pamäť aj dokumenty
doslovne, e-maily maskované. Je to archív, nie dokumentácia.

**#520** — porovnanie pamäte proti `CLAUDE.md` a `docs/`: 18 z 26 súborov
bolo pokrytých, zvyšok žil len v DEVLOG/TODO alebo nikde. Spoločný
menovateľ: repo nemalo referenčný dokument pre know-how vývojára. Vznikol
**`docs/VYVOJ.md`** (skripty a `import type`, testy nad DB, build verzus
dev, git z pripojeného priečinka, `.env` a Vercel, pasce v kóde, model
v pipeline). Do `ATLAS_SETUP.md` tri odseky (FCV, prázdny výsledok,
neporovnateľné skóre), do `CLAUDE.md` dve odrážky i18n a odkaz — nič viac,
aby ostal štíhly.

**Čo stálo za to:** Ján sa spýtal, či doplnené veci neodporujú aktuálnemu
stavu. Overenie proti kódu súbor po súbore našlo jednu chybu — pamäť zo
septembra niesla `tests/pomocnik.ts`, dnes je to `tests/helper.ts`
(`5f9547b`). Tematické porovnanie grepom to neodhalilo; odhalila to až
kontrola existencie každého menovaného súboru. Pri prenose starších
poznámok do dokumentácie je to povinný krok, nie voliteľný.

A jedna pasca zo zoznamu vo `VYVOJ.md` sa predviedla naživo: prvý pokus
o commit cez `osascript` spadol na slovenskej úvodzovke `„…"` s ASCII `"`
v tele PR. Správa commitu aj telo PR odvtedy idú zo súboru (`-F`,
`--body-file`).

Mimo repa: CSV so 153 osobami SFZ z 27. 9. presunuté do Koša (Ján).
Projekt v claude.ai maže Ján sám.

---

## 2026-11-01 — Prepis PDF preč zo Sonnet 4.5

Podnet: Anthropic 30. 11. vyraďuje `claude-sonnet-4-5`, od 30. 10. môže
vracať chyby. Zistenie z inej session sa potvrdilo v kóde aj v dátach:
predvolený model prepisu bol 4.5, vo Verceli `CMS_PREPIS_MODEL` nie je
a **SFZ má 4.5 v `tenants.ai.models.rewrite` uložený výslovne** (5. 10.).
Zmena predvoleného modelu by teda sama nestačila.

Nová ochrana nebola potrebná: `pickModel()` už nepoužije model mimo
`AI_MODELS`. Stačilo 4.5 z ponuky vyradiť — test najprv ukázal, že
uložený 4.5 sa ďalej volá, po zmene padá na Sonnet 5.5. Dáta v DB sa
nemenili (Ján); pri ďalšom uložení nastavenia sa zapíše nový model aj do
auditu.

Dve veci navyše: `max_tokens` prepisu 32 000 → 64 000, lebo Sonnet 5.x
premýšľa vždy a premýšľanie ide z toho istého stropu — dlhá norma by
skôr skončila `rewrite.answerTruncated`. A `modelLabel()` dostal zoznam
vyradených modelov, inak by historická spotreba ukazovala holé ID;
dve kópie hľadania názvu (prehľad AI, Excel) teraz volajú `modelLabel()`.

Neoverené: v `ai_usage` nie je ani jeden záznam `pdf-rewrite` — prepis od
zavedenia spotreby nikto nespustil. Overí sa prvým prepisom po nasadení
(`purpose: "pdf-rewrite"`, `model: "claude-sonnet-5-5"`).

---

## 2026-10-30 — Stav projektu z NEXT.md (archív)

> Časť „Kde sme teraz" z `NEXT.md` k 30. 10. 2026 popoludní, presunutá sem
> doslovne, keď sa NEXT.md vrátil na jednu stranu. Ďalej sa nedopĺňa.

**Manuály ISSF sú zverejnené všetky (24.–27. 10.).** Kolo 2 kontroly
rozhodnuté, sedem nových znení od 24. 10.; ISSF-00, 02 a 03 majú ďalšie
znenie od 25. 10. so zjednotenou vetou o zrušení registrácie hráča
(žiadosť v ISSF alebo písomne na Matrike SFZ, aj e-mailom — rozhodnutie
Jána). Index a členenie overené nad produkciou. V hlavičke manuálov
ostal „Stav k: 9. 10. 2026" — opraviť pri najbližšom znení.

**Widget kanála ISSF Helpdesk (27. 10., ADR-042, #463–#471, druhá
session)** nahrádza formulár Pomoc v ISSF: vlákno ticketu cez potvrdenie
e-mailom, osoba ako e-mailový kontakt so zoznamom účtov, údaje z ISSF
pri tickete, vzhľad a správanie ako nastavenie kanála (zmluva s ISSF je
len `script src` a token), ponuka správy helpdesku
a `ContineoHelpdesk.open()`. Večer po ukážke v ISSF (Dodatok 2,
#474–#478): zatvorený widget je **riadok otázky hore v strede** (dá sa
posunúť za úchyt), plachta 80 % × 80 % s nedávnymi otázkami a vzormi,
widget vyká, prepínač jazyka SK / CZ / EN, úvodný tip pri prvej návšteve,
pätka s odkazom na Contineo, ochranou údajov a verziou (#480);
28. 10. zbalenie riadku na posúvateľné tlačidlo „Opýtajte sa…" (D292)
a tip znova žiarovkou (D293);
externý widget je v design systéme (`.xw-*`). **V ISSF beží naostro**
(30. 10.: 341 osôb z widgetu, podnety vo fronte Na posúdenie).

**Helpdesk a fronta Na posúdenie (29.–30. 10., #495–#506).** Widget
v ISSF beží naostro — 341 osôb založených cez widget, prvé podnety vo
fronte. Tickety: Otvorené / Vybavené / Všetky, posledná správa nad
odpoveďou, čas pri správach, HTML e-mail, automatické odpovede nie sú
ticket; e-mail preposlaný kolegom patrí pôvodnému odosielateľovi (#501).
issf@ je M365 skupina s členom helpdesk@ — pôvodný odosielateľ ostáva.
Fronta Na posúdenie ukazuje, kto sa pýtal a odkiaľ (`origin`, staršie
záznamy bez neho), podnet mimo témy sa dá vyradiť. Osoby z widgetu do
intranetu nesmú (D168); kolega so služobnou adresou sa pri prihlásení
povýši (#506) — **naživo neoverené**, prvé prihlásenie ukáže.

**Štatistika kanála a prehľady fronty (30. 10. popoludní, #508–#515).**
Kanál ISSF Helpdesk má časť **Štatistika** (`/channels/<key>/stats`):
deň / týždeň / mesiac / rok, dlaždice so zmenou oproti minulému obdobiu,
hodnotenia, posudky, tickety, AI a cena (len správca) a Excel pre board
s 12 predchádzajúcimi obdobiami. Otázky „nenašlo sa" sa zapisujú až od
30. 10. (`unanswered_questions`), takže „Zodpovedané %" je dovtedy príliš
priaznivé. Prvý týždeň: 114 otázok, **spokojnosť 44 %**, 30 ticketov,
4,24 USD. Fronta Na posúdenie má pohľady Čaká / Posúdené / Vyradené,
štatistiku `/evaluation/stats` a na karte predchádzajúce otázky tej istej
osoby. Widget posiela posledné tri kolá rozhovoru, takže doplňujúca otázka
už nehľadá naslepo.

**Video pomocníka na contineo.app (28.–29. 10., #486–#494).** Intro,
ukážka v ISSF s komentárom hlasom „LTK" a záverečné logo, titulky
sk/cs/en; zvukové logo G C E G E C v animácii loga a v závere. Pravidlá
pre sociálne siete a články: `conventions.md`, „Značka v pohybe a zvuku";
výroba: `web/scripts/pomocnik-issf/README.md`.

**Prehľad a detail pre bežného používateľa (26. 10., ADR-041, #449–#452).**
Bežný človek vidí **dokumenty, nie zdroje**: jeden zoznam podľa druhu
(predpis z katalógu je druh Zákon), pripojené systémy ostávajú len vo výbere
zdrojov na Opýtať sa. Prehľad (`/`) má **Moje úlohy** (povinnosti s termínom,
kolá schválenia) a **Dokumenty** (knižnica + odoberané predpisy, chipy
`nové` a `expiruje`, akcia Opýtať sa) a pod nimi rozcestník; KPI dlaždice
a „Pre vás" zanikli. Čitateľský detail `/documents/<id>` má riadok druh ·
znenie · účinné od, kartu údajov (zodpovedná osoba, právny základ, prijal,
autor, nadradené, jazyk, pôvod, moje potvrdenie — bez priečinka, prístupu,
značiek a cudzích potvrdení) a prepínanie zverejnených znení `?version=`;
zákon má čitateľskú adresu `/documents/law/<actId>` (správcovská ostáva);
správca obsahu má na detaile jediný tichý odkaz. Knižnica na čítanie
(`/library` bez roly) má prepínač podľa druhu `?kind=`. **Otázka nad jedným
dokumentom** `?doc=` (D269, #448, druhá session). **Naživo neoverené.**

**Zdroje a katalóg legislatívy (25. 10., ADR-039, ADR-040, #432–#437).**
Organizácia → **Zdroje** je register zdrojov obsahu (knižnica, schránky
helpdesku, MCP konektory, legislatíva) s podmenu **Register · Konektory ·
Web / RSS**; sekcia Konektory zanikla, staré adresy sa prekladajú.
**Slov-Lex** (`/organisation/sources/web/slov-lex`, vo výbere zdrojov
„Legislatíva SR", id `slov-lex`) je zdroj druhu Web / RSS (ADR-040 D268): predpisy sa
držia raz pre všetky organizácie v katalógu (`law_*`, bez `companyCode`,
menovitá výnimka z D90), organizácia si ich odoberá a asistent z nich
odpovedá v znení účinnom v deň otázky s odkazom na paragraf. SFZ odoberá
440/2015, 1/2014, 83/1990 a 18/2018 (katalóg: 16 znení, 1 638 úsekov;
cron o 4:15 dopĺňa históriu po štyroch zneniach na predpis). Odber do
knižnice ide z katalógu, zo Slov-Lexu sa sťahuje len záväzné PDF; zverejnený
dokument knižnice má pri odpovedi prednosť pred katalógom. Cron zakladá
koncepty nových znení a posiela `lawVersionDraft` správcom obsahu —
**prvé nočné behy 25. a 26. 10. prebehli** (12 + 11 nových znení, 0 chýb,
0 konceptov; katalóg 27 znení, 2 776 úsekov; log `[legislativa] cron:` vo
Vercel Runtime Logs). Správa katalógu: `/admin/law`; pri každom predpise
v Zdroje → Web / RSS → Slov-Lex je dátum poslednej kontroly a chyba (#445),
detail predpisu so zneniami a celým textom (#446).
Návod `/guide` má kapitolu pre každého (zdroje pri otázke) a pre správcu
zdrojov (katalóg verzus knižnica). MCP server zdroje aj Legislatívu číta
(`list_sources`, `list_law_acts`, `get_law_act`, #438, druhá session).

**Zákon o športe zo Slov-Lexu (ADR-037, 20.–21. 10., #405–#414).** Knižnica →
Nahrať → **Predpis zo Slov-Lexu** (od 25. 10. aj s výberom z katalógu);
Zákon č. 440/2015 Z. z. je v SFZ **zverejnený od 23. 10.** (`sfz:zakon_440_2015`,
znenie účinné od 1. 1. 2026), verejný, druh Zákon, **nadradený Stanovám**;
prijatý rez je kolo 3 (176 úsekov, 5 nálezov — dva veľké paragrafy a tri
zlomky). Krok C (cron a upozornenie) je od 25. 10. spoločný cron katalógu
(ADR-039 D261).

**Prehľad spotreby AI (24. 10., #425, #426).** Organizácia → Umelá
inteligencia → **Prehľad** (`/organisation/ai/overview`): obdobie Od–Do
ako Spotreba s rýchlym výberom, pohľady Osoby / Účely / Modely, graf po
mesiacoch alebo rebríček, matica položka × mesiac, porovnanie s minulým
rokom, Excel. Každé číslo vedie do Spotreby s filtrom (`person=none`,
`model=`, `unpriced=1`). Osoby sú podľa `personId` s menom z registra —
kontrola súladu, ktorú niekto spustil, je pod ním. Na produkcii rok 2026:
$59.77, 594 volaní, len október (zápis od 5. 10.). Prvý návrh vytvorený
**ako artefakt *Design* v Claude** — postup a poznatky v `docs/DESIGN.md`;
nové prvky systému `.chart-*`, `.matrix-*`, `.spark` sú v artefakte design
systému (verzia 9).

**Contineo ako MCP server (ADR-038, 24. 10., #422, #424, druhá session).**
Fáza 1: AI asistenti sa pripoja na `/mcp` (OAuth vydáva Contineo, súhlas ako
dôkazný záznam) a čítajú knižnicu (`search_library`, `get_document`,
`ask`…). V SFZ **zapnuté a overené naostro 25. 10.** z Claude Desktop aj
Claude Code (#440). `search_library` nemá `limit`; strop úsekov pre každý
zdroj nastaví organizácia posuvníkmi v Organizácia → Prístup → AI asistenti
(knižnica a konektory 3–15, predvolene 8; Legislatíva 1–8, predvolene 4;
#441). Fázy 2 a 3 v `docs/TODO.md`.

**Oprava textu znenia (24. 10., #427–#429, druhá session).** Po oprave
ISSF-00 a ISSF-05 už karta nehlási „Nové znenie v príprave" a koncept bez
vlastného zdroja dostane PDF zo zdroja zverejneného znenia.

**Zdroje hľadania (23.–24. 10., #418, #420, #421).** Na Opýtať sa sa zdroje
vyberajú tichým tlačidlom „Zdroje: Knižnica ▾" s riadkami `.select-row` —
**v plachte otázky už pred prvou odpoveďou** (#421) aj na obrazovke
odpovede (#418). Zdroje sú vždy vymenované, zmena nič nespúšťa (volanie
modelu je až „Opýtať sa (znova)"), oznam „Zdroje sa zmenili…" pri odpovedi
z iných zdrojov. Hlavička odpovede menuje, **v čom sa hľadalo**, aj keď zo
zdroja nič neprišlo; uložená odpoveď si to pamätá (`searchedScope`). Znenie
„Odpoveď z dokumentov SFZ" ostáva (Ján, Q3). **Widget kanála** (#420) má to
isté — výber z povolených zdrojov kanála, hlavičku pri každej odpovedi
a tokeny design systému v Shadow DOM. V ISSF sa výber zatiaľ nekreslí:
Sportnet je interný konektor (D174) a kanál má jediný zdroj; Ján ho prepne
na verejný neskôr sám. Platené overenie naostro (otázka so Sportnetom)
ešte neprebehlo.

**Design system Contineo je záväzný (Ján 23. 10.).** `CLAUDE.md` má sekciu,
podľa ktorej každá zmena frontendu a každé zadanie pre Claude Design musí
splniť design system; zdroj pravdy je repozitár (`.design-sync/conventions.md`,
`globals.css`, `app/src/components/`), Claude Design je zrkadlo cez
`/design-sync` (23. 10. dvakrát: ikony, `.ask-scope-pop`, `.lnote--action`).
`docs/design/README.md` je archív a neplatí.

**Manuály ISSF — nové znenia (20.–23. 10.).** Koncepty ISSF-00, 01, 02,
03, 04, 05 a 07 obsahujú prijaté doplnenia z helpdesku (18. 10.), e-mail
Oddelenia vzdelávania trénerov a podnadpisy 4.1/4.2 v ISSF-05. Kontrola
„Manuály ISSF — nové znenia (október 2026)" má **kolo 2 nad konceptmi:
41 nálezov** (2,28 USD); Ján ich rozhoduje s kolegami z oddelení
(odporúčania: 30 prijať, 1 upraviť, 10 ponechať — z toho 7 rozporov
z podnetu pre legislatívu). Kolo 1 (zverejnené znenia) sa nerozhoduje.
Staré kontroly manuálov z 10.–20. 10. sú zrušené (ADR-036 D238).
**Podnet pre legislatívu** (poplatok 0,50 €, preukaz „sám pre seba",
fotografia, oznámenie klubového ISSF manažéra) je pripravený ako Word
pre LPO, odoslanie je na Jánovi.

**Návrh rezov AI** beží bez premýšľania, vracia len pridané a zrušené
hranice a nový úsek nad 1 350 tokenov odmietne; Návrh, Rozdiel aj Dnes
merajú úsek rovnako, s riadkom kontextu (`chunkSize.ts`). Pohľad Dnes
kreslí text ako Markdown, zoznamy v predpise sa neprečíslúvajú.

**Členenie (ADR-035, 15.–17. 10., #389–#397).** Prvý rez úsekov sa berie
zo štruktúry Markdownu — úrovne nadpisov a číslovanie, cieľ 300–900
tokenov, článok, § a príloha sú celok; profily členenia zanikli celé.
Stránka **Členenie** (karta dokumentu) je rezač blokov: pohľady Dnes,
Návrh, Rozdiel, návrh AI nad celým textom s pripomienkami a kolami,
prijatý návrh = ručné hranice k textu. Preindexované 23 z 23 dokumentov
(16. 10.) a 10 manuálov ISSF po oprave citácie prvého oddielu (17. 10.).
**Editor textu** má strážcu zápisu: zmena len značiek Markdownu zastaví
uloženie (Uložiť s pôvodným zápisom / Uložiť aj tak); dokument s platným
znením sa otvára v Markdowne. **Súťažný poriadok** má od 17. 10. opravený
text bez 57 značiek „Stránka | N" (ADR-007). Strážca bol naostro zatiaľ
použitý raz — pred opravou #397.

**Kuriér (ADR-033, 12. 10., #376–#379) je v `main` celý vo fáze 1** —
interný messenger: obálka v hlavičke oddelená od zvončeka (D214), 1:1
správa od kohokoľvek, oznam publiku len od správcu osôb, HR a správcu
obsahu s náhľadom príjemcov (D204), odpoveď na oznam súkromne autorovi
(D205), autor vidí len počet prečítaní (D206), e-mail raz ráno ako zoznam
predmetov (D207, cron `courier-digest` 5:30 UTC, prepínač v plachte účtu),
ľahký Markdown bez príloh (D208), retencia `courierMonths` a odsek na
`/privacy` s verziou 12. 10. (D209), živé spojenie cez SSE len v otvorenom
Kuriérovi, change stream ako budík nad `poll()` (D210, D211). Kolegovia
(Cyril Janoško, Agáta Galková) už odpovedali v 1:1 vláknach; živý rozhovor
dvoch ľudí a prvý ranný súhrn (13. 10.) sú ešte neoverené naostro. Fáza 2
a 3 v `docs/TODO.md` („Kuriér — fáza 2 a 3“). Lokálne sa Kuriér neskúša
(dev nad ostrou DB, prihlásenie e-mailom) — overuje sa na intranete.

**Manuály ISSF (10) sú zverejnené (12. 10., schválila Agáta Galková).** Prešli
dvoma kontrolami súladu proti 7 normám (ADR-032; 104 nálezov, všetky
rozhodnuté a zapísané do konceptov), PDF sú vyrobené z aktuálneho textu
(ADR-031, #365). Staré kolá ISSF-04 a ISSF-05 zo starých PDF sú zrušené; od
#372 sa kolo starej podoby konceptu ruší samo a druhé kolo vedľa bežiaceho
sa predložiť nedá; zrušené kolo nie je zamietnutie a „Schválil“ je „Prijal
(orgán)“ (#373, D202, D203). Zverejnenie založilo šesť požiadaviek „Čaká na
kontrolu“ len cez návrhy FAQ — od #375 sa pri nezmenenom texte nezakladajú. Pevné väzby (D200) sú od 20. 10. zrušené
(D241, #404) — nové znenie založí požiadavku „Čaká na kontrolu" len podľa
nadradených dokumentov v hierarchii; Kontrola súladu je od #407 v Správe.

**Kontrola súladu (ADR-032)** je v prevádzke: dokument proti záväzným
dokumentom, beh na pozadí, rola `compliance`, Opus 5.5, cena pri behu.
**ADR-034 (13.–14. 10., #385–#388):** druh dokumentu nesie úlohu
(záväzný / výkladový / záznam) a poradie záväznosti (zákon › stanovy ›
poriadok › smernica › manuál); Norma sa rozdelila na Stanovy a Poriadok
(poriadky v priečinku „Poriadky SFZ"); **hierarchia dokumentov** s viacerými
nadradenými je naplnená (20 dokumentov aj so zákonom; Knižnica → pohľad Hierarchia, ponuka „⋯“ od #407 nie je) a
kontrola si z nej berie meradlá. **FAQ je zrušené** aj s dátami; ťažba
histórie helpdesku (ADR-030) ukladá otázky do `helpdesk_questions` a z nich
**„Návrhy z helpdesku do manuálov"** (Kontrola súladu) navrhnú doplnenie
manuálov — prvý beh 14. 10.: 44 návrhov do 7 manuálov, 4,66 USD. **ISSF-01**
má nové znenie od 13. 10. (prihlasovacie meno, zmena e-mailu cez Môj účet
alebo na matrike, lehota registrácie hráča).

**MCP konektory (ADR-029, 7.–8. 10., PR #307) sú v `main`.** Konektor je
pripojenie organizácie k cudziemu MCP serveru s viacerými použitiami; fáza 1
je **živý zdroj**: pri otázke sa predvolene hľadá len v knižnici, konektor
sa zapína výberom zdrojov (od #418 tlačidlo „Zdroje: … ▾") alebo nastavením *Používať predvolene* (PR #313); vtedy
sa hľadá súbežne v knižnici aj na serveri, citácia
nesie štítok „Živý zdroj — neoverené kurátorom", prístupová úroveň je
vlastnosť konektora (interný sa do e-mailov nedostane), rozsahy per kanál,
výber zdrojov na `/ask` aj v plachte otázky (#418, #421), stopa volaní v `connector_calls`.
Prvý server `mcp.sportnet.online` je **založený a pripojený v SFZ** pod
Jánovým účtom (zapísaná odchýlka od servisného účtu). **Overené naostro 8. 10.:** pripojené,
otázka „Ako si zmením heslo v ISSF?" odpovedala z 5 citácií zo Sportnetu so
štítkom Živý zdroj. **Fáza 2 — import** (PR #311): Knižnica → Nahrať →
Import zo servera, koncept s PDF a pôvodom `source.*`, blok Zdroj s kontrolou
zmien. Kanál ISSF (widget, verejný) živý zdroj nedostane — podľa D176 ide
von len to, čo kurátor importuje a schváli. Fáza 3 (nástroje asistenta)
a servisný účet Sportnetu sú v `docs/TODO.md` E2. Júnový zápis
`INGESTION_zdroje_reconciliation.md` kap. 2.2 je prekonaný.

**Helpdesk (ADR-028) beží naostro od 7. 10.; rozhodnutia doplnili D169,
D170 a ADR-029.** Schránka SFZ je pripojená cez Microsoft Graph (aplikácia
v Entra zúžená na schránku), synchronizácia Doručenej aj Odoslanej pošty
beží každých 5 minút (Vercel cron, interval pri kanáli), e-mail je ticket
s celým vláknom a odpovede z Outlooku sa k nemu pripoja. **Kanály** sú
sekcia s typom widget / portál (D169) a jediná položka v menu aj pre
riešiteľa — Helpdesk ako samostatná časť zanikol, správca obsah ticketov
nečíta (D170). Živý zdroj z konektora do verejného kanála nejde (ADR-029,
D176). Od 8. 10. večer: hromadné akcie nad ticketmi, návraty od poštového servera
sa nezakladajú ako tickety, nastavenie kanála ukazuje, čo asistent vidí,
a má hotový kód na vloženie widgetu so vzorom tokenu a kontaktom pri výpadku
(`helpdesk@futbalsfz.sk`). **Čaká na Jána:** zavrieť 56 starých návratov
(zoznam ticketov → Vybrať všetky → Zavrieť vybrané, bez piatich skutočných
otázok). Otvorené (`docs/TODO.md`): upozornenie riešiteľom na nový ticket,
tickety v „čo čaká na mňa", IMAP adaptér. Helpdesk je na `/privacy` od 8. 10.
(D178); tickety a osoby z widgetu maže dávka, keď sa zapne ostré mazanie.

Všetko je **zlúčené v `main` a nasadené** na `intranet.futbalsfz.sk`. Hash
nasadeného commitu je v pätičke. Staršia história je v `CHANGELOG.md`
a `docs/DEVLOG.md`. **Od 27. 9. pracujú v repe dve sessions naraz** —
každá vo vlastnom `git worktree` (ADR-020); rozrobené vetvy druhej session
vidno v `git branch -a`, nie v tomto súbore.

**Potvrdzovanie je overené naostro (30. 9. – 1. 10., PR #196–#208)** na
`sfz:test_znenia`: pridelenie osobe, oddeleniu, trase aj krok trasy dajú
jednu úlohu a jedno potvrdenie ich splní; e-mail s výzvou, potvrdenie
z počítača aj z iPhonu, záznam s odtlačkom PDF a kópiou oddelenia, výkaz HR.
Cestou opravené: D50 mimo trás, náhľad PDF (strany cez pdf.js aj na
telefóne, bez textu na vyhľadávanie), odvolanie pridelenia cez potvrdzovaciu
stránku, „adresát" namiesto „publikum", pätička e-mailov **Contineo.app**,
po potvrdení späť na „Na potvrdenie", menu 9 bodiek pod tlačidlom a **druhé
potvrdenie z iného zariadenia sa odmieta**. **D151** (dodatok ADR-023):
úloha „určiť právny základ" je na karte v správe, zodpovedná osoba bez roly
správcu tam vidí len ju. **D152:** formulka podľa rodu (`persons.gender`,
nevyplnené „oboznámil(a)"). Zvyšky v `docs/TODO.md`, „Test potvrdzovania naostro".

**Osoby SFZ sú v systéme (27. 9.):** 153 osôb z licenčného zoznamu M365
(150 nových + 3 doplnené), bez technických kont. Do oddelení sa zaraďujú
a pohlavie dopĺňa priebežne v bežnej prevádzke (Ján 8. 10.). **ADR-019:** import existujúcim dopĺňa
len prázdne polia; prepis je prepínač „Aktualizovať existujúcich".
Náhľad importu je tabuľka s rozdielom „dnes → po" a hľadaním.
**Pozvánky odišli 28. 9.** (146 hromadne + 1); stav osoby je „Nová", kým
pozvánka neodíde, potom „Pozvaná". Portál sa volá **Intranet SFZ**.

**Návrhy z Claude Design zo súpisu `docs/DESIGN_ODCHYLKY.md` sú
zapracované všetky (7.–8. 10.):** lišta uloženia (#306), výber skupín
a značiek s poľom „Hľadať alebo pridať" (#308, #312), správa kurzu (#298),
karta osoby so sekciami a Ďalšími akciami (#314), posudok odpovede (#317)
a akcie na detaile dokumentu (#319, oprava ponuky #320). **Súpis
`docs/DESIGN_ODCHYLKY.md` je vybavený celý** — mechanické odchýlky #321,
posledné štyri na návrh (značky, správna odpoveď v teste, príkazy pre
vývojára na `/hr/assign` a `/admin`) #322. Postup: Ján napíše
**„priprav podklad"** (zadanie `docs/design/<NÁZOV>-zadanie.md` s promptom),
návrh vznikne v Claude Design, **„stiahni design — <NÁZOV>"** ho stiahne
cez DesignSync do `docs/design/` a implementuje sa vo vlastnom worktree,
jeden návrh = jeden PR. Keď návrh protirečí rozhodnutiu v repozitári,
rozhoduje Ján (8. 10.: výnimka `.seg` v posudku; „Nové znenie" pri
archivovanom predpise ostáva podľa ADR-025).

**Znenie predpisu po štyroch rozhodnutiach (24.–25. 9.):**

- **ADR-014** — karta Príprava → Schválenie → Zverejnenie → Pridelenie;
  zodpovedná osoba už v príprave, schvaľovatelia z posledného kola, prenos
  pridelení pri zverejnení.
- **ADR-015** — názov dokumentu so zverejneným znením sa mení len novým
  znením a schvaľuje sa s ním.
- **ADR-016** — bez označenia znenia, zdroja dátumu a opravy údajov; formulka
  „… v znení účinnom od {dátum} …".
- **ADR-017** — viac právnych základov pri znení; zákonná povinnosť má
  prednosť (námietka nemaže).

**ADR-012 (retencia a DPO)** beží v režime `report`; DPO je Ján. **ADR-013**
(údaje o znení) je súčasťou schválenia.

**ADR-023:** právny základ určuje zodpovedná osoba už v príprave;
nahradené znenie platí do účinnosti nového (D143).

**Naostro overené 29. 9.:** predloženie → schválenie (Michaela Žikavská)
→ zverejnenie cez kartu, trikrát na `sfz:test_znenia`, vrátane novely
s budúcou účinnosťou. Formulka „v znení účinnom od" a kombinácia právnych
základov v zázname potvrdenia overené 1. 10. **Naostro neoverené:**
zverejnenie s novým názvom, prenos pridelení, určenie základu v príprave
(ADR-023), vyradená osoba.

**`/dpo` je overené naostro (1. 10.):** výkaz, CSV (so stĺpcom
`categories`, PR #214), dve námietky podané v aplikácii a zamietnuté — nič
sa nezmazalo; zvonček, e-maily a záložka GDPR len na čítanie pre správcu
osôb bez roly DPO. **D153** (ADR-012, Dodatok 1): kontakt GDPR organizácie
(*Ján Letko, gdpr@futbalsfz.sk*) na `/privacy`; námietku podá prihlásená
osoba priamo tam, DPO dostane e-mail aj zvonček, osoba potvrdenie.
**D154** (ADR-022, Dodatok 1): kontakt, lehoty a doplnok sú v Nastaveniach
organizácie, **záložka GDPR**; upravuje len DPO, správca osôb ju vidí na
čítanie. Výkaz DPO s hľadaním a filtrami (PR #218) nahradil dlaždice pásom
čakajúcej námietky.

**Asistent odpovedá podľa znenia platného k dňu otázky (ADR-024, PR
#170–#176).** Hľadá v zneniach platných k dňu (z `documents`, nie podľa
`isActive` úseku), rozpozná otázku „k dátumu" aj „čo sa zmenilo" (porovná
dve znenia po článkoch), nad odpoveďou je štítok dňa, pri zdroji znenie.
Overuje sa `npm run versions:questions` na skúšobnom `sfz:test_znenia`
(6 z 6). Ostré normy majú zatiaľ po jednom znení.

**Knižnica (2. 10., PR #223–#227):** deväť pôvodných noriem má PDF pri
platnom znení (`npm run files:version-pdf`), takže „Stiahnuť PDF" aj PDF pri
potvrdzovaní; právny základ smie určiť aj **správca obsahu** (D155, ADR-023
Dodatok 2); predpis sa dá **archivovať ku dňu** (aj v budúcnosti, s dôvodom;
pridelenia sa odvolajú, potvrdenia ostávajú; D156, **ADR-025**). Skúšobná
smernica `sfz:test_onboarding` je zmazaná; `sfz:test_znenia` ostáva.

**Trasy (2.–3. 10., PR #228–#239, druhá session):** trasy sú v Pridelených
dokumentoch („Pridelené normy" → „Pridelené dokumenty"), ľudia na trase,
termín potvrdenia pri trase, e-mail pridaným, náhodný kľúč trasy.

**Karta dokumentu (PR #183–#186):** platné znenie = platí dnes, novela vopred
ako „Pripravované znenie“; preindexovanie každého znenia; oprava textu platného
aj pripravovaného znenia (**D150**, dodatok k ADR-007), minulé nie.

**Nové rozhranie (29.–30. 9., PR #188–#194):** menu 9 bodiek v hlavičke,
Prehľad ako rozcestník, spodná lišta rovnaká pre každého; **Knižnica pre
každého** (platné dokumenty organizácie, čitateľský detail). **Otázka sa kladie
v hlavičke**, odpoveď s citáciami vedľa seba (≥ 1180 px). **História otázok**
(`/ask/history`, skrytie, vymazanie, lehota `answersMonths`) je nasadená —
súhlas DPO sa získava dodatočne (`docs/TODO.md`, 🔴).

**Vzdelávanie (modul `learning`, ADR-018) je L0–L3 v produkcii** (PR
#130–#153): kurzy s verziami a videom, banka otázok a testy, výsledky pre
zodpovedné osoby, certifikát s overením `/verify/…?h=`, tlačou a PDF s QR.
Pre SFZ **zapnutý**, Ján je `learning-admin`. **Naostro zatiaľ nikto kurz
nedokončil** — žiadny certifikát v databáze, PDF ani odvolanie neboli
skúšané na živých dátach. Rozpis zvyšku je v `docs/TODO.md`, sekcia P.

**Pohlavie osoby** (`persons.gender`, muž / žena): formulár, pozvanie,
import CSV (stĺpec `pohlavie`). Na certifikáte „absolvoval / absolvovala",
nevyplnené = „absolvoval(a)". Zatiaľ ho nemá nikto.

**Ochrana osobných údajov** — text `/privacy` schválil DPO 28. 9. (C1).
**ADR-021:** vzdelávanie má lehotu dokladov, podrobnosti sa orežú rok po
dokončení, **vydaný certifikát sa nemaže**. **ADR-022:** krajina sídla,
sprostredkovatelia z profilu, lehoty a doplnkový text si organizácia
nastaví v Nastaveniach, záložka GDPR (D154). Otvorená karta po nasadení ponúkne
„Obnoviť" (inak posiela akcie starej verzii).


**Ako sa projekt overoval (pôvodné znenie):**

Všetko sa púšťa z adresára `app/`:

```
cd app && npx tsc --noEmit && npx eslint . && npx vitest run && npm run build
```

Baseline, proti ktorej sa porovnáva (24. 10.): **0 errors, 39 warnings,
2951 testov v 255 súboroch.** Pri zmene rozhrania aj „mechanickej" aspoň jedna snímka
na 390 px — #321 prešiel štyrmi brzdami a typ otázky aj tak pretekal o 65 px. Pri paralelnej session pred zlúčením PR
zmergovať `main` do vetvy a pustiť `tsc` — 6. 10. prešiel zelený PR a build
`main` padol na zmene z druhej vetvy (`Notice` s povinným `language`). Pri veľkej záťaži stroja pomôže
`npx vitest run --maxWorkers=3` (inak niektoré testy stránok padajú na 5 s). Nová chyba alebo nové varovanie znamená regresiu, nie šum.

**Tieto štyri brzdy nevidia chyby za behu.** 23. 9. prešli všetky štyri
a produkcia aj tak spadla (dočasná mŕtva zóna v `library/page.tsx`). Preto
je odteraz `@typescript-eslint/no-use-before-define` zapnuté ako **chyba** —
`tsc` túto triedu chýb chytiť nevie, hlási len priamy odkaz v tom istom
mieste, nie odkaz vnútri callbacku.

**Stránka sa overuje telom odpovede, nie stavovým kódom.** Next servíruje
chybovú stránku s kódom **200**, takže `curl -o /dev/null -w '%{http_code}'`
o ničom nevypovedá. Hľadá sa reťazec „A server error occurred" v tele.

**A overuje sa to, čo ľudia s obrazovkou robia, nie to, čo sa menilo.**
Knižnica nasadená bez vyskúšaného filtra nie je overená knižnica.

Stav, ktorý sa naživo nedá vyvolať bez zápisu (karta v kroku 2, námietka),
sa overuje **testom vykreslenia** s podvrhnutými dátami
(`tests/libraryDetailFlow.test.ts`, `approvalsPage`, `dpoPage`).

Rozhranie sa overuje **mobile first**: 390 px tmavá a 1440 px svetlá.
Zlomové body sú len **640 a 1024**, iné nepribúdajú.

`npm run build` zhodí bežiaci `npm run dev` — zdieľajú `.next`. Buildom sa
overuje až po zastavení dev servera.

**Lokálne SFZ je na `http://sfz.localhost:3000`, nie na `localhost`** — ten
patrí tenantovi LTK a osoba Jána tam nie je (D90), takže knižnica hlási
„Stránka sa nenašla" aj pri prihlásení. Prihlasuje sa zvlášť; odkaz z e-mailu
má v `callbackUrl` https, po prihlásení treba ručne otvoriť `http://`.
**Lokálny server píše do ostrej databázy** — zápisy (presun, audit) sa
naživo skúšajú len so súhlasom Jána.

**Marketingový web má vlastnú sadu** a púšťa sa z `web/`:

```
cd web && npx eslint . && npx vitest run && npm run build
```

Baseline (21. 10.): **0 errors, 0 warnings, 13 testov v 2 súboroch,
71 predgenerovaných stránok**. `next lint` tu už neexistuje —
volá sa priamo `eslint`.

---

## 2026-10-30 popoludní — Prehľady fronty, rozhovor vo widgete, štatistika kanála

**Fronta Na posúdenie dostala prehľady (#508, #509).** Ján po prvých
rozhodnutiach nevidel, čo už posúdil. Prepínač Čaká / Posúdené / Vyradené
s počtami, vyradený podnet sa dá vrátiť a nová stránka `/evaluation/stats`
ukazuje mesiace a zdroje. Počíta sa tými istými pravidlami ako fronta,
aby sa čísla nerozišli.

**„Nesprávna odpoveď na predchádzajúcu otázku" (#511, #512, #515).** Na
karte podnetu nebolo vidieť, na čo človek reagoval. Príčina bola hlbšie:
widget posielal len poslednú otázku, takže model odpovedal naslepo a hľadalo
sa podľa slov „nesprávna odpoveď". Karta teraz dopočíta až tri predchádzajúce
otázky tej istej osoby (spätne, aj pre staré podnety). Widget posiela
posledné tri kolá a hľadanie si z nich prepíše samostatnú otázku. Kolá
nie sú zdrojom, fakty sú len z dokumentov nájdených teraz. Pri kontrole
sa ukázalo, že v starej odpovedi ostávajú značky `[1]`, ktoré by ukazovali
na úseky novej otázky. Odstraňujú sa na serveri pre všetky adaptéry.

**Štatistika kanála (#510, #513, #514).** Návrh vznikol ako artefakt
*Design* a Ján potvrdil všetky odporúčania (A). Prvý krok bol `channelKey`
v `ai_usage` (#510), staršie riadky sa priraďujú cez osobu z widgetu.
**Nečakané:** otázka, ku ktorej sa nič nenašlo, nebola zapísaná nikde —
model sa nevolá, takže nie je ani v spotrebe AI. Pribudla kolekcia
`unanswered_questions` len s kanálom a časom (bez znenia a osoby, TTL 25
mesiacov). „Zodpovedané %" je preto pravdivé až od 30. 10. a stránka to
hovorí. Do design systému pribudli `.stat-tiles` a `.period-nav`.

**Čo stálo čas:** overenie proti produkčnej DB nebolo dovolené, a správne —
`loadChannelStats` zakladá index, teda zapisuje. Overovalo sa na nasadenej
stránke. Tam sa našlo „0 mil." pri tokenoch (#514), čo test s malými
číslami nevidel.

**Prvé čísla (týždeň 26. 10.):** 114 otázok, spokojnosť 44 % (9 × Nesedí),
presnosť 100 % zo 4 posudkov, 30 ticketov, 4,24 USD.

**Nabudúce:** formát čísel skúšať aj s reálnymi rádmi (tisíce tokenov,
nie jednotky). Pri novej metrike najprv overiť, či sa udalosť vôbec
niekde zapisuje.

---

## 2026-10-29–30 — Tickety ako vlákno, preposlané e-maily, fronta Na posúdenie

**Schránka a tickety (#495–#501).** Aplikácia v Entra dostala Mail.ReadWrite
(PowerShell, RBAC zúžené na schránku helpdesku; `Test-ServicePrincipalAuthorization`
True len pre helpdesk@). Odpoveď odchádza ako HTML e-mail z Markdownu.
Ján pri prvých ticketoch nerozumel dvom záložkám Otvorené/Odpovedané —
po novom Otvorené / Vybavené / Všetky, posledná prijatá správa nad
odpoveďou, história chronologicky s odsadenými odpoveďami a automatické
odpovede („Automatická odpoveď:", „Out of office:") sa ticketom nestanú.
Pri správach je čas (bez neho sa vlákno z jedného dňa nedalo čítať) a po
odoslaní formulár odpovede zmizne.

**Overenie naživo našlo tri chyby, ktoré testy nevideli (#500).** Odpoveď
bola vo vlákne dvakrát: kópia z Odoslaných sa nespárovala, lebo v tickete
je Markdown a Graph vráti text z HTML (bez `**`, odkaz len textom, zoznam
prečíslovaný). Párovanie je teraz len podľa písmen. Ten istý HTML e-mail
prečísloval „3., 4." na „1., 1." — `ol start`. A „rieši" ukazovalo
identifikátor, lebo sa osoba hľadala funkciou, ktorá čaká e-mail.

**Kolegyňa „nevidela" ticket** — bol medzi Vybavenými, lebo naň niekto
ráno odpovedal z Outlooku. Kód bol v poriadku; stačilo pozrieť stav.

**issf@ je Microsoft 365 skupina** s jediným členom helpdesk@ — kópia
prichádza s pôvodným odosielateľom, ticket aj odpoveď patria človeku.
Pri hľadaní sa však ukázalo 7 ticketov „Fwd:" od kolegov, kde by odpoveď
odišla kolegovi. Pôvodný odosielateľ sa teraz berie z hlavičky
preposlanej správy (#501), len ak preposiela adresa z domény schránky
a pôvodný je mimo nej — ľudia zvonku, ktorí prepošlú systémový e-mail
ISSF, ostávajú pýtajúcimi sa.

**Fronta Na posúdenie (#502–#505).** Prišli prvé podnety. Pri každom je
meno, e-mail a pozícia toho, kto sa pýtal, a zdroj (intranet, widget
s názvom kanála, MCP klient — nové pole `origin`, staršie záznamy ho
nemajú a neodhaduje sa). Podnet mimo témy sa dá vyradiť bez posudku.

**Čo stálo čas: kruhový import.** #502 pridal do `evaluation.ts` import
`people.ts`, ktorý importuje `EVALUATOR_ROLE` z `evaluation.ts`. Prešli
tsc, eslint, vitest aj build; v produkcii PATCH `/api/rating` padal na
„Cannot access before initialization" a hodnotiteľ videl „Táto voľba sa
neuložila". Vitest načíta moduly v inom poradí, `import/no-cycle` bez
TypeScriptového resolvera kruh nevidí. Nový `importCycles.test.ts`
hľadá kruhy v `src/lib` sám (jeden starší, acknowledgements ↔ tracks,
je v zozname známych). Chyba sa našla v logu Vercelu, nie klikaním —
klik by zapisoval do produkcie.

**Osoby z widgetu do intranetu nesmú (D168)** — overené pri
otázke Jána: 341 externých, bez rolí, widget odpovedá na úrovni
verejné. Traja z nich však majú adresu SFZ; pri prihlásení služobným
kontom ich brána odmietla. Prihlásenie overeným kontom z povolenej domény
ich teraz povýši na zamestnanca (#506).

**Nabudúce:** pri zmene importov v `lib/` spustiť `importCycles.test.ts`
skôr než build — a pri chybe na produkcii najprv Vercel Runtime Logs.

---

## 2026-10-28–29 — Widget sa dá zbaliť; video pomocníka so zvukovým logom

**Widget dostal zbalenie a žiarovku (D292, D293).** Po ukážke v ISSF sa
riadok otázky zbalí na posúvateľné tlačidlo „Opýtajte sa…" a úvodný tip
sa dá vyvolať znova žiarovkou. Tip potom dostal pre každý ovládač vlastný
riadok s ikonou, lebo jedna veta o posune a zbalení sa nedala čítať.
Popri tom sa ukázalo, prečo kanál stále nemá tajný kľúč: kľúč sa ukazoval
na stránke pod oznamom „Kanál je uložený." a tlačidlo „Rozumiem" stránku
znova načítalo, takže zmizol skôr, než ho správca videl. Kľúč je teraz
priamo v okne oznamu.

**Video pomocníka (#486–#494).** Ukážka widgetu v ISSF je nahrávka panela
prehliadača; odpoveď, história a meno sú podvrhnuté v prehliadači (Peter
Ukážka), nič neodišlo na server. Skript podvrhu sa necommituje, je viazaný
na produkčné ISSF. Komentár číta hlas „LTK" z ElevenLabs; kľúč je len
v Kľúčenke. Intro, animácia loga a záverečné logo sú kreslené ako čistá
funkcia času v `index.html` a vykreslené po snímkach — bez ffmpegu, len
Swift a AVFoundation.

**Čo stálo čas: intonácia.** Samostatne čítaná veta končí plocho, ako
keby pokračovala; Ján to počul aj pri jednoslovnej vete. Pomohlo poslať
susedné vety ako kontext (`previous_text`, `next_text`), poslednej vete
„Ďakujem.". Hlas nevyjde zakaždým rovnako, preto sa každá veta vyrába
viackrát a záber sa vyberá podľa zmeranej výšky hlasu na konci vety
(autokorelácia v numpy, posledných 0,5 s v poltónoch) — asistent zvuk
nepočuje, meranie je jediná kontrola pred Jánom. Opačný problém mala
otázka v novom intre: s jedným otáznikom končila plocho, stúpla až s „??"
v texte pre hlas (na obrazovke ostáva jeden).

**Zvukové logo.** Jingly z generátora zvukov ElevenLabs Ján odmietol —
chcel melódiu na 5–6 úderov, nie efekt. Štyri melódie sú preto zložené
v numpy (marimba, zvon, akord), Ján vybral m1: G C E G E C. Dozvuk bol
dlhší ako záverečné logo a predĺžil by video, `mix.swift` ho teraz
odstrihne a stíši. Pravidlá značky v pohybe a zvuku sú v `conventions.md`,
aby sa na ne nezabudlo pri sociálnych sieťach a článkoch.

**Nabudúce:** čakanie na Vercel cez `grep pending` v zozname stavov
nefunguje — GitHub vracia staré `pending` aj nové `success` naraz. Treba
sa pýtať, či je `success`, nie či chýba `pending`.

---

## 2026-10-27 — Widget namiesto formulára Pomoc (ADR-042); manuály zjednotené a zverejnené

**Zrušenie registrácie hráča jednou vetou.** Kolo 2 kontroly manuálov
navrhlo pri troch manuáloch „len elektronicky v ISSF" podľa RaPP čl. 15
ods. 4. Ján to prijatie zvrátil vetou z praxe matriky — žiadosť v ISSF
alebo písomne na Matrike SFZ, aj e-mailom — s tým, že nejde o rozpor,
lebo aj registrácia sa vo vyhradených prípadoch robí inak než cez ISSF.
ISSF-00, 02 a 03 dostali nové znenie od 25. 10. (po jednom riadku),
Agáta schválila 26. 10., Ján zverejnil 27. 10. Index aj členenie overené
nad produkciou (`chunking:compare`: 24 dokumentov, nič na preindexovanie).
Do podnetu pre legislatívu pribudol bod 5 — spresnenie čl. 15 ods. 4 ako
možnosť A, lebo predpis písomnú žiadosť pri hráčovi výslovne neuvádza.

**Pri zverejnení sa netočil krúžok** (#470). Tlačidlá päty karty postupu
stoja mimo formulára (`form="flow-step"`) a formuláre nemali
`FormPendingSignal`, takže bez krúžku boli všetky štyri — predložiť,
uložiť, zverejniť aj prideliť. Ján to videl až pri zverejnení, lebo to
trvá päť sekúnd; ostatné dobehnú rýchlejšie, než si človek všimne.
Lokálne sa klik neskúšal (lokálny dev píše do produkčnej DB), overil ho
Ján pri zverejnení troch manuálov.

**`npm run check` mal 8 rozporov**, ktoré s manuálmi nesúviseli: poriadky
v „Poriadky SFZ" bez `folderPath`. Stopa viedla k migrácii ADR-034 z 13. 10.,
ktorá zapísala `folderId` bez cesty — obrazovka pri presune cestu ukladá,
skript nie. Oprava v skripte a nový `npm run folders:recompute` (#472).
Zápis do produkčnej DB asistentovi zablokovali povolenia Claude Code —
príkaz spustil Ján, `check` potom bez rozporov. Ponaučenie: jednorazový
skript, ktorý zapisuje polia, ktoré inak drží knižnica (`folderPath`),
má volať funkciu knižnice, nie `updateOne`.

**ADR-042 v jeden deň (druhá session, #463–#471).** Widget kanála ISSF
Helpdesk nahrádza formulár Pomoc v ISSF: vlákno ticketu cez potvrdenie
e-mailom, osoba ako e-mailový kontakt so zoznamom účtov (rodič za deti),
údaje z ISSF pri tickete, vzhľad a správanie ako nastavenie kanála
(Dodatok 1, D281–D285 — zmluva s ISSF je zmrazená na `script src`
a token) a ponuka správy helpdesku. Deň predtým skúška priamo v ISSF
ukázala, že beží na Apache Wicket a preflight bez tajného kľúča vracal 503
— odtiaľ vzor tokenu v Jave (#459).

**Widget po ukážke v ISSF: z tlačidla riadok otázky (#474–#478,
ADR-042 Dodatok 2, D286–D291).** Ján si widget pozrel vložený do živej
stránky ISSF (len v prehliadači, s podvrhnutým API, lebo kanál ešte nemá
tajný kľúč) a za večer z neho bol iný prvok: predvolene vpravo v strede
(#474), potom návrh v artefakte *Design* s piatimi otázkami s odporúčaním
— riadok otázky ako v hlavičke Continea, plachta 80 % × 80 %, nedávne
otázky a vzory, vykanie — a po schválení finálu aj prepínač jazyka pre
zahraničných hráčov (#475), skratky SK / CZ / EN (#476), posúvanie za
úchyt (#477) a úvodný tip v tvare `TipKit` (#478). Externý widget je
v design systéme (`.xw-*`); skript nesie pravidlá doslova a test
`widgetCss` stráži, že sa s `globals.css` nerozídu. Na koniec zadanie pre
vývojára ISSF (`docs/ZADANIE_ISSF_WIDGET.md`, `.docx` v Downloads).

**Rozhodnutie, ktoré zmenil pohľad do ISSF.** Riadok hore v strede
v ISSF prekrýva pozdrav a výber zväzu; navrhol som dole. Ján vrátil hore:
dole sú na viacerých obrazovkách funkčné tlačidlá (faktúry: export,
súhrnná faktúra), hlavička nie je pripnutá a pri posunutí odíde. Z toho
vzišlo posúvanie — kto má riadok v ceste, odsunie si ho sám.

**Čo chytil až prehliadač, nie testy.** Dve chyby poradia CSS: základné
`.button` vo widgete (terč 44 px) išlo za `.button--quiet` a „Zdroje" bolo
plné tlačidlo; pravidlo pre telefón išlo pred polohu z nastavenia a plachta
na 375 px nebola na celú obrazovku. Obe našla skúška vygenerovaného skriptu
na skúšobnej stránke, `tsc` ani testy reťazcov nie. **Nabudúce:** pri
zmene štýlov widgetu vždy pozrieť plachtu na desktope aj na 375 px, nielen
`toContain`. Skript sa do ISSF nedal vložiť z `127.0.0.1` (zmiešaný obsah),
ukážky preto bežali s nasadeným skriptom z intranetu a podvrhnutým `fetch`.

**Pätka widgetu (#480).** Ján chcel, aby bolo jasné, že ide o Contineo
a na čom beží. Pätka preberá pätičku aplikácie — „Systém beží na
aplikácii Contineo", ochrana osobných údajov organizácie, zdrojový kód,
verzia s revíziou — a stojí pod plachtou vždy, nielen po prvej otázke.
Skript sa pri tom prvýkrát zlomil na spätných apostrofoch v komentári
vnútri šablóny (`tsc` to chytil hneď); komentáre v tele skriptu bez nich.

**Prehľad podľa návrhu z artefaktu *Design*** (#458): úlohy v skupinách
podľa naliehavosti, dokumenty ako hľadanie s rozsahmi. Prvý návrh, pri
ktorom asistent zakladal artefakt sám (CLAUDE.md, 26. 10.).

## 2026-10-26 — Prehľad a detail pre bežného používateľa (ADR-041); nočný beh cronu overený

**Nočný beh cronu katalógu — len čítanie.** Dva behy (25. 10. na nasadení
fázy 1: 12 nových znení; 26. 10.: 11 nových znení, 0 chýb, 0 konceptov),
katalóg 27 znení a 2 776 úsekov, odtlačok `sfz:zakon_440_2015` sedí,
žiadne `lawVersionDraft`. Čítalo sa cez Vercel Runtime Logs (okno 15 minút
okolo 04:15 UTC — širšie okno vypršalo) a skriptom nad produkčnou DB mimo
repozitára, bez zápisu. `NEXT.md` tvrdil, že prvý beh neprebehol — opravené
tu. Ku kontrole súladu: existujúca kontrola Stanov proti zákonu (23. 10.,
1,37 USD) má 13 nerozhodnutých nálezov — najprv rozhodnúť, až potom nové
kolo.

**Otázky Jána k legislatíve** viedli k trom malým PR: dátum poslednej
kontroly a chyba pri predpise (#445), detail predpisu so zneniami a celým
textom a „Pridať do knižnice" ako tlačidlo (#446), panel „Čo máte
k dispozícii" na Prehľade (#447). Posledný žil pol dňa: Ján pri pohľade
na snímku povedal, čo bežný používateľ naozaj potrebuje — a to nebol
ďalší panel, ale iná úvodná stránka.

**ADR-041 — bežný používateľ vidí dokumenty, nie zdroje.** Z jedného
odseku Jána vzišli štyri rozhodnutia (D270–D274): jeden zoznam podľa
druhu (predpis z katalógu je druh Zákon), Prehľad z blokov Moje úlohy ·
Dokumenty · Organizácia, čitateľský detail s kartou údajov a prepínačom
zverejnených znení, čitateľská adresa zákona, roly vidia na detaile len
svoje. Najprv jedna strana návrhu a ADR (#449), potom tri PR v poradí
**B → C → A** — detail skôr než Prehľad, lebo Prehľad naň odkazuje. Kľúčové
zistenia pri písaní návrhu: Knižnica na čítanie už existovala
(`LibraryReader`, od 30. 9.), rolové oddelenie detailu tiež (`/documents`
verzus `/library`); čitateľ ale nemal ani dátovo staršie znenia
(`loadDocumentFor` dával len platné) a detail predpisu videl jediná rola.
Tri otázky s odporúčaním Ján prijal bez zmeny (budúce znenie čitateľovi
áno, 6 riadkov, zodpovedná osoba pri zákone neskôr).

**Čo sa v implementácii nerobilo potichu.** „Opýtať sa" na detaile ostalo
tiché, hoci návrh písal plné — jediné plné tlačidlo stránky je
„Potvrdzujem" na konci; návrh opravený v tom istom PR. Kurzy a testy
v Moje úlohy nie sú: Vzdelávanie nemá pri kurze termín, nebolo by podľa
čoho zoradiť — zapísané ako vlastné rozhodnutie v TODO. Pripojené systémy
z Prehľadu zmizli úplne: pre čitateľa to nie sú dokumenty.

**Čo nevyšlo hneď.**
- Po zlúčení #450 ostal worktree na starej vetve a krok C sa začal písať
  na nej; `git checkout -b … origin/main` najprv odmietol, lebo lokálny
  `origin/main` bol zastaraný (fetch pred zlúčením, nie po). Po `fetch`
  prešiel a zmeny C sa preniesli čisto. **Nabudúce:** po zlúčení najprv
  `git fetch origin main && git checkout --detach origin/main`, potom nová
  vetva.
- Plný beh `vitest` raz ukázal desať padnutých testov knižnice, ktoré
  s mojou zmenou nesúviseli; druhý beh bol zelený. Pravdepodobne súbeh
  s buildom v tom istom príkaze. **Nabudúce:** testy a build oddelene.
- Hromadná úprava `i18n.ts` skriptom padla na tom, že sk a cs majú
  rovnaký text (`platí od ${date}`) — hľadanie podľa textu nestačí,
  treba podľa okolia. A `tiles` ostal v type, keď sa z hodnôt vymazal —
  `tsc` to chytil.
- Názov testu so „slovenskými úvodzovkami" v reťazci s rovnakými
  úvodzovkami — syntax; esbuild to oznámil len ako „',' expected".

**Poupratuj:** `libraryNews`, `expiringVersions`, `recentLibrary` a
`pickRecent` z `overview.ts` zmazané aj s testami (okná „nové" a „expiruje"
sú teraz v `mergeReaderDocuments` a ich hranice v `readerDocuments.test.ts`);
`PREHLAD.md` označený ako prekonaný; TODO a NEXT podľa gitu.

---

## 2026-10-25 večer — MCP naostro, smernica o cestovných náhradách, stropy úsekov posuvníkom

**MCP overený naostro.** Ján pripojil konektor v Claude Desktop, potom
v Claude Code. Z Claude Code prihlásenie najprv padlo na „návratová adresa
nie je registrovaná": Claude Code registruje `http://localhost/callback`
bez portu a prihlasuje sa s náhodným — RFC 8252 § 7.3 hovorí, že port sa
pri loopback neporovnáva (#440, už v CHANGELOG). Po oprave prešli `whoami`,
`list_sources`, `list_law_acts` aj `search_library` so `slov-lex`. Lokálny
konektor „contineo" v `~/.claude.json` ukazoval na `localhost:3000`; Ján ho
prepol na produkciu.

**Smernica o pracovných cestách — dve opravy textu (ADR-007).** Pri skúške
MCP sa v čl. 11 ukázali rozbité vnorené zoznamy (`-   -   1.`) a zlomené
poznámky pod čiarou — pozostatok prevodu z Wordu, rovnaký v čl. 8, 10, 12,
13 a 14. Oprava v mene Jána cez Opraviť text: zoznamy a poznámky (+23/−25),
potom písmená v odsekoch podľa schváleného PDF (+60/−60, čl. 1, 2, 3, 6, 7,
9, 13, 16 — v PDF strany 3 až 12). Text sa menil v editore presnými
náhradami nad textom v stránke, nie prepisovaním 23 000 znakov; rozdiel
zo servera sa pred potvrdením zhodoval s návrhom. Znenie, PDF aj potvrdenia
ostali, preindexovalo sa 19 úsekov a odkazy „ods. 2 písm. b) až f)" či
„podľa odseku 6" teraz sedia.

**Čo nevyšlo hneď.**
- Prvý výpočet písmen mal zlé hranice článkov a písmená sa rozliali do
  čl. 4 až 14. Kontrola „slová textu sa nezmenili" to **nezachytila** —
  menili sa len označenia. Zachytil to až pohľad na zoznam zmien; odvtedy
  kontrola tvaru každého článku proti PDF (`1 2 a) … f) 3 …`). Nič sa
  neuložilo. **Nabudúce:** pri štrukturálnej oprave kontrolovať očakávaný
  tvar, nie len nezmenené slová.
- PDF otvorené priamo cez `/api/library/file/…` vyvolalo Jánovi dialóg
  uloženia; čítačka `/documents/…` kreslí strany ako obrázok bez textovej
  vrstvy, takže štruktúra sa čítala zo snímok strán.
- Build po prepnutí vetiev padol na zastaraných typoch v `.next/dev`
  (stránka, ktorá na `main` už nie je) — `rm -rf .next/dev` a znova.
- #440 odišiel do `main` s chybou ESLint (`no-use-before-define`:
  `LOOPBACK_HOSTS` pod funkciou, ktorá ho používa). Za behu neškodná, ale
  pravidlo je chyba zámerne. Prehliadol som ju, lebo som z `npx eslint .`
  čítal len posledný riadok („… potentially fixable"), nie súhrn `✖ N
  problems (X errors…)`. CI ESLint nespúšťa. Opravené pri tomto Poupratuj.
  **Nabudúce:** čítať riadok `✖`, nie chvost výpisu.

**Limit v `search_library` → stropy posuvníkom (#441).** `limit` obmedzoval
len knižnicu; Legislatíva pridávala svoje úseky navyše (pri `limit: 2`
štyri paragrafy, ~10 000 znakov). Ján: parameter je zbytočný, model si ho
stráži sám. Odpoveď: parameter áno, strop nie — text, ktorý odišiel, si
model spätne neustráži. Výsledok: bez parametra, strop pre každý zdroj
zvlášť a **organizácia ho nastaví posuvníkmi** v Prístup → AI asistenti
(knižnica a konektory 3–15, predvolene 8; Legislatíva 1–8, predvolene 4).
Posuvník v design systéme nebol — otázka s odporúčaním, Ján schválil
**`.field-range`** (natívny `input type=range`, farba organizácie, 44 px,
`RangeField`). Náhľad sa robil statickým HTML so skompilovaným CSS
z buildu, lebo prihlásenie na `localhost` nie je po ruke: počítač aj
375 px v tmavej téme.

**`/design-sync` v ten istý večer** (Ján ho spustil): `RangeField` je 13.
komponent knižnice v Claude Design aj v artefakte (verzia 10, `bf83603`).
Publikovanie do artefaktu dvakrát odmietnuté, kým nebol prečítaný celý
artefakt a `file_path` nebol absolútny — zapísané v `.design-sync/NOTES.md`.

**Ostáva.** Stropy po mesiaci overiť z `mcp_calls.size`. V smernici
bodka pred zátvorkou v pozn. 5; Pracovný poriadok SFZ bez nadradeného
dokumentu; Skúšobný poriadok `sfz:test_znenia` viditeľný ako platný.

Baseline na konci dňa: 2992 testov v 259 súboroch.

---

## 2026-10-25 — Slov-Lex ako štandardný zdroj: katalóg legislatívy a register zdrojov

**Z čoho to vzišlo.** Ján: „implementujem slov-lex.sk ako štandardný zdroj".
Slov-Lex už bol v knižnici (ADR-037), ale ako kópia per organizácia —
každá by si zákon sťahovala, rezala a indexovala zvlášť a asistent by
mlčal, kým ho neimportuje. Dva tvary (katalóg platformy verzus len zdroj
na Opýtať sa) som dal na výber s odporúčaním; ten druhý by aj tak
potreboval index, lebo Slov-Lex nemá vyhľadávanie, takže by vznikol
katalóg, len schovaný. Ján vybral katalóg → **ADR-039** (D257–D262).

**Fáza 1 (#432).** Zdieľané kolekcie `law_acts`, `law_act_versions`,
`law_chunks` bez `companyCode` — prvá menovitá výnimka z D90, zapísaná
v hlavičke `lawCatalog.ts`. Odbery organizácie sú záznam s `companyCode`.
Zdroj „Legislatíva" vo výbere zdrojov, citácia s kotvou paragrafu na
portáli, cron o 4:15. Na ukážke zákona sa ukázalo, že rez zo štruktúry
dáva `§ n` ako `articleRef` priamo — netreba vlastný rezač.

**Čo nevyšlo hneď.**
- `npx tsc` v novom worktree hlásil „This is not the tsc command" —
  worktree nemal `node_modules` (ADR-020 hovorí `npm ci`, zabudol som).
- Build upozornil, že `lawCatalog.ts` cez `contentHash` z `connectorImport.ts`
  ťahá sadzbu PDF a celý projekt do trasovania cronu. Odtlačok je jeden
  riadok, skopírovaný s komentárom prečo.
- Ján spustil `atlas_init.mjs` z koreňa worktree — `.env.local` tam nie je,
  je len v hlavnom checkoute. Druhý beh prešiel, ale `--pockaj` čakal len
  na indexy knižnice a hlásil hotovo, kým `law_vector_index` ešte stál
  BUILDING. Opravené (#432); správa commitu `8e124a6` má omylom „26. 10.".
- Ján hľadal Legislatívu na `intranet.futbalsfz.sk` pred zlúčením PR —
  produkcia je `main`, vetva tam nie je. Nabudúce to povedať pri PR.

**Register zdrojov (ADR-040, #433, #434, #437).** Ján v strede práce:
„definíciu sources … to nie je o AI, to je sólo register aj s vlastnosťami"
a hneď nato „je to zdroj typu RSS/WEB zo schémy Technológia". Druhá veta
zmenila návrh: Legislatíva nie je vlastný druh, je to web s adaptérom
`slov-lex`. Register je tvar nad existujúcimi dátami, nie nová kolekcia —
presun dát bez nového správania by bol len riziko. Kroky: sekcia Zdroje
a presun Legislatívy z Umelej inteligencie (#433), konektory ako
podstránka so starými adresami cez preklad (#434), schránka helpdesku
v registri a Technológia podľa registra (#437). Generický web a RSS bez
adaptéra zámerne nerobené — bez prvého skutočného zdroja by to bol odhad,
rovnaký dôvod ako D247.

**Overenie naostro.** Ján pridal štyri zákony a položil otázku
o profesionálnom športovcovi. Záznam: hľadalo sa v Knižnici aj
Legislatíve, § 3 prišiel z katalógu, ostatné paragrafy z knižnice — zákon
o športe je tam **zverejnený od 23. 10.**, čo NEXT.md ešte tvrdil opačne.
Návrat oznamu po pridaní predpisu skákal na Register (#435).

**Fáza 2 (#436).** Import a „Skontrolovať zdroj" berú text z katalógu, zo
Slov-Lexu už len záväzné PDF. Napojenie knižnice na katalóg je odvodené
z pôvodu dokumentu (D27), bez migrácie. Zverejnený dokument knižnice má
pri odpovedi prednosť, aby zákon neprišiel dvakrát. Cron zakladá koncepty
nových znení a pošle `lawVersionDraft` správcom obsahu.

**Dátum.** V ADR-039, ADR-040 a dvoch komentároch som písal 26. 10. —
session prešla cez polnoc a ja som počítal dni, nie hodiny. Opravené
v tomto upratovaní.

Baseline po dni: app 0 errors, 39 warnings, 2970 testov v 258 súboroch;
web 13 testov. Katalóg: 4 predpisy, 16 znení, 1 638 úsekov.

**Popoludní: druh je zoznam, zdroj je detail (#439, ADR-040 Dodatok 1, D268).**
Ján si všimol, že `/organisation/sources/law` robí z legislatívy druh
zdroja, hoci D265 hovorí opak — a že príde aj česká. Nové tvary podľa
konektorov: Zdroje → Web / RSS (zoznam) → Slov-Lex (detail), id zdroja
`slov-lex`, staré adresy a `?src=law` sa prekladajú. Pri tom sa Ján
opýtal, čo je vlastne „katalóg" — vysvetlenie (sklad verejného textu pre
všetky organizácie, nie knižnica) išlo rovno do návodu: `/guide` má
kapitolu pre každého (zdroje pri otázke, štítky) a pre správcu zdrojov.
Odporúčal som jeden návod pre všetkých, nie dve dokumentácie — tak to
Ján rozhodol pri vzniku `/guide`. V návode bola zastaraná veta
o profiloch členenia (zanikli s ADR-035), opravená mimochodom.

**Dve sessions na tom istom zdroji.** Kým #439 čakal na CI, druhá session
zlúčila #438 (MCP server: `list_sources`, Legislatíva v `search_library`
a `ask`) — postavený na id `law` a konštante, ktorú #439 premenoval.
Zachytila to až kontrola „pohol sa main?" pred zlúčením; bez nej by main
nešiel cez `tsc`. MCP som previedol na `slov-lex` s prekladom `law`, aby
AI klient s uloženým `list_sources` neodpadol. Druhej session som
pripravil správu, Ján ju poslal. **Nabudúce:** keď premenúvam niečo, čo
je dnes nové, pozrieť `git log origin/main` aj vetvy iných sessions
skôr, nie až pred zlúčením.

**Rozpracovaný koncept zákona** (bod v TODO z ADR-037) Ján uzavrel ako
neproblém: koncept zákona vzniká len strojovo, cron ho po založení
neprepíše a bežiace kolo sa pri zmene samo zruší.

Baseline na konci dňa: 2980 testov v 258 súboroch (vrátane MCP z #438).

---

## 2026-10-24 — Poupratuj: MCP server, oprava textu, Prehľad

**Druhá session** zaviedla ADR-038 (Contineo ako MCP server, D249–D256)
a fázu 1 (#422, #424) a opravila tri nadväzujúce chyby opravy textu
(#427–#429): karta po oprave ISSF-00 a ISSF-05 hlásila „Nové znenie
v príprave", lebo PDF vyrobené z textu konceptu sa rátalo ako nové znenie;
prvá oprava zahodila aj PDF a zdroj konceptu, takže ISSF-00 nešiel na
schválenie. Zápisy v CHANGELOG k nim chýbali, doplnené z commitov.

**Táto session:** Prehľad spotreby AI (#425, #426) a `/design-sync`
s exportom do artefaktu (verzia 9) — popis nižšie. Baseline testov
po dni: 0 errors, 39 warnings, 2951 testov v 255 súboroch.

---

## 2026-10-24 — Prehľad spotreby AI, prvý návrh po novom

**Po nasadení (kontrola na produkcii):** Osoby ukazovali procesy, nie
ľudí — kontrola súladu má `personId` toho, kto ju spustil, ale v kópii
mena „Kontrola súladu (na pozadí)"; ďalšie dva staré tvary mena boli bez
osoby. Prvá verzia zoskupovala prácu bez osoby podľa mena a ostatné podľa
`personId` s menom z riadku — preto tri riadky kontroly súladu. Oprava:
skupina podľa `personId`, meno z registra osôb, všetko bez osoby jeden
riadok. Druhý nález: rok 2026 delil sumu desiatimi mesiacmi, z ktorých
deväť je pred prvým zápisom (5. 10.). Ilustračné dáta návrhu oboje
skryli — mali mená ľudí a dáta za každý mesiac.

**Postup:** zadanie `ORG-ai-prehlad-zadanie.md` → Ján vytvoril v Claude
artefakt *Design* s pripojeným design systémom → „stiahni design" som
prečítal z artefaktu (`canvas.json` + plochy `.dc.html`). Funguje; čo sa
ukázalo inak, je v `docs/DESIGN.md`. Hlavne: `.md` so sekciou „Rozhodnuté"
v artefakte nie je, takže rozpor so zadaním (Od–Do namiesto výberu roka)
rozhodol Ján až pri stiahnutí.

**Čo stálo čas:** snímky odhalili, čo návrh na ilustračných dátach skryl —
tokeny po mesiacoch sa do 12 stĺpcov nezmestia, popis osi prekrýval súčet
posledného mesiaca, odtiene série v tmavej téme miešané s plochou boli
takmer čierne a rebríček na telefóne mal sumu pod pásom.

**Čo by som nabudúce:** práca na pozadí nemá `personId`, rozlišuje ju len
kópia mena — odkaz do Spotreby preto ide cez `person=bg:<meno>`. Ak sa
meno procesu na pozadí zmení, staré a nové sa v Prehľade ukážu ako dve
položky.

---


## 2026-10-24 — design system ako artefakt v Claude

**Čo sa zmenilo:** samostatný Claude Design končí 14. 12. a `/design-sync`
zapisuje len do jeho projektov. Ján rozhodol: vlastný export hneď
(`.design-sync/export-artifact.mjs`) z toho istého overeného `ds-bundle/`
do artefaktu typu *Design System* s `"editing": "code"`, a návrhy v Claude
ako artefakty *Design*. Prvý export: verzia 7 artefaktu `AGZn…`, 58 súborov
(29 farebných tokenov v svetlej a tmavej téme, 7 rozmerov, 2 polomery,
3 tiene, 9 veľkostí písma, 12 komponentov s náhľadom, obálka), 70 starých
ciest z migrácie zmazaných.

**Čo nefungovalo:** `.d.ts` bez `contentType` server odmietol celé
volanie; v simulovanom rámci padali všetky náhľady, kým sa skripty
nevkladali cez funkciu (`$&` v Reacte); podtitul obálky dostal rámik
`.tag` z globals.css. Stránku artefaktu v prehliadači overuje Ján —
vstavaný prehliadač nie je prihlásený.

---

## 2026-10-24 — Poupratuj po dni zdrojov hľadania

**Čo sa stalo 23. 10. okrem PR:** Ján chcel design system Contineo „súčasťou
repozitára" — ukázalo sa, že už je (`.design-sync/conventions.md`,
`globals.css`, komponenty), len nikde nebolo napísané, že je záväzný.
Dopísané do `CLAUDE.md` priamo v `main`. Pri prvom náhľade výberu zdrojov
som citoval „pilulky rozsahu" z `docs/design/README.md` — to je archív prvej
vlny; odvtedy to `CLAUDE.md` hovorí výslovne.

**Čo by som nabudúce urobil inak:** výber zdrojov mal ísť do plachty otázky
hneď v prvom návrhu — Ján ho tam hľadal deň po nasadení #418. Zadanie
ASK-zdroje-hladania riešilo len obrazovku odpovede, lebo tam boli pilulky.

**Poupratuj:** `NEXT.md` doplnený o #418, #420, #421 a design system,
staré „pilulky" v opise MCP prepísané; v `docs/TODO.md` uzavretá položka
„Pilulky rozsahu hľadania", pridané Sportnet pre widget ISSF a design system
po 14. 12. Nové TODO/FIXME v kóde od 20. 10. žiadne.

---

## 2026-10-23 — zdroje v plachte otázky (ASK-zdroje-v-plachte)

**Čo sa zmenilo:** `AskSheet` má výber zdrojov v lište (`details.ask-sheet-scope`)
a riadky pod lištou (`fieldset.ask-sheet-scope-pane`, zobrazené cez `:has([open])`,
S1). Plachta v hlavičke si živé zdroje načíta pri prvom otvorení
(`/api/ask/sources`, raz za kartu) — layout ich na každej stránke nepýta;
vložená plachta na `/ask` ich má zo servera (aj bez JS). `lib/askSources.ts`
je serverový zoznam, `defaultScope` a typ sú v čistom `askScope.ts`, lebo ich
importuje klient. „Upraviť otázku“ odovzdá výber cez `askScopeStore.ts`.
`Search` má `key` aj s výberom — tá istá otázka s iným `src` je nový beh.

**Na čo pozor:** `.form-group` je v `globals.css` neskôr než pravidlá plachty
a prebil `display: none` aj odsadenie — v zbalenom stave boli riadky vidieť.
Pravidlá preto začínajú `.ask-sheet`. Klávesnica (Esc v dvoch krokoch,
zamknutý posledný zdroj) je v kóde, v prehliadači nevyskúšaná.

---

## 2026-10-23 — widget kanála: výber zdrojov (KANAL-widget-zdroje)

**Čo sa zmenilo:** widget dostáva v konfigurácii povolené zdroje kanála
(`lib/widgetSources.ts`: Knižnica + verejné konektory z `connectorScopes`,
jeden za konektor). Chat prijme `sources`, overí ich proti povoleným
(prázdne/neznáme = všetky — starý skript nič neposiela) a zúži hľadanie cez
`only`. Hlavičku odpovede skladá server (`answerKicker`/`answerFrom`) a pošle
ju ako prvú udalosť `scope`; skript ju len vypíše — skloňovanie ostáva v i18n.
`searchedScope` sa ukladá so záznamom ako na `/ask`.

**Design system v Shadow DOM:** `WIDGET_TOKENS` a doslova prenesené
`.button*`, `.form-row*`, `.select-row`, `.lnote*`; test porovná tokeny
s `:root` v `globals.css`. `.btn` je preč (W1).

**Na čo pozor:** v Shadow DOM `.lnote{display:flex}` prebije atribút
`hidden` — bez `[hidden]{display:none!important}` ostal oznam viditeľný.
Staré `textarea,input{…}` sploštilo checkbox; platí už len pre `textarea`.
Overené v Playwrighte so simulovaným SSE (výber, zamknutý posledný zdroj,
Esc, oznam, opätovné opýtanie), nie proti živému serveru.

---

## 2026-10-23 — výber zdrojov na Opýtať sa (ASK-zdroje-hladania)

**Čo sa zmenilo:** `.view-switch` s tlačidlami zdrojov nahradil `<details>`
s GET formulárom a riadkami `.select-row` (Q1 A). `Search` má dva stavy:
`pending` (plachta) a `askedScope` (nastaví `send()`), hlavička aj oznam idú
z `askedScope`. `?src=` vzniká len odoslaním (Q2 A). Rozbor `src` je
v `lib/askScope.ts` — čiarky aj opakované hodnoty, neznáme id preč.

**Rozhodnutia Jána:** Q3 — hlavička ostáva „z dokumentov SFZ“ (návrh chcel
„z Knižnice“ a genitív názvu konektora, ktorý aplikácia nemá). O1 a O2 do
design systému (`globals.css` + `conventions.md`).

**Na čo pozor:** snímky tmavej témy treba robiť až po prechode farby
tlačidla (0,15 s) — inak tiché tlačidlo vyjde biele a vyzerá ako chyba.
Testy pri vyťaženom stroji len s `--testTimeout=30000`.

---


## 2026-10-18 – 23 — kontrola manuálov nanovo: potvrdenie, koncept, kontext (#398–#403, #419)

**Čo sa zmenilo:** 42 návrhov z helpdesku sme 18. 10. rozhodli a zapísali
do konceptov. Potom Ján kliknutím na „Navrhnúť doplnenie manuálov" omylom
spustil dva ďalšie platené behy a v zozname bolo sedem kariet, štyri
s rovnakým názvom: „už sa v tom nevyznám". Z toho vzniklo **ADR-036**:
spustenie len po rekapitulácii s odhadom ceny, zastavenie kola, zrušenie
ako archív (#401); všetkých sedem kontrol manuálov je zrušených
a prestavbu zoznamu na kontroly s kolami dokončila druhá session (#402,
dodatok D239). Popri tom: dlhý odsek a zoznam sa delia na úseky (#398,
príloha č. 4a RaPP z 3 909 na 1 323 tokenov), „Uložiť a ďalší" pri
dokumente s dvojbodkou a editor nálezu v Markdowne (#399), náhľad
Markdownu v záložke (#400), podnet pre legislatívu (štyri rozpory RaPP
a Stanov s praxou ISSF, Word pre LPO).

**Čo nevyšlo:** prvé kolo novej kontroly (3,94 USD) preverilo
**zverejnené** znenia manuálov, nie koncepty s doplneniami — kód bral
koncept len pri dokumente bez platného znenia; 11. 10. to fungovalo, lebo
manuály ešte zverejnené neboli. Opravené **D240** (#403), kolo 2 (41
nálezov, 2,28 USD) už nad konceptmi. Pri delení veľkých úsekov som
najprv opravil tabuľky; porovnanie na normách ukázalo nulovú zmenu —
veľké úseky boli vzor zmluvy v dlhých odsekoch a zoznam v čl. 17
Pracovného poriadku. Bez `chunking:compare` by sa to ukázalo až
v odpovediach asistenta.

**Nabudúce:** rekapitulácia pred platenou akciou má ukazovať presne ten
vstup, ktorý pôjde modelu (dnes „koncept / platné znenie" pri každom
dokumente). Ján po 23. 10. rozhoduje nálezy s kolegami z oddelení — preto
pri náleze celý odsek s okolím (#419), nie pol vety.

---

## 2026-10-20 – 21 — Zákon o športe zo Slov-Lexu a Členenie veľkého dokumentu

**Čo sa zmenilo:** Zákon č. 440/2015 Z. z. je v knižnici SFZ ako koncept
(`sfz:zakon_440_2015`) a Stanovy ho majú ako nadradený. Cesta je **ADR-037**
(D242–D247): adaptér pre statický portál Slov-Lexu, nie generický web ani RSS
— Slov-Lex RSS ani API nemá. História znení dáva dátumy účinnosti, HTML znenia
sémantické triedy, záväzné PDF sa sťahuje ako PDF znenia (#405). Po nej šesť
opráv, ktoré vyplávali až na 2 000-blokovom zákone: číslovanie zoznamov
z textu (#406), nadpisy do štvrtej úrovne a pohľad Dnes kreslený (#408),
návrh rezov aj po importe (#410), strop výstupu a limit funkcie 300 s (#411),
návrh bez premýšľania (#412), návrh len ako zmeny hraníc s odmietnutím
úseku nad strop (#413) a jedno meranie úseku pre Dnes, Návrh aj odmietnutie
(#414). Kolo 3 je prijaté ku konceptu: 176 úsekov, 5 nálezov.

**Čo nevyšlo a stálo čas:** „Navrhnúť rezy" zlyhalo trikrát, zakaždým inak,
a dvakrát som príčinu najprv odhadol zle. Prvý raz výstup presne 8 000 tokenov
(vyzeralo to na časový limit funkcie, lebo v logu nebolo nič). Druhý raz
16 000 tokenov a nula znakov textu — Sonnet 5 pri 88 000 tokenoch vstupu sám
premýšľal a minul celý rozpočet. Odhalila to až lokálna reprodukcia s tým
istým pokynom; prehľad spotreby AI (`/organisation/ai/usage`) bol pri tom
najlepší zdroj. Tretí raz model vrátil 107 zo 172 hraníc, tvrdil „bez zmeny"
a zlepil 65 úsekov do jedného s 30 170 tokenmi — celý zoznam od modelu nie je
spoľahlivý, zmeny áno. A po prijatí kola 3 sa ukázalo, že Návrh a Dnes merali
rozdielne (holé bloky vs. úsek s riadkom kontextu, +30–35 tokenov).

Ján chcel text zo stiahnutého DOCX namiesto HTML. DOCX je export tej istej
stránky bez štýlov nadpisov (2 479 odsekov „Normal") a bez prehliadača sa
stiahnuť nedá; chyby, ktoré videl, boli v kreslení, nie v prevode.

Vercel pri #412 nasadenie nezaložil vôbec (webhook neprišiel); ručné
nasadenie cez MCP zablokoval automatický režim, kým ho Ján výslovne nepovolil.
Testy padali na limit 5 s pri záťaži stroja (Safari nad 100 % CPU) a raz
celé, keď sa `vitest` spustil z koreňa repa namiesto `app/`.

**Nabudúce:** pri chybe AI najprv prehľad spotreby (výstup = strop?), potom
lokálna reprodukcia, až potom oprava. Pri veľkom dokumente premýšľanie
vypnúť vždy, keď úloha je mechanická. Po zlúčení overiť, že Vercel nasadenie
naozaj založil (`list_deployments` so `sha`), nie len čakať.

---

## 2026-10-21 — ponuka „⋯“ v Knižnici zrušená

**Čo sa zmenilo:** Ján: celé menu vpravo hore „vôbec nepatrí do Knižnice“.
Kontrola súladu a Overené odpovede sú nové kľúče navigácie (`compliance`,
`curation`) v skupine Správa — dlaždica, plachta 9 bodiek, `/more` aj cesta
idú z toho istého `navItems()`. Počty v `navData.ts` (`openRequests`,
`pendingCurations`). Hierarchia je tretí odkaz prepínača pohľadu, nie
sekcia — tie isté dokumenty, iné zoskupenie.

**Na čo pozor:** Trasy pre správcu obsahu bez roly HR by po zrušení ponuky
nemali vchod, preto kľúč `tracks` len pre neho; v ceste má `SECTION_HREF`
`/hr`, aby ostala „Pridelené dokumenty › Trasy“. Pod 640 px bol celý
prepínač Knižnice skrytý — teraz sa skrýva len „Tabuľka“, inak by sa
k hierarchii z telefónu nedalo dostať. Testy pri záťaži stroja (load ~60)
padali na limit 5 s; s `--testTimeout=30000` 2849/2849.

---


## 2026-10-20 — požiadavky len z hierarchie (ADR-036 D241)

**Čo sa zmenilo:** Ján sa pýtal, prečo sa pevné väzby nedajú upraviť.
Namiesto editora väzieb (A) alebo väzieb podľa druhu (B) vybral C: väzby
zrušiť a požiadavky brať len z hierarchie dokumentov. `requestOnPublish`
volá `linkedChecks` len s riadkami z `hierarchyLinkRows` a s prázdnou
históriou; `listLinks`, `setLinksFromRun`, `removeLink`, obe akcie, sekcia
v zozname, tlačidlo na detaile a ich texty v troch jazykoch sú preč.

**Prečo to bolo bezpečné:** rozbor ostrej databázy (len čítanie) — 10
väzieb, každá so 7 normami, hierarchia pri tých istých dokumentoch 2–4
normy a žiadna norma z hierarchie vo väzbách nechýbala. Jediný dokument
bez predkov (Kredity) dostal so súhlasom RaPP a Stanovy cez
`saveDocumentParents` (audit).

**Na čo pozor:** D240 medzitým obsadila iná session (koncept v kontrole),
preto D241. História behov sa ako zdroj vypla tiež — inak by staré plošné
behy vracali tie isté zbytočné normy.

---


## 2026-10-20 — kontroly a kolá (KNIZ-kontroly-a-kola, ADR-036 D239)

**Čo sa zmenilo:** zoznam, nová kontrola a detail podľa návrhu (Q1–Q6 A).
Návrh chcel kolekciu `compliance_checks`, ADR-036 D234 ju zamietol — Ján
rozhodol pre kolekciu bez migrácie (dodatok D239): kolo je beh s `checkId`
a `round`, staré behy sú zrušené a čitateľné v starom tvare. Nové
`lib/complianceChecks.ts` (založenie, ďalšie kolo, premenovanie, zrušenie
s kolami), v `complianceView.ts` čisté `roundState`, `roundDelta`,
`roundTabs` a filter `new` s testom. Akcie spúšťajú cez kontrolu; rozhodovať
sa dá len v poslednom kole (server stráži `compliance.olderRound`).

**Odchýlky od návrhu:** priečinok trasy ostal `[runId]` (adresa je tá istá,
parameter je kontrola aj beh). Pri helpdesku sa dokumenty nepredvypĺňajú —
kontrolujú sa vždy všetky verejné manuály a výber sa ignoruje (veta pod
kanálom). Zoznam noriem z hierarchie pod poľom nie je — ukáže ho až
rekapitulácia. „Pokračovať" pri zastavenom kole nie je: zastavenie zahodí
zvyšok práce (D237), pokračuje sa novým kolom. Podnadpisy sekcií zoznamu
vynechané. Údaje o kole sú odkaz `?usage=1` namiesto rozbaľovačky.

## 2026-10-15 – 2026-10-17 — členenie zo štruktúry Markdownu, rezač blokov, strážca zápisu (ADR-035, #389–#397)

**Čo sa zmenilo:** Ján sa nevedel dostať k tomu, ako je dokument narezaný
do indexu — Členenie pribudlo medzi tlačidlá znenia (#389). Z jeho podnetu
„wysiwyg rezač blokov aj s návrhom" vznikol cez Claude Design návrh
KNIZ-rezac-blokov a z neho rezač (#392): text s farebnými blokmi, návrh AI
nad celým textom, pole na pripomienky a kolá, ručné hranice viazané na
odtlačok textu. Pri ňom Ján povedal podstatnú vec — Markdown s nadpismi
a číslovaním **je** členenie, profil „Základný" hľadajúci slovo „Článok"
manuálom nič nedá. **ADR-035** (D230–D233, #394): prvý rez z úrovní nadpisov
(najvyššia úroveň, ktorá drží úseky do 900 tokenov, menšie ako 300 sa
zlúčia), články, § a prílohy sú celky, profily členenia zanikli celé.
Preindexovaných 23 z 23 dokumentov, citácie „čl. 85" na `/ask` sedia.

**Oprava Súťažného poriadku a strážca zápisu:** v texte bolo 57 zvyškov
„Stránka | N" z prevodu PDF. Oprava textu (ADR-007) ukázala +658 / −660
riadkov — dve príčiny: LCS so stropom 400 riadkov prepadol do hrubého
režimu a vizuálny režim editora pri uložení escapoval hviezdičky
a z poznámky `***` urobil `*`. Opravené Myersovým rozdielom a strážcom
zápisu (#396): riadok bez zmeny písmen, len značiek, zastaví uloženie.
Prvé ostré použitie strážcu hlásilo 216 riadkov — porovnával s konceptom,
ktorý editor pokazil už skôr, a vložený text ich vracal do platného znenia;
„Uložiť s pôvodným zápisom" by vrátilo chybu. Do hodiny #397: riadok
zo zverejneného znenia a rozdiel len v medzerách sa nehlásia. Oprava
Súťažného poriadku zapísaná 17. 10., členenie bez jedinej značky.

**Čo nevyšlo:** porovnanie starého a nového rezu na normách bežalo
trikrát — najprv sa zlučovali krátke články (114 → 83 úsekov), potom
sa stratili citácie „čl. N" (nadpisy v databáze sú malými písmenami),
potom písmená príloh („1a"). Bez skriptu `chunking:compare` nad ostrými
normami by sa každá z troch chýb ukázala až v citáciách asistenta.
Čísla rozhodnutí sa zrazili s druhou session (D223) — preto D230–D233.

**Nabudúce:** strážca porovnáva s tým, čo editor dostal, a to môže byť
samo pokazené. Pri kontrole „čo zmenil stroj" mať vždy aj nezávislú
referenciu (tu zverejnené znenie), inak kontrola chráni chybu.

Kuriér dostal v druhej session editor s lištou, odkazy von s náhľadom
a ďalšie formátovanie (#390, #391, #393, #395) — podrobne v `CHANGELOG.md`.

---

## 2026-10-13 – 2026-10-14 — FAQ zaniká, typizácia a hierarchia dokumentov (ADR-034, #385–#388)

**Čo sa zmenilo:** po kontrole FAQ proti novému zneniu ISSF-01 sa Ján opýtal,
či FAQ vôbec dáva zmysel, keď asistent kanála odpovedá z dokumentov. Nedáva:
42 z 54 návrhov sa opieralo o manuály a FAQ bola ich druhá kópia, ktorú
treba po každej novele kontrolovať. Rozhodnutie ADR-034 (D215–D221):
druh dokumentu nesie úlohu (záväzný / výkladový / záznam) a poradie
záväznosti (#385); Norma sa delí na Stanovy a Poriadok, pribudol Zákon;
dokument má hierarchiu s **viacerými** nadradenými (sieť bez cyklov, #386);
analýza helpdesku navrhuje doplnenie manuálov (#387) a FAQ zaniká celé
(#388, dáta zmazané migráciou). Pri ISSF-01 vzniklo nové znenie so zmenou
e-mailu (Môj účet → Zmena emailu, alebo osobne na matrike, odkaz 24 h)
a s upresnenou lehotou registrácie hráča.

**Ako to šlo:** prvý beh „Návrhy z helpdesku do manuálov" nad 51 otázkami
dal za 9 minút a 4,66 USD 44 návrhov do 7 manuálov — polovica z praxe
helpdesku bez opory v norme (napr. „e-mail s heslom chodí len na adresu
v ISSF", 1 889 vlákien). To je presne to, čo FAQ skrývala: odpoveď bola
v e-mailoch, nie v manuáli.

**Čo nevyšlo:** pri ISSF-01 sa PDF konceptu vyrobilo skôr, než sa uložil
nový dátum účinnosti — päta hlásila starý dátum. Opravené ručne a v kóde
v #380 (údaje o znení pregenerujú PDF). Prvý kandidát na hierarchiu bol
strom ako pri oddeleniach; Ján chcel viac nadradených, preto sieť — ťahanie
myšou sa pri nej nerobí (nebolo by jasné, či presúva, alebo pridáva).

**Nabudúce:** súbor s 1 000 riadkami textov FAQ sa dal odstrániť len preto,
že každý kľúč mal jasného vlastníka — pri novom module držať texty v jednej
sekcii slovníka, nie roztrúsené po `channels` a `library`.

---

## 2026-10-12 — Kuriér: interný messenger (ADR-033, #376–#379)

**Čo sa zmenilo:** Ján chcel „posielať formátované správy osobám, nie
notifikácie“, bez príloh, so správami, ktoré zostávajú na platforme, a hneď
s výhľadom na odpovede. Z jednej diskusie vzniklo **ADR-033** (D204–D214)
a za jeden deň celá fáza 1 v štyroch PR: model a 1:1 vlákna s obálkou
v hlavičke (#376), oznam publiku s náhľadom príjemcov (#377), ranný súhrn,
retencia a `/privacy` (#378), živé spojenie cez SSE (#379). Názov **Kuriér**
je Jánov („volajme ho courier, po slovensky Kuriér“).

**Rozhodnutia, ktoré stáli za zápis:** hromadne píšu len role, 1:1
ktokoľvek (D204); odpoveď na oznam ide **súkromne autorovi** do vlákna
„Re: …“, nie 120 ľuďom (D205); autor vidí len **počet** prečítaní, mená
sú vecou Potvrdení (D206); e-mail **nie pri každej správe**, ale raz ráno
ako zoznam predmetov (D207 — Ján to zmenil po rozbore záťaže); zvonček
správy **nenesie**, Kuriér má **obálku** (D214 — „oddeliť notifikácie zo
systému a messengera“). Pri záťaži 100 × 5 správ denne (~130 000 ročne)
netreba novú technológiu: dve kolekcie, index na účastníka, `unreadFor`
ako uložený index pre počet na obálke (zapísaná výnimka z D27), nad 500
príjemcov vlastná kolekcia (D212 — zatiaľ sa väčší oznam odmietne).

**Živé spojenie (D210, D211):** `EventSource` na `/api/courier/stream`,
55 s a znova; jedna slučka `poll()` vracia rozdiely, **change stream
Atlasu ju len budí** — bez repliky ostane časovač 2 s a obrazovky o tom
nevedia. Tak nemôže vzniknúť stav, že obe cesty vracajú niečo iné.
Spojenie sa drží len v otvorenom Kuriérovi (Jánova voľba).

**Čo nevyšlo a stálo čas:** Vercel dvakrát za deň zhodil nasadenie
s `git_info_fail` za 4 s (nestiahol údaje o commite, build ani nezačal) —
raz pomohol prázdny commit, raz `vercel redeploy`; pri #378 produkcia
prešla, ale stav na GitHub nedorazil a čakanie na status vypršalo. Overovať
treba vo Verceli, nie len v statusoch. **Lokálne sa Kuriér skúšať nedá:**
dev beží nad produkčnou DB, prihlásenie ide e-mailom do Jánovej schránky
a každá skúšobná správa by bola zápis do produkcie — preto som na intranete
klikal len náhľady a neodosielal; Ján si prvé správy poslal sám a kolegovia
(Cyril, Agáta) už odpovedali.

**Čo by som nabudúce urobil inak:** HR poznámku „Všetkým“ som najprv
prevzal z prideľovania a znela nezmyselne („…znenie viselo v prehľade“) —
text prevzatý z inej obrazovky treba čítať v novom kontexte.

**Zostáva (fáza 2, `docs/TODO.md`):** skupinové vlákna s odpoveďou všetkým,
stlmenie, úprava správy do 15 min, hľadanie v správach, koncepty 1:1;
rola ako publikum; `courier_participants` nad 500; export vlákien pre DPO
jedným krokom; push (PWA). Prvý ranný súhrn pôjde 13. 10. o 7:30.

---

## 2026-10-12 — detail dokumentu v knižnici (KNIZ-detail-dokumentu)

**Čo sa zmenilo:** `/library/[id]` podľa návrhu (Q1–Q9 A). Dáta a serverové
akcie ostali, prestavaná je vykresľovacia časť: `.doc-grid` s inšpektorom
(Stav, Potvrdenia, Dokument, Text), karta postupu Teraz → Pred zverejnením →
päta → História, sekcia Znenia, Ďalšie akcie len pre celý dokument. Časový
rad skladá čisté `lib/documentTimeline.ts` (kolá, rozhodnutia, stiahnutie
s dôvodom z poznámky kola) s testom. Nová akcia `setDraftResponsibleAction`
(zmena zodpovednej osoby počas kola — `saveDraftResponsible` to už vedel).
Tlačidlá kroku sú v päte cez `form="flow-step"`, aby formuláre panelov
v kontrolnom zozname neboli vnorené.

**Rozpor so zadaním:** zadanie písalo „správca len ako náhradník"; platí
D155 (správca smie vždy) a návrh aj kód sa riadia ním — chyba bola
v zadaní, nie v návrhu.

**Odchýlky od návrhu:** panely v karte sú `?open=draftBasis` a
`?open=draftResponsible` (nie `?open=basis#flow`) — `basis` už otvára panel
pri platnom znení a oba by sa otvorili naraz. Ponuka ••• platného znenia je
`<details>` ako pri starších, nie `?menu=`. Schvaľovatelia v kroku 1 ostali
`PeopleSearch`. Oprava textu je pod znením zbalená do riadku s odkazom
(rozdiel a formulár až po „Opraviť text"). Mená sa neskloňujú („Čaká sa na
schválenie: Agáta Galková"). „Nové znenie začaté" v histórii nie je — nemá
dátum. Poznámka o kanáli FAQ je v Stave. Pri `.doc-meta` hrozila kolízia
so zoznamom knižnice, trieda je `.doc-headline`.

---

## 2026-10-09 – 2026-10-12 — kontrola súladu, manuály ISSF na schválenie, FAQ z histórie

**Čo sa zmenilo:** ťažba FAQ z histórie helpdesku (ADR-030, #328–#335)
dobehla 9. 10. za 36 mesiacov — 3 413 vlákien, 20 tém, 63 návrhov vo fronte
kurátora (#342: porovnanie s pôvodným návrhom po slovách, uloženie úpravy).
Knižnica vyrobí PDF z `.md` so šablónou organizácie (ADR-031, #339) a od
11. 10. pri **každej** zmene textu konceptu (#365); sídlo organizácie je po
častiach (D190, #341). Hlavná práca bola **kontrola súladu** (ADR-032,
#343–#363, #367): dokument proti normám aj návrhy FAQ proti dokumentom, beh
na pozadí, ktorý sa sám reťazí (`lib/backgroundKick.ts`, cron je len
poistka), rola `compliance`, model z nastavení AI (Opus 5.5), spotreba
a cena pri behu, rozhodnutie „Ponechať / Prijať a upraviť" so zápisom do
konceptu (D199), pamäť ponechaných rozhodnutí, náhľad citovaného článku
so zvýraznenými odsekmi, pevné väzby a požiadavka na kontrolu pri novom
znení (D200). FAQ patrí ku kanálu a v knižnici je skryté (D201, #364).
Rozhranie: pilulka kroku v stĺpci Stav (#368), „Povinné" pri poliach
(#369), prilepená cesta (#370), Knižnica bez bloku „Čaká na schválenie"
(#371). Schvaľovanie: vždy len jedno bežiace kolo na dokument (#372).

**Ako to šlo:** dva behy nad 10 manuálmi ISSF proti 7 normám — Sonnet 5
62 nálezov za 6,81 USD, Opus 5.5 42 nálezov za 4,59 USD; všetkých 104 Ján
rozhodol. Kontrola 54 návrhov FAQ trvala 27 min za 7,71 USD (11 súhlasí,
29 sa odlišuje, 14 nepokrytých). Tri nálezy Ján vedome ponechal, lebo
manuál opisuje prax ISSF a rozporný je RaPP — podnet pre legislatívu je
v `docs/TODO.md`.

**Čo nevyšlo:** úprava textu konceptu neprepisovala PDF — 11. 10. išiel
„Elektronický transfer hráča" na schválenie so starým PDF. Opravené #365
a všetkých 10 PDF manuálov pregenerovaných. Pritom zostali otvorené staré
kolá ISSF-04 a ISSF-05 vedľa nových (dvakrát v „čaká na schválenie"):
kolo je naviazané na odtlačok konceptu, po zmene sa len prestalo brať do
úvahy, v databáze ostalo otvorené. Obe ručne zrušené, #372 to robí samo
a druhé kolo vedľa bežiaceho nepustí. Prvý pokus o náhľad článku viedol
na čitateľskú stránku, ktorá pri znení s PDF ukazuje PDF (ADR-011), nie
text — preto náhľad priamo pri náleze.

**Nabudúce:** pri každom zápise do konceptu myslieť na všetko, čo je
odvodené z jeho odtlačku (PDF, kolá, požiadavky na kontrolu) — tri chyby
týchto dní boli tá istá trieda.

---

## 2026-10-11 — fronta kurátora návrhov FAQ (KANALY-navrhy-faq-kuracia)

**Čo sa zmenilo:** `/channels/[key]/proposals` podľa návrhu (Q1–Q7 A),
rozloženie zdieľa triedy `.cf-*` s detailom kontroly súladu. Fronta načíta
všetky návrhy kanála naraz (`channelProposals`) a témy, počty, filter
a ďalší nerozhodnutý počíta čisté `lib/proposalView.ts` s testom. Model:
`rejectReason` (povinný, do auditu), zdroje z formulára cez
`resolveSources` (názov z knižnice), varianty z políčok + nové riadky,
filter `nosource` → `all`. Akcie po rozhodnutí presmerujú na `next`
(`téma:id`), uloženie a prevzatie kontroly nechajú otvorený ten istý návrh.

**Odchýlky od návrhu:** podmenu kanála (Návrhy FAQ · FAQ · …) ostáva pod
hlavičkou — rám ho nekreslí, pravidlo repozitára ho chce na všetkých
stránkach kanála. Úvodný odsek o kontrole osobných údajov pred schválením
ostal ako nápoveda pod „Úprava" (rám ho vynechal). Popis „vlákien" aj
v riadku otvoreného návrhu (bolo „otázok v histórii").

---

## 2026-10-11 — detail kontroly súladu (KNIZ-kontrola-suladu-detail)

**Čo sa zmenilo:** `/library/compliance/[runId]` podľa návrhu (Q1–Q5 A).
Stav obrazovky je v adrese (`doc`, `view`, `f`, `change`, `docs`); čo sa
počíta z behu (stav nálezu, postup, ďalší nerozhodnutý), je v čistom
`lib/complianceView.ts` s testom. Model: `ComplianceRun.name`, `applied`
má novú hodnotu `pending` (prijaté bez roly správcu obsahu) — `manual` už
znamená len „úryvok sa nenašiel"; posledný krok dostane pokyn napísať
zhrnutie za celý dokument a výsledok berie len jeho zhrnutie.

**Nájdené cestou:** `.lc` z ORG-konektory (#336) sa zrazila s kartou kurzu
(`CourseCard`) — karty vo Vzdelávaní sa kreslili v mriežke 150 px.
Opravené zvlášť v #347 (`.labeled-row`), ostatné nové triedy preverené.

**Odchýlky od návrhu:** nerozhodnutý nález s navrhnutým znením má predvolene
„Prijať a upraviť" (tak je v ráme, `.md` to nehovorí). Citát normy je
existujúci `.quote` (sivá doska), nie čiara vľavo. Staré rozhodnutia bez
práv nesú `manual` a ukážu sa ako „treba vložiť ručne"; správca obsahu ich
môže zapísať cez backend (`applyAcceptedFinding` pripúšťa `manual`), tlačidlo
pri nich nie je.

---

## 2026-10-09 — konektory podľa štandardu MCP (ORG-konektory, D178)

**Čo sa zmenilo:** Ján chcel univerzálne pridávanie konektorov, preto sa
zadanie prepísalo podľa štandardu MCP a ADR-029 dostal § 6 (D178: profil je
predvyplnenie, nástroj na hľadanie vyberá správca). Nové `lib/mcp/generic.ts`
(vstupy z `inputSchema`, čítanie výsledku bez profilu, možnosti polí, ikona),
`lib/mcp/operations.ts` (jedno miesto pre profil vs. všeobecné hľadanie
a stiahnutie — živý zdroj, import aj Vyskúšať) a `lib/connectorReduction.ts`
(hotové vzory, návrhy). Pripojenie ukladá `serverInfo`, `instructions`, celé
`tools/list`, `resources` a hodnoty polí z nástroja s možnosťami — len pre
vstupy nástroja na hľadanie, nič iné z odpovede. Detail má vlastnú cestu
`[section]/[id]/page.tsx`, ktorá zapína obsah zdieľanej stránky ako `usage`.

**Nájdené cestou:** regulárny výraz preambuly Sportnetu končil `\Z`, čo
JavaScript nepozná (doslovné „Z") — pri texte bez nadpisu projektu by sa
preambula s profilom osoby nezahodila. Opravené, s testom.

**Odchýlky od návrhu:** detail nie je samostatný `connectors/[id]/page.tsx`,
ale `[section]/[id]/page.tsx` so zdieľaným obsahom (vzor `usage`). Ikona len
PNG/JPEG/WebP z hostiteľa servera, nie SVG (rozhodnutie Q11). Povolenia
pre asistenta sú vypnutý `<select>`, nie len nakreslený ovládač.

---

## 2026-10-08 — prehľad kanálov (KANALY-prehlad)

**Čo sa zmenilo:** `/channels` podľa návrhu — `a.form-row.channel-row` na
rozcestník kanála (bez UUID), štítky v jednom DOM a CSS ich na telefóne
presunie pod podnadpis; `mailboxStalled()` v `lib/channels.ts` (chyba alebo
beh starší než max(3 × interval, 30 min); bez prvého behu nie je porucha)
s testom; nový kanál len pri `?new=1` ako `.task-card` s `.choice-row`
namiesto `Select`, chyba sa vracia do otvorenej úlohy. Nový test vykreslenia
`tests/channelsPage.test.ts`.

**Odchýlky od návrhu:** vstavané rozhrania majú v podnadpise okrem typu aj
krátky opis (bol v dnešnom texte, inak by sa stratil). Ikony typu sú
existujúce `ask` (widget) a `library` (portál). Nadpisy skupín sú
`h2.form-group-head` v `section`, nie `fieldset`/`legend` — nie sú to
formuláre.

---

## 2026-10-08 popoludnie a večer — odpovede, tickety, kanály a widget

**Opýtať sa.** Predvolene sa hľadá len v knižnici (PR #313), konektor sa
zapína pilulkou alebo nastavením. Potom dve veci, ktoré ukázala prvá otázka
naostro: model vkladal do slovenskej odpovede anglické vety z dokumentácie
Sportnetu (pokyn v prompte pre každý zdroj, nielen živý), a hlavička
„Odpoveď z dokumentov SFZ" klamala, keď sa hľadalo len v Sportnete. Mená
zdrojov v hlavičke sa spájajú vlastnou funkciou, nie `Intl.ListFormat` —
ten vkladá nedeliteľné medzery podľa verzie ICU a server s prehliadačom by
vykreslili iný text; chytil to test, nie oko.

**Tickety.** Zavretie vráti na zoznam; hromadné akcie cez obyčajný formulár
s atribútom `form` na riadkoch, aby fungovali aj bez skriptu. Test
`clientLabels` správne odmietol funkciu ako prop klientskeho komponentu —
počet vybraných ide šablónou `{n}`. Overené naostro: dva tickety zavreté
a znova otvorené. Pri tom vyšlo, že **56 zo 61 otvorených ticketov sú
návraty od `mailer-daemon`** — schránka ich odteraz nezakladá (prepínač
pri e-maile, predvolene zapnutý); tie, čo už vznikli, zavrie Ján hromadne.

**Kanály.** Náhľad „Čo asistent kanála vidí" používa tú istú podmienku ako
hľadanie — na ISSF Helpdesku ukázal 9 dokumentov a 5 vynechaných (štyri
interné, importovaný P52 ako koncept). Úroveň obsahu je vlastnosť typu
kanála (Ján): widget verejný vždy, portál voliteľne, predvolene verejný.
Kód na vloženie dostal popis v HTML komentári, kontakt pri výpadku
(`onerror` náhradného bloku + kontakt v samotnom widgete) a nakoniec vzor
obsahu tokenu, aby ho naplnil aj slabší programátor; povinné údaje stráži
test proti `verifyWidgetToken`.

**Čo stálo čas:** dvakrát `main` pokročil medzi vetvou a pushom (#312
v i18n, #321 v `globals.css`) — rebase a build znova pred pushom, ako hovorí
pamäť z rána. Kotva `#embed` nescrolluje, lebo stránka má vlastný
posuvný kontajner; overovalo sa skriptom.

Pozorovanie druhej session platí ďalej: priamy push do `main` hneď po
zlúčení PR spôsobí, že Vercel nasadí až neskorší commit — kontrola nasadenia
preto sleduje najnovší commit `main`, nie commit zlúčenia.

---

## 2026-10-08 — zvyšné odchýlky (ZAKLAD-zvysne-odchylky)

**Čo sa zmenilo:** značky na zlúčenie ako `.select-row` (`.tag-row`
obaľuje riadok a odkaz „Premenovať", aby klik naň riadok nezaškrtol),
správna odpoveď `.ans-mark` pred poľom, `/hr/assign` `.empty` s odkazmi,
`/admin` štítok „Bez domény" (kotva `#domains` v detaile). Súpis
DESIGN_ODCHYLKY je tým vybavený celý.

**Odchýlky od návrhu:** adresy premenovania ostali `?rename=` a
`?renameKey=` (návrh písal `?edit=`/`?editKey=`; kľúče v adrese sú zmluva).
Riadok odpovede nie je `.form-row` — pravidlo `.form-row > input` by
zrušilo vzhľad textového poľa, ktoré je jeho priamym dieťaťom.

**Nájdené cestou:** prepínač typu otázky z #321 na 390 px pretekal o 65 px
(štyri voľby bez zalomenia). Opravené pre všetky `.view-switch--fit` na
telefóne — voľby sa zalomia do dvoch riadkov. Snímky #321 sa nerobili;
**nabudúce aj pri „mechanických" zmenách aspoň jedna snímka 390.**

---

## 2026-10-08 — mechanické odchýlky (DESIGN_ODCHYLKY, overenie)

**Ako:** súpis z 6. 10. sa prešiel nález po náleze proti kódu (dve
kontroly naraz, každá s dôkazom súbor:riadok, otvorené body ešte raz
overené ručne). Z ~78 nálezov ostalo 13 otvorených; desať mechanických je
v tomto PR, tri čakajú na návrh.

**Rozhodnutie cestou:** typ otázky v editore testu je `.view-switch`, hoci
je vo formulári — sú to odkazy, ktoré menia tvar formulára (iný pohľad na
ten istý editor), nie hodnota, ktorá sa odosiela. Zapísané v PR.

---

## 2026-10-08 — akcie detailu dokumentu (KNIZNICA-akcie-dokumentu)

**Čo sa zmenilo:** `.detail-chips` + `.detail-actions` → `.page-head`
s `.page-tools` (Stiahnuť ▾ ako `<details>` so vzorom `.mc-menu`, Upraviť,
hlavná akcia posledná). `<details class="detail-tools">` → `section.more#more`;
archivácia cez `?archive=1#more`, chyba akcie sa vracia do otvoreného
potvrdenia. Pás archivácie je `.lnote`. Oprava textu (`#fix`) ostala
rozbaľovacia, len v karte Ďalšie akcie. `LegalBasisForm` dostal `quiet`.
Dve nové ikony (`edit`, `download`) pre telefón.

**Rozhodnutie:** návrh pri archivovanom predpise „Nové znenie" skrýval
(Q3). ADR-025 hovorí, že nové znenie archivovaného predpisu sa zverejniť
dá a predpis tým znova platí — Ján rozhodol podľa ADR, tlačidlo ostáva.

**Navyše oproti návrhu:** karta úlohy „Určiť právny základ" na detaile
správcu má tiché „Uložiť" — inak by vedľa „Nové znenie" boli dve plné.

**Naostro (po #319):** na šírke 640–1023 px sú nástroje pod nadpisom
a „Stiahnuť" je prvý zľava — ponuka ukotvená vpravo vyšla mimo obrazovky.
Harness to nevidel, lebo snímky boli len 1440 a 390. Oprava #320 (ukotvenie
zľava), overené na 1440, 800 a 390. **Nabudúce:** ponuky a plachty skúšať
aj na šírke tabletu, nielen v dvoch rámoch návrhu.

---

## 2026-10-08 — posudok (EVAL-posudok)

**Čo sa zmenilo:**
- `Rating.tsx` bez inline štýlov: áno/nie ako `.seg` (dve natívne rádiá),
  prop `as="card" | "section"`, doplnenie v `<details>`, hláška
  `.lnote--bad` pri poli, ktorého uloženie zlyhalo. Po zlyhaní sa to isté
  smie poslať znova — predtým by ho odtlačok posledného odoslania zahodil.
- `/evaluation`: `article.card.eval-item` s posudkom ako sekciou, citát
  `.quote`, zdroje pri príprave páru `.sec-rows`.
- Desktopové pravidlá `.sec-rows` (riadky od stĺpca polí) sú teraz len
  v `.set-sec` — v karte `.prep` by inak riadky začínali na okraji.

**Rozhodnutie:** návrh dal áno/nie do segmentu, hoci
ZAKLAD-vyber-a-prepinace hovorí „segmented sa do formulára nedáva". Ján
schválil úzku výnimku (posudok sú dve kliknutia opakované desiatky ráz,
farba po voľbe ho odlíši od `.view-switch`); zapísané v ZAKLAD.

**Odchýlka od návrhu:** triedy `eval-*` namiesto `ev-*` — `.ev-head`
a `.ev-date` už patria výkazu potvrdení. Citát nesie existujúci
`evaluation.reader` (text zmenený na „Čitateľ napísal"), nie nový kľúč.

---

## 2026-10-08 — helpdesk na `/privacy` a lehota ticketov (D178, PR #315)

**Podnet:** pri „Zorientuj sa" Ján upozornil, že NEXT.md o helpdesku klame
(„naostro neoverený", čaká na Entra), hoci schránka SFZ beží od 7. 10. —
opravené v NEXT, ADR-028 dostal hlavičku „Doplnené" (D169, D170, ADR-029).
Z otvorených bodov si vybral text účelu „helpdesk" na `/privacy`.

**Čo sa ukázalo:** text sa nedal napísať poctivo. D165 sľúbil lehotu
ticketu podľa ADR-022, ale mazacia dávka tickety ani osoby z widgetu
nepoznala — nemazali sa nikdy. Pred textom teda prišli štyri rozhodnutia
(D178, všetky podľa odporúčania): zavretý ticket 24 mesiacov po zavretí
(`ticketMonths` v lehotách organizácie), osoba `external` po 24 mesiacoch
bez aktivity, ak nemá otvorený ticket ani potvrdenie, oprávnený záujem,
časť na `/privacy` len pri organizácii s kanálom (vzor Vzdelávania).

**Ako:** `purgeTickets` a `purgeExternalPersons` v `runRetention`, tickety
pred osobami, aby osoba so zavretým ticketom po lehote mohla odísť v tom
istom behu. Testy nad tou istou náhradou Monga ako mazanie otázok —
vyhodnocuje filtre, takže overujú, **čo** sa zmaže, nie že sa zavolal
`deleteMany`. Pridanie poľa do `DeletionCounts` zhodilo dva testy, ktoré
porovnávajú celý objekt; to je ich účel.

**Overenie naostro:** `/privacy` na intranete ukazuje časť o helpdesku
s lehotou 24 mesiacov a verziou 8. 10. 2026; Organizácia → GDPR má pole
„Mesiace pre tickety helpdesku" (24, 1–120). Mazanie sa naostro nespustí,
kým je `RETENTION_MODE=report` — dávka tickety a osoby len spočíta.

---

## 2026-10-08 — karta osoby (OSOBY-karta-osoby)

**Čo sa zmenilo:**
- `/people/[id]` prešla na `.set-form` so šiestimi `.set-sec` a `.set-savebar`.
  Mená polí a `savePersonAction` ostali, takže server sa nemenil.
- `ValueSelect` dostal `variant="rows"`: `fieldset.sec-rows` bez vlastnej
  karty. Trasy a roly majú rovnaký tvar napísaný priamo v stránke.
- `<details>` „Prístup a členstvo" → `section.more#more`. Potvrdenie
  vyradenia je až pri `?exclude=1`; chyba pri vyradení vracia späť na
  `?exclude=1#more`, aby človek nestratil rozpísané.
- Zmazané nepoužité triedy `.ex*` a `.evidence-head`.

**Čo stálo čas:** riadky `.sec-rows` siahajú cez odsadenie sekcie
(`margin: 0 -22px`). Od 1024 px by tak vliezli do ľavého stĺpca s nadpisom,
preto tam majú zápor len vpravo. A `legend` s `sec-rows-head` aj `sr-only`
naraz pretiekla o 265 px — pri rolách ostala len `sr-only`.

---

## 2026-10-08 — „Hľadať alebo pridať" (ZAKLAD-vyber-skupin-a-znaciek Q6)

**Čo sa zmenilo:**
- **Komponent:** `ValueSearch` (od 12 možností) a riadok `.form-row--new`
  nahradil klientsky ostrov `ValueCombo`. Je to pole `${name}New` navrchu
  karty pri každom počte.
- **Pridané hodnoty:** ostrov ich vkladá cez portál do `.sel-added` ako
  zaškrtnuté checkboxy `${name}New`, nie `${name}`. Server ich teda berie
  ako nové a pri značkách z nich urobí kľúč a skontroluje podobnosť.
- **Overenie interakcie** v Chromiu na stránke zbalenej cez esbuild
  (filtrovanie, Enter pri presnej zhode, „+ Pridať", Enter neodošle
  formulár). Jsdom v projekte nie je.

**Rozhodnutie podľa `.md`, nie rámu:** „+ Pridať" sa ponúkne, keď sa text
**presne** nezhoduje so žiadnou hodnotou (aj pri „ko", kde sú čiastočné
zhody). Rám to pri „ko" nekreslí, popis v `.md` hovorí o presnej zhode.
---

## 2026-10-08 — výber skupín a značiek (ZAKLAD-vyber-skupin-a-znaciek, P8)

**Čo sa zmenilo:**
- **Komponenty:** `TagSelect` zmizol, nahradil ho serverový `ValueSelect`
  (natívne checkboxy, pole `${name}New`). Hľadanie rieši klientsky ostrov
  `ValueSearch`, ktorý sa bez JS nevykreslí.
- **Čisté funkcie** sú v `lib/valueSelect.ts` (`readValues`,
  `similarValue`, `splitSimilar`).
- **Značky** spracuje `lib/tagValues.ts` (`tagsFromForm`): z novej hodnoty
  urobí kľúč cez `slugifyKey` a položku založí v číselníku cez
  `addCodelistItem`.
- **`tagOptions`** vracia `{ value, label, count }` jednou agregáciou.

**Odchýlka:** voľby pri podobnom názve sú odkazy, ktoré formulár pripravia
(`pick=like` zaškrtne existujúcu, `pick=new` vyplní novú so skrytým
`…Force`). Uloží ich hlavné tlačidlo, nie samostatné malé formuláre.
Samostatný zápis jednej skupiny alebo značky by potreboval novú zapisovaciu
cestu popri `savePerson` / `saveMetadata`, vrátane kópie značiek v chunkoch.

Pri novom dokumente a FAQ sa podobná značka len vynechá a hlásenie to
povie — formulár s nahratým súborom sa vrátiť nedá.

**Popri tom:** `TagSelect` posielal značky ako jedno pole „a, b"
a `checkValue` ho pre čiarku odmietal. `readValues` rozdelí aj tento starý
tvar.

---

## 2026-10-08 — MCP konektory, fáza 2: import s pôvodom

**Ráno:** PR #307 zlúčený, nasadený, pripojené naostro — a hneď dva nálezy
z prvej otázky: citácia zo živého zdroja mala „Otvoriť v knižnici" (404)
a odpoveď prepustila názvy tried z kódu (`ObnovaHeslaPage`). Prvé opravené
v `main`, druhé vzorom v redukcii konektora (`\b[A-Z][a-z]+(?:[A-Z][a-z0-9]+)+\b`).
Druhá otázka už bola čistá. Poučenie: redukcia sa ladí na živých otázkach,
nie na jednom článku.

**Fáza 2 (PR #311):** import je **použitie**, nie samostatný adaptér —
`uploadDocument()` dostane Markdown a PDF, ďalej je to bežný dokument.
Otázka Jána: *sú PDF pre MCP zdroje nutné?* Odpoveď: áno, ale automaticky —
ADR-011 drží schvaľovanie aj potvrdenie na PDF a výnimka pre jeden zdroj by
bola druhá vetva cez celú cestu. `markdownPdf.ts` sádže z Markdownu
deterministicky (pevný čas v metadátach), takže odtlačok znenia sedí.

**Čo nevyšlo:** import sa lokálne overiť nedal — token konektora je po
produkčnom „Pripojiť znova" pod produkčným kľúčom a lokálna relácia
medzitým vypršala. Overenie ide na produkciu.

---

## 2026-10-07 — MCP konektory: prvý skutočný server prekonal júnový návrh (ADR-029)

**Zadanie znelo** „pridať ďalší zdroj, `mcp.sportnet.online`" a jediný zápis
v repe (`INGESTION_zdroje_reconciliation.md` kap. 2.2) hovoril: ďalší adaptér
do knižnice. Prvý návrh šiel podľa toho. Ján ho zastavil: *konektory by
nemali ísť cez CMS — môžu doň zapisovať, ale majú byť použiteľné aj inak.*
Po analýze bez ohľadu na dokumentáciu vyšlo, že konektor má tri vrstvy
(pripojenie, profil servera, použitia) a dokumentácia poznala iba jedno
použitie. **ADR-029:** konektor je entita organizácie s použitiami A (živý
zdroj), B (import), C (nástroje asistenta). Fáza 1 = A.

**Čo server naozaj je:** vývojárska dokumentácia z analýzy zdrojového kódu
ISSF a služieb Sportnetu — tabuľky, cesty k Java súborom, okrajové prípady
(„token na obnovu hesla nikdy nevyprší"). Pred každú odpoveď vkladá blok
„SESSION CONTEXT" s profilom prihlásenej osoby a **pokynmi pre model**
(„oslovuj krstným menom"). Živý príklad textu s inštrukciami vnútri
výsledku nástroja — profil ho zahadzuje ešte pred modelom (D173) a systémový
prompt hovorí, že cudzie zdroje sú dáta, nie pokyny.

**Rozhodnutia Jána:** osobný účet na pilot (Sportnet ponúka len
`authorization_code`; servisná aplikácia sa vyžiada), rozsahy per kanál
s filtrom na serveri (D175), redukcia ako zúženie pre interných, nie brána
pre verejnosť — čo ide von, ide cez import a kurátora (D176).

**Čo nevyšlo a čo stálo čas:**
- `localhost` je tenant LTK, kde Jánova osoba nie je — Organizácia vracala
  404 a vyzeralo to ako chyba kódu. SFZ má `sfz.localhost`.
- Lokálny `.env.local` nemal `OAUTH_SECRET_ENCRYPTION_KEY`; vygenerovaný
  lokálny kľúč → tokeny v databáze sú pod iným kľúčom než produkcia, po
  nasadení treba raz „Pripojiť znova". Rovnako je lokálne nečitateľný kľúč
  AI organizácie, takže generovanie odpovede sa lokálne overiť nedalo —
  overilo sa hľadanie (skript nad `liveSearch`) a obrazovky.
- Bežiaci dev server bez nového env zahodil akciu „Pripojiť" bez chyby —
  reštart ukázal skutočnú príčinu.
- Po výmene kódu sa zoznam nástrojov čítal zo starého záznamu bez tokenov;
  opravené čítaním z databázy nanovo. „Pripojiť znova" pri platnom tokene
  už nie je chyba, len obnoví nástroje.

**Overené živo:** registrácia klienta, prihlásenie, výmena kódu, 7 nástrojov,
hľadanie v `issf` a `crm` za ~2 s, preambula preč, `T_*`/`*.java`/`RULE-*`
nahradené, stopa v `connector_calls`. PR #307.

---

## 2026-10-07 — lišta uloženia (ZAKLAD-lista-ulozenia, P9)

**Čo sa zmenilo:** nové spájajúce akcie
- `saveSignInPageAction` (organizácia),
- `saveTenantPageAction` (admin),
- `saveGdprPageAction` (DPO),
- `saveTrackSettingsAction` (trasy).

Staré jednotlivé akcie zmizli (prihlásenie, automatické zakladanie,
kontakt GDPR, lehoty, doplnok, premenovanie a termín trasy).

**Atomicita (Q6):**
- `plannedOAuth()` v `lib/tenantAdmin.ts` skontroluje oboch poskytovateľov
  pred prvým zápisom a preskočí toho, kto nie je založený a prišiel prázdny;
- GDPR je jeden `saveTenant`;
- pri trase sa termín overí pred premenovaním.

Plná transakcia to nie je — `saveTenant` a `saveOAuth` sú dva zápisy.
Kontrola vopred však pokrýva chyby, ktoré človek vie spôsobiť.

**Odchýlka:** „vyplnené polia ostanú" pri chybe (Q6) sa bez JavaScriptu
nedá; po chybe sa formulár načíta z uložených hodnôt. Tajomstvá sa do
adresy dávať nebudú.

**Popri tom:** `admin.signIn.state` má kľúče `nastavene`…, ale
`providerStatus()` vracia `set`/`unset` — štítok v admine ukazoval anglický
kľúč. Opravené mapovaním v stránke.

---

## 2026-10-07 — úprava kurzu podľa MANAGE-COURSE-akcie

**Čo sa zmenilo:**

- **Karta stavu (`StatusCard`):**
  - je len na koreni kurzu; na podstránkach je v `.ch-facts` štítok
    `.mc-stchip`, ktorý vedie na koreň;
  - stavové tlačidlá ostali v päte karty (Q5), nepresunuli sa do
    `.page-head`.
- **Detail časti:**
  - „Pridať blok ▾" je `<details>` v `.page-head` časti;
  - `?add=` a `?editBlock=` otvoria formulár nad blokmi a menu skryjú;
  - zdroj videa je `.choice-row` s `.choice-field--block` (`:has`);
    `?src=external` už iba predvolí externý zdroj.
- **Testy časti:** sú jeden formulár s `formaction`. Nová akcia
  `savePartTestsAction` nahradila `partTestRequiredAction`. Pomocník
  `withRequired()` zapíše prepínače aj pri odobratí alebo priradení testu.
- **Potvrdenie (`ConfirmSheet`):** vykreslí ho server podľa
  `?archive=1` / `?removePart=1`; trieda `.confirm` (pod 640 px plachta,
  inak okno v strede). Pribudlo plné červené tlačidlo `.button--destructive`.
- **Náhľad ako študent:** `previewVersion()` v `lib/courseView.ts`.
  `/learning/[kurz]?preview=N` a časti s tým istým parametrom fungujú len
  pre `learning-admin`. Bez zápisu a postupu (`NO_FACTS`), bez záznamu
  pozerania (`recording={false}`), nič sa nezamyká (`sequential: false`),
  testy a dok časti sa nekreslia.

**Pri čítaní kódu som našiel chybu z R3:** `${self}&editBlock=` viedol na 404.
Šla samostatne ako hotfix (#296), tu ju prekryla nová podoba riadku.

**Snímky z harnessu:** tmavá téma sa prepína po načítaní a `.button` má
prechod farby. Bez pauzy (500 ms) boli tlačidlá na snímke biele s bielym
textom — chyba snímky, nie stránky.

---

## 2026-10-07 — Vzdelávanie na vlastných adresách (R3)

**Čo sa zmenilo:** `lib/learningPaths.ts` drží všetky adresy častí
(`managePath`, `coursePath`, `partPath`, `testsPath`, `questionPath`,
`importPath`) aj vyhradené kľúče. Podstránky sú tenké ako pri R4/R5 —
zavolajú pôvodnú stránku s vloženým `tab`/`part`/`q`/`new`/`import`.
Akcie presmerujú na cesty (`back(tab, query…)`, `go(path, query…)`).
`legacyQueryRoute()` prekladá staré tvary; `?new=1`, `?add=`, `?assign=1`,
`?filter=`, `?revoke=` ostali parametrami — miesto sa nimi nemení.

**Rozhodnutie mimo návrhu:** neznáma časť kurzu a neznámy kľúč otázky na
vlastnej adrese sú 404 (predtým sa ticho ukázal zoznam). Otázka z CSV
s ID `new`/`import` dostane kľúč `q_new`/`q_import` — stále rovnaký, takže
opakovaný import ju aktualizuje, nezdvojí. Vyhradené slová idú aj do
`usedKeys` formulára, takže kolíziu ukáže už pri písaní.

**Čo overiť naživo:** starý odkaz z e-mailu (napr. `?tab=people&assign=1`)
skončí na novej adrese; v produkčných dátach nie je kurz s kľúčom `topics`
/`tags` ani test `questions`/`results` (inak by ho zatienila časť správy).

---

## 2026-10-06 — tlačidlá ukazujú, že akcia beží (PR #269–#271)

**Podnet:** Ján pridával ľudí na trasu cez výber oddelenia a po „Pridať na
trasu" sa dlho nedialo nič. Akcia nebola pomalá v databáze (jeden
`updateMany`), ale v e-mailoch: rozposiela ich po päť naraz a pri väčšom
oddelení to trvá desiatky sekúnd. Tlačidlo bolo obyčajné `<button>`.

**Čo sa zmenilo:** najprv personalistika a pozvánky (#269, `pendingLabel`
„Pridávam…" / „Posielam e-maily…"), na Jánovo „nech majú jednotné
správanie" všetky odosielacie tlačidlá serverových akcií (#270, 73 tlačidiel
v 24 súboroch) a nakoniec tých päť, ktoré stoja mimo svojho formulára cez
`form="…"` (#271). `SubmitButton` teraz zablokuje **všetky** tlačidlá
formulára, ale krúžok ukáže len na tom, na ktoré sa kliklo — inak by pri
„Schváliť" / „Vrátiť" točili obe.

**Čo nevyšlo hneď:**
- Hromadná zámena regulárnym výrazom preskočila tri tlačidlá: skryté
  `<button … />` pre Enter sa zhltlo až po nasledujúce `</button>`. Nič sa
  nepokazilo (zhltnutý kus sa preskočil celý), len chýbali; dorobené ručne.
- `aria-pressed` na `SubmitButton` prešlo cez `tsc` bez chyby a ticho sa
  zahodilo — TypeScript atribúty s pomlčkou na komponente nekontroluje.
  Pribudol `ariaPressed`. Pri ďalšej podobnej zámene grepnúť `aria-|data-`.
- Reset stavu v `useEffect` zhodil eslint (`set-state-in-effect`); stav
  odvodený z predchádzajúceho sa upravuje počas vykresľovania.
- `useFormStatus()` vidí len formulár, v ktorom komponent v Reacte naozaj
  je — tlačidlo s `form="…"` nikdy. Riešenie `FormPendingSignal` v cieľovom
  formulári a mapa v `lib/formPending.ts` čítaná cez `useSyncExternalStore`.

**Overenie naostro:** Uložiť názov trasy (krúžok, „Názov je uložený."),
„Skontrolovať dopad" pri prideľovaní (krúžok len na ňom, „Prideliť" len
zablokované; neplatný formulár nenechá visieť stav), „Odstrániť kľúč" pri
AI s požiadavkou zablokovanou v prehliadači — kľúč ostal. Simulované
ťahanie v strome oddelení nebolo spoľahlivé, ostatné štyri tlačidlá mimo
formulára sú overené len testami.

---

## 2026-10-06 — odpovede v teste ako riadky (R7)

**Čo sa zmenilo:** v pokuse o test sú textové odpovede `.form-row` v
`.at-rows` (orámovaná skupina v karte otázky, nie karta v karte):
`single` a `true_false` → `.choice-row`, `multiple` → `.select-row`.
Odpovede s obrázkom ostali `.opt` dlaždice. `.tf2` zmizlo. Meno `a`
a hodnoty bez zmeny.

---

## 2026-10-06 — číselníky cez výber zo zoznamu (R6)

**Čo sa zmenilo:** druhé `.tabs` pod `OrgNav` → `LiveFilter` (GET na
`/organisation/codelists`) s natívnym `select name="list"`; tlačidlo
„Zobraziť" len v `<noscript>`. Parameter `?list=` ostáva — miesto sa
nemení. Natívny `select`, nie komponent `Select`, z toho istého dôvodu
ako na `/hr/evidence`: `LiveFilter` odosiela pri zmene `HTMLSelectElement`.

---

## 2026-10-06 — spotreba AI na vlastnej adrese (R5)

**Čo sa zmenilo:** `/organisation/[section]/usage` (pod inou časťou než
`ai` vráti 404) zavolá stránku časti s `view: "usage"`; podmenu a filter
vedú na `/organisation/ai/usage`, filter už neposiela `view`. Cesta:
Organizácia › Umelá inteligencia › Spotreba. `legacyQueryRoute()` presmeruje
`?view=usage`. ADR-026 dostal poznámku (nie prepis).

---

## 2026-10-06 — úprava dokumentu na vlastnej adrese (R4)

**Čo sa zmenilo:** `/library/[id]/edit` je tenká stránka, ktorá zavolá
detail s `edit: "document"` — formulár ostáva v `library/[id]/page.tsx`,
lebo zdieľa načítanie, práva aj akcie. Odkazy idú na `/edit`; starý
`?edit=document` presmeruje `proxy.ts` cez nový `legacyQueryRoute()`
(307, ostatné parametre ostanú). Cesta pod hlavičkou: dokument → Upraviť
dokument.

---

## 2026-10-06 — názov v karte na verejných stránkach

**Nález pri kontrole naživo po #283:** `/privacy` mal v karte stále len
„Intranet SFZ". Koreňový layout berie adresu z hlavičky, ktorú nastavuje
`proxy.ts` — ale verejné cesty (`isPublicPath`) púšťa skôr, než ju nastaví.
Test `pageTitle` to nezachytil, lebo funkciu volá s adresou priamo.

**Čo sa zmenilo:** `lib/publicPageTitle.ts`; `/privacy`, `/sign-in`
a `/verify/*` majú vlastné `generateMetadata`. Adresu verejným cestám v
`proxy.ts` neposielame zámerne — podľa nej by sa na verejnej stránke
začala kresliť aj cesta pod hlavičkou.

---

## 2026-10-06 — formulárové kroky (P7, R9) a názov v karte prehliadača

**Čo sa zmenilo:** `section.card.upload-section` + `h2.upload-step` →
`.form-group--lg` + `.form-group-head--step` (číslo `.assign-step`); CSS
`.upload-step*`, `.hr-subtitle`, `.hr-choice--tile`, `.admin-languages`
zmizlo. Termín trasy `.choice-row` + `.choice-field`; pridanie ľudí na
trasu bez karty okolo formulára (inak karta v karte). `/dpo`: nový
`.form-row--danger`.

**Názov v karte:** `pageTitle()` skladá názov z cesty pod hlavičkou; stránky
mimo sekcií menu v `pages` neboli, takže v karte bolo len „Intranet SFZ".
Test to dokonca strážil ako zámer („mimo sekcií len organizácia").
Pribudlo 12 adries vrátane častí `/organisation/*`.

**Nález:** inline `style={{ margin: 0 }}` na odseku s tlačidlom prebil
odstup z `.form-group-body--rows` — tlačidlo sa lepilo na okraj karty.
Inline okraje v kartách s riadkami nepatria.

---

## 2026-10-06 — hlavičky stránok (P1, P10, R1)

**Čo sa zmenilo:** `.lp-head`, `.ask-history-head` a ručné flexy s inline
okrajmi → `.page-head` (+ `.page-head-spacer`); CSS `.lp-head` a
`.ask-history-head` zmizlo. Pri `?new=1`, `?q=`, `?import=` hlavička akciu
nekreslí. R1: tlačidlá kariet tiché (Úlohy, `CourseCard`, kurátorstvo,
posúdenie, `/dpo`). Filtre „Použiť" (`/hr/evidence`, spotreba AI) tiché.

**Nález:** `.view-switch--fit` z #279 sa v mriežke `.mg-body` roztiahol na
celú šírku aj na počítači — `inline-grid` ako položka mriežky dostane
`justify-self: stretch`. Opravené `justify-self: start`.

**Nechané:** CSV na `/hr/overview` ostáva pod prepínačom pohľadu (rám
ZAKLAD-segmented-control to tak určil pre telefón).

---

## 2026-10-06 (večer) — Kanály ako sekcia s typom (D169, PR #285) a web

**Prečo:** Ján: kanál je rozhranie, cez ktoré obsah ide k ľuďom, ako na
contineo.app/sk/technologia — nie nastavenie helpdesku schované
v organizácii. Typy podľa neho: **widget** (do cudzej stránky namiesto
vyhľadávania: asistent, voliteľne tickety a schránka) a **portál** (články,
knižnica, formuláre — dnes len knižnica).

**Čo sa zmenilo:** sekcia Kanály v menu pre správcu organizácie, kolekcia
`channels` s `kind` a `tickets`, časť Organizácia → Helpdesk preč,
`/helpdesk` vidí len kanály s ticketmi, API widgetu odmieta portál
a eskaláciu bez ticketov. Bez migrácie — kanál ešte nikto nezaložil.
Na webe blok KANÁLY v obrázku architektúry (sk, cs, en, PNG) a pilier
„Kanály: widget a portál" podľa D169.

**Nálezy:**
- `web/scripts/gen_diagram.py` sa vydáva za jediný zdroj SVG, ale SVG na
  webe sa odvtedy menili ručne (#280 aj dnes) — generátor je zastaraný
  („VSTUPNÉ KANÁLY"). Buď ho dotiahnuť, alebo zmazať; dnes by prepísal
  správny obrázok starým. Zapísané do `docs/TODO.md`.
- PR #285 Ján hlásil ako zlúčený, GitHub ho mal otvorený (zlúčil sa
  medzitým #283 z druhej session). Zlúčil som ho podľa jeho pokynu — po
  merge `main` do vetvy a `tsc`, aby sa neopakoval pád buildu z rána.
- PNG z SVG: `sharp` (je v `web/node_modules`), density 144 → 3040×2020;
  dva riadky presahovali rámik, skrátené.

---

## 2026-10-06 — helpdesk od ADR po widget (ADR-028, PR #273, #276, #278)

**Prečo:** chat pre ISSF (kluby, rozhodcovia, tréneri, rodičia) nad normami
a častými otázkami zo schránky helpdesk@futbalsfz.sk; keď asistent
nepomôže, ticket človeku, ktorý odpovie e-mailom a systém sa z opravy učí.
Ján dodal, že kanálov bude viac, každý s iným obsahom.

**Čo sa rozhodlo (ADR-028, D161–D168):** kanál ako entita organizácie
s rozsahom cez priečinky knižnice; schránka cez adaptér (IMAP pre bežné
služby, Microsoft Graph pre M365, zúžené na schránku cez RBAC for
Applications, nie Application Access Policy); e-mail je ticket; FAQ ako
druh dokumentu — prvý druh podľa ADR-027 krok 2, ktorý sa nereže po
článkoch; história schránky sa ťaží do návrhov FAQ bez osobných údajov;
identita z ISSF podpísaným tokenom (štandardné claimy JWT/OIDC, `sub` =
registračné číslo v ISSF; ISSF nie je platforma Sportnet); rola `helpdesk`;
druh osoby `internal` / `employee` / `external`, pričom `external` sa do
intranetu neprihlási a rozhodcovia a funkcionári sú skupiny, nie druh.

**Čo sa postavilo v jeden deň:** FAQ (záznamy → Markdown a deterministické
PDF, úsek `qa` s `faqVersionId`), kanály v Organizácii, adaptér Graph,
synchronizácia cronom, tickety, ťažba FAQ, obrazovka `/helpdesk` s návrhom
odpovede bez streamu (len verejný obsah), widget v Shadow DOM s eskaláciou
po dvoch negatívnych, `/api/widget/*` s CORS len pre povolený pôvod, osoba
z tokenu, skúšobná stránka `npm run widget:test`.

**Čo nevyšlo a prečo:**
- commit kroku 5 šiel omylom na vetvu kroku 4; vrátiť by znamenalo force
  push, tak PR #278 nesie oba kroky;
- build na Verceli po zlúčení #273 padol: PR #279 z druhej session medzitým
  spravil `language` povinným v `Notice` a vetva helpdesku ho nemala —
  lokálne prešlo všetko, zlúčený `main` nie. Oprava priamo na `main`
  (6c00c53) a merge `main` do zvyšných vetiev pred ich zlúčením. Poučenie:
  pri paralelnej session **pred zlúčením zmergovať `main` do vetvy
  a pustiť `tsc`**, nie len veriť zelenému PR;
- `sub` som najprv chcel ako Sportnet ID — Ján opravil, ISSF a Sportnet sú
  dve platformy; `registrationNumber` ako zvláštny claim odpadol;
- slovenské úvodzovky v `git commit -m` rozbijú bash — správa ide zo súboru.

**Naostro neoverené:** celý helpdesk čaká na registráciu aplikácie v Entra
(správca M365), tajomstvo widgetu pre prevádzkovateľa ISSF a prvý kanál.

---

## 2026-10-06 — prierezové opravy zo súpisu odchýlok (P2–P13)

**Prečo:** `docs/DESIGN_ODCHYLKY.md` našiel opravy, ktoré platia naprieč
stránkami a nečakajú na rozhodnutie ani návrh.

**Čo sa zmenilo:** chyba formulára cez `Notice` + nový `hrefWithout()`
(`lib/urlParams.ts`) — návrat na tú istú adresu bez správy, vyplnené
hodnoty ostanú. V klientskych formulároch (import osôb, prihlásenie) ostala
chyba v riadku ako `.lnote`: stav je v prehliadači a odkaz späť by ho
zahodil. `Notice` má povinný `language` — „Rozumiem" bolo natvrdo na 40
miestach. Filtre `.pill` → `.view-switch` (+ `--fit`, `.view-switch-count`),
áno/nie → `input.toggle` v `.form-row--bare` (riadok bez vlastného
odsadenia v obyčajnom formulári). `.mg-table` → karty pod 1024 px.
`formatNumber()` v `i18n.ts`.

**Nález:** prvý pokus o názov roly v zozname osôb siahol na `people.detail.roles`
(text „Roly"), nie na mapu `people.roles` — `tsc` to nechytil, lebo reťazec
sa dá indexovať tiež. Opravené pred commitom.

---

## 2026-10-06 — výbery a prepínače (ZAKLAD-vyber-a-prepinace)

**Prečo:** jeden vzhľad (štvorček prehliadača) pre tri rôzne veci — zapnúť
nastavenie, vybrať položky, zvoliť jednu možnosť. Na telefóne navyše
17 px políčka pod 44 px terčom.

**Čo sa zmenilo:** `.form-row` (celý riadok je `<label>`) s tromi tvarmi:
`.select-row` (kruh vľavo), `.choice-row` (fajka vpravo, pole voľby pod
riadkom v `.choice-field`) a `input.toggle` s `role="switch"`. Natívny
`input` ostáva, mení sa `appearance`. Karta s riadkami je
`.form-group-body--rows` (bez vnútorného odstupu). `PeopleSearch` kreslí
riadky tak isto — platí to pre schvaľovanie, zodpovednú osobu aj normy.
Nové tokeny `--control-line`, `--toggle-off`, `--toggle-knob`; fajka a
gombík zapnutého prepínača majú `--on-accent`, lebo v tmavej téme je
`--accent` takmer biely. Zmizli `.tag--field`, `.hr-choices`, `.hr-due-opt`,
`.due-fields`, `.assign-all`.

**Rozhodnutie Jána (6. 10. 2026, varianta A):** pole termínu (dátum, dni)
je vidieť len pod zvolenou voľbou. Skrýva ho len CSS
(`.choice-row:not(:has(> input:checked)) + .choice-field`), takže platí
pôvodný dôvod, prečo sa polia neskrývali: bez JavaScriptu to funguje
a hodnota v skrytom poli ostáva.

**Nález:** oddeľovač riadkov `.form-row + .form-row` kreslí čiaru aj nad
prvým viditeľným riadkom, keď sú riadky nad ním skryté hľadaním.
Zoznam sa preto orezáva o 1 px zhora (`clip-path`).

---

## 2026-10-06 — nadpis skupiny nad kartou (HR-pridelit-nadpis-karty)

**Prečo:** `<legend>` v orámovanom `<fieldset>` kreslí prehliadač do hornej
čiary — nadpis sa bil s okrajom a zaobleným rohom. Na stránkach boli tri
vzory (`.hr-group` s inline rámom, `.mc-group`, `.assign-panel`).

**Čo sa zmenilo:** jeden vzor `.form-group` (SwiftUI `Section(header:footer:)`):
legenda s `float` (prehliadač do rámu kreslí len legendu, ktorá nepláva),
rám nesie vnútorný `div.card.form-group-body`, nápoveda pod kartou
(`.form-group-foot`). `.mc-group`, `.hr-group` a `.assign-panel` z CSS
zmizli.

**Nález:** návrh predpokladal, že `.hr-group` bez inline `border` rám nemá.
Má — `globals.css` mu ho dáva vlastným pravidlom, takže ApprovalPanel,
ResponsiblePicker, LegalBasisForm, schvaľovatelia v príprave znenia
a kategória právneho základu v organizácii mali legendu v čiare tiež.
Podľa promptu návrhu prešli na nový vzor aj ony. Skupina v skupine
(zodpovedné osoby v „Základ" testu) kartu nekreslí — rám v ráme.

---

## 2026-10-05 — telefón, AI organizácie a editor členenia

**Telefón (PR #250, #252):** pole „Predvoľba telefónu" v nastaveniach bolo
mätúce — Ján doň napísal celé číslo. Teraz je v nastaveniach výber krajiny
a pri osobe krajina s predvoľbou a číslo, ktoré sa overí podľa zvolenej
krajiny (`libphonenumber-js`).

**Reťaz dôkazov (PR #251):** od najnovšieho.

**AI v organizácii (ADR-026, D157–D159, PR #253–#256):** vlastný kľúč
Anthropic (šifrovaný) a model pre každú úlohu; prehľad spotreby s filtrom,
CSV a Excelom. Rozhodnuté s Jánom: text otázky sa neukladá, bez kľúča sa
padá na kľúč prevádzkovateľa, spotreba 25 mesiacov (TTL 761 dní). Ján
vložil vlastný kľúč a otázka sa zapísala ako „kľúč organizácie". GDPR text
doplnený vo všetkých troch jazykoch (`PRIVACY_NOTICE_VERSION` 2026-10-05).

**Členenie (ADR-027, D160):** záložka Členenie v nastaveniach organizácie
zmizla (PR #257). Namiesto nej pomocný editor pri dokumente
`/library/[id]/chunks` podľa Jánovho návrhu: A — ako je dokument narezaný
a varovania (PR #258), B — skúšobný rez a pomenovaný profil (PR #262),
C — návrh od AI zo **štruktúry**, nie z celého textu (PR #263, #265, #267).
Cestou dve opravy chunkera: tučné nadpisy z Wordu (#259, smernice z 1–2
úsekov na 18) a „Časť I –" (#261).

**Čo nevyšlo hneď:**
- Návrh AI sa uťal uprostred zdôvodnenia: v zadaní boli „…" s rovnými
  koncovými úvodzovkami a model ich prebral do JSON reťazca (#265).
- AI ponúkala uložiť nový profil, ktorý režeme rovnako ako predvolený
  („PRÍLOHA" verzus „PRÍLOHA č."). Zadanie teraz nesie dnešné hodnoty
  a rovnaký rez formulár na nový profil skryje (#267).
- Nasadenie #263 Vercel vynechal a moja čakacia slučka po vypršaní aj tak
  zmazala vetvu. Odvtedy sa čaká presne na kontext „Vercel – contineo-app".

**Preindexovanie:** po oprave chunkera zostalo 8 noriem neaktuálnych;
`npm run chunking:reindex -- --company SFZ --naozaj` — 8 preindexovaných,
`chunking:status` 0 z 13, `npm run check` bez rozporov. Otázka na lehotu
odvolania odpovedala z čl. 84 Disciplinárneho poriadku. Znenia ani
potvrdenia sa nemenili (D57).

---

## 2026-10-04 — React 19 v aplikácii

**Prečo:** `app/package.json` uvádzal React 18.3.1, ale stránky v `app/`
(App Router) bežia na Reacte 19.3, ktorý si Next 16 pribaľuje sám. Verzia
z `node_modules` sa uplatnila len v testoch, skriptoch a v balíku pre
Claude Design — tam chýbal `useFormStatus`, preto `SubmitButton` v design
systéme nefungoval (PR #246).

**Čo sa zmenilo:** `react`/`react-dom` 19.3.0, `@types/react`/`@types/react-dom`
^19. `tsc` bez jedinej chyby, build prešiel. Dva testy porovnávali HTML so
pevným poradím atribútov — React 19 vypisuje `name`/`value` poľa a tlačidla
na konci značky; testy už poradie nekontrolujú. `SubmitButton` je späť
v `.design-sync/` (vstup, typy, náhľad), nahrá sa pri ďalšom `/design-sync`.

---

## 2026-10-01 — čas po prvý token, `/dpo` naostro, námietka po prihlásení (PR #205–#216)

**Čas po prvý token (D9).** Na 26 hodnoteniach mal TTFT medián 5,2 s
a p95 9,7 s; zmerané fázy vysvetlili len polovicu. Fáza 1 (PR #205)
doplnila meranie podotázok a hlavného modelu. `ratings_overview.mjs`
čítal rozpad zo starého poľa `casy` a vypisoval ho vždy prázdny. Fáza 2
(PR #209): podotázky súbežne s hlavným hľadaním a strop prepisu otázky
2,5 s. Pôvodne navrhnutých 1,5 s by podľa nameraných časov zahodilo
prepis pri ~40 % otázok — rozhodlo sa podľa čísel, nie podľa plánu.
**Nález:** udalosť `done` posielala `tokeny` a `naklad`, klient čítal
`tokens` a `cost`, takže žiadne hodnotenie nemalo tokeny ani cenu.
Výsledok: najväčšia položka je hlavný model (2,8–6,2 s po prvý token pri
vstupe ~8–9 tis. tokenov), nie prepis; fáza 3 sa rozhodne podľa
hodnotení.

**Uložená odpoveď `/ask/a/[id]` padala v produkcii** od 30. 9. (PR #206):
serverová stránka volala `answerHasCitations()` z `"use client"` modulu.
Prešli tsc, eslint, testy aj build. Pribudol `clientBoundary.test.ts`,
ktorý túto triedu chýb hľadá staticky (len `src/app/` — v `lib/` by
hlásil planý poplach, `peopleSearch.ts` je čisto klientsky).

**`/dpo` naostro.** Výkaz a CSV sedeli počtom riadkov, ale nie počtom
pri oprávnenom záujme (2 verzus 4): kombinácia „BOZP + interná smernica"
má hlavný druh zákonnú povinnosť a CSV ostatné zamlčalo — PR #214 pridal
stĺpec `categories`. Námietku Ján podal za seba a zamietol; testovaciu
osobu (môj návrh) odmietol ako zbytočnú — zamietnutie nič nemaže a výmaz
pokrývajú testy. Mal pravdu.

**D153 a D154 vznikli za pochodu z Jánovej spätnej väzby:** námietka len
od prihlásenej osoby alebo e-mailom na `gdpr@futbalsfz.sk` (kontakt
v nastaveniach), potom piata dlaždica a zvonček, potom presun lehôt
a doplnku do záložky GDPR. Pri presune bolo podstatné, že lehoty podľa
D136 nastavuje DPO, nie správca osôb — záložka je preto pre DPO na úpravu
a pre správcu len na čítanie. Dlaždicu námietok o hodinu neskôr nahradil
pás z výkazu DPO s hľadaním (PR #218, druhá session).

**Čo nevyšlo:**

- Prvé úpravy opravy #206 skončili v hlavnej pracovnej kópii namiesto
  vo worktree: `cd` do worktree platil len v jednom príkaze a ďalší
  `python3` bežal v `app/` hlavnej kópie. Presunuté pred commitom, `main`
  čistý. Odvtedy cesty do worktree absolútne v každom príkaze.
- Tri e-maily pri prvej námietke prekvapili: DPO je zároveň podávajúci
  a kontakt `gdpr@` je iná adresa, takže upozornenie dostal dvakrát.
  Podľa návrhu; ponechané.

**Večer — zvyšok naostro.** Druhá námietka overila zvonček, e-maily
a potvrdenie. Záložku GDPR očami správcu osôb bez roly DPO Ján vyskúšal tak,
že si rolu DPO dočasne odobral (ako správca osôb si ju vie vrátiť sám).
Opačný variant — DPO bez správcu — sa naostro neskúšal: správcu osôb by si
cez aplikáciu nevrátil. Upozornenie DPO prišlo aj na jeho osobnú adresu,
hoci rolu už nemal — audit ukázal, že ju odobral minútu **po** podaní.
Dátum skončenia čaká na prvý skutočný odchod: vyradiť niekoho kvôli testu by
spustilo lehotu jeho dokladov.

---

## 2026-10-02 — PDF pri pôvodných normách, správca obsahu a právny základ, archivácia (PR #223–#227)

**PDF pri znení.** Ján sa pýtal, prečo Volebný poriadok nemá „Stiahnuť PDF"
ako Pracovný poriadok. Deväť pôvodných noriem prišlo 30. 8. ako ručne
prevedený text; PDF sa k nim doplnilo k **dokumentu** (`originalFile`),
lenže model súborov pri **znení** (ADR-011) prišiel neskôr a karta aj
potvrdzovanie čítajú len zo znenia. Skript `files:version-pdf` zapísal
odkaz na ten istý súbor so `sha256` k platnému zneniu, s auditom.
Revízny poriadok má 3 staršie potvrdenia bez odtlačku PDF — ostali tak.

**Odkaz z výkazu DPO** viedol na čitateľskú stránku s potvrdením, nie na
kartu v správe, kde sa určuje základ (PR #224, regresia z výkazu #218).

**D155 — právny základ aj správca obsahu.** Smernica o pracovných cestách
mala základ „neurčený" a Ján ho nemohol doplniť: pravidlo pustilo správcu
obsahu len ako náhradníka. Rozhodol inak; úloha a upozornenie ostávajú
zodpovednej osobe. Text v paneli ostal starý a opravil sa až po kontrole
na intranete (#226) — zmena pravidla bez prejdenia textov, ktoré ho opisujú.

**D156 — archivácia namiesto mazania (ADR-025).** Pre skutočné predpisy
archivácia ku dňu (aj v budúcnosti); pre skúšobné dokumenty mazanie, lebo
ich potvrdenia nie sú doklady. Mechanika je koniec platnosti ako pri novele
(D143) — väčšinu dôsledkov už počítal `effectiveVersion()`. Prieskum našiel
dve diery: **pripomienky by k neplatnému predpisu chodili ďalej** (duties
čítajú snímku znenia v pridelení) a **zoznam ukazoval „Platný"** pri
predpise s ukončenou platnosťou. Prvú rieši odvolanie pridelení (pri dátume
v budúcnosti v dennom behu pred pripomienkami), druhú `validityTo()`.

**Čo nevyšlo:**

- Skúšku archivácie som chcel robiť na Skúšobnom poriadku — archivovať ho
  nejde, má novelu 3.0 vopred. Pravidlo zafungovalo; skúšalo sa na
  Skúšobnej smernici pred jej zmazaním.
- `restored` už v audite znamenalo „vrátené" — archivácia dostala
  `validity-restored`.
- Hláška po archivácii prekryla tlačidlo „Obnoviť platnosť"; prvý klik
  nezabral. Tak sa správajú všetky hlášky, nie chyba archivácie.
- Druhá session pracovala 2. 10. priamo v hlavnej pracovnej kópii na vetve
  `feat/trasy-v-pridelenych-dokumentoch` (ADR-020 chce worktree); nič sa
  nepomiešalo, lebo moja práca bežala vo worktree.

---

## 2026-10-02 — podmenu, pohľady, akcie (ZAKLAD-podmenu-a-akcie, -tabview, -segmented-control)

**Pravidlo:** kam idem = podmenu (pás TabView), ako to vidím = segmented
control, čo urobím = tlačidlo (najviac jedno plné, vpravo v riadku
nadpisu), odkiaľ som prišiel = cesta. Tri návrhy v jednej vetve.

- **Podmenu** je plávajúci oblý pás (`.tabs` obal, `.tabs-bar` kapsula),
  vybraná položka vo farbe organizácie. `SectionTabs` (najdlhšia zhoda
  cesty) a `TabsBar` (klientsky posun vybranej do zorného poľa cez
  `scrollLeft` — `scrollIntoView` by posunul aj stránku).
- **HR** má nadpis sekcie a päť záložiek na `/hr`, Výkaze, Pripomienkach,
  Trasách a Reťazi dôkazov (`HrTabs`). Správca obsahu bez roly
  personalistu smie na Trasy, ale ostatné záložky by mu vrátili 404 —
  podmenu sa mu nekreslí. `<title>` záložiek doplnený v `pageTitle()`.
- **Prepínač pohľadu** ako segmented control. Spoločné CSS ho pod 640 px
  skrývalo kvôli knižnici, takže na telefóne chýbal aj v Pripomienkach;
  skrýva sa už len knižničný (`.view-switch--wide-only`) a výnimka pre
  `/dpo` je zbytočná.
- **Odkazy späť** preč (Výkaz, Trasy, časť kurzu, `.org-back`). Pri tom
  sa ukázalo, že 17 kľúčov `back` v i18n nečíta nikto — zmazané vo všetkých
  troch jazykoch (`tsc` overil, že ich nepoužíva žiadny súbor).

**Sťahovanie návrhu:** prehliadač v paneli bol odhlásený z claude.ai;
po prihlásení súbory chodili do `~/Downloads` s oneskorením a len po
jednom, s pauzou medzi nimi.

---

## 2026-10-02 — časti nastavenia organizácie na vlastných cestách

**Zadanie (Ján):** časť nastavenia má mať cestu, nie `?tab=`. Po
ZAKLAD-zalozky ukazovala cesta pod hlavičkou názov časti len vtedy, keď
`?tab` prišiel, a `/organisation` na počítači otváralo prvú časť, na
telefóne rozcestník — tá istá adresa, dva rôzne obsahy. Rozhodnutie:
možnosť 1, `/organisation` je rozcestník na každej šírke.

- `/organisation/{section}` (`[section]/page.tsx`, presunutý obsah),
  neznáma časť 404. DPO bez roly správcu: rozcestník ho pošle na
  `/organisation/gdpr`, iné časti sú 404 (dovtedy ticho dostal GDPR).
- Starý `?tab=` (aj `?zalozka=` a staré hodnoty) prekladá `proxy.ts`
  307 na cestu, ostatné parametre nesie (`legacyOrgSection` v
  `lib/orgSections.ts`). Uloženie formulára vracia na cestu časti.
- Cesta sa skladá sama z adresy (`title` + `trail`); pomôcka `leaf`
  v `AppShell` z #221 je preč.
- `revalidatePath("/organisation", "layout")` — bez druhého argumentu by
  sa týkal len rozcestníka, nie stránok častí.

---

## 2026-10-01 — záložky a nastavenie organizácie (ZAKLAD-zalozky)

**Záložky:** aktívna mala to isté pozadie ako ostatné a 2 px čiaru, ktorá
sa cez `margin-bottom: -3px` prekrývala s okrajom lišty. Teraz podklad
`--accent-soft` a pruh `box-shadow: inset` (neposúva text), lišta s novým
tokenom `--line-strong`. Platí pre všetky `.tabs` naraz.

**`/organisation`:** osem záložiek sa nezmestilo ani na 1440 (stĺpec
720 px), na telefóne bolo vidieť dve a pol. Teraz zoznam častí v štyroch
skupinách — od 1024 px vľavo, pod tým rozcestník a časť ako samostatná
obrazovka s odkazom späť. Server vie, či prišiel `?tab`, takže to prepína
CSS (`org-set--index`), bez JavaScriptu.

**Čo bolo treba navyše:**

- `TabLink` dostal voliteľnú triedu, aby položky zoznamu mali stav
  načítavania ako záložky; pruh je pri nich zvislý vľavo a stlmí sa
  `.org-body`.
- Názov časti v ceste (Q2): cesta sa skladá z adresy a `?tab` v nej nie je.
  `AppShell` dostal `leaf` — krok za stránkou. Bez `?tab` sa nepridáva:
  na telefóne je to rozcestník, nie časť.
- Test GDPR záložky čakal pri DPO bez roly správcu odkaz na `?tab=gdpr`;
  pri jedinej časti sa navigácia podľa návrhu nekreslí vôbec.

---

## 2026-10-01 — čitateľný prázdny stav (ZAKLAD-prazdny-stav-citatelnost)

`.empty` mal prerušovaný okraj `--line` priamo na sivom `--bg` a bez
pozadia — rámik nebolo vidieť a popis v 13 px vyzeral ako poznámka.
Teraz biela karta s plným okrajom, titulok 16 px, popis 14 px. Jedna
trieda, ~30 obrazoviek naraz.

Q1: história otázok a hodnotenie odpovedí mali vlastný prázdny stav
(holá veta, resp. karta s dvomi odsekmi) — prevedené na `.empty`.
História dostala druhú vetu (`emptyText`, `emptyFilterText`, sk/cs/en);
doterajšia veta sa rozdelila na titulok a popis. Knižnica pre bežnú osobu
mala `<p className="empty">` bez titulku — teraz titulok.

Q2: na `/dpo` ani v `learning/manage/[courseKey]` `.empty` nestojí v `.card`,
takže nové `.card .empty` (bez rámu v ráme) sa ich netýka.

---

## 2026-10-01 — výkaz DPO s hľadaním (DPO-vykaz-hladanie)

**Zadanie:** 13 riadkov výkazu pod sebou, 11 s rovnakým nedostatkom a tou
istou zodpovednou osobou. DPO hľadal predpis očami a každej osobe písal
zvlášť. Rozhodnuté Q1–Q5: dlaždice preč, počty pri filtroch, predvolene
podľa osoby, CSV vždy celé, `mailto:` so zoznamom do 25 predpisov.

**Čisté funkcie v `lib/dpo.ts`** (`parseDpoQuery`, `filterLegalBasisRows`,
`dpoFacets`, `groupByPerson`, `personMailto`, `dpoHref`, `highlight`),
stránka ich len skladá. Počty sa rátajú ako facety knižnice — každá
skupina bez vlastného filtra, inak by pri „S nedostatkom" stálo pri
„V poriadku" nula a nedalo by sa vedieť, čo prepnutie prinesie.

**Čo nebolo zrejmé:**

- `highlight` z `lib/peopleSearch.ts` sa na serveri použiť nedá: `fold`
  berie z `MultiSelect.tsx`, ktorý má `"use client"`, a funkcia z klientskeho
  modulu je v serverovom komponente len odkaz, nie funkcia. `lib/dpo.ts`
  má preto vlastnú, rovnakú.
- Spoločné CSS skrýva `.view-switch` pod 640 px (v knižnici prepína
  tabuľku, ktorá sa na telefón nezmestí). Na `/dpo` prepína len skupiny
  kariet, takže tu ostáva — rám 390 ho má.
- `.button--sm` z návrhu v kóde nie je; malé tlačidlo je `.dpo-button-sm`
  (32 px, na telefóne 44).

---

## 2026-10-01 — hlavička na šírku obsahu (SHELL-hlavicka-sirka)

**Zadanie:** avatar v hlavičke končil stovky pixelov pred pravým okrajom
cesty a obsahu. Pole otázky má strop 600 px a v riadku za ním nebolo nič,
čo by zvonček a avatar odtlačilo doprava. Rozhodnuté Q1 B: pole do stredu,
dve prázdne medzery okolo neho.

**Návrh nestačil doslova.** S `flex: 1 1 0` na medzerách a `flex: 1 1 240px`
na poli si voľné miesto rozdelili tretinou a pole na 1440 skončilo na
428 px namiesto 600. Pole preto od 640 px dostalo `flex-grow: 999` —
najprv dorastie do stropu, medzery berú zvyšok. Pod 640 px sa medzery
nekreslia vôbec: aj s nulovou šírkou by každá pridala `gap` do riadka,
ktorý je na telefóne najtesnejší.

**Ikona menu:** návrh rátal s tlačidlom 36 px (posun −9 px), v kóde má
40 px, takže posun je −11 px. Zmerané: glyf aj nadpis začínajú na
rovnakom pixeli (1440 aj 834).

---

## 2026-09-30 – 10-01 — test potvrdzovania naostro (PR #196–#208)

**Zadanie (Ján):** otestovať potvrdzovanie pri pridelení osobe, oddeleniu
a cez trasu — automaticky aj naostro. Naostro na `sfz:test_znenia`, cieľom
Ján; Oddelenie IT znamenalo aj Agátu Galkovú a Branislava Rozboru (ten
pribudol do oddelenia v ten istý deň o 15:03, preto náhľad hlásil 3, nie 2).

**Automatický test najprv.** `acknowledgementAudiences.test.ts` púšťa
skutočný kód reťaze (pridelenie → `acknowledgementDuties` → `acknowledge`
→ `duties`) nad pamäťovou kolekciou, ktorá **vyhodnocuje podmienky dotazu**.
Doterajšie testy si susedov podvrhovali, takže dotaz `assignmentsForPerson`
a `matchesAudience()` sa spolu nikdy neskúšali. Test hneď našiel chybu:
pri prideleniach mimo trás sa D50 neuplatnilo (nováčik mal dátum spred
príchodu) a termín bral posledné pridelenie, nie skoršie (#196).

**Naostro sa ukázalo, čo testy nevidia** — a takmer každý krok niečo:

- **Náhľad PDF bol prázdny všetkým** — `frame-ancestors 'none'` z hlavičiek
  N4 platí aj pre `<object>` (#197). Potom Ján na telefóne: PDF sa tam
  zámerne nevkladalo → pdf.js po stranách (#199, robil to paralelný agent
  vo worktree; konflikt s #198 som riešil zlúčením `main`). Text na
  vyhľadávanie pri potvrdzovaní odišiel (#200) — potvrdzuje sa PDF.
- **Formulár na právny základ na čitateľskej karte** (ADR-023 D140) Jána
  mýlil → **D151**, presun na kartu v správe. Prekážka: Michaela Žikavská je
  zodpovedná osoba, nie správkyňa obsahu → obmedzený pohľad len s jej
  úlohou (#198). Zvonček vedie tam.
- **„Odvolať pridelenie" jedným kliknutím** — po odvolaní sa karty posunú
  a druhé kliknutie na to isté miesto odvolalo iné pridelenie. Stalo sa
  dvakrát (17:26 a 17:30) — najprv som to považoval za dvojité odoslanie,
  audit ukázal dve rôzne pridelenia, každé z inej karty. Potvrdzovacia stránka s popisom
  dôsledkov a dôvodom do auditu (#201). Pri tom „publikum" → „adresát":
  slovo z kódu sa dostalo do hlásení.
- **Formulka v mužskom rode pre každého** — chytené pred Agátiným
  potvrdením, ktoré by sa uložilo navždy (D28) → **D152** (#203). Agáta
  potom potvrdila s „oboznámila".
- **Dvojité potvrdenie** — Agáta z iPhonu a o 9 s z Macu, dva záznamy.
  Unikátny index chráni len súbežné kliknutia; od odvolania (12. 9.) je
  ďalší cyklus „počet + 1". `acknowledge()` teraz odmietne, kým platí
  potvrdenie (#208). V databáze je to jediná duplicita.
- Drobnosti: pätička e-mailov Contineo.app, presmerovanie po potvrdení
  (#202), menu 9 bodiek na 1920 px pri okraji okna (#204, z TeamViewera
  u Branislava).

**Čo nevyšlo.** Vercel po zlúčení #204 nevytvoril produkčné nasadenie —
pomohol prázdny commit. Pri odvolávaní som pred klikom overil identitu
formulára (skrytý `id`), nie len poradie tlačidiel — v zozname, ktorý sa
po úkone prekreslí, je poradie nespoľahlivé. Ján omylom potvrdil najprv
Pracovný poriadok namiesto skúšobného — ukázalo to aspoň, že ostrá norma
sa potvrdzuje správne (odtlačok PDF sedí).

**Nabudúce.** Overovať zápisy cez skutočný kód (`acknowledgementDuties`,
`duties` s `ts-hook`, len čítanie) — dáva presne to, čo obrazovka, a vidno
pôvod každej povinnosti. Pred testom naostro preveriť, koho sa publikum
naozaj týka (náhľad dopadu), a ktoré zápisy sú nezmazateľné.

---

## 2026-09-30 — menu v hlavičke, lišta pre každého rovnaká (SHELL-menu-v-hlavicke)

**Rozhodnutia (Ján, 30. 9. 2026, Q1–Q5 v `docs/design/SHELL-menu-v-hlavicke.md`).**
Tlačidlo 9 bodiek je **v hlavičke vľavo pred logom** na každej stránke,
aj na Prehľade (Q1 A) — mení **SHELL-rozcestnik Q3/Q5** (ikona bola v páse
cesty, na Prehľade teda chýbala). Pred ním je „Preskočiť na obsah" (Q2).
Lišta na telefóne je **Prehľad · Knižnica · Vzdelávanie · Úlohy · Menu**
u každého (Q3–Q5) — mení **rám LEARNING Q1 z 27. 9.** (Vzdelávanie na 3.
mieste len bez Knižnice). „Opýtať sa" z lišty odišlo, otázka je v hlavičke.

**Dve otázky počas práce (Ján, 30. 9.).**

- **Knižnica pre každého — rozpor s predpokladom návrhu.** Návrh počítal
  s tým, že „nie každý uvidí všetky dokumenty" podľa `accessLevel`. V kóde
  platí D90 (`canSeeDocument()`): v organizácii smie každý čítať každý jej
  dokument, `accessLevel` rozhoduje len o verejnom webe. Rozhodnutie: bežná
  osoba vidí **platné dokumenty organizácie** (`readableDocuments()` —
  platné znenie dnes, bez konceptov a archívu) a riadok vedie na čitateľský
  detail `/documents/{id}`. Správca obsahu má `/library` ako doteraz;
  `/library/{id}` bez roly presmeruje na `/documents/{id}` (tam 404 pre
  cudzí dokument).
- **Kontakt prevádzkovateľa** pri vypnutom Vzdelávaní: `office@ltk.solutions`
  (`OPERATOR_CONTACT` v `lib/learning.ts`).

**Čo sa spravilo.**

- `lib/appNav.ts`: Knižnica a Vzdelávanie v `navItems()` pre každého;
  nové `tabbarKeys()`/`inTabbar()`, `menuCount()` (odznak „Menu" = súčet
  sekcií mimo lišty), `menuGroups()` = celé menu (Hlavné · Organizácia ·
  Správa) pre plachtu aj `/more` (Q4), `menuColumns()` s textami.
- `SectionsSheet`: `MenuPanel` (spoločný obsah), plachta v hlavičke
  (`<details>`, 40 × 40, pod hlavičkou vľavo, závoj od spodku hlavičky),
  `BottomMenu` — spodná plachta nad lištou (úchyt, ×, závoj medzi
  hlavičkou a lištou, potiahnutie nadol, Esc, výber, zmena stránky).
- Menu pre hlavičku skladá `layout.tsx` zo `shellNavData()` (`cache()`, bez
  dotazov navyše); `<main id="content">` je cieľ preskočenia.
- „Menu" v lište: bez JS odkaz na `/more`, so skriptom tlačidlo
  s `aria-expanded`. Pás cesty je len cesta.
- `/learning` pri vypnutom module: úvodná obrazovka namiesto 404; správca
  organizácie (rola správy osôb) vidí aj kontakt. Podstránky modulu ďalej 404.
- 834: názov organizácie v hlavičke ustúpi poľu otázky.

**Overenie.** tsc, eslint (baseline), vitest, build; stránka z ozajstných
`Header`, `SectionsSheet`, `Breadcrumbs`, `AppNav` a `globals.css` — plachta
na Prehľade aj podstránke (1200, 834), poradie Tab (preskočenie → menu →
logo → pole), lišta a spodná plachta (390, Esc), bez JS (`<details>`,
„Menu" → `/more`); `/learning` vypnuté a čitateľská Knižnica vykreslené
so zamockovanými dátami, svetlá aj tmavá.

---

## 2026-09-30 — história otázok (ASK-historia-otazok)

**Rozhodnutia (Ján, 30. 9. 2026, H1–H4 v `docs/design/ASK-historia-otazok.md`,
a dve doplnené počas práce).**

- **H1** zdroj histórie je `evaluations`, nová kolekcia nie je. **Rozpor
  s repozitárom:** návrh počítal s `reviewer` ako „kto sa pýtal", ale
  `saveVerdict()` doň pri posudku zapíše hodnotiteľa (a `evaluation.ts`
  pritom tvrdí opak). Ján rozhodol: **nové pole `askedBy`** zapisované
  v `recordAnswer()`; staršie záznamy bez neho podľa `reviewer`, len kým
  neboli posúdené. Posúdené staršie záznamy sa v histórii neukážu — autor
  sa spätne nedá zistiť.
- **H2** `evaluations` idú do retencie, `answersMonths` (predvolene 12,
  1–60) v nastavení organizácie. **Doplnené:** kurované záznamy
  (`curation`) sa nemažú — je z nich overená odpoveď v indexe a podľa nich
  sa archivuje; po lehote im zmizne len väzba na osobu (`askedBy`,
  `reviewer`, `readerNoteBy`). Skrytie z histórie nie je výmaz.
- **H3** uložená odpoveď — kto sa pýtal a rola s hodnotením, inak 404.
- **H4** po `done` `replaceState` na `/ask/a/{id}`.
- **Pred nasadením schváliť s DPO** — zapísané v TODO; PR sa dovtedy
  nezlučuje.

**Čo sa spravilo.**

- `lib/askHistory.ts` (+ `askHistoryMatch.ts`): zoznam po stranách,
  hľadanie slov bez diakritiky (AND, v aplikácii — regex v Mongu
  diakritiku neignoruje), posledných 5 rôznych otázok, skrytie / vrátenie
  jednej aj všetkých (s rovnakým `hiddenAt`, aby „Vrátiť" vrátilo práve
  tie), `answerForViewer()`. Indexy `{companyCode, askedBy|reviewer,
  createdAt}`.
- `GET /api/ask/history`, `POST …/{id}/hide|unhide` pre plachtu; stránka
  `/ask/history` má serverové akcie — × aj „Vymazať celú históriu" (s
  potvrdením v adrese) fungujú bez JS. Oznam „Vrátiť" zmizne po 5 s.
- Plachta: „Nedávne otázky" / „Z vašich otázok", ↑/↓ + Enter otvorí
  uloženú odpoveď, × s „Vrátiť", odkaz „Celá história".
- `/ask/a/{id}`: rozloženie ako živá odpoveď, bez značiek, pás s dátumom
  a novým znením (`lib/savedAnswer.ts` — porovnanie začiatku účinnosti
  zdroja s dnes platným znením cez `effectiveVersion()`), „Opýtať sa znova".
- Retencia: `purgeAnswers()` v `runRetention`, `retention_log` s dôvodom
  `answers` (bez osoby). DPO nastaví lehotu v Ochrane údajov; `/privacy`
  má riadok o otázkach, `PRIVACY_NOTICE_VERSION` 30. 9.
- `docs/C2_…` činnosť 3: účel, kategórie, lehota.

**Počas práce opravené v kroku 2 (PR #192).**

- „Otvoriť v knižnici" viedol na `url` zdroja — to je originál mimo
  aplikácie. Zdroj nesie `documentId` a odkaz ide na `/documents/{id}`.
- Klient posielal pri uložení odpovede aj polohu `at` a API ju uložilo.
  Odrezáva sa — uložená odpoveď ju podľa Q1 nemá.

**Overenie.** Pozri PR — vykreslenie `/ask/history` a `/ask/a/{id}` so
zamockovanou databázou, plachta s históriou cez podstrčené API.

---

## 2026-09-30 — odpoveď v dvoch stĺpcoch (ASK-odpoved-dva-stlpce)

**Rozhodnutia (Ján, 30. 9. 2026, Q1–Q2 v `docs/design/ASK-odpoved-dva-stlpce.md`).**
Poloha značky `[n]` sa berie z okamihu, keď citácia prišla: `sseClient`
zapíše `at = text.length` a značka ide na najbližší koniec vety — bez zmeny
servera a schémy (Q1). Technické údaje sú zbalené a len pre roly
s hodnotením (Q2).

**Čo sa spravilo.**

- `sseClient`: `at` pri udalosti `citation`; k citáciám z `done` sa doplní
  podľa poradia (server posiela ten istý zoznam — `llmGenerator.ts`).
- `formatText`: `groupCitations()` (zlúčenie aj s číslom pre každú pôvodnú
  citáciu), `citationEnd()`, `sentenceStart()`, `markCitations()` — zarážky
  zo súkromnej oblasti Unicode vložené pred rozkladom na bloky.
  `FormattedText` z nich kreslí `<button class="cite">` a `span.cite-sentence`.
- `Answer.tsx` rozdelený na `AnswerBody` (karta) a `AnswerAside` (doslovné
  citácie, zdroje v kontexte, technické údaje). Citácia: číslo, úryvok,
  dokument · článok · znenie, „Otvoriť v knižnici" na `/documents/{id}`
  (citácia ↔ zdroj cez `chunkIndex + 1`). Zdroj preto nesie `documentId`
  (`buildSources`) — dovtedy mal len `slug` (stratový) a `url`, čo je
  originál mimo aplikácie; prvý pokus viedol odkaz práve tam. Pás vľavo odišiel.
  `default export` ostáva ako jeden stĺpec (testy, uložená odpoveď).
- `Search`: mriežka `.ask-layout` — ≥ 1180 px a citácie (alebo beh) → dva
  stĺpce 1fr / 400, pravý `sticky`; inak otázka a odpoveď, citácie,
  hodnotenie pod sebou. Prepojenie značka ↔ citácia delegovanými udalosťami
  (prejdenie, fokus, klik pripne); 640–1179 klik posunie na citáciu,
  < 640 `CitationSheet` zospodu s listovaním.

**Nefungovalo / poučenie.**

- **Skratky.** Prvý tvar konca vety („bodka a medzera") by značku postavil
  za „čl." v „čl. 18 ods. 2" — v predpisoch v každej druhej vete. Koniec
  vety je preto bodka, medzera **a veľké písmeno** (alebo koniec riadku).
- Citácia prichádza raz pred textom vety, raz za ním. Keď text pred `at`
  končí vetou (aj s medzerou za bodkou), patrí značka k nej, nie k ďalšej.
- `CitationSheet` mal `onClose` v závislostiach efektu — pri každom
  prekreslení `Search` (prejdenie myšou) sa efekt spustil znova a fokus
  skočil späť na značku. `onClose` je v `ref`.
- Overenie: stránka z ozajstných komponentov a `globals.css`, `/api/chat`
  nahradený prúdom udalostí s citáciami medzi vetami. 1200/1440 (dva stĺpce,
  pripnutie), beh s pribúdajúcimi citáciami, adaptér bez citácií (jeden
  stĺpec), 834 (posun na citáciu), 390 (spodná plachta, Esc), tmavá téma,
  fokus z klávesnice. Ozajstný model som nespúšťal.

---

## 2026-09-30 — otázka z hlavičky, `/ask` s behom (ASK-otazka-z-hlavicky)

**Rozhodnutia (Ján, 30. 9. 2026, Q1–Q4 v `docs/design/ASK-otazka-z-hlavicky.md`).**
Pole v hlavičke je **jediné miesto na otázku** — hero pole na `/ask` aj na
Prehľade robili to isté na troch miestach (Q3). V poli je **značka Continea
18 px** namiesto bubliny `ask` (Q1) — mení `ZAKLAD.md`, odchýlku B; poznámka
je tam. Z `/ask` odišli „Nevybavené žiadosti" (`PendingWidget`, D36 platilo
pre `/ask` ako úvodnú stranu) a úvod testovacieho rozhrania (Q2). V záložke
je „{stránka} · {organizácia}" namiesto „Contineo — testovacie rozhranie" (Q4).

**Čo sa spravilo.**

- `HeaderAsk.tsx`: pole 40 px / r20 / max. 600. Klik, fokus alebo `⌘K`
  otvorí na mieste plachtu `AskSheet.tsx` (textarea do 6 riadkov, Enter /
  Shift+Enter / Esc, počítadlo od 800, veta o odpovedaní, vzory, ktoré
  otázku vložia, neodošlú). Závoj je v `body` pod hlavičkou (z-index 9 < 10),
  hlavička ostáva nezatienená. Pod 640 px celá obrazovka s tlačidlom dole.
  Bez JS ostáva obyčajný `GET` formulár.
- `/ask?q=`: `Search` spustí beh pri pripojení (raz — `ref` proti dvojitému
  efektu v StrictMode). Nadpis je otázka, pod ňou „Upraviť otázku" a čas.
  „Upraviť otázku" je **`<label>` poľa v hlavičke**: klik pole zameria, fokus
  otvorí plachtu s otázkou — bez spoločného stavu medzi `layout.tsx`
  a stránkou. `/ask` bez `q`: nadpis, veta a plachta vložená do stránky; je
  to `GET` formulár, takže odošle aj bez JS.
- Hlavička odpovede „Odpoveď z dokumentov {skratka}".
- Favicon: `icon.svg`, `favicon.ico`, `apple-icon.png` z `web/app/` do
  `app/src/app/` — v aplikácii dovtedy neboli vôbec, hoci ich `proxy.ts`
  z presmerovania vynechával.
- Záložka: `lib/pageTitle.ts` — posledný krok cesty (sekcia) + názov
  organizácie, adresa z tej istej hlavičky ako cesta pod hlavičkou. Vlastný
  názov knižnice („Knižnica dokumentov — Contineo") odišiel.
- Preč: `PendingWidget.tsx`, `home.heading/intro`, `ask.placeholder/stop/
  searching/askAgain/askThis`, `overview.lede/askPlaceholder/ask/suggestions`
  a CSS `.ask-hero`, `.ask-field`, `.overview-ask`… **`pending.*` ostáva** —
  číta ho `lib/pending.ts`.

**Odchýlky od návrhu.**

- Veta v plachte: „Odpoveď sa skladá len z dokumentov **organizácie
  {názov}**." Návrh má genitív („zväzu"), ten sa z názvu organizácie
  poskladať nedá.
- Nadpis `/ask` bez otázky je „Opýtať sa", ale sekcia v ceste aj v záložke sa
  volá tak ako v navigácii („Voľné otázky").
- Prehľad nemá pod oslovením vetu „Traja ľudia od vás niečo čakajú" z rámu —
  taký súhrn dnes neexistuje; oslovenie ostáva samo nad KPI.

**Nefungovalo / poučenie.**

- Plachta na telefóne je `fixed` v hlavičke, ktorá je `sticky` so
  `z-index: 10` — spodná lišta (25) jej prekryla tlačidlo. Kým je plachta
  otvorená, lišta sa skryje (`body:has(.ask-sheet--overlay)`).
- Globálny prstenec fokusu (`:where(…textarea…):focus-visible`) kreslil rám
  okolo poľa vnútri plachty.
- Vypnuté tlačidlo pri prázdnom poli by bez JS zablokovalo vloženú plachtu
  na `/ask` — vypína sa až po načítaní skriptu.
- Overenie: stránka zložená z ozajstných `Header`, `HeaderAsk`, `AskSheet`,
  `Search`, `Answer`, `AppNav` a `globals.css` mimo repa; `/api/chat`
  nahradený prúdom udalostí v tom istom formáte (SSE), takže beh išiel cez
  ozajstný `sseClient`. 1440 / 834 / 390, svetlá aj tmavá, bez JS. Ozajstnú
  aplikáciu s modelom som nespúšťal — beh zapisuje hodnotenie do produkčnej
  databázy.

---

## 2026-09-30 — odkazy „← Späť" odišli, nesie ich cesta

**Rozhodnutie (Ján, 30. 9. 2026).** Po rozcestníku mali hlbšie stránky dve
cesty k rodičovi: pás cesty pod hlavičkou a vlastný odkaz „← Späť na …"
nad nadpisom. Odkaz sa ruší — cesta vedie na to isté miesto a navyše
ukazuje, kde človek je.

**Čo sa spravilo.** Odstránené z 24 stránok: knižnica (detail a úprava
normy, text, nové znenie, nová norma, trasa, priečinky, kurácia), Na
potvrdenie (detail), personalistika (pridelenie, jeho upozornenie,
Prideliť normy, pripomienky), osoby (detail, nová, import, pozvánka),
správa tenantov (nový, detail) a Vzdelávanie (kurz, certifikát, test,
výsledok, správa kurzu, test v správe). S nimi odišli importy `Link`,
ktoré tam iné použitie nemali, a trieda `.detail-back`.

**Čo zostalo zámerne.** Tlačidlá, ktoré sú **akciou po dokončení**, nie
orientáciou: „Späť na časť" vo výsledku testu, „Späť na kurz" pri
certifikáte a v jeho tlačovej verzii. A stránkovanie častí kurzu
(`.pnav` — „← Späť na kurz · Časť 2 z 5 · Ďalšia časť →"): je to pager,
jeho prvý odkaz nesie rovnováhu riadku a čítanie kurzu po častiach.

---

## 2026-09-29 — znenia na karte dokumentu, preindexovanie a oprava textu (D150)

**Čo sa spravilo.** Tri fázy na Jánovu otázku „pri starších zneniach nemáme
možnosť preindexovať“ (PR #183–#186).

- **Fáza 1 — karta ukazuje znenia podľa platnosti.** „Platné znenie“ = platné
  dnes (`effectiveVersion()`), nová karta **Pripravované znenie** pre novelu
  vopred, staršie len minulé. Rozdelené na `current` (zobrazenie) a `latest`
  (postup nového znenia).
- **Fáza 2 — `reindexVersion()`.** Preindexuje jedno znenie a dotkne sa len jeho
  úsekov; aktívne členenie ostáva jedno (naposledy zverejnené). V ponuke ⋯ pri
  každom znení „Preindexovať“, v Správe „Preindexovať všetky znenia“.
- **Fáza 3 — oprava textu platného aj pripravovaného znenia (D150, dodatok
  k ADR-007).** „Opraviť text“ pri znení nahrá jeho text do editora, blok opravy
  povie, ktoré znenie opravuje; minulé sa neopravuje (D78).
- Hlásenie o novej verzii portálu je všeobecné (Ján): „Obnovením stránky
  prejdete na ňu.“
- Naostro na `sfz:test_znenia`: karta, oba spôsoby preindexovania (bez zápisu),
  oprava interpunkcie v čl. 7 novely — dotkla sa len novely.

**Nefungovalo / poučenie.**

- **Chyba, ktorú nikto nehlásil:** karta aj `reindex()` a `fixText()` brali
  „platné“ ako naposledy zverejnené (`isActive`). Pri novele vopred karta
  ukazovala budúce znenie ako platné a dnes platné medzi staršími s vetou
  „Ľudia ich už nevidia“; preindexovanie a oprava by išli do budúceho znenia.
  Vzniklo to D143 (nahradené platí ďalej) — stránka pre čitateľa bola
  opravená, karta nie.
- `Date.now()` v render funkcii zhodila ESLint (čistota React) — nebolo ho
  treba: naposledy zverejnené, ktoré dnes neplatí a nemá koniec, je vždy novela.
- Editor je Toast UI (ProseMirror), nie `<textarea>` — naostro sa text menil
  kurzorom a klávesnicou.
- **V dôvode opravy som obrátil poradie** („bodkočiarka namiesto čiarky“ namiesto
  „čiarka namiesto bodkočiarky“). Je v `textFixes[]` aj v audite a nemení sa (D24).
- Bodka za „vyhovie“ z plánu v novele už bola — skúška prešla na čl. 7.

---

## 2026-09-29 — Prehľad ako rozcestník, bez stáleho menu (SHELL-rozcestnik)

**Rozhodnutie (Ján, 29. 9. 2026, Q1–Q5 v `docs/design/SHELL-rozcestnik.md`).**
Bočný panel z rána sa **ruší** a nekombinuje sa: od 640 px nie je stále menu
vôbec. Panel bral obsahu šírku a pôsobil ako administrácia/ERP; dve
navigácie by boli dvojnásobná údržba (Q1). Sekcie sú **dlaždice na
Prehľade** so skupinami Organizácia · Správa a jednou vetou, čo v sekcii je
(bežná osoba nevie, čo je „Reťaz dôkazov"). Na podstránkach stačí zvonček
so súčtom (Q2), hlavička ostáva bez menu (Q3), rýchle prepnutie je ikona
9 bodiek na začiatku **pásu cesty** s plachtou všetkých sekcií (Q5). `/more`
na telefóne má tie isté dlaždice (Q4). Cena, ktorú návrh priznáva: prepnutie
sekcie sú dva kliky a počty po sekciách na podstránke nevidno.

**Čo sa spravilo.**

- `lib/appNav.ts`: `sectionGroups()` (dlaždice), `breadcrumbs()` (cesta),
  `moreGroups()` = „Moje úlohy" + tie isté skupiny bez sekcií na lište.
  Z panela odišli `navGroups()`, `NavState`, cookie `nav`, udalosť hamburgera,
  `app/shellActions.ts` aj `lib/shellBack.ts`.
- `Breadcrumbs.tsx` (server, bez JS), `SectionsSheet.tsx` (`<details>`,
  s JS Esc, klik mimo, výber, zmena stránky, fokus), `SectionTiles.tsx`.
  `AppNav` je už len spodná lišta. `Header.tsx` je presne ako pred
  panelom. Ikona `grid` (3 × 3 plné bodky).
- Cesta sa skladá z **adresy**: serverový komponent ju od Nextu nedostane,
  podáva ju `proxy.ts` v hlavičke požiadavky `x-contineo-pathname` (nastavuje
  ju vždy nanovo, klientovu prepíše). Názvy hlbších krokov dodáva stránka —
  `AppShell` dostal `title` a `trail`; doplnené na každej hlbšej stránke, testy
  Vzdelávania berú kurz, časť a test z `loadTestContext()`.
- Prehľad: hero → KPI → dlaždice → „Pre vás" (panely 2 × `minmax(0,1fr)`,
  rovnaká výška, odkaz na celý zoznam v pätičke). „Celá knižnica" sa kreslí
  len správcovi obsahu — `/library` je obrazovka správy a ostatným by
  skončila na 404 (dovtedy ju dostal každý, keď panel niečo skrýval).

**Odchýlky od návrhu.**

- Popisy „Na posúdenie" a „Ochrana údajov" v `T` z `.html` nesedeli s tým,
  čo tie sekcie sú: posúdenie je fronta **odpovedí**, ktoré niekto označil
  ako nesprávne (nie nové znenia), ochrana údajov je výkaz právnych základov
  a námietky (nie žiadosti dotknutých osôb). Vety sú podľa obrazoviek.
- Na 834 px sú dlaždice **3 v rade**, nie 2: `minmax(250px, 1fr)` z návrhu
  na 800 px obsahu dá tri. Rám ich kreslí rovnako, dvojku tvrdí len text.
- Hero s poľom otázky na Prehľade ostáva (PREHLAD.md); rám ho nekreslí.
- i18n kľúče sú ploché (`groupMain`, `allSections`, `desc.*`) ako zvyšok
  `nav`, nie `nav.group.main`.

**Nefungovalo / poučenie.**

- Závoj plachty je v kontexte pásu (`z-index: -1`) a pozadie pásu sa kreslí
  úplne dospodu — pás bol zatienený spolu s obsahom. Pozadie pri otvorení
  nesie `::before` s `z-index: 0`; prvý pokus so `-2` ho dal **pod** závoj.
- `/more` nemá rodiča s `gap` ako `.overview`, skupiny dlaždíc sa lepili.
- Overenie: stránka zložená z ozajstných `Header`, `Breadcrumbs`,
  `SectionsSheet`, `SectionTiles` a `AppNav` s ozajstným `globals.css` mimo
  repa (Prehľad je náhrada so skutočnými triedami, dáta nie sú z databázy).
  1440 / 834 / 390, Prehľad, `/hr`, `/hr/assign`, `/more`, detail s dlhým
  názvom, plachta otvorená, personalista aj bežná osoba, svetlá aj tmavá,
  bez JS. Ozajstnú aplikáciu s prihlásením som nevidel.

---

## 2026-09-29 — bočný panel namiesto pásu (SHELL-bocny-panel)

**Rozhodnutie (Ján, 29. 9. 2026, Q1–Q4 v `docs/design/SHELL-bocny-panel.md`).**
Na desktope je jediný tvar navigácie — **bočný panel**; pás `topbar` sa ruší,
nie ponecháva ako druhý variant. README (návrh) aj `DESIGN_GAP.md` hovorili
„oba, default `topbar`" — to platilo pre šesť položiek, dnes ich je 10–14,
pás musel byť textový (PR 7) a aj tak prepadal do „Viac N". „Na schválenie"
patrí do „Moje úlohy" (aj na `/more`). Na 640–1023 px lišta ikon +
vysúvanie. Zbalenie je voľba zariadenia v cookie `nav=rail|wide` — TODO
„uložiť variant navigácie na osobu" sa zatvára ako zbytočné.

**Čo sa spravilo.**

- `lib/appNav.ts`: `navGroups()`, `NavState`/`normalizeNavState()`,
  `NAV_COOKIE`, `NAV_DRAWER_EVENT`; `/more` má skupinu „Moje úlohy".
  Odišli `NavLayout`, `normalizeLayout()`, `STRIP_DEFAULT_VISIBLE` a
  `?layout=` z 20 stránok aj z `libraryFilters`.
- `AppNav.tsx`: panel so skupinami, zbalenie formulárom so serverovou akciou
  (`app/shellActions.ts`, návrat podľa `Referer` len na ten istý hostiteľ —
  `lib/shellBack.ts`), s JS okamžite a cookie zapíše prehliadač. Vysúvanie je
  `<details>`, s JS Esc, klik mimo, zmena stránky a návrat fokusu.
- `AppShell` číta cookie na serveri. `SkeletonShell` sa presťahoval do
  vlastného súboru a kreslí obrys panela v tej istej šírke.
- `Header.tsx`: hamburger na 640–1023 px — udalosť na `window` (hlavička je
  v `layout.tsx`, panel v `AppShell`), bez JS odkaz na `/more`.
- Ikony `fold`, `unfold`, `burger` z rámu v `Icon.tsx`.

**Nefungovalo / poučenie.**

- **Popis v lište ikon bol orezaný.** Zoznam panela má `overflow-y: auto`
  a to núti aj `overflow-x` — všetko, čo z panela vytŕča, je odseknuté.
  Popis je preto jeden, `position: fixed`, a umiestni ho skript pri
  prejdení myšou aj fokuse.
- `SkeletonShell` v `Skeleton.tsx` s `next/headers` zhodil build: ten modul
  načítava aj klientsky `Answer.tsx`. Kostra shellu má vlastný súbor.
- Hlavička má 56 px **+ 1 px linky** — sticky panel s číslom 56 z rámu bol
  o pixel vyšší než okno. Je 57.
- Na 834 px s cookie `wide` mal panel 236 px: `.app-panel.is-wide` má vyššiu
  špecifickosť než `.app-panel` v `@media`.
- Hlavička nad panelom ide cez celú šírku (logo pri ľavom okraji ako v ráme),
  centrovaná na 1240 px by logo od panela odsunula.
- **Otvorené:** knižnica má na 1440 px s rozbaleným panelom o 236 px menej
  (obsah 1204 px). Deväťstĺpcová tabuľka potrebuje ~1060 px vedľa panela
  filtrov 250 px — pravdepodobne sa nezmestí a zroluje sa vo
  `.doc-table-wrap`; so zbaleným panelom áno. Treba pozrieť na náhľade.
- Overenie: stránka zložená z ozajstných `Header` a `AppNav` s ozajstným
  `globals.css` mimo repa (router Nextu a serverová akcia nahradené),
  1440 rozbalený aj lišta, 834 lišta aj vysunutý, 390, svetlá aj tmavá, bez JS.

---

## 2026-09-29 — Prideliť normy: dva stĺpce a hľadanie (HR-pridelit-normy-hladanie)

**Čo sa spravilo.**

- Podklady uložené do `docs/design/HR-pridelit-normy-hladanie.*`.
- `PeopleSearch` je teraz všeobecný `ListSearch` (`kind: "people" |
  "documents"`). `PeopleSearch` aj `PeopleSearchView` majú to isté rozhranie,
  pribudol `DocumentSearch`. Texty si komponent berie z i18n podľa druhu,
  lebo zo servera sa funkcie poslať nedajú.
- `AssignForm.tsx`: `AssignFinish` (súhrn, zastaraný dopad, „Prideliť N
  ľuďom") a `AudienceAll` (stlmenie pri „Všetkým"). Výber čítajú z
  `FormData` celého formulára. Polia patria trom rôznym komponentom a
  spoločný majú len formulár.
- Poradie: `assignOrder.ts` (normy podľa `effectiveFrom` zostupne, osoby
  podľa `surname`, rezervne `splitFullName`). Súhrn: `assignSummary.ts`,
  test stráži, že rozklad publík je ten istý ako v
  `audienceFromSelection()`.

**Nefungovalo / poučenie.**

- `MultiSelect` pridáva a odoberá skryté polia bez udalosti, a čip × aj
  Enter v `ListSearch` menia políčko len cez stav. Súhrn preto počúva aj
  `MutationObserver` a `ListSearch` po zmene výberu vyšle `change`.
- Zastaraný dopad sa porovnáva **len podľa publika**. Dopad je počet ľudí
  a zmena noriem ho nemení. Podpis výberu, pre ktorý sa dopad počítal,
  skladá server z tej istej adresy ako `impact`.
- `clientLabels.test` (žiadny prop klientskeho komponentu nevracia string)
  zachytil dve vnútorné funkcie s podpisom `=> string`. Boli to falošné
  poplachy, ale obe sa dali napísať jednoduchšie.
- Kompilátor Reactu odmietol ref v `useCallback`. Formulár sa preto hľadá
  podľa `id`. React je 18, takže `inert` sa nastavuje cez vlastnosť v efekte.
- Pri skúške v prehliadači trafil klik podľa súradníc pri emulácii 1440
  zaškrtávacie políčko osoby a Enter na ňom natívne odoslal formulár.
  Nebola to chyba poľa hľadania. Skúšať treba s fokusom nastaveným priamo.
- Overenie: stránka zložená z ozajstných komponentov a `globals.css` mimo
  repa, 1440 svetlá, 390 tmavá a bez JS. Ozajstnú `/hr/assign` s dátami
  treba pozrieť na náhľade.
- Zlúčené ako PR #187. Ján 29. 9. potvrdil všetky štyri otázky Q1–Q4
  („1, 1, 1, 1"): výnimka šírky pre `/hr/assign` je zapísaná v `HR.md`,
  filter, tlačidlo s počtom a stlmenie ostávajú.

---

## 2026-09-29 — pole hľadania a filtre podľa KNIZNICA.html

**Čo sa spravilo.**

- Ján poslal rám 1 z `KNIZNICA.html`: implementácia poľa hľadania a filtrov
  sa od neho líšila, a nielen v knižnici.
- Nový `SearchStrip` (pás 36 px, lupa vnútri, tvar ako `.header-search`)
  v knižnici, adresári a osobách. Tlačidlo „Filtrovať" je už len pre
  čítačku.
- Knižnica: lišta je pole · „Filtre N" (pod 1024) · „+ Podmienka" ako
  prerušovaný čip 28 px. Čipy filtrov sú riadok pod lištou v tvare z rámu
  (28 px, r6, 12 px).

**Nefungovalo / poučenie.**

- Implementácia mala lupu ako samostatný prvok **pred** poľom
  s vlastným rámikom a v adresári aj osobách pri nej ostali dva
  protichodné komentáre („značka, nie lupa" a hneď pod ním „lupa, nie
  značka"). Oprava odchýlky B z 22. 9. zmenila ikonu, ale tvar poľa nie.
- Čipy boli v lište medzi poľom a „+ Podmienka", takže pri filtri
  odtlačili podmienku na ďalší riadok. Rám ich má pod lištou.
- Audit v organizácii dostal ten istý pás v nasledujúcom PR. Ján ho
  správne zaradil medzi hľadanie v zozname: aj keď rám audit nekreslí,
  pravidlo zo ZAKLAD (odchýlka B) platí pre každé hľadanie v zozname.
  V pôvodnom PR som ho nesprávne nechal bokom.
- Stránku `/hr/evidence` som nesprávne nazval „výkaz HR". V návrhu je to
  **Reťaz dôkazov**; výkaz potvrdení je `/hr`. Jej filtre (Osoba + Stav
  s popismi, `.evidence-filters`) sú podľa `HR.html` a ostávajú.

---

## 2026-09-29 — staršie znenia ako zoznam (DETAIL-starsie-znenia)

**Čo sa spravilo.**

- Podklady z Claude Design uložené do `docs/design/DETAIL-starsie-znenia.*`.
- `library/[id]`: staršie znenia sú karta `.older` so zoznamom. PDF je vidieť
  priamo, ostatné úkony sú v ⋯ (`<details>`). Panel sa otvára pod riadkom
  a zoznam ukazuje tri znenia, zvyšok je za `?older=all`. Úkony pri znení
  (`versionPanels`) sa teraz skladajú na jednom mieste pre kartu platného
  znenia aj pre ⋯, takže sa pravidlo „odvolanie len HR s potvrdeniami“
  nemôže rozísť.
- Q1 a Q2 z rámu ostávajú otvorené: zmena zodpovednej osoby zostáva v ⋯
  a `effectiveTo` sa zobrazuje ako doteraz.

**Nefungovalo / poučenie.**

- Pilulky v karte platného znenia sú celé vety („Znenie nemá určenú
  zodpovednú osobu."); do riadku sa nezmestia. Podmienky a `.tag--draft` sú
  rovnaké, texty sú krátke tvary z rámu (`older.responsibleMissing`…).
- `?older=all` sa drží aj v odkazoch úkonov a vo „Zavrieť", inak by sa po
  otvorení panelu na štvrtom znení zoznam znova zbalil.
- Karta nesmie mať `overflow: hidden`, ponuka ⋯ pri poslednom riadku by sa
  orezala. Zaoblenie spodku preto nesie posledný riadok.
- Vzhľad sa overoval na stránke vykreslenej mockmi z `libraryDetailFlow`
  (mimo repa) na 1440/834/390. Živé dáta treba pozrieť na náhľade.

---

## 2026-09-29 — hľadanie v zozname osôb (KOMPONENT-hladanie-osob)

**Čo sa spravilo.**

- Podklady z Claude Design (`KOMPONENT-hladanie-osob.md/.html`, rozhodnutia
  Q1–Q3 z 29. 9.) uložené do `docs/design/`.
- Nový klientsky obal `PeopleSearch` okolo `.approval-people`; čistá logika
  (filter, zvýraznenie, klávesy) v `lib/peopleSearch.ts`. Použitý
  v `ResponsiblePicker` (prepínač aj `multiple`), v príprave znenia
  (`library/[id]`) a v `ApprovalPanel`. Texty `people.search.*` v sk/cs/en.
- `/hr/assign` „Komu" (Q3) je zámerne mimo — samostatný krok.

**Nefungovalo / poučenie.**

- **`hidden` na riadku by nič neskryl:** `.approval-person { display: flex }`
  prebije predvolené pravidlo prehliadača pre `[hidden]`. Treba výslovné
  `.approval-person[hidden] { display: none }`.
- **Povinný prepínač v skrytom riadku:** prehliadač nemá kde ukázať „vyber
  osobu" a formulár mlčky neodíde. `onInvalid` preto hľadanie zruší.
- Zvýraznenie sa skladá po znakoch, nie `fold()` celého textu — pozície
  musia sedieť s pôvodným textom aj pri znakoch, ktoré sa zložia na dva.
- Vybraný riadok sa podfarbuje cez `:has(> input:checked)`, nie triedou
  `is-on` z rámu — funguje aj bez skriptu.
- Testy bežia v Node bez DOM: vykreslenie je oddelené do bezstavového
  `PeopleSearchView` a overuje sa `renderToStaticMarkup`.
- Stiahnutie podkladov: DesignSync bez autorizácie a Claude Design za
  prihlásením; súbory sa nakoniec čítali cez prihlásený prehliadač.
- **Fokus po zrušení hľadania:** „Zrušiť hľadanie" aj × v poli po kliknutí
  zmiznú a fokus padol na `body`. Našlo sa až pri skúške v prehliadači;
  fokus sa teraz vracia do poľa.
- Živá skúška na `sfz.localhost` nevyšla (prihlásenie sa v paneli
  nedržalo), komponent sa preto skúšal izolovane: zbalený s ozajstným
  `globals.css` na testovacej stránke mimo repa. Overené písanie, Enter
  pri troch aj jednom výsledku, ↓, Esc, × na čipoch, odoslanie so skrytým
  zaškrtnutým, povinný prepínač v skrytých riadkoch, režim bez JS a 390 px.
  Na stránke knižnice to treba ešte pozrieť na náhľade z Vercelu.
- **„Komu" v `/hr/assign` (Q3)** ako druhý PR nad prvým: políčka
  `audience=person:<e-mail>`. Je to to isté publikum, aké vzniká z napísanej
  adresy, takže na serveri stačilo prijať `person:` v `audienceFromSelection()`.
  Schéma, pridelenie ani súhrn dopadu sa nemenili a návrat s chybou vráti výber
  cez tú istú adresu. Pole na adresy ostalo na vloženie zoznamu z tabuľky.

---

## 2026-09-29 — asistent odpovedá podľa znenia platného k dňu otázky (ADR-024)

**Čo sa spravilo.**

- Celý plán „Asistent: znenia v indexe" (9 krokov) za jeden deň, PR #170–#176,
  rozhodnutia v **ADR-024** (D144–D149).
- **Atlas (kroky 0–3):** zmazaných 1 392 osirelých úsekov (70 % textu v indexe;
  záloha v `app/data/backup/`), príznak `superseded` na úsekoch, do indexov
  `versionId`, `superseded`, neskôr `sourceType`, `sectionKey` von. Indexy sa
  menili **na mieste** (`atlas_init.mjs --upravit`) — trikrát bez výpadku.
- **Hľadanie (4):** úseky podľa znení platných k dňu, počítaných z `documents`
  cez `effectiveVersion()`, nie podľa `isActive`; overené odpovede len pre
  dnešok. Výsledky pri otázke na dnešok zhodné so stavom pred zmenou.
- **Model a zdroje (5):** znenie a účinnosť pri úseku, deň odpovede v pokyne,
  znenie pri zdroji aj v hodnoteniach.
- **Deň otázky (6):** pravidlá pri každej otázke, model ako záloha, štítok nad
  odpoveďou. **Porovnanie (7):** dvojica znení, po článkoch, najviac 8
  podrobne.
- **Skúška (8):** `sfz:test_znenia` s tromi zneniami — koncepty skriptom
  (`npm run seed:versions`), predložil a zverejnil Ján, schválila Michaela
  Žikavská. `npm run versions:questions`: 6 z 6.

**Nefungovalo / poučenie.**

- **Skúška na živých dátach našla, čo testy nie.** Rok v otázke prepol
  hľadanie do fulltextu (heuristika berie rok za kód normy) — dátum sa teraz
  z otázky vyberá. Automatické označenie znenia (ADR-016) už nesie dátum,
  takže štítok ukazoval „znenie znenie účinné od … · účinné od …". Model
  písal o minulej zmene v budúcom čase. Prvý pokyn pridával nevyžiadanú
  „Poznámku k účinnosti". Všetko opravené, ale až po behu naostro.
- **`publish()` má schvaľovaciu bránu** — v pláne kroku 8 som tvrdil opak.
  Chyba plánu, nie kódu; Ján volil cestu cez kartu. Druhá prekážka až na
  karte: **sám seba schváliť nemožno**, schvaľovateľ dostane upozornenie —
  rozhodnutie o kolegovi patrilo Jánovi.
- `sfz:test_onboarding` sa k asistentovi nedostane: celý text v jednom
  riadku → chunker ho uloží ako preambulu a preambuly hľadanie vynecháva.
- Automatický režim zablokoval úpravu indexu v kroku 4; spustil ju Ján.
- `atlas_check.mjs` hlásil počas úpravy na mieste „dotazy vrátia prázdno",
  hoci stará definícia odpovedala — opravené (`queryable`, `mainIndex`).
- Porovnanie pri dokumente s jediným znením ťahalo celé texty (594 ms) —
  texty sa načítajú až keď je čo porovnať (27–52 ms).
- Kontrola `npm run check` hlásila Jánove roly `dpo` a `learning-admin` ako
  neznáme — zoznam v kontrole zaostal za `ASSIGNABLE_ROLES`.
- Prepis otázky modelom trvá až 3,7 s — nesúvisí s plánom, zaťažuje čas po
  prvý token (D9).

---

## 2026-09-28 (večer) — právny základ už v príprave (ADR-023)

**Čo sa spravilo.**

- Krok 3 z `NEXT.md`: návrh s piatimi otázkami, Ján odpovedal áno / áno /
  zostane / áno / áno. **ADR-023** (D139–D142), tri commity na vetve
  `claude/lucid-curie-9giv6d`.
- Pole `draftLegalBasis` na koncepte; `publish()` ho prenesie do znenia
  (`legalBasisFromDraft()`), história nesie `inPreparation`.
- `/documents/[id]`: karta pripravovaného znenia pre zodpovednú osobu aj pri
  dokumente, ktorý by inak nevidela; karta pre zverejnené, ešte neúčinné
  znenie. Knižnica: stav základu v krokoch 1–3, formulár pre náhradníka.

**Nefungovalo / poučenie.**

- **Medzera, ktorú nikto nehlásil:** upozornenie zo zverejnenia posielalo
  zodpovednú osobu na stránku, ktorá formulár na základ pri znení s budúcou
  účinnosťou neukázala (`effectiveVersion()`). Opravené v tom istom kroku.
- Vedľajšie zistenie `publish()` vyradí staré znenie hneď — potvrdené testom
  a **opravené v tom istom PR (D143)**. Pôvodne som navrhoval zmenu
  v `publish()`; pri čítaní kódu vyšlo, že štyri miesta hľadajú „prvé
  aktívne znenie" ako „posledné zverejnené" a preindexovanie by siahlo na
  staré. Oprava je preto v `effectiveVersion()` — dáta už správny koniec
  platnosti mali, len ho výber ignoroval.
- Ján schválil plán „asistent a znenia v indexe" (TODO, 9 krokov); krok 0
  (Atlas) čaká na neho.
- `npm ci` v cloudovej session padol na 403 pre `cdn.sheetjs.com` (balík
  `xlsx`); závislosti sa nainštalovali v kópii mimo repa s `xlsx` z registra.
- `publish()` nemá test úspešného zverejnenia (chunker, kolá) — prenos
  základu je preto čistá funkcia testovaná samostatne.

---

## 2026-09-28 — ochrana údajov podľa organizácie, pozvánky odoslané

**Čo sa spravilo.**

- **ADR-021** (Ján ako DPO): záznamy vzdelávania majú lehotu dokladov,
  podrobnosti (odpovede, úseky videa) sa orežú rok po dokončení kurzu.
  Anonymizáciu certifikátu Ján **zamietol** — vydaný certifikát platí
  a drží sa kvôli archivácii (D132). Retencia v kóde (#157), beží ako výkaz.
- **Osoby:** stav „Nová" po importe, „Pozvaná" až po odoslaní pozvánky
  (odvodené z `invitationSentAt`); pozvánka aj zo zoznamu osôb.
- **Pozvánka:** odkaz na `/privacy`; univerzálny text „{Právny názov} vás
  pozýva do {Názov portálu}"; v nastaveniach blok „Názov portálu" spojený
  s prevádzkovateľom. SFZ premenovalo portál na „Intranet SFZ".
- **`/privacy`:** Vzdelávanie a pohlavie (DPO schválil 28. 9.), odkaz
  v pätičke; **ADR-022** — krajina sídla (úrad, zákon o archívoch),
  sprostredkovatelia z profilu adaptérov, lehoty organizácie na `/dpo`
  (tie isté čísla číta mazacia dávka), doplnkový text DPO, verzia textu
  podľa organizácie.
- **Pozvánky odišli:** 146 hromadne 16:41 (+1 kolegovi), bez chyby; do
  hodiny sa prihlásilo 8 ľudí.

**Nefungovalo / poučenie.**

- **Stará karta = stará verzia.** Kolegovi prišla pozvánka so starým
  textom hodinu po nasadení nového: karta otvorená pred nasadením posiela
  akcie verzii, z ktorej sa načítala (Vercel skew protection). Overené
  v logoch Vercelu podľa `deploymentId`. Pribudla hláška „Je dostupná nová
  verzia — Obnoviť" (`VersionNotice`, `/api/version`). Hromadné pozvánky
  už obslúžila nová verzia (dd04697) — tiež overené v logoch.
- Pri návrhu D131 som počítal so zmazaním celého sledovania videa; až pri
  kóde vyšlo, že dokončenie časti sa z neho odvodzuje. Orezávajú sa len
  úseky, `reachedAt` zostáva — ADR doplnené.
- Pohlavie sa najprv volalo „oslovenie"; Ján ho prepol, lebo poslúži aj
  štatistikám. Pole nemalo dáta, premenovanie bez migrácie.
- Pri veľkej záťaži stroja (load ~100) padali tri staré testy na 5 s
  limite importu stránky — aj bez zmien. `--maxWorkers=3` prejde celé.
- V odpovediach nehlásiť kroky rituálu, ktoré nič nenašli (Ján: „toto nám
  treba?").

## 2026-09-27 (5) — Vzdelávanie L0 až L3 v produkcii; PDF certifikátu; pohlavie osoby

**Čo sa spravilo.** Modul `learning` (ADR-018) prešiel od kostry po
certifikáty za jeden deň, v poradí L0 → L1 → L2 → L3, jeden rám z Claude
Design = jeden PR (#130–#153). Pre SFZ je zapnutý, Ján má rolu
`learning-admin`, indexy vytvoril `learning_init.mjs`.

- L1: smart:tagy (premenovanie aj zlúčenie všade — rozhodnutie Jána
  MANAGE Q1 = B), kurzy s verziami, zápisy, odvodený postup (D119),
  video s povinným dopozeraním (Range 206), obrazovky študenta a správcu.
- L2: banka otázok (aj obrázky a videá v otázkach), testy ako recept
  (sekcie = filter + počet), pokus so serverovým časom a autosave,
  výsledky len pre zodpovedné osoby (D121).
- L3: certifikát pri dokončení (znova overené z udalostí), číslo
  `SFZ-2026-0001`, overenie `/verify/…?h=` bez mena, odvolanie s dôvodom,
  tlač A4 a **PDF s QR** (Ján: áno závislostiam `pdf-lib`, fontkit,
  `qrcode`; rate limit na `/verify` nie).
- **Pohlavie osoby** (`persons.gender`): najprv „oslovenie" kvôli
  „absolvoval / absolvovala", po Jánovej otázke prepnuté na pohlavie —
  poslúži aj na štatistiky. Pole nemalo dáta, preto bez migrácie.

**Nefungovalo / poučenie.**

- `@pdf-lib/fontkit` so `subset: true` z Noto stratil znaky (z „CERTIFIKÁT"
  zostalo „CER"). Písma sú preto orezané vopred cez `pyftsubset` a vkladajú
  sa celé (`app/assets/fonts/README.md`). Chyba bola vidieť až na obrázku
  PDF — test s čítaním textu cez pdfjs ju teraz chytí.
- Next nepovolí `react-dom/server` v aplikácii — značka Contineo pre PDF je
  reťazec SVG hneď pod komponentom `ContineoMark`.
- Tlačová stránka A4 pretekala na telefóne do strany (1154 px). Vidno to
  len pri 390 px; odteraz sa každá „pevná" stránka skúša aj na mobile.
- Overovacia adresa v PDF sa berie z domény organizácie, nie z hlavičky
  `host`: lokálny server píše do ostrej databázy a `sfz.localhost` by na
  uloženom PDF zostal navždy.
- Slovenčina: „percentuálnych bodov", nie „percentných" (Ján) — aj s tvarmi
  1 / 2–4 / 5+.
- `sed -E` na macOS nepozná `\b` — premenovanie `salutation` → `gender` prešlo
  len čiastočne; dorobené cez `perl -pi`.

## 2026-09-27 (4) — import osôb SFZ hotový; hľadanie v náhľade; upratovanie

**Import prebehol.** Ján nahral opravený hárok (2. verzia Excelu): 153 osôb
(bez `spravca.letko@`, `mailgateway.issf@`, `misko@naraznicek.sk` a technických
kont z hárku „Vynechané"). Náhľad ukázal 150 nových + 3 existujúce na
doplnenie, zápis prešiel — „všetko ok, celý import". 22 ľudí z
`@sfzmarketing.sk` je v tenante SFZ ako `employee` (Ján neurčil inak).
Ján sám v exporte nie je (iný typ licencie než Basic/Standard) — vie o tom.

**Hľadanie v náhľade (PR #151).** „Seba nevidím" bola prvá otázka nad
tabuľkou so 150 riadkami; filter podľa stavu na ňu neodpovedá. Pole
„Hľadať v mene alebo adrese" sa kombinuje s filtrom. Druhý worktree
(`import-search`) podľa ADR-020, po zlúčení odstránený aj s vetvou.

**Upratovanie dvoch sessions naraz.** Toto „Poupratuj" ide cez worktree
`chore/poupratuj-import` a PR, lebo druhá session upratuje learning L3 v tom
istom čase — `NEXT.md`, devlog a changelog sa zrazia; kto zlučuje druhý,
rieši konflikt „ponechať oboje".

## 2026-09-27 (3) — náhľad importu ako tabuľka; prvý worktree

**Zadanie.** Ján ukázal screenshot náhľadu importu (155 e-mailov oddelených
čiarkou): „vyzerá strašne". Chcel tabuľku s farebným rozlíšením, čo pribudne
a čo sa mení.

**Ako sa to spravilo.** Nie len vizuál. Aby náhľad vedel povedať *čo* sa
zmení, musel počítať to isté, čo zápis — preto z `upsertPersons()` vznikla
čistá `planChanges(existing, row, mode, now)` a `previewImport()` vracia
plán po riadkoch (`RowPlan`: stav + zmeny „pred → po"). Skript aj obrazovka
ho ukazujú. Jedna funkcia = jedna pravda; predtým mal náhľad vlastnú,
hrubšiu logiku („existuje/neexistuje").

**Rozhodnuté (ADR-020).** Ján nechal na mňa, či worktree po zlúčení
odstrániť a či ho zaviesť ako pravidlo: áno, oboje. Vlastná vetva bez
vlastnej pracovnej kópie problém z rána nerieši. Odstránenie ide spolu
s vetvou podľa existujúceho pravidla o automatickom mazaní po zlúčení.

**Nefungovalo / poučenie.**

- Pri zlúčení `origin/main` do vetvy (PR #147 medzitým pridal CSS
  certifikátov) git zaradil zatvárajúcu `}` môjho `@media` bloku do
  spoločnej časti konfliktu; „ponechať oboje" bez kontroly zátvoriek by
  rozbilo CSS. Odteraz po každom konflikte v `globals.css` počítať `{`/`}`.
- Prvé testy `planChanges()` padli na mojich fixtures, nie na kóde:
  `resolveName()` z celého mena odvodí aj `givenName`/`surname`, takže
  „existujúca osoba" bez nich vyzerala ako osoba s prázdnymi poľami.
- Druhá session bežala na vetve `learning-l3-certificates` s rozrobeným
  `i18n.ts`. Podľa nového pravidla v `CLAUDE.md` som nešiel cez `checkout`
  (jedna pracovná kópia by to nevyriešila), ale cez **`git worktree`**
  v `.worktrees/import-preview` (vylúčené v `.git/info/exclude`,
  `node_modules` symlinkom). Prvýkrát v tomto repe; funguje — build, testy
  aj lint bežia v worktree nezávisle.
- `do shell script` v Control your Mac má časový strop — celá sada testov
  + build sa musí spustiť cez `nohup` a čítať z logu.

## 2026-09-27 (2) — import osôb SFZ: pravidlo pre existujúcich (ADR-019)

**Zadanie.** Založiť 155 zamestnancov a spolupracovníkov SFZ z licenčného
zoznamu M365 (hárok „Na import do contineo"). Súbor `sfz-osoby-import.csv`
(Meno, Priezvisko, Email, Pozicia = Title + Department z exportu; oddelenie
zámerne vynechané — je to číselník, zaradí sa ručne). Náhľad proti databáze:
152 nových, 3 existujúci, 0 chybných. Samotný import spúšťa Ján na obrazovke.

**Čo sa našlo po ceste.**

- `scripts/import_persons.mjs` importoval `riadokNaOsobu`, `DOVODY`, `ALIASY`
  — názvy, ktoré po premenovaní knižnice do angličtiny (`20800fc`) už
  neexistovali. Skript teda od toho dňa padal; obrazovka bola v poriadku.
  Opravené, pribudol `--org=KOD` (skript nemá prihláseného človeka, od
  ktorého by organizáciu vzal).
- Otázka k vete „Prázdna bunka v stĺpci, ktorý súbor má, hodnotu vymaže"
  odhalila dve veci: že import je pre existujúcich nebezpečný predvolene, a že
  `department`/`startDate` išli do `$set` ako `undefined` → driver ich uložil
  ako `null`. Dokumentácia sľubovala „chýbajúci stĺpec sa nedotkne", kód to
  pri dvoch poliach nedodržal.

**Rozhodnutie (ADR-019, D124–D126).** Prvý návrh bol tvrdo preskočiť
existujúcich; Ján ho upravil na „doplniť len prázdne polia, ako pri Entra" —
a prepis nechať ako výslovný prepínač. Je to lepšie pravidlo: bezpečné
predvolene, a doplnenie chýbajúcich údajov je práve ten častý prípad, o ktorý
by tvrdé preskočenie prišlo.

**Prevádzková poznámka.** Z Cowork VM sa Atlas nedosiahne (SRV dotaz padá);
náhľad aj testy bežali cez Control your Mac. Popri tom v repe beží druhá
session na learning module (necommitnuté zmeny v `i18n.ts` a inde) — commit
tejto zmeny berie z `i18n.ts` len vlastné hunky, cez `git apply --cached`.

## 2026-09-27 — Vzdelávanie ako modul platformy: ADR-018 (bez kódu)

**Čo sa rozhodlo.** LMS (ClubUp) bude **modul `learning`** tej istej
platformy, nie samostatný produkt s prepojením. Plán zo 17. 9. ležal
odložený za onboardingom; dnes sa otvoril, prešiel hĺbkovou analýzou
a stal sa ADR-018 s rozhodnutiami D117–D123. Onboarding beží ďalej
v druhej session — preto sa `tracks.ts` nedotýkam a modul zostane pre SFZ
vypnutý, kým Ján nepovie.

**Čo stálo za rozmyslenie.**

- **ClubUpový strom sa neprebral.** ClubUp má Kurz → Úroveň → Téma → Modul →
  Časť a uložený `Progress`. Ján to zjednodušil na **plochý kurz → časti**,
  téma je číselník, úrovne sú **trasy** (4 trasy, jedna na úroveň). Contineo
  k tomu dodá D27 — stav sa odvodzuje z udalostí (zápis, dokončenie časti,
  pokus, certifikát), nič sa neukladá ako príznak.
- **Testy nie sú súčasť kurzu, ale služba platformy** s bankou otázok
  a smart:tagmi `Kľúč: Hodnota`. Test je *recept* (sekcie = filter tagov +
  počet), otázky sa losujú, odpovede miešajú, pokus si uloží snímky. Test sa
  prideľuje ako hotový — k časti kurzu, neskôr aj ako krok trasy (O18, po
  dohode s onboardingom, lebo to mení `/documents` a ADR-005).
- **HR skóre nevidí.** Výsledok testu je hodnotenie osoby; vidia ho
  menovite zodpovedné osoby testu (ako schvaľovatelia znenia, D69), nie rola.
- **Video ako pri knižnici**: GridFS do 25 MB (`fileStore.ts`, po kúskoch),
  adaptér S3/Azure až pri prvom zákazníkovi s dlhými videami. Vercel Blob
  som navrhol omylom — v projekte nie je; Ján to zachytil.
- **Dizajn ide cez Claude Design nad ZAKLADOM** — zadanie
  `docs/design/LEARNING-zadanie.md` (časť A raz, časť B po ráme).

**Čo nevyšlo.** `git status` z pripojeného priečinka nechal v repe
`.git/index.lock` (mount nevie mazať) a commit cez Control your Mac
spadol. Riešenie: git len cez Mac shell; zámok sa zmazal so súhlasom.
Heredoc v `do shell script` nefunguje — správa commitu ide cez viac `-m`.

**Ďalej.** L0 (modul v profile tenanta, rola `learning-admin`, navigácia,
i18n, prázdne `/learning*`) vo vetve `learning-l0` cez PR — dotkne sa
súborov, na ktorých pracuje aj onboarding. Pokračuje sa v Claude Code.

## 2026-09-24/25 — rámy z Claude Design a štyri rozhodnutia o znení (PR #109–#128)

**Postup s Claude Design sa ustálil.** Ján navrhne rám, napíše „stiahni
design"; archív sa stiahne cez Share → Project HTML → Project archive
(Claude Design do repozitára zapisovať nevie — Ján to overil), rozbalí sa
Pythonom (názvy v cp437, NFC), nové rámy idú do `docs/design` samostatným
commitom a každý rám je potom **jeden PR**. Otvorené otázky z rámu sa pýtajú
naraz a odpovede sa zapisujú späť do `.md` rámu, aby ich videl aj Claude
Design. Posledná sada (šesť rámov) mala deväť otázok — dve dávky
`AskUserQuestion` stačili.

**Rámy (PR #114–#123):** ZNENIE, KNIZNICA postup znenia (karta so štyrmi
krokmi, ADR-014), APPROVALS, DPO, PRIVACY, OSOBY, výber oddelenia s hľadaním,
HR, ADMIN, úprava dokumentu (ADR-015). Čo stálo za rozmyslenie:

- **Krok karty sa odvodzuje** (`versionFlow.ts`) — v modeli nepribudol žiadny
  stav. Kolá sa číslujú na identite konceptu, takže po výmene PDF začína
  „kolo 1" znova; tlačidlo „Predložiť kolo N" preto berie počet kôl na
  aktuálnej identite, nie posledné kolo dokumentu.
- **Kroky 1–3 sa nedali vidieť naživo** — v databáze nebol dokument
  v príprave a zápis do produkcie bez súhlasu nie. Riešenie: **test, ktorý
  vykreslí serverovú stránku s podvrhnutými dátami** (`libraryDetailFlow`,
  `approvalsPage`, `dpoPage`) a z neho statické HTML so štýlmi aplikácie na
  pozretie očami. Chytil dve chyby, ktoré `tsc` nevidí (e-mail namiesto mena,
  veta začínajúca malým písmenom).
- **Screenshot po posune stránky v paneli prehliadača vychádza prázdny.**
  Pomohlo emulovať vysoké okno a nescrollovať, alebo prvok presunúť hore.
- **Nový názov dokumentu vstupuje do identity konceptu len keď je** — rovnaký
  trik ako pri údajoch o znení (D107), aby bežiace kolá platili ďalej.
- **Výber s hľadaním sa zapína sám od 8 možností** a oddelenia nesú cestu
  („A › B") namiesto odsadenia. `MultiSelect` dostal `caseSensitive`
  (identifikátory sa nesmú meniť na malé písmená) a zálohu bez JS ako
  zaškrtávacie políčka. Test klientskych komponentov odmietol funkciu ako
  parameter — nahradená príznakom.
- **Navigácia svietila dvakrát** (`/hr` aj `/hr/evidence`) — aktívna je teraz
  najdlhšia zhodná adresa.

**Štyri rozhodnutia Jána nad rámec rámov:**

- **ADR-016 (PR #124, #125):** „Odkiaľ je dátum", „Označenie znenia" ani
  „Dôvod opravy" netreba. Prvý krok skladal označenie z dátumu; Ján chcel
  označenie preč úplne. Formulka je teraz „… v znení účinnom od 1. 1. 2027".
  Existujúce označenia („1.0") sa neprepisovali — pôvodné aj testovacie
  dokumenty sa pred ostrou prevádzkou zmažú celé.
- **ADR-017 (PR #127):** viac právnych základov pri znení. Aby sa nerozbilo
  ~200 miest, ktoré čítajú jeden základ, **pôvodné pole nesie rozhodujúci
  druh** (zákonná povinnosť má prednosť) a spojené názvy — námietky,
  retencia a kontroly tak platia bez zmeny; presný zoznam je v `legalBases[]`.
- **Stiahnuť zdrojový súbor** v knižnici (PR #126), len pre správcu obsahu —
  stráži to `libraryContext()` aj `/api/library/file`.
- **Automatické založenie do Prihlasovania** (PR #128) — Ján ho považoval za
  duplicitu záložky Domény; sú to e-mailové domény kont, nie webové adresy.

**Pomocný skript** `ship.sh` (v scratchpade, nie v repozitári): PR, čakanie
na kontroly, zlúčenie, čakanie na nasadenie, zmazanie vetvy. Pri #123
najprv zlyhal `tsc` na type mocku v teste — CI to chytilo, opravené
samostatným commitom, vetva zmazaná až po úspešnom nasadení.

**Naostro neoverené:** predloženie a zverejnenie cez novú kartu (vrátane
nového názvu a prenosu pridelení), uloženie kombinácie právnych základov,
námietka, vyradená osoba. Všetko má testy, nič z toho nebolo stlačené na
produkcii.

---

## 2026-09-24 — druhé kolo DPO: retencia, rola DPO, námietky, /privacy; údaje o znení

**Ráno kontrola nahratia (PR #101).** Ján nahral pracovný poriadok znova;
čítal som priamo z databázy, nič nezapisoval. Nahratie sedelo, ale našli sa
štyri drobnosti: 881 escapovaných `\_` z prázdnych miest vo formulároch
(šum do vyhľadávania), osamotené „Obsah" po odstránení obsahu z Wordu,
CRLF z `<textarea>` a **osirelé súbory predošlého konceptu** — každé „Nové
znenie" nechávalo v GridFS dva súbory bez odkazu. Opravené a overené na
skutočnom `.docx` stiahnutom z GridFS (`\_` 881 → 0, tabuľky a poznámky
zostali). Pri ďalšom nahratí Jána sa staré súbory zmazali samy.

**Druhé kolo odpovedí DPO prišlo so zaškrtávacími okienkami, ktoré sa nedali
použiť** — odpovede boli červené podfarbenie. Čítal som ich z `w:highlight`
v XML, nie zo stavu okienok. Ďalšie dotazníky už bez okienok (pamäť
`questionnaire-no-checkboxes`): očíslované voľby a riadok „Odpoveď:".

**ADR-012 v piatich PR (#102–#106).** Tri rozhodnutia dal Ján: strop 5 rokov
len pre vyradené osoby (aktívnym by zmiznuté doklady znamenali, že im predpisy
naskočia ako nepotvrdené), nová rola `dpo`, mazanie najprv len ako výkaz.
Čo stálo za rozmyslenie:

- **`deactivatedAt` sa ukladá, hoci je v audite** — výnimka z D27, lebo audit
  sa po 24 mesiacoch maže a lehota dokladov je 3 roky od skončenia.
- **Kolá schvaľovania platného znenia sa nemažú nikdy** — stav znenia sa
  z nich odvodzuje a bez nich by zverejnené znenie vyzeralo ako neschválené.
- **Testy výmazu nad malou náhradou Monga, ktorá filtre naozaj vyhodnocuje.**
  Mock, ktorý overí, že sa zavolal `deleteMany`, by nepovedal, *čo* by sa
  zmazalo — a pri výmaze dôkazov je to jediná otázka.
- **Prvá verzia dávky robila tri dotazy na každú osobu denne** — prepísané
  na tri agregácie na organizáciu ešte pred prvým commitom.
- **Námietku eviduje DPO na `/dpo`, nie HR na karte osoby** — karta patrí
  správe osôb a námietka nie je údaj pre ňu. ADR som podľa toho opravil.

**Na produkcii so súhlasom:** indexy (`objections`, `audit_ttl` — najstarší
audit je z 30. 8., nič sa nezmazalo), migrácia `deactivatedAt` (nemala čo
doplniť), rola `dpo` Jánovi a prevádzkovateľ SFZ (IČO bez medzier) — oboje
priamym zápisom s audit záznamom, lebo obrazovka pre to neexistovala alebo
by to robil Ján pod sebou.

**`/privacy` je verejná** — informovanie má predchádzať zberu, teda aj
prvému prihláseniu z pozvánky. Overené na 375 px bez vodorovného rolovania
a naostro telom odpovede.

**ADR-013 (PR #108) — údaje o znení.** Ján chcel autora, schvaľujúci orgán
a dátumy „už pri zadávaní" a nemenné po schválení. Pri mapovaní vyšlo, že
**dátum účinnosti už existuje** („Platné od" pri zverejnení) a že **po
schválení sa dnes nezamyká nič** — úprava len zneplatní schválenie. Štyri
otázky, Ján zvolil všetky odporúčania: jedno pole, súčasť schválenia (do
`draftIdentity`, len keď údaje sú — staré kolá platia), text s návrhmi,
predvyplnenie z tabuľky prvej strany `.docx` ako návrh.

**Chyba, ktorú som našiel až v prehliadači:** pracovný poriadok je schválený
bez údajov a zámok „po schválení" ich nedovolil doplniť — teda presne to, čo
Ján chcel spraviť. Zámok je odteraz počas kola vždy, po schválení len keď
údaje boli súčasťou schválenia. Karta sa predvyplnila z dokumentu správne;
**neuložil som ju** — zápis do ostrých dát a zrušenie schválenia je Jánovo
rozhodnutie.

**Čo stálo čas:** `gh pr create --body "$(cat <<EOF …)"` padol na zátvorke
v tele (bash parsuje `$( )` aj s heredocom) — telo PR odvtedy zo súboru.
A `find ~/Library/CloudStorage` visel na OneDrive; súbor som vzal z GridFS.

**Neoverené naostro:** `/dpo` (výkaz, CSV, námietka), dátum skončenia na
karte osoby, uloženie údajov o znení a zverejnenie s nimi. Retenčná dávka
beží v režime `report` a dnes by nezmazala nič.

---

## 2026-09-23 (7) — prvé ostré nahratie, ADR-011, CSRF

**Ján nahral Pracovný poriadok (2,5 MB .docx) a padlo to dvakrát.** Prvý raz
na strope serverovej akcie 1 MB (formulár sľuboval 32 MB — cez rozhranie sa
dovtedy nenahrávalo, normy šli skriptom). Druhý raz `RangeError` pri zápise:
dokument mal vo vnútri 34 MB obrázok EMF, mammoth ho vložil do HTML ako
base64 a z textu bolo 47 MB. Súbor som stiahol z GridFS a pád zopakoval
lokálne — až potom oprava. Varovanie „obrázky sa neprepísali" pritom tvrdilo
opak toho, čo prevod robil, a pri PNG nezaznelo nikdy.

**Z toho vyšla skutočná otázka.** Ján: dokumenty majú prílohy, formuláre,
obrázky — schvaľovať sa musí celok, Markdown je len na RAG. Pri mapovaní sa
ukázalo, že je to horšie, než to znelo: schvaľovalo aj potvrdzovalo sa
Markdown, odtlačok originálu neexistoval, znenie si ani nepamätalo, z akého
súboru vzniklo — a **schvaľovateľ videl platné znenie namiesto konceptu**.
Tú chybu (PR #91) som opravil prvú, lebo nezávisela od ničoho.

**ADR-011 za jedno popoludnie, v piatich PR.** Rozhodnutia, ktoré dal Ján:
25 MB, povinné PDF, zostávame v Atlase. Doplnil počas práce: zdroj nie je
len pre text, ale **predloha pre ďalšie znenie** („dve muchy jednou ranou").
Kľúčové technické rozhodnutie bolo, kam dať odtlačok PDF — do identity
konceptu (`draftIdentity`), nie do samostatného poľa pri kole. Kolá, publish
aj chunky tak idú cez jednu hodnotu a bez PDF je to presne `textFingerprint`,
takže staré znenia sa nepohli.

**Čo som overil v dokumentácii, nie odhadol:** strop 4,5 MB na Verceli platí
pre request aj response, **odpoveď v prúde je výnimka**. Preto čítanie prúdom
a bez `Content-Length`.

**Chyba, ktorú som takmer zopakoval:** poslať funkciu zo serverovej stránky
do klientskeho komponentu (texty s parametrom) — presne toto raz zhodilo
`/library/new`. Chytil som to pri písaní; texty idú ako šablóny `{name}`.

**CSRF:** nová cesta na nahrávanie dostala `sameOrigin()`; ďalšie štyri POST
cesty ju nemali (PR #96). `SameSite=Lax` nestačí na `*.contineo.app`, kde sú
organizácie „same-site".

**Neoverené naostro:** nič z ADR-011 — žiadne znenie ešte nemá PDF. Lokálne
som skúšal len vykreslenie a čítanie existujúceho originálu prúdom; zápis
do ostrej DB som nerobil. Prvé nahratie robí Ján.

---

## 2026-09-23 (6) — D93 PR 0 a 1: export s filtrom oddelenia, audit presunu

Obe chyby z plánu D93, ktoré nečakajú na rozhodnutie o variante, sú v jednom
PR (#86) ako dva commity.

**Export:** mapovanie `filters → LibraryFilter` je odteraz jedna funkcia
`listFilterOf()`. Návratový typ vyžaduje každý kľúč `LibraryFilter` — keby
pribudol ďalší filter, `tsc` zastaví práve toto miesto. Bez toho by sa tá
istá chyba vrátila pri prvom novom facete.

**Audit presunu:** pôvodný priečinok sa berie z `findOneAndUpdate`
s `returnDocument: "before"`, nie zo samostatného `findOne` — medzi dvomi
dotazmi by dokument mohol presunúť niekto iný a audit by tvrdil presun
odinakiaľ. Priečinky sa zapisujú cestou názvov, nie `id`.

**Piata brzda sa vyplatila hneď v prvý deň** — `no-use-before-define`
zachytilo konštantu v mojom novom teste, použitú v mocku nad deklaráciou.

**Čo stálo čas: lokálne prihlásenie.** `localhost` patrí tenantovi **LTK**,
SFZ je na **`sfz.localhost:3000`** a osoba (D90) existuje len v SFZ — na
`localhost` bol Ján prihlásený, hlavička ukazovala avatar, ale knižnica
hlásila „Stránka sa nenašla" a export 401. Na `sfz.localhost` sa treba
prihlásiť zvlášť (cookies sú na hostiteľa) a odkaz z e-mailu má v `callbackUrl`
**https**, ktoré dev server nevie — po prihlásení treba ručne otvoriť
`http://sfz.localhost:3000/...`. Prihlasovací odkaz otvára Ján, nie asistent.

**Overenie:** chyba potvrdená najprv na produkcii (filter oddelenia: obrazovka
0, CSV 10), potom oprava na `sfz.localhost` (0 a 0; ďalšie štyri filtre
obrazovka = CSV). Audit presunu **naživo neoverený** — lokálny server píše do
ostrej databázy a záznam v audite sa nedá zmazať. Kladný prípad filtra
oddelenia tiež nie: v SFZ ho zatiaľ nemá vyplnený žiadny dokument.

Chyba na mojej strane: `npm run build` som pustil pri bežiacom `next dev`,
hoci NEXT.md varuje, že zdieľajú `.next`. Tentoraz dev server prežil;
nabudúce ho najprv zastaviť.

---

## 2026-09-23 (5) — prechod do VS Code, zodpovedná osoba, `text-decoration`, plán D93

**Prvé sedenie v Claude Code vo VS Code na Jánovom Macu**, nie na claude.ai.
Repozitár už bol v `~/GitHub/contineo`, stačilo overiť, že sedí s `origin`,
a spustiť sadu proti baseline. Pamäť z predošlých sedení sa neprenáša — nesie
ju `CLAUDE.md`, `NEXT.md` a `docs/`, a stačilo to. Pri „Zorientuj sa" NEXT.md
ešte nepoznal PR #79; povedané nahlas, opravené upratovaním #81.

**Zodpovedná osoba pre všetky platné znenia je Ján** (jeho pokyn: „všade
pridaj mňa"). Skript `set_responsible.mjs` zapisuje cez `setVersionResponsible()`,
nie priamo do kolekcie — história v `responsibleChanges[]` a audit vznikli
rovnako ako z obrazovky. Nahradené znenia (2) som nechal: spätne dopísaná
osoba by tvrdila, že za ne vtedy niekto zodpovedal. Záloha pred zápisom
v `private/zalohy/`. Právny základ som nevyberal — to je rozhodnutie
zodpovednej osoby, nie skriptu.

**„Založ číselník podľa návrhu" znamenalo menej, než to znelo** — číselník
už v kóde bol od D92 a každá organizácia ho mala. Rozdiel proti dokumentu
pre Švehlovú boli štyri texty; kľúče sa nemenili, takže sa nič nerozviazalo.

**`text-decoration`: čítanie by jedno pravidlo zmazalo zle.** Prešiel som
všetky výskyty tried cez AST (je to odkaz? je v `<p>` alebo pod triedou,
ktorá podčiarknutie vracia?) a z 29 vyšli 3, ktoré zostať musia. Potom som
porovnal vypočítaný `text-decoration-line` so starým a novým CSS v Chrome
pri 390 a 1440 px — a našiel sa štvrtý: `.bulk-clear` je podčiarknutý
zámerne a jeho `none` v `@media` ruší **vlastné** pravidlo, nie koreň.
Z AST sa to vidieť nedalo, lebo nejde o predka, ale o zlom. Poučenie:
pri mazaní CSS porovnávať vypočítané hodnoty, nie selektory.

Obrazovky som po prihlásení **nevidel** — lokálne prihlásenie by chcelo
zápis relácie do ostrej databázy a to bez výslovného súhlasu nerobím.

**Plán D93** (výber podľa filtra) pripravil podagent, tri jeho nálezy som
overil v kóde sám, kým šli do dokumentu: presun do priečinka nezapisuje
audit, CSV ignoruje filter oddelenia a „z toho N mimo" počíta proti strane.
Prvé dva sú chyby nezávislé od rozhodnutia o variante.

Zlúčené PR #82–#84 na Jánov pokyn, všetky zlúčené vetvy zmazané
(`--no-merged` vrátil nulu). Na `origin` zostal jediný `main`.

---

## 2026-09-23 (4) — číselník právnych základov (D92)

Ján navrhol, aby odkaz na zákon nebol voľný text, ale číselník s predvyplnenými
položkami. Rozdelil som to na dve úrovne: **kategória** zostáva v kóde (riadi
výmaz a námietku, organizácia ju meniť nemá) a **položka** je v číselníku.
Štandardné položky sú v JSON, aby ich každá organizácia mala bez migrácie; tie
isté kľúče si organizácia vie skryť, ale nie prepísať.

Predvyplnené odkazy **nie sú overené** — pri ochrane pred požiarmi a oznamovateľoch
chýba paragraf. Nechcel som si ich vymyslieť, preto šli Švehlovej ako samostatný
dokument na kontrolu (druhé kolo už bolo odoslané). Do JSON sa opravia po odpovedi.

Mobile som znova neoveril očami — lokálne treba prihlásenie.

**Nasadené** (PR #80, merge `555a958`) na Jánov pokyn aj pred odpoveďou DPO;
korekcie číselníka prídu, keď Švehlová pošle dokument späť.

---

## 2026-09-23 (3) — odpovede DPO k O15/O16 a zodpovedná osoba pri znení (D91)

**Odpovede prišli v revízii Wordu a prvýkrát som ich prečítal zle.** DPO
nezaškrtávala políčka, ale zvolenú možnosť podfarbila červenou. Moja extrakcia
hľadala len červený *text*, tak som hlásil „odpovedala na 6 z 21". Ján ma
opravil; po prečítaní podfarbenia (`w:highlight`) je zodpovedaných 15.
Pravidlo do budúcna: pri revízii od človeka hľadať text, farbu textu,
zvýraznenie aj revízie — nie len to, čo som si vopred myslel, že tam bude.

**A1 zmenilo model.** Namiesto jedného právneho základu pre všetko DPO chce
kategóriu podľa predpisu (zákonná povinnosť, alebo oprávnený záujem). Plán
som trikrát prepracoval podľa Jánových odpovedí, a zakaždým to bolo správne:

1. najprv rola `legal`, ktorá smie meniť základ;
2. potom zodpovedná osoba pri **predpise** — lebo ľudia potrebujú vedieť,
   na koho sa obrátiť, a garanti sú z rôznych oddelení;
3. nakoniec pri **znení**, povinná a nededená — lebo novela súťažného
   poriadku o tri roky môže mať iného garanta a pôvodný mohol odísť.

Z tretej verzie vypadla rola úplne: kto smie určiť základ, sa **odvodzuje**
z toho, kto je zodpovednou osobou znenia (D27). Správca obsahu je náhradník.

**Kde je formulár.** Knižnica je len pre `content-admin`, zodpovedná osoba ním
byť nemusí. Formulár je preto na stránke znenia pre čitateľa a zvonček
(`responsibleAssigned`) vedie tam. Oprávnenie stráži `setVersionLegalBasis()`
proti uloženému zneniu, nie obrazovka.

**Čo som neoveril:** vzhľad na telefóne. Lokálny dev server chce prihlásenie
a to za Jána robiť nebudem. Formuláre používajú existujúce triedy
(`approval-people`, `hr-choice`, `field`), ktoré sú na mobile odskúšané
z výberu schvaľovateľov, ale oko na to treba.

**Čo zostáva:** druhé kolo otázok pre DPO (B1 číslo a strop, B5–B7, časť C,
§6 a čl. 21, osoby bez pracovného pomeru); lehoty v databáze až potom.
Evidencia na obrazovke odtlačok ešte neukazuje, výkaz áno.

---

## 2026-09-23 (2) — výpadok knižnice s filtrom a brzda, ktorá ho nabudúce zastaví

**Po zlúčení PR #75 knižnica spadla pri každom filtri.** Bez filtra fungovala,
s akýmkoľvek facetom vrátila „A server error occurred". Runtime log Vercelu:
`ReferenceError: Cannot access 'aZ' before initialization` v `Array.map`,
digest `1208623390`.

**Príčinou bolo poradie deklarácií.** `activeNames` stálo v súbore nad
`facetLabel` a siahalo naň. Pole sa vyhodnocuje v mieste zápisu, takže `.map`
bežal ihneď a `facetLabel` bol v tej chvíli ešte v dočasnej mŕtvej zóne —
`const` o sedemdesiat riadkov nižšie. Oprava je presun deklarácie, nič iné.

**Prečo to nikto nevidel:** bez filtra vráti `activeChips(filters)` prázdne
pole, callback sa nezavolá a k `facetLabel` sa nikdy nesiahne. Stránka teda
fungovala presne dovtedy, kým človek nepoužil filter.

**A tu je moja chyba, nie tá v kóde.** Pol hodiny predtým som Jánovi napísal,
že je všetko nasadené, a meral som pritom prázdnu knižnicu: nadpis, pätičku,
panel, hlavičku. Ani raz som nezafiltroval. Overoval som **to, čo som menil**,
namiesto toho, čo ľudia s tou obrazovkou robia. Knižnica je nástroj na
hľadanie; keď ju nasadím a nevyskúšam filter, neoveril som ju vôbec.

**Druhá chyba, tentokrát v diagnostike.** Prvý pokus reprodukovať som robil
cez `fetch` a pozeral len stavový kód. Osem adries vrátilo 200 a na chvíľu som
si myslel, že chyba neexistuje. Next totiž chybovú stránku servíruje s kódom
**200**. Až keď som pozrel telo odpovede, bolo to vidieť okamžite. Pravidlo do
budúcna: pri overovaní stránky sa pozerá do tela, nie na stavový kód.

**Zo štyroch bŕzd nezastavila výpadok ani jedna, a stojí za to vedieť prečo.**
`tsc` hlási `TS2448` len pri priamom odkaze v tom istom mieste; náš odkaz bol
vnútri callbacku pre `.map` a telo funkcie je pre kompilátor **odložené
vykonanie** — nemá ako vedieť, že sa zavolá ihneď a nie o hodinu. Mlčal teda
správne. Testy tú stránku nevykresľujú. `next build` prešiel, lebo je to chyba
za behu. ESLint mal pravidlo vypnuté.

**Zapnuté je odteraz `@typescript-eslint/no-use-before-define` ako chyba**
(PR #77). Rieši to hrubšie než TypeScript: neuvažuje, kedy sa callback zavolá,
a ohlási samotný odkaz nahor. Práve tá hrubosť je cenná. Overené tak, že som
chybu vrátil späť do kódu — `tsc` naďalej nula, eslint dve chyby s menom
`facetLabel` — a až potom ju zase odstránil.

Pravidlo našlo ešte tri miesta a **ani jedno nebola chyba**: `fieldStyle`
v `Rating.tsx` je modulová konštanta v JSX, ktoré sa kreslí až po dobehnutí
modulu, a `currentTenant` v `session.ts` sa volá vnútri async funkcie. Obe by
za behu prešli. Presunul som ich, lebo inak sa pravidlo nedá zapnúť ako chyba,
a ako varovanie by dnešok nezastavilo. Sú to čisté presuny — toľko riadkov
pribudlo, koľko ubudlo, ani jeden riadok kódu sa nezmenil.

**Čo si z toho odnášam okrem pravidla:** dve zo štyroch dnešných chýb boli
v overovaní, nie v kóde. Prvá bola v tom, čo som overil (svoju zmenu, nie
použitie obrazovky), druhá v tom, ako (stavový kód namiesto tela odpovede).
Pravidlo v ESLinte chytí len tú prvú triedu problémov. Druhá sa dá ošetriť
len návykom.

---

## 2026-09-23 — výpadok produkcie, knižnica proti MASTER.md a rámy 1–8

**Deň začal tým, že `/library/new` na produkcii nešla vôbec.** Hláška „A server
error occurred" a v runtime logoch Vercelu dôvod: funkcia sa nedá serializovať
cez hranicu servera a klienta. Vinník bol slovníkový kľúč `keyTaken`, ktorý bol
napísaný ako funkcia `(id) => string` a odovzdával sa klientskemu komponentu ako
prop. Na serveri to roky fungovalo; v klientskom komponente to padne vždy.
Prerobené na šablónu s `{id}`, ktorú si komponent dosadí sám. To isté bolo na
`/admin/new` — našiel som to až keď som hľadal druhý výskyt namiesto toho, aby
som opravil ten nahlásený a šiel ďalej.

**`tsc` túto chybu nevie chytiť a nikdy nebude.** Typ `(id: string) => string` je
úplne platný typ; chybné je až to, že hodnota toho typu prekročí hranicu RSC.
Preto k oprave pribudol test, ktorý prejde každý `"use client"` súbor pod
`src/components` a `src/app` a hľadá prop, ktorého typ sa končí na `=> string`.
Overil som ho tak, že som chybu zámerne vrátil — test spadol — a až potom ju
zase odstránil. Test, ktorý som nevidel padnúť, nič nedokazuje.

**Potom prišlo šesť bodov, v ktorých knižnica nesedí s `MASTER.md`.** Ján chcel
najprv vedieť, čo je regresia z dizajnového handoffu a čo tam bolo vždy.
`git log -S` na každý z nich: päť z nich je staršie než PR #46–#62, handoff ich
len zviditeľnil. Regresia bola čiastočne jedna — stavová pilulka je nová
(`49c7beb`, 21. 9.), ale napojila sa na už existujúce množné facetové reťazce.
Toto poradie — najprv zistiť, odkiaľ vec pochádza, až potom ju opravovať — stálo
polhodinu a ušetrilo hádanie v troch ďalších bodoch.

**Pilulka stavu nemala vetvu pre expirovaný** a prepadla do predvolenej, takže
expirovaný dokument hlásil „koncept". To nie je nepresné slovo, to je nesprávny
stav. Odvodenie je teraz v `displayStatus()` hneď vedľa `statusTagClass()`, aby
farba aj názov vychádzali z jedného výpočtu; `asOf` je parameter, nie
`new Date()` vnútri, inak sa to nedá otestovať inak než čakaním.

**Podčiarknutie odkazov sa vyriešilo koreňovo** — `a { text-decoration: none }`
a výslovné vrátenie v bežnom texte. Prešiel som po tom 22 odkazov na
jedenástich obrazovkách. Tri by sa tým zhoršili a doplnili sa do pravidla:
`.field-hint` a `.ask-error` sú bežné vety s odkazom uprostred, len nie sú v
`<p>`, a `.directory-contact` je vedomá odchýlka — e-mail a telefón v adresári
majú vyzerať ako odkazy, lebo adresár existuje práve na to. Tridsať pravidiel,
ktoré si podčiarknutie potláčali samy, tým stratilo dôvod; neodstránil som ich,
je to samostatné upratovanie.

**K expirovanému facetu som odmietol siahnuť, kým to builder nevie.** Ján
rozhodol podľa `MASTER.md`, že expirovaný nie je hodnota facetu, ale odvodený
príznak, a chcel ho preložiť na podmienku „Platné do · pred · dnes". Overil som,
či to query builder vie — nevedel: pole `effectiveTo` v ňom nebolo a hodnota sa
čítala cez `new Date(c.value)`, takže slovo „dnes" by skončilo ako `Invalid
Date`. Napísal som to a nerobil to. Rozdelilo sa to na dva PR: najprv builder
dostal pole aj token, až potom facet odišiel.

**Najcennejšia časť tých dvoch PR je pasca s `effectiveTo` na znení.** Koniec
platnosti nie je na dokumente, je na každom znení zvlášť, takže naivné
`effectiveTo < dnes` by vrátilo aj dokument, ktorý má jedno staré znenie
a jedno platné. Preto `$not: { $elemMatch: … }` — žiadne znenie nie je platné.
A preto som `expiredCondition()` **nechal ako samostatný kód** a neprepísal ju
tak, aby volala nový builder: test tvrdí, že obe cesty vrátia ten istý dotaz,
a keby jedna volala druhú, netvrdil by nič.

**Chyba, ktorú som spravil ja: prepísal som `MASTER.md` staršou kópiou.** Ján
poslal súbor, ja som ho commitol a tým ticho zmizlo 36 riadkov vrátane
varovania, ktoré sám predtým označil za dôležitejšie než ten nesprávny stĺpec.
Všimol som si to až po pushnutí. Obnovené cez `git checkout <vetva> -- súbor`
a overené, že proti predchádzajúcemu stavu neubudol ani riadok. Poučenie je
konkrétne: **pri celosúborovej kópii sa pozerám, koľko riadkov ubudlo**, nie
koľko pribudlo. Ján odvtedy posiela len konkrétne sekcie s miestom, kam patria.

**Zvyšok noci a ráno išli rámy z `KNIZNICA.html`, jeden po druhom.** Postup,
ktorý sa osvedčil: vykreslím rám, vykreslím našu značku pod naším `globals.css`
a porovnám **vypočítané hodnoty prvok po prvku**. Čítaním CSS by sa nenašlo nič
z toho, čo sa našlo — že „Nezaradené" sa zarovnalo vpravo, lebo
`span:last-child { margin-left: auto }` platilo aj na riadok bez počtu; že
`auto-fill minmax(250px, 1fr)` dáva na tablete tri stĺpce tam, kde rám má dva;
že akcie v hlavičke končia na 973 px zo 1408.

**Panel filtrov nebol karta a prišiel som na to až na druhý raz.** V prvom kole
som porovnával pravidlo `.library-folders` proti pravidlu `.library-folders`
a sedelo. Vzhľad karty ale v ráme nesie **druhá trieda v tej istej značke**
(`class="card library-folders"`), takže panel u nás bol priehľadný a bez okraja
— presne to, na čo sa Ján sťažoval slovami „filtre a priečinky vľavo nesedia".
Poučenie: porovnávať celý `class`, nie jeho hlavnú časť.

**Chrome sa celý deň nedal spoľahlivo zmenšiť** — zostával na 500 px a hlásil
`outerWidth: 0`. Overovanie sa preto presťahovalo do Playwrightu v kontajneri,
kde sa načíta skutočný `globals.css`. Bolo to rýchlejšie aj presnejšie, lebo sa
dá merať, nie pozerať. Neskoro večer Chrome zafungoval a doplatil sa dlh:
kontrola tabuľky pri 1440 px, stĺpec obsahu presne 1138 px, bez vodorovného
posunu.

**Jazyková chyba, ktorú by test nechytil:** moja funkcia na skloňovanie by
napísala „Máte nasadených 2 filtre". Správne je „nasadené". Prepísané na vetvy
1 / 2–4 / 5+ pre slovenčinu aj češtinu. A do commit správy sa mi raz dostala
azbuka („brało"); odvtedy každú správu pred commitom preženiem skriptom, ktorý
hľadá cyriliku.

**Čo zostalo otvorené:** PR #75 je otvorený a nezlúčený; tridsať nadbytočných
`text-decoration: none` čaká na samostatné upratovanie; a `.page-head` má
medzeru 12 px a spodný odstup 6 px proti rámovým 10 a 14 — triedu zdieľa
`/hr/evidence`, takže to nie je zmena do PR o knižnici.

---

## 2026-09-22 (3) — web na Next 16, upratané vetvy a téma bez stavu

**Tri PR sa zlúčili po jednom, nie naraz.** Na rozdiel od včerajšieho stohu
(17 PR jedným merge commitom) išli #65 → #66 → #67 samostatne: každý menil
niečo iné a každý si zaslúžil vlastné nasadenie. Po #66 a #67 bolo treba
prebázovať základ ďalšieho PR na `main` — GitHub to sám nerobí, kým sa
pôvodná vetva nezmaže. Overené naostro: `https://contineo.app/` vracia **200**
s OG značkami aj obrázkom, teda oprava koreňa z #67 naozaj funguje tam,
kde na nej záleží.

**`web/` povýšený z Next 14 na 16.** Podmienka bola jednoduchá — `app/` na
16.3.3 už mesiac beží, takže `web/` na 14 znamenal dve sady konvencií
v jednom repozitári. Rozsah vyšiel menší, než príručka naznačuje: `web/`
nepoužíva `next/image`, nemá jediný `fetch()`, žiadne paralelné cesty ani
webpack konfiguráciu, takže väčšina kapitol o zmenách bola bezpredmetná.
Zostali štyri veci: verzie, asynchrónne `params` (26 miest v 17 súboroch),
`middleware.js` → `proxy.js` a `next lint` → plochý ESLint.

**React zostal na 18.3.1 zámerne.** Príručka odporúča povýšiť ho spolu
s Next, ale `app/` beží na Next 16 s Reactom 18.3.1 v produkcii — to nie je
teória, to je fakt z `node_modules`. Jedna premenná menej v migrácii, ktorá
sa aj tak dotýka sedemnástich súborov.

**Jediná tichá zmena boli `params`.** Ostatné by pri chybe spadli hlasno.
`params.lang` by v Next 16 nevrátil chybu, ale `undefined` — stránka by sa
postavila, len bez slovníka. Preto sa menili exaktným porovnaním s kontrolou
počtu zásahov, nie regexom cez súbory naslepo.

**`npm install` padol prvý raz na `ENOTEMPTY`** pri odstraňovaní starého
`next` — `package.json` sa už prepísal, ale `node_modules` zostali rozbité
uprostred. Druhý, obyčajný `npm install` to dorovnal. Nestálo to nič okrem
minúty, ale je dobré vedieť, že to nie je dôvod mazať `node_modules`.

**Turbopack varoval na súbor, ktorý s projektom nemal nič spoločné.**
Build hlásil, že ignoruje `package-lock.json` v `/Users/janletko`. V domovskom
priečinku ležal 87-bajtový prázdny zámok z 14. júna — bez `package.json`, bez
`node_modules`. Vznikol tak, že niekto pustil inštalačný príkaz v termináli,
ktorý štartuje v `~`, a npm si názov doplnil z priečinka (`"name": "janletko"`).
Turbopack hľadá koreň projektu smerom nahor a tento zámok našiel prvý; keďže
leží mimo gitu, správne ho ignoroval. Presunutý do Koša, nie zmazaný natvrdo —
je to súbor v používateľovom domove. Build je odvtedy **úplne bez varovania**
a `turbopack.root` v konfigurácii netreba: príčina je preč, nie zamaskovaná.

**Pri hlásení som ten súbor pomenoval zle** — napísal som `package.json`,
hoci išlo o `package-lock.json`. Ján sa oprávnene pýtal, ako sa tam dostal
`package.json`, lebo taký tam nikdy nebol. Rozdiel jedného slova poslal
otázku úplne inam.

**Vetvy upratané: 64 vzdialených a 64 lokálnych.** `git branch -r --no-merged
origin/main` vrátil nulu, takže žiadna z nich nenesie prácu, ktorá by nebola
v `main`. Lokálne sa mazali cez `git branch -d` (nie `-D`) — git tak sám
odmietne vetvu, ktorá by zlúčená nebola, a poistka nestojí nič. Zostal len
`main`, lokálne aj na `origin`. Bolo to v `docs/TODO.md` od zlúčenia handoffu
a čakalo to výhradne na súhlas.

**`ThemeToggle` prestal mať stav.** `eslint-config-next@16` priniesol pravidlo
`react-hooks/set-state-in-effect` a v tomto komponente malo pravdu. Pri
povýšení verzie sa neprepisoval — miešať migráciu s prestavbou komponentu je
presne to, po čom sa v diffe nedá nič nájsť — a zostal ako výstraha. Vyriešil
sa hneď potom, samostatne.

Podstata: téma nikdy nebola stav komponentu. Žije v atribúte `data-theme` na
`<html>` a nastavuje ju vložený skript v `app/layout.js`. Komponent si ju
zrkadlil do `useState` cez `useEffect` — dva zdroje pravdy a vykreslenie
navyše pri každom načítaní. `useSyncExternalStore` číta atribút priamo
a prihlasuje sa `MutationObserverom`, takže `setState` zmizol aj z prepínača:
zapíše atribút a o prekreslenie sa postará pozorovateľ. S ním odišiel aj
príznak `mounted` — `getServerSnapshot` rieši zhodu servera a klienta priamo.

**Že to nebliká, sa dalo overiť, nie iba tvrdiť.** V HTML zo servera je
synchronný `<script>` na pozícii 3423 a `<body>` začína až na 3823 — atribút
je teda nastavený pred parsovaním tela, a teda pred prvým pixelom. Server
vykreslí výhradne mesiac (svetlá téma), slnko ani raz, takže hydratácia beží
na hodnote, ktorú `getServerSnapshot` sľubuje. V konzole po tvrdom načítaní
v tmavej téme nie je ani jedno varovanie Reactu o hydratácii — všetkých sedem
hlášok je z rozšírenia prehliadača, nie zo stránky.

**Mobil sa opäť neoveril naživo.** Chrome na Macu sa nedá zúžiť pod šírku
okna; `resize_window` hlási úspech a snímka je ďalej 1501 px. Namiesto tvrdenia
zostáva doklad: v celej vetve sa nezmenil ani jeden CSS súbor (`git diff
--name-only` na `web/**/*.css` je prázdny) a jediná zmena v značkách je atribút
na `<html>`. Rozloženie sa teda zmeniť nemohlo. Skutočná mobilná kontrola
patrí na telefón, nie do tohto prehliadača.

---

## 2026-09-22 (2) — nasadenie do produkcie a migrácia O21 krok 2

**Stoh sa zlúčil do `main` naraz.** Sedemnásť zreťazených PR (#46–#62, 105
commitov) išlo do `main` jedným merge commitom `415d5d7`. Alternatíva —
zlučovať zdola nahor po jednom — by znamenala sedemnásť nasadení a v každom
medzistave nedokončený handoff na ostrom intranete. Skúšobné zlúčenie
(`git merge-tree`) neukázalo ani jeden konflikt, čo je čakateľné: vetvy boli
lineárne a `main` sa medzitým nepohla. Podriadené PR sa nezavreli samy —
ich základom boli vetvy, nie `main` — takže dostali komentár, kde ich práca
skončila, a zavreli sa ručne. **Žiadna vetva sa nemazala.**

**Rituál „Zorientuj sa" dostal, na čom stáť.** Preferencia hovorí načítať
`CLAUDE.md`, `NEXT.md`, `git log -20` a vetvu; `NEXT.md` v repozitári nebol
a jeho úlohu suploval `docs/TODO.md` s 833 riadkami. Orientovať sa v ňom pri
štarte je presný opak toho, na čo rituál je. `NEXT.md` je teraz jedna strana
a platí preň jedno pravidlo: **aktualizuje sa výhradne pri „Poupratuj"**.
Inak by z neho bol tretí zdroj pravdy, ktorý klame — presne to, čo sme
v `TODO.md` deň predtým opravovali.

Hneď sa to aj potvrdilo: po zlúčení `NEXT.md` tvrdil „17 otvorených PR, nič
v `main`". Nepravda stará dvadsať minút. Prepísal sa v tom istom ťahu.

**ADR sa presťahovali do `docs/decisions/`.** Rituál „Rozhodni" s tým
priečinkom počítal, v repozitári nebol a ADR ležali priamo v `docs/`
pomiešané s plánmi a koncepciami. `docs/decisions/` je konvencia MADR, čiže
nie vymyslené miesto. Desať súborov cez `git mv` (história zostala), 51
odkazov s cestou prepísaných v 27 súboroch. **Názvy sa nemenili** — MADR
odporúča `0006-nazov.md`, ale „ADR-006" je v repozitári použité asi 400-krát
ako identita rozhodnutia. Z konvencie sa oplatí vziať priečinok a nechať
číslovanie; opačne by to znamenalo veľký diff naprieč kódom výmenou za nič.

**Migrácia `sectionKey` → `category` prebehla na produkčných dátach.**
Desať dokumentov: deväť malo druh „norma" a prišlo len o zaradenie, jednému
(`sfz:test_onboarding`) zaradenie „smernice" doplnilo druh „smernica".
Žiadne neznáme zaradenie, žiadny dokument bez `documentKey` — kontrola, na
ktorej skript inak zastane, lebo bez kľúča je zaradenie záložná identita
a jeho odstránenie by pri najbližšej úprave metadát zmenilo `documentId`
a rozviazalo potvrdenia. Z `document_chunks` odišlo `sectionKey` z **1991**
úsekov. Pred zápisom sa odložila snímka pôvodných hodnôt do
`private/zalohy/` — nie preto, že by sa čakal problém, ale preto, že
`$unset` sa inak nedá vrátiť.

Čo stálo za overenie: Atlas index má `sectionKey` ako filter aj token
(`scripts/atlas_init.mjs`). Chýbajúce pole Atlas Search znesie a dotazy sa
naň už nepýtajú, takže to bola len zbytočnosť, nie porucha — potvrdené
otázkou na ostrom intranete hneď po migrácii: osem doslovných citácií,
odpoveď v poriadku. Index sa prekreslí pri najbližšom preindexovaní.

**Testovanie na produkcii našlo dve veci, ktoré testy nenašli.** Prvá:
prázdny stav knižnice nerozlišuje „nič tu nie je" od „filtru nič
nevyhovuje" — podmienka pozerá len na text hľadania. Riadok je z 18. 9.,
čiže nie regresia z handoffu; viditeľný je až teraz, lebo filter
„expirované" vracia nulu najčastejšie. Druhá: stupne zhody vyšli všetky
rovnaké, päťkrát „vysoká". Po reranku sú prvé zdroje tesne pri sebe, takže
podiel voči najlepšiemu takmer vždy prekročí 0,8. Obe zapísané, ani jedna
opravená — prvá je zmena textu na obrazovke, druhá by bola ladenie prahov
od stola.

Poučenie dňa: **jednotkové testy nepovedia, či obrazovka hovorí pravdu.**
Oba nálezy vyšli z troch minút klikania na živej aplikácii.

**Pri upratovaní po migrácii klamali dva komentáre v kóde.** `codelists.ts`
tvrdil, že `sectionKey` „v dátach starých dokumentov zostáva" — hodinu po
migrácii už nezostával nikde. `libraryWrite.ts` písal o záložnej identite
dokumentov spred D80 vetou „a to sa nemení", ktorá sa práve zmenila. Ani jeden
nebol chybný, keď vznikal; oba prestali platiť zmenou dát, nie kódu — a tým
sa dajú prehliadnuť najlepšie, lebo testy ani prekladač o tom nič nevedia.
Opravené na stav veci, spätný pád v kóde zostal (je mŕtvy v tomto tenantovi,
nie v kóde, ktorý obsluhuje aj ďalšie).

Zvyšné zmienky o `TODO` v kóde sú odkazy do `docs/TODO.md`, nie zabudnuté
značky — prešlé, v poriadku. Pracovný strom je čistý, všetko pushnuté,
nula otvorených PR.

**Čo sa neupratovalo:** v repozitári je **58 vzdialených vetiev, ktorých práca
je celá v `main`**. Mazanie vetvy je výslovný súhlas Jána, takže zostávajú
— zapísané sem, aby sa na to nečakalo ako na náhodu.

---


## 2026-09-22 — celý handoff (PR 0–14), oprava dátovej straty v importe a dorábky

**Handoff je hotový: PR 0 až 14, zreťazené jeden na druhom.** Dnes pribudli
PR 9a/9b (Správa), 10–12 (HR), 13 (Osoby) a 14 (Admin a Príručka). Každý PR
má commit na úlohu, zápis v `TODO.md` vrátane odchýlok a otázky v tele PR
namiesto dotvárania z hlavy. Zadanie sa nikde nedopĺňalo domyslením — kde
návrh popisoval niečo, čo v kóde nie je, odišla otázka do PR.

**Najdôležitejšie zistenie dňa nie je z dizajnu, ale z kódu: import osôb
mazal ľuďom roly.** `upsertPersons()` zapisovalo `tracks`, `groups` a `roles`
vždy, takže súbor bez stĺpca ich existujúcim ľuďom vyprázdnil — a `roles`
CSV nerozpoznáva vôbec, takže **každý import zmazal roly každému, koho sa
dotkol**. Našlo sa to pri PR 13, keď som pre obrazovku importu zisťoval, čo
sa vlastne stane s existujúcou osobou; zadanie to viedlo ako „napíš, ako sa
to chová". Napísalo sa aj opravilo: chýbajúce pole znamená „o tomto nič
nehovorím", prázdne znamená „vyprázdni". Rozdiel vie rozlíšiť len čítanie
CSV, kde vidno hlavičky (`hasField()`) — dovtedy prázdna bunka padala do
`undefined` rovnako ako chýbajúci stĺpec, takže vyprázdniť sa nedalo vôbec.

**Poučenie, ktoré sa opakuje tretíkrát: TODO klame skôr než kód.** Pri
otázke „čo ešte treba dorobiť" sa ukázalo, že dve z piatich „chýbajúcich"
vecí sú dávno hotové — dokument oddelenie **nesie** (`ownerDepartmentId`,
facet aj stĺpec) a percento potvrdení kreslí `.ack-bar` v tabuľke aj na
karte. Zápisy boli spred PR 7/8 knižnice a nikto ich neodškrtol. Odškrtnuté
dnes, s poznámkou, kedy vznikli.

**Zhoda zdroja: tri stupne namiesto čísla.** Surové `score` sa ukázať nedalo
— pri `$rankFusion` a `$rerank` nie je v rozsahu 0–1 a medzi režimami
hľadania nie je porovnateľné, takže „0,94" by predstieralo presnosť, ktorú
nemá. Stupeň sa počíta **relatívne k najlepšiemu zdroju tej istej odpovede**:
to je porovnanie, ktoré dáva zmysel, lebo presne tú otázku si človek kladie.
Bez skóre sa nekreslí nič.

**Expirované je štvrtá hodnota filtra, nie štvrtý stav.** Expirovaná norma je
publikovaná norma po dátume — stav dokumentu zostáva `published` (D27).
Podmienka sa preto skladá dotazom (`expiredCondition()`): publikovaný
dokument, ktorý dnes nemá platné znenie, hoci aspoň jedno už mal. To isté
pravidlo, aké v JS počíta `effectiveVersion()`; v databáze preto, že zoznam
je stránkovaný.

**Strop výberu 200.** Výber v knižnici sa nesie v adrese, aby prežil prechod
na ďalšiu stranu a fungoval bez skriptu; pri 148 označených je to ~4 kB a bez
rezervy k hranici 8 kB. Strop nie je riešenie princípu, ale zabraňuje tichému
pretečeniu — bez neho sa adresa niekde oreže a výber zmizne bez vysvetlenia.
Správna odpoveď pri väčších dávkach je „všetko, čo vyhovuje filtru" ako jeden
príznak; zapísané ako otvorená vec.

**O21 krok 2 — Zaradenie sa zlúčilo do Druhu.** Ukázalo sa, že to nie je
premenovanie: `sectionKey` hovoril *kam dokument patrí* (Stanovy, Zápisnice,
Zmluvy), `category` hovorí *čo to je* (norma, smernica, zákon). Mapovanie
bolo treba vyrobiť — pravidlo „poriadok je norma" a tri nové druhy
(zápisnica, zmluva, tlačivo), lebo inak by import zo zaradenia musel klamať.
Migračný skript **odmietne zapísať čokoľvek**, kým existuje dokument bez
`documentKey`: zaradenie je jeho záložná identita a odstrániť ho skôr by pri
najbližšej úprave metadát zmenilo `documentId` a rozviazalo potvrdenia, úseky
aj pridelenia. Skript je napísaný a nespustený.

**Čo stálo čas:** dvakrát som si regexom s `re.S` zmazal viac riadkov v
`TODO.md`, než som chcel — raz to spojilo zápisy dvoch PR. Oboje som zachytil
pri kontrole diffu pred commitom, ale je to zbytočné riziko: pri úprave
jedného riadku dlhého súboru sa má hľadať v tom riadku, nie v celom texte.

---

## 2026-09-21 (2) — výmena handoffu a kontrola konzistencie

**`docs/design/` vymenil kompletný handoff všetkých obrazoviek** (`ae9d2ea`):
21 `.md` + 9 `.html`, stará vlna (NASADENIE.md, SPRAVCA.md, OSOBY.html,
`.dc.html` šablóny, support.js) odišla. Pred implementáciou som handoff
prečítal celý a porovnal s kódom — nič sa ešte neimplementovalo.

**MASTER tvrdil „31 rout, úplné" — kód má obrazoviek viac.** Päť skutočných
obrazoviek (`/admin/new`, `/admin/tenants/[code]`, `/hr/[id]/notify`,
`/library/[id]/text`, `/library/tracks/[key]`) zadanie nemá; v kóde sú od
augusta a septembra. Najkrikľavejšie: `SPRAVA.md` úloha 1.3 tvrdila, že
úprava krokov trasy neexistuje a „kroky sa prideľujú inde" — pritom
`/library/tracks/[key]` s pridávaním, odoberaním a posúvaním krokov žije
od 6. 9. To isté poučenie ako pri README: dokumentácia je indícia, kód je
pravda — a platí to aj na deň starý handoff.

Menšie pozostatky starších verzií textov: POSTUP mal v úvode „8 z 31",
ZADANIE „PR 15" namiesto PR 12, POSUDENIE a SPRAVA zlé čísla častí HTML
referencií, INDEX tvrdil, že `.dc.html` sú v koreni repa. Opravené; MASTER
dostal sekciu „Obrazovky mimo handoffu" a výnimku pre jediný JS prvok
(ZNENIE úloha 4). TODO.md dostal sekciu tretej vlny, stará (NASADENIE)
je uzavretá ako história, DESIGN_GAP má poznámku o odídených súboroch.

Odkazy na NASADENIE v komentároch kódu (~30 miest v `globals.css`,
`Header.tsx`, …) nechávam — sú to citácie zdroja rozhodnutí, nie funkčné
odkazy na súbor.

## 2026-09-21 — kontrola proti vzoru a PR 7

**Ján porovnal produkciu so vzorom a mal pravdu vo všetkom podstatnom.**
Najväčší kus: hľadanie a Podmienky som v PR 4 nechal cez celú šírku nad
mriežkou, lebo NASADENIE ich v odrážkach nespomínalo — ale vzor ich má
v stĺpci zoznamu. Poučenie: odrážky plánu nie sú celý návrh; obrazovka
v `.dc.html` je záväznejšia než zoznam bodov, ktorý z nej niekto vypísal.

**„Viac 1" na širokom monitore mal dve príčiny naraz.** Prvá moja: dvojník
merania kreslil všetky položky v aktívnom (hrubšom) reze — „opatrné"
meranie, ktoré prepad hlásilo aj tam, kde nebol. Druhá koncepčná: pás mal
pri každej položke ikonu, ktorú vzor nemá — 10 × ~23 px navyše sa do
shellu nezmestí nikdy. Textový pás + presné meranie a všetkých desať
položiek sedí.

**„Norma (norma)" nebol v dátach, ale v kóde** — `codelistOptions()`
lepil kľúč do popisku. Deň predtým som pri README správne povedal „kód je
pravda, dokumentácia klame" a dnes to platilo naopak: kód klamal oku.
Kľúč je adresa pre stroj; kde ho správca potrebuje, ukáže sa zvlášť.

**Dve zvrátené rozhodnutia z NASADENIA, obe Jánove a obe správne:**
zvonček znova ukazuje počet (bodka hovorí „niečo", číslo „koľko")
a `layout.tsx` dostal svoju prvú zmenu — `viewport-fit=cover` — po
výslovnom súhlase. Frozen súbor nie je zakázaný súbor; je to súbor,
ktorý sa mení nahlas.

**Otvorené pre solo handoff Knižnice** (Ján ho pripraví v dizajnovom
projekte): „Uložiť pohľad", presné stĺpce tabuľky (Zmenené, Potvrdenia %
— to druhé čaká aj na dáta), správanie chips pri podmienkach.

**Pozvánka, ktorá nikdy neodišla.** Ján hlásil, že pozvaná kolegyňa nedostala
e-mail. V databáze bola v poriadku — `status: invited`, `firstLoginAt` chýba.
Chyba bola v kóde a bola to tá najnepríjemnejšia trieda chýb: `grep 'send('`
v `people/actions.ts` vrátil **jediný** výskyt, a ten bol v hromadnej akcii.
Formulár „Pozvať osobu" osobu len zapísal a ohlásil „Pozvaná" — hláška hovorila
o evidencii, používateľ ju čítal ako o pošte. Nikde nespadla výnimka, nikde
nebol červený log; systém robil presne to, čo mal napísané, len to nikto
nechcel.

Poučenie do ďalšieho čítania kódu: **hláška po akcii je tvrdenie o tom, čo sa
stalo.** „Pozvaná" pri akcii, ktorá neposiela, je nepravdivé tvrdenie a nedá
sa naň prísť testom — treba ho prečítať očami niekoho, kto na to tlačidlo
klikol.

Vedľajší nález, ktorý stojí za zapamätanie: `needsInvitation()` som najprv
napísal do `people.ts` — a test ho odtiaľ nevedel importovať, lebo `people.ts`
ťahá `session.ts` s Reactovým `cache()`. To nie je nepríjemnosť testu, to je
signál: pravidlo, ktoré potrebuje obrazovka aj server aj test, patrí do
čistého modulu. Repo naň už jeden má (`personFields.ts`) a docstring v ňom
presne tento dôvod menuje. Stačilo ho poslúchnuť.

**PR 8 — solo handoff prišiel a bol radosť čítať.** KNIZNICA.md malo tabuľku
„čo je hotové — nerob znova" s číslami riadkov: polovica práce pri handoffe
je zvyčajne zistiť, čo neplatí, a tu to autor spravil za mňa. Päť úloh,
commit na úlohu. Dve miesta, kde som sa musel rozhodnúť sám: pilulka
v stĺpci Stav dovtedy ukazovala **technický stav spracovania** („vo
vyhľadávaní" pri každom riadku) — handoff hovorí o stave dokumentu, tak
stavová pilulka nesie `r.status` a spracovanie sa ukáže len keď niečo
hovorí, zlyhanie červené. A pravidlo O6/7 „percento nikdy samo" vyzeralo
v spore s pásikom — nie je: menovateľ sa presunul do `title` a `.sr-only`,
takže oku zostal pásik a pravda zostala dostupná. `Potvrdenia %` na riadok,
ktoré TODO odkladalo „na dáta", mimochodom celý čas existovalo
(`documentsProgress` počíta viditeľnú stranu) — odložený bod bol o facete
a stĺpci pre celý zoznam, nie o tomto.

---

## 2026-09-20 — nový balík handoffu a PR 1 (dva breakpointy)

**Commit balíka nebol slepé kopírovanie.** Nový export
`design_handoff_contineo_intranet/` mal štyri nové súbory (Obrazovky, Mobile,
NASADENIE, ios-frame) — tie šli do `docs/design/`. Ale README v exporte bolo
**staršie než repo**: nemalo `/ask` (malo `/search`), malo ešte `/golden-set`
a chýbala mu poznámka o vlastných ikonách. Export z dizajnového projektu nevie
o živote repa; keby sa prevzal celý, vrátil by tri opravené veci. README ostalo
repové a v commite je to zapísané.

**NASADENIE vs. kód: prvý krok PR 1 už bol hotový.** Tokeny, `--accent-soft`
v oboch témach aj `tenantStyle()` v kóde boli („jedna stupnica veľkostí",
6389a2d). NASADENIE chcelo hustotu „do oboch blokov", kód ju má len v `:root`
so zdôvodnením (od témy nezávislá, prepína ju `data-density`) — kód je pravda,
NASADENIE písané pred tými commitmi. Neprepisoval som fungujúce.

**Dve vedomé odchýlky od „najbližšieho breakpointu".** Prepínač
tabuľka↔karty (760) nešiel na 640, ale na 1024 — PR 4 hovorí výslovne
„od 1024 px tabuľka" a tabuľka má ~1160 px; na tablete by z nej bol vodorovný
posun. A `max-width: 419px` pre skratku názvu v hlavičke sa roztiahol na 639 —
príde o zmysel aj tak až so `shortName` v PR 3.

**Čo stálo čas:** komentáre. `globals.css` vysvetľuje hranice v ôsmich
komentároch („Hranica je 760 px, nie 640: …") a po premapovaní by klamali.
Mechanická zmena hodnôt je sed na minútu; nájsť a prepísať prózu, ktorá tie
hodnoty zdôvodňuje, trvalo dlhšie než samotný kód. Presne preto je zvyk písať
*prečo* do komentárov dobrý — donútil ma pri každej hranici overiť, či dôvod
platí aj po zmene.

**PR 2 — navigácia.** Tri tvary z jedného poľa. Najťažšie rozhodnutie nebolo
v CSS, ale v tom, kam vedie zlúčená položka „Úlohy": jedna položka, dve
obrazovky. Vedie na „Na potvrdenie" (častejšia povinnosť) a „Na schválenie"
som pridal do zoznamu na `/more` — návrh ho tam nemá, ale bez toho by sa
schvaľovanie z telefónu nedalo otvoriť vôbec. Skupina „Účet" z návrhu sa
nerobí: hlavička s avatarom na telefóne zostáva a druhá kópia tých istých
položiek je presne to, pred čím varuje komentár v `Header.tsx`.

Meranie prepadu „Viac N": šírky sa čítajú zo skrytého dvojníka pásu
(`visibility: hidden`, takže je mimo stromu prístupnosti aj klávesnice),
nie z pásu samotného — ten sa práve mení a meranie by sa naháňalo
s výsledkom. Dvojník meria položky v aktívnom reze (650): merať 500 by
znamenalo, že pás pretečie práve na otvorenej stránke. Bez JavaScriptu
sa vykreslí prvých 6 + „Viac" — serverové HTML je presne tento stav.

Drobnosť s dosahom: `env(safe-area-inset-bottom)` je v CSS, ale ožije až
s `viewport-fit=cover` — a to je `export const viewport` v `layout.tsx`,
ktorý sa bez Jánovho súhlasu nemení. Zapísané v TODO k PR 3.

Overené screenshotmi (390/800/1280, svetlá aj tmavá) cez Playwright nad
statickou kostrou — stačilo raz vidieť, že odznak na ikone „Úloh" sedí
a ponuka „Viac" kotví vpravo.

**PR 3 — hlavička.** Menej kódu, viac archeológie. Riadok hlavičky prešiel
za mesiac cestou pevná výška → zalamovanie → pole v riadku bez vlastnej
šírky — a NASADENIE ho vracia k pevným 56 px. Tentoraz to sedí, lebo dôvod
zalamovania medzičasom zmizol: pole si šírku nepýta a značka má elipsu.
Komentáre v CSS, ktoré tú históriu rozprávali, bolo treba prepísať, nie
zmazať — ten príbeh je presne to, čo zabráni štvrtému kolu.

Bodka namiesto čísla na zvončeku vyzerá ako ochudobnenie, ale nie je:
číslo tam bolo na jeden pohľad aj tak nečitateľné (18 px krúžok) a počet
hovorí `aria-label` aj stránka upozornení. V tmavej téme ma screenshot
nachvíľu oklamal — dvojité overenie cez `getComputedStyle` potvrdilo, že
`--accent`/`--on-accent` sa obracajú správne a dlaždica značky je v tmavej
svetlá. Oko na 28 px klame, vypočítaný štýl nie.

**PR 4 — knižnica, najväčší kus dňa.** Tri veci stoja za zápis.

Prvá: TODO malo zapísané, že zásuvka filtrov „má zmysel až s klientskym
stavom", a NASADENIE ju aj tak žiadalo. Rozpor je zdanlivý — starý zápis
predpokladal, že zásuvka sa musí dať držať otvorená na desktope. Nemusí:
na desktope zásuvka vôbec nie je (panel je stĺpec) a pod 1024 px sa
`<details>` zaviera sám tým, že každý facet je odkaz a stránka sa načíta
znova. Jedna definícia panela, dva tvary v DOM, `@media` vyberá — presne
vzor tabuľka↔karty, ktorý v repozitári už bol. Zapísal som prekonanie
starého bodu priamo k nemu.

Druhá: komentár pri `.bulk-bar` tvrdil, že panel musí byť vidieť stále,
lebo „server sa bez JavaScriptu nedozvie, čo je zaškrtnuté". To prestalo
platiť vo chvíli, keď sa výber presunul do adresy — komentár prežil svoj
dôvod o dva týždne. Kód je pravda, ale komentár je pamäť: keby som ho
nečítal, panel by som nechal tak.

Tretia: akcie priečinkov sa nedotkli — len `backToLibrary()` dostal biely
zoznam `return=folders`, aby formuláre zo správy vracali na správu.
Open redirect tu nehrozí: porovnáva sa konštanta, nie hodnota.

**PR 5 — detail a Prehľad.** Najmenej kódu zo všetkých, dve poznámky.
Prehľad z NASADENIA („KPI, úlohy s chipom, Novinky") už celý existoval —
jediné, čo z toho zostalo, bola mriežka dlaždíc: `auto-fit` vyzeral
šikovne, ale na stredných šírkach dával tri stĺpce a štvrtú dlaždicu
osamelú; výslovné 2×2 / 4×1 je hlúpejšie a správnejšie. A obrátil som
vlastné staré rozhodnutie: panel detailu bol na telefóne pod textom
s peknym dôvodom („človek prišiel čítať"), návrh ho dáva nad text.
Ani jedno sa nedá zmerať bez používateľov — v takom spore vyhráva návrh,
lebo je novší a Jánov. Starý dôvod som nechal v komentári v zátvorke,
nech tretie kolo nezačne od nuly.

**PR 6 — adresár, bodka za dňom.** Skoro všetko už bolo: karty existovali,
`mailto:`/`tel:` boli odkazy. Zostal tretí stĺpec od 1024 px a tvar
kontaktov na telefóne — z textového odkazu tlačidlo 36 px. Zvyšné obrazovky
(Pridelené normy, Reťaz dôkazov, Osoby, Na posúdenie) NASADENIE výslovne
odkladá na návrh, tak sa nerobili.

**Bilancia dňa: šesť PR (#37–#42), celé NASADENIE okrem odloženého.**
Vzor dňa: polovica „novej" práce už v repozitári bola — najcennejšie nebolo
písať kód, ale zistiť, čo z plánu už neplatí, a zapísať prekonané body tam,
kde ležia. Dve systémové resty: `viewport-fit=cover` čaká na rozhodnutie
o `layout.tsx` a tmavú tému som overoval len bodovo — celý prechod po
všetkých PR by si zaslúžil vlastnú kontrolu (krok 7 pôvodného plánu).

---

## 2026-09-18 (noc) — mobilná knižnica, zhnité skripty a Voyage

**Rozhodnutie, ktoré si Ján nechal na mne: karty na telefóne.** Najprv som to
chcel nechať tak — kartový pohľad tam je a v kóde stálo, že „na telefóne je
posun prstom čitateľnejší než rozbitá mriežka". Potom som to zmeral: tabuľka
1160 px v 340 px obale, deväť stĺpcov, a z prvej obrazovky vidno `Výber`
a `Dokument`. Stav, platnosť od, platnosť do, potvrdenia — všetko za hranou.
To nie je „posun prstom", to je skrytý obsah. Rozhodol som teda za karty.

**Ako sa to dá spraviť bez toho, aby jedna adresa vyzerala inde inak.** Server
šírku obrazovky nepozná a hádať ju z `User-Agent` by znamenalo, že ten istý
odkaz ukáže dvom ľuďom dve rôzne veci. Preto sa v automatickom pohľade
vykreslia **oba** zoznamy a vyberá medza v CSS. Stránka je stránkovaná po 25
riadkoch, takže druhá kópia stojí pár kilobajtov, a `display: none` ju skryje
aj pred čítačkou. Vedľajší dôsledok, ktorý bolo treba domyslieť: `view=table`
musí byť v adrese zapísateľné. Dovtedy „prázdno" znamenalo tabuľku, takže
výslovná voľba tabuľky by na telefóne vyrobila prázdnu adresu — a tá tam
odteraz znamená karty. Voľba, ktorú sa nedá vybrať, nie je voľba.

**Drobnosti z TODO: dve z troch boli už dávno hotové.** `branding.logoUrl`
v databáze je `/api/brand/sfz?v=…`, nie stará cesta; docstringy v `i18n.ts`
sedia nad svojimi skupinami. Poznámky v TODO boli zastarané. Pravidlo „kód
a databáza sú pravda, dokumentácia je indícia" sa vyplatilo doslova — keby som
obe „opravil", zmenil by som funkčný stav na základe starého zápisu.

**Tretia drobnosť odkryla dve väčšie.** Chýbajúci `--env-file` v `check`
a `status` bol skutočný. Keď som to opravoval, skúsil som aj `npm run tenant` —
a ten spadol na importe: `pridajDomenu` sa po premenovaní volá `addDomain`.
Pod tým čakala druhá vrstva toho istého: vetvy výsledku testovali `v.stav ===
"pridana"`, kým typ dnes vracia `state: "added"`. Skript teda buď nebežal, alebo
by o doménach klamal. Poučenie: veľké premenovanie treba overiť aj tam, kde
TypeScript nedosiahne — `.mjs` skripty importujúce `.ts` cez hook sú presne to
miesto, kde tsc mlčí.

**O18 sa posunulo z „treba sa opýtať" na „vieme tri veci".** Najdôležitejšia:
zber dát na trénovanie Voyage modelov je v Atlase **predvolene zapnutý**
a vypína ho prepínač v Organization Settings. To nie je otázka na support, to je
prepínač, ktorý má niekto prepnúť. Europe Geography existuje od 1. 9. 2026, ale
kryje priame API, nie automated embedding — presne tú cestu, ktorou ideme.
A doba uchovania logov nikde napísaná nie je; to zostáva otázkou na MongoDB.

tsc čistý, eslint 0 chýb, vitest 1367/1367, build prešiel.

---

## 2026-09-18 (neskoro večer) — dizajnová stupnica, živé filtre, widgety

Ján po preklikaní: „zjednoť veľkosti tlačidiel, písma, polí a pills,
dorob aktívne filtrovanie, Reťaz dôkazov ako rozbaľovacie widgety,
zvonček väčší". Najprv som si to zmeral, nie odhadol: `grep` našiel **370
inline `fontSize` v 18 hodnotách** a h1 v troch veľkostiach naprieč 25
obrazovkami. To nie je vec vkusu, to je chýbajúca stupnica.

**Čo sa ukázalo pri výške ovládačov.** Tlačidlo, pole a select si výšku
odvodzovali z písma a odsadenia, každý inak — a natívny select si k tomu
pridal svoje. Token `--control-h` to zrovnal, ale prvé meranie v prehliadači
ukázalo 42 vs 40 px: pole dedilo `line-height: 1.6` z `body`, takže obsah
mal 24 px a pretlačil `min-height`. Merať v prehliadači, nie veriť CSS —
to je poučenie dňa.

**Živý filter je serverový, nie prehliadačový.** Filtrovať to, čo je práve
vykreslené, by dávalo iné výsledky než odoslaný formulár (zoznam môže mať
viac strán a filtre sa skladajú) — dve pravdy o tom istom zozname. Preto sa
mení adresa a zoznam skladá server; `router.replace` a nie `push`, inak by
tlačidlo Späť prechádzalo písmeno po písmene. Pozor na React: `onChange`
na formulári vyskočí aj pri písaní, takže „výber hneď, písanie s odkladom"
sa musí rozlíšiť podľa prvku (`HTMLSelectElement`), nie podľa udalosti.

**Widgety sú natívne `<details>`.** Žiadny stav, žiadny klient — rozbalenie
funguje bez JavaScriptu, ovláda sa klávesnicou a prehliadač nájde text aj
v zloženej karte. Overené naživo: filter „galk" zúžil 7 povinností na 3,
fokus zostal v poli a otvorená karta zostala otvorená.

tsc čistý, eslint 0 chýb, vitest 1367/1367, build prešiel.

**Overenie na 375 px stálo viac než samotná oprava.** `resize_window`
v rozšírení ani zmena rozmerov okna cez AppleScript layout viewport
nepohli — `innerWidth` zostal 1011 bez ohľadu na okno. Použiteľná bola až
emulácia v zabudovanom prehliadači (375 × 812). Poučenie: merať mobil sa
dá len tam, kde sa dá vynútiť viewport, nie zmenšením okna.

Meranie potom našlo dve miesta, ktoré stupnicu obchádzali, a ani jedno
nebolo vidieť na stolnom monitore: pole hľadania v hlavičke (32 px / 13 px)
a návrhy otázok na úvodnej stránke (29 px / 12 px). Prvé je skutočná chyba
— Safari na iOS pri kliknutí do poľa s písmom pod 16 px stránku priblíži
a sám ju nevráti späť; druhé je terč, do ktorého sa palcom trafí ťažko.

Falošný poplach na `/library`: živý filter tam „nefungoval", ale chyba bola
v teste — klik padol na popisku, nie do políčka, takže sa nikam nepísalo.
Po správnom teste sa 10 dokumentov zúžilo na 1 a adresa sa zmenila. Overené
sú všetky zoznamy: knižnica, osoby, adresár, reťaz dôkazov aj audit —
vrátane toho, že audit si pri filtrovaní ponechá `tab=audit`.

Otvorené (pre Jána): knižnica má na úzkej obrazovke prepínač Tabuľka/Karty
a predvolená je tabuľka, ktorá sa posúva do strany. Karty už existujú —
je to rozhodnutie, nie chyba.

---

## 2026-09-18 (večer 2) — spätná väzba z preklikania: číselníky, Návod, zvonček, selecty

Ján poslal štyri nálezy zo živého klikania. Najvážnejší: **číselníky
padali na 500** — `CUSTOM_CODELISTS` dostal s D85 tretí druh `workplace`,
ale popisky v slovníku nikto nedoplnil a `labels[name].name` na `undefined`
zhodil celú obrazovku. Ponaučenie na zapamätanie: `Record<string, …>`
v slovníku znamená, že typová kontrola mlčí — každý zoznam kľúčov, cez
ktorý sa mapuje do slovníka, potrebuje test. `codelistLabels.test.ts`
odteraz beží za všetky tri jazyky.

Návod dostal bielu kartu a hlavne pravdu: pôvodný text tvrdil, že skenované
PDF „prepisuje jazykový model" — v skutočnosti ho prevod odmietne a prepis
je ručný krok z editora s návrhom na prevzatie. Sekcia 4 teraz hovorí presne
to, na čo sa Ján pýtal: členenie robia pravidlá (žiadne LLM), odtlačky
počíta databáza pri uložení, model prichádza až pri odpovedi. Pri kontrole
vypadol aj bonus: accept nového znenia na detaile ponúkal `.doc/.rtf/.odt`,
ktoré prevod nepozná, a nevedel `.xlsx/.csv`.

Zvonček: pilulka `.app-nav-count` vedľa ikony pôsobila ako podčiarknuté
číslo — nahradená `.bell-badge`, červený krúžok cez roh ikony s lemom vo
farbe podkladu. Selecty: jediný natívny `<select>` je filter v Reťazi
dôkazov (+ `noscript` zálohy) — namiesto prepisovania na komponent stačilo
`appearance: none` a vlastný chevron v CSS, s tmavým variantom (dátová
adresa premennú nevie, chevron je preto dvakrát).

tsc čistý, eslint 0 chýb, vitest 1367/1367, build prešiel.

---

## 2026-09-18 (dodatok 2) — contineoapp obmedzený na cluster Contineo

Ján dotiahol prístup aplikačného používateľa: v Atlase zapol „Restrict
Access to Specific Clusters" a nechal len cluster Contineo. Rola v rámci
clustra zostáva readWriteAnyDatabase — pri jednom clustri s jedinou
databázou je to prakticky to isté ako readWrite@contineo, takže položku
zatváram bez ďalšieho zužovania. Overil som po zmene: connectionStatus
prejde, číta 1991 úsekov, skúšobný zápis do `_ping_test` prešiel a hneď
sa zmazal, sign-in vracia 200. Z kompenzačných krokov O12 zostáva rotácia
hesla starého správcovského účtu a Atlas alerty.

---

## 2026-09-18 (dodatok) — TextEditor bez SSR chyby

Drobnosť z logov opravená hneď: toast-ui sa v `TextEditor.tsx` importuje
dynamicky až v `useEffect`, statický import nahradil `import type` (typ sa
z behu vymaže, takže server modul knižnice už vôbec nevyhodnocuje). Efekt
má zrušenie (`cancelled`) pre prípad odmontovania počas načítavania a
cleanup ničí editor cez `editor.current`. CSS import zostal statický —
štýl DOM nepotrebuje. tsc, eslint, 1364 testov aj build prešli.

---

## 2026-09-18 (poobede) — produkcia už nebeží na správcovskom účte DB

Ján založil aplikačného používateľa `contineoapp` (readWriteAnyDatabase,
bez atlasAdmin), vymenil URI vo Verceli aj lokálne a redeployol. Overenie:

- `connectionStatus` cez nové URI: jediná rola `readWriteAnyDatabase` —
  správa clustra a používateľov už z aplikačného pripojenia nejde.
- Knižnica na intranete načítala všetkých 10 dokumentov z produkčnej DB.
- `/ask` prešiel celou reťazou: $rankFusion → $rerank → generovanie —
  odpoveď o predčasnom ukončení stretnutia so 7 doslovnými citáciami
  z čl. 70 Súťažného poriadku. Čítanie aj zápis (záznam o odpovedi) teda
  fungujú pod novým používateľom.
- Logy nového nasadenia: nula chýb.

Bonus z Jánovho screenshotu: **logo v e-mailoch sa v schránke naozaj
zobrazuje** — denná pripomienka termínu niesla hlavičku SFZ. Posledná
neoverená vec z opravy `logoTag()` odškrtnutá.

Do TODO pribudli dve drobnosti: voliteľné zúženie `contineoapp` na
`readWrite@contineo` (Specific Privileges v Atlase) a rotácia hesla
starého správcovského účtu, ktorého URI dosiaľ ležalo vo Verceli.

A jeden starý známy v logoch: `ReferenceError: Element is not defined`
pri SSR module TextEditora na `/library/[id]/text` — existuje od 30. 8.
(dávno pred dompurify 3.4.15), stránke nebráni, spustí sa raz pri otvorení
editora. Zapísané nižšie ako drobnosť na opravu (dynamický import bez SSR).

---

## 2026-09-18 (noc) — O12 revidované: Static IPs odložené, allowlist kryjú lacnejšie opatrenia

Ján: „pri jednom tenantovi toto celé považujem za zbytočný náklad". Cena
overená v oficiálnej dokumentácii Vercelu: **100 $/mes. na projekt** plus
metrovaný Private Data Transfer — cez statické IP tečie každý dotaz do
Atlasu. Pri jednom tenantovi ročne 1 200+ USD za druhý faktor k databáze,
ktorého hrozbový model (únik connection stringu) sa dá z väčšej časti pokryť
zadarmo. Súhlasil som s odkladom — s podmienkou, že sa nezapíše ako
„zbytočné", ale ako **odložené so spúšťačmi**: druhý platiaci tenant,
verejný widget, tender/bezpečnostný dotazník. Vtedy sa to prestane platiť
z nákladov a začne predávať.

**Nález pri zápise, ktorý celé rozhodnutie robí naliehavejším:**
`connectionStatus` z produkčného URI ukázal, že aplikácia sa pripája ako
`janletko_db_user` s rolami `atlasAdmin`, `readWriteAnyDatabase`,
`dbAdminAnyDatabase`. Produkcia teda beží na plnom správcovskom účte
clustra — uniknutý URI by nedal útočníkovi len dáta, ale celý cluster
vrátane správy používateľov. Prvý kompenzačný krok je preto samostatný
aplikačný používateľ len s `readWrite` na `contineo` a potom rotácia hesla
správcovského účtu. Zapísané v TODO pod revidovaným O12.

Papierovačky: revízia v `OPEN_DECISIONS.md` (riadok O12), dodatok k N1
v bezpečnostnej kontrole, TODO preklopené z blokátora na tri kompenzačné
kroky. **Prvé ostré potvrdenie tým prestalo mať blokátor v O12.**

---

## 2026-09-18 (večer) — N4 a N6, z kontroly zostáva už len O12

**Hlavičky (N4):** `headers()` v `next.config.mjs` — frame-ancestors,
X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy. Vedome BEZ
plnej CSP: Next vkladá inline skripty, poctivá CSP znamená nonce cez
middleware a testovanie všetkých obrazoviek — prílepok k dnešku by skončil
buď deravou politikou, alebo rozbitou stránkou. Zapísané ako samostatný
krok s nižšou prioritou.

**Hláška (N6):** `generateAnswer()` má vlastný catch vnútri streamu a ten
posielal `err.message` doslovne — route svoju všeobecnú vetu uplatňoval len
na chyby PRED generovaním. Jazyk sa do `GenerateOptions` odovzdáva z route;
`smoke.mjs` ho nedáva a padá na slovenčinu, čo je preň správne. Test vyvolá
chybu profilom s neznámym druhom generovania — žiadna sieť, žiadne mocky
SDK — a overí, že von ide `answer.failed` a nie text výnimky.

tsc čistý, eslint 0 chýb, vitest 1364/1364 (3 nové), build prešiel, dev
server nebežal (overené pred buildom).

---

## 2026-09-18 (dokončenie) — editor s dompurify 3.4.15 overený v produkcii

Posledný otvorený kúsok N2. Najprv staticky: toast-ui volá na dompurify len
API, ktoré v 3.4.x existuje (`sanitize`, `addHook`, `setConfig`,
`isValidAttribute`…) — skok 2.x → 3.x teda nemal čo rozbiť. Potom naživo,
v Chrome na intranete (build `5a6a747` podľa pätičky), na skúšobnej smernici
`sfz:test_onboarding` a bez uloženia:

- WYSIWYG vykreslil nadpisy, tučné, zoznamy aj kódový span; prepínanie
  Markdown ↔ WYSIWYG tam a späť bez chyby v konzole.
- Payload `<img src=x onerror=…>` + `<script>…</script>` v Markdown režime:
  náhľad `onerror` odstránil, `<script>` zahodil celý, nič sa nespustilo.
  Po prepnutí do WYSIWYG to isté — obsah skriptu skončil ako neškodný text.
- Testovací riadok som z editora zmazal a odišiel bez uloženia; buffer končí
  pôvodnou vetou.

N2 je tým uzavreté celé. Z bezpečnostnej kontroly zostáva O12, hlavičky (N4)
a hláška v `generateAnswer()` (N6).

---

## 2026-09-18 (pokračovanie) — N2 a N3 z bezpečnostnej kontroly vyriešené

Ján: „toto vyriešme prosím — CSV formula injection a xlsx/dompurify".

**CSV (N3):** apostrof pred bunky začínajúce `=`, `+`, `-`, `@`, tab, CR
v `toCsv()`. Jedna vec stojí za zápis: escapoval som aj `-`, hoci to raz môže
dať apostrof zápornému číslu — Excel totiž `-2+3+cmd|...` spustí ako vzorec
rovnako ochotne ako `=`. Dnes žiadny export záporné čísla nevypisuje, takže
kompromis nič nestojí.

**xlsx (N2):** npm registri zostane 0.18.5 navždy — SheetJS z npm odišiel.
Rozhodnutie Jána: oficiálna distribúcia. `package.json` ukazuje na pinovaný
tarball `cdn.sheetjs.com/xlsx-0.20.3/...` (0.20.4+ neexistuje, overené HEAD
dotazmi), lockfile drží integritu. API sedí, `conversion.ts` bez zmeny.

**dompurify (N2):** toast-ui si žiada ^2.3.3; `overrides` vynútil 3.4.15.
Skok 2.x → 3.x pod cudzou knižnicou je jediné riziko dňa — tsc, 1361 testov
aj build prešli, ale náhľad editora testy nepokrývajú. Nechal som v TODO
„raz preklikať editor v knižnici".

`npm audit`: **0 zraniteľností** (z 1 high + 2 moderate). Pozor pre budúce
inštalácie: `npm install` teraz ťahá tarball z cdn.sheetjs.com — offline
inštalácia bez cache zlyhá na tomto balíku.

Pri zápise `package.json` cez python v heredoc-u mi ušiel doslovný `\n` na
konci súboru a npm ho odmietol parsovať — quoted heredoc neexpanduje escape
sekvencie ani v reťazcoch, ktoré vyzerajú ako python. Opravené, zapamätať si.

---

## 2026-09-18 — web zosúladený s D90 (a s tým, čo máme na papieri)

Ján schválil opravy nesúladov z včerajšej kontroly. `web/lib/dictionaries.js`,
všetky tri jazyky naraz (i18n test webu neexistuje, tak aspoň disciplína):

- **Hierarchia a `scope: global`** už nesľubujú krížovú viditeľnosť — všade
  „zdieľanie v hierarchii pripravujeme", viditeľnosť je vlastná organizácia
  (D90). Prípadová štúdia SFZ hovorí „samostatné organizácie s vlastným
  obsahom". Pravidlo značkovania „nekopírovať pre každú jednotku" muselo
  preč tiež — po D90 by bolo návodom na neviditeľný obsah.
- **Vertex AI von, Bedrock zostáva** — rozhodnutie Jána: tabuľka tvrdí len
  to, čo v kóde je; Bedrock je jediná cesta k eu-full generovaniu bez GPU.
- **„Infinity (voyage-4-nano) / TEI (BGE-M3)"** — TEI voyage-4-nano
  nepodporuje (O7 nález A); zátvorky teraz sedia s realitou serverov.
- **Zero-retention pri Anthropic zmiernené na „potvrdzujeme zmluvne"** —
  Ján 2026-09-18 poslal žiadosť na Anthropic sales support; keď príde
  písomné potvrdenie, silné znenie sa vráti (SK 220, CS 953, EN 1687 +
  sekcia Bezpečnosť a „otvorený bod" v rezidencii).
- Zmienka o „eval sade D9" sa na webe už nenachádza — položka v TODO bola
  zastaraná, odškrtnutá bez zmeny kódu.

`npm run build` webu prešiel (statický export). Lint vo `web/` nie je
nakonfigurovaný — nechávam tak, nie je súčasť rozsahu.

---

## 2026-09-17 (noc) — bezpečnostná kontrola pred prvou ostrou verziou

Ján si vyžiadal komplexnú kontrolu: kód, závislosti, infra a súlad webu
s repozitárom, plus zápis on-prem cesty. Výsledok je v
`docs/BEZPECNOSTNA_KONTROLA_2026-09.md` a `docs/decisions/ADR-009-on-prem-referencna-architektura.md`.

**V kóde sa kritická diera nenašla** — D90 drží, brány sú konzistentné,
tajomstvá v repozitári nie sú. Tri veci s prioritou: O12 (Atlas allowlist),
zraniteľné `xlsx` a `dompurify` (cez toast-ui), a CSV exporty bez ochrany
pred formula injection (`=` na začiatku bunky sa v Exceli vyhodnotí ako
vzorec aj v úvodzovkách — `toCsv()` to nefiltruje).

**Web je poctivejší, než som čakal** — on-prem označuje „pripravujeme",
režim `eu-data` sedí, čísla (60/40, voyage-4/1024, rerank-2) sedia s kódom.
Najvážnejší nesúlad: sekcie o `scope: global` a hierarchii centrála →
jednotky opisujú krížovú viditeľnosť, ktorú D90 včera zrušil. Ďalej Vertex AI
(adaptér neexistuje), TEI + voyage-4-nano (TEI ho nepodporuje, O7 nález A)
a anglické „we have a zero-retention agreement with Anthropic" v prítomnom
čase. Úpravy webu sa nerobili — čakajú na schválenie.

**ADR-009 vzalo číslo, s ktorým počítal ClubUp** — plán ClubUp ADR sa písal
skôr, ale dokument nevznikol; ClubUp dostane ADR-010. Zapísané v ADR-009.

Čo by som nabudúce spravil inak: `npm audit` spúšťať pravidelne, nie až pri
kontrole pred vydaním — `xlsx` je zraniteľné mesiace a nikto to nevidel.

---

## 2026-09-17 (večer) — audit D90 opravený celý

Ján: „oprav všetko, čo si našla". Štyri commity po skupinách nálezov, nie jeden
veľký — každá skupina mení iný druh správania a pri probléme sa má dať vrátiť
samostatne.

**Pred zmenou som sa pozrel do dát, nie len do kódu.** Povinná organizácia vo
`validAcknowledgements()` by pri zázname bez `companyCode` ticho „stratila"
potvrdenie — a výkaz by tvrdil, že človek nič nepotvrdil. Dotaz nad ostrou
databázou: všetkých 7 potvrdení, 6 časov čítania a 10 hodnotení má organizáciu
zhodnú s osobou. Jedna vec vyzerala zle: 115 úsekov s inou organizáciou než
dokument. Druhý dotaz ukázal, že dokument k nim neexistuje — sú to archivované
úseky zmazaného nácviku. Keby som skončil pri prvom čísle, písal by som o úniku,
ktorý nie je.

**Najcitlivejšia bola brána prihlásenia.** Po zmene rozhoduje organizácia domény,
nie „ktorákoľvek". Testy to overia len s atrapou, tak som pustil `next start`
a poslal skutočnú žiadosť o odkaz — s prázdnym `ECOMAIL_API_KEY` v prostredí,
aby e-mail naozaj neodišiel (Next hodnotu z `.env.local` neprepíše, ak už
v prostredí je, aj prázdna; log to potvrdil vetou „e-mail sa neodoslal"). Ján na
SFZ: povolil. Ján na LTK: odmietol. Presne to D90 chce, ale pre Jána to znamená,
že na `app.contineo.app` sa dostane len cez núdzovú brzdu alebo ako osoba LTK.

**Pri logu hrozila nová diera cez CDN.** Výnimka pre správcu platformy vracia
logo inej organizácie — a odpoveď mala `public, immutable`. Vercel by ju uložil
a vydal ďalšiemu, neprihlásenému návštevníkovi tej istej adresy. Preto
`private, no-store` práve pre tú vetvu.

**Čo zostalo mimo:** e-maily z cronu, schvaľovania a pozvánok posielajú logo ako
relatívnu adresu — v schránke nemá k čomu byť relatívna. S oddelením tenantov to
nesúvisí a neoveril som, ako to vyzerá v pošte; je to v TODO. A región `iad1`:
Vercel vie bežať vo Frankfurte (`regions: ["fra1"]`), ale je to produkčné
nastavenie — čaká na Jánovo áno.

**Dodatok (neskôr večer):** Ján povedal oboje áno. Logo som neopravil v piatich
volajúcich, ale v `ecomail.ts` — tam, kde sa hlavička vykresľuje. Päť kópií toho
istého pravidla je presne to, čo sa raz rozíde; `auth.ts` svoju kópiu stratil.
Test kontroluje všetkých šesť e-mailov naraz, nie ten, ktorý som práve menil.
Región je `fra1` — a rovno to zapíšme aj k O12: **Static IPs sa zapínajú pre
región**, takže sa musia zapnúť pre Frankfurt, nie pre Washington.

**Upratovanie na koniec dňa.** `npm run check` nad ostrými dátami: 10 dokumentov,
1991 úsekov, 5 potvrdení, 3 osoby, **bez rozporov** — po dni, v ktorom sa menila
podmienka skoro každého dotazu, je to to jediné číslo, ktoré ma zaujímalo.
V kóde nezostal ani jeden `TODO`/`FIXME` okrem odkazov do `docs/TODO.md`. Osem
commitov, všetko na `main` a nasadené.

Drobnosť na inokedy: `npm run check` a `npm run status` nemajú v `package.json`
`--env-file=.env.local` (na rozdiel od `smoke` a dnešného `docs:import`), takže
bez exportovanej premennej skončia na „Chýba MONGODB_URI". Nie je to chyba
kontroly, len jej spustenia — zapísané do TODO.

---

## 2026-09-17 (poobede) — drobnosti Fázy 8, z ktorých jedna nebola drobnosť

Ján: „dorobme D. Drobnosti v kóde". Štyri body z `TODO.md`: `/api/chat` na
predvolenom profile, neznámy hostiteľ s `307` pred `404`, logo cez presmerovanie,
import mimo schvaľovania. Pred plánom som každý prešiel v kóde a pozrel sa do
ostrej databázy dotazom, ktorý nič nezapisuje — a plán sa tým zmenil.

**„Chat na predvolenom profile" bol v skutočnosti únik.** Route nielenže nemal
profil tenanta — hľadal **bez `companyCode`**, lebo filter bol v `mongoSearch.ts`
nepovinný. Zápis v TODO to opisoval ako kozmetiku. Dnes je všetok obsah SFZ, takže
reálny dosah bol jeden interný úsek pre jedinú osobu LTK; o zákazníka neskôr by
to bola plná knižnica. Poučenie: **nepovinný bezpečnostný filter je chýbajúci
filter** — nikto ho nevyplní a výsledok nevyzerá ako chyba, len ako lepšia odpoveď.

**Ján to rozhodol jednou vetou:** „filter musí byť VŽDY, tenanti galvanicky
oddelení" — a k `sharedWithCompanyCodes`: „zdieľanie radšej nie". Pri hľadaní som
našiel ďalšie dve cesty cez hranicu, obe podľa D32: `canSeeDocument()` pustil verejný
dokument ktorejkoľvek organizácie a `assignableDocuments()` ho ponúkol na pridelenie.
Vzniklo D90. Filter som dal do najnižšej vrstvy (`tenantFilter()` vyhodí výnimku),
nie do route — kontrola v route je presne to, čo tu raz chýbalo. Overené aj živo:
`smoke --organizacia LTK` nájde nula úsekov.

**Súhlas na zmenu indexov som nevyužil.** Ján ho dal pre prípad zdieľania; bez
zdieľania stačí `companyCode`, ktorý je filtrovacím poľom v oboch indexoch od začiatku.

**Poznámka v TODO bola zastaraná o dve verzie Nextu.** „Middleware beží na edge
a do Atlasu nevidí" platilo pre Next 14. Next 16 ho premenoval na `proxy.ts`
a beží na Node.js — overené v `node_modules/next/dist/docs`, nie z pamäti. Kontrola
tenanta tak je jeden `resolveTenant()` bez verejného endpointu, ktorý TODO navrhovalo.
Výnimku má len `/api/cron/`, lebo z akej domény Vercel volá cron, neviem — a raz už
cron ticho nebežal práve kvôli bráne v middlewari. Po nasadení: `contineo-app.vercel.app`
→ `404`, cron `401`, `intranet.futbalsfz.sk` bez zmeny, v logoch žiadna chyba.

**Import bol horší, než hovoril zápis.** Okrem zverejňovania mimo schvaľovania
skladal `documentId` zo `sectionKey`, teda identitou spred D80. Prepísal som ho na
volanie tej istej `uploadDocument()` ako obrazovka — dve cesty s dvomi sadami
pravidiel sa rozídu presne pri novele. `--actor` je povinný a musí to byť osoba
s rolou; do auditu nemá ísť „import.mjs". Prvá verzia padla na tom, že `library.ts`
ťahá `next/headers`; druhá hlásila „Nepodarilo sa to" pri každej vlastnej kontrole,
lebo `errorText()` maskuje obyčajné `Error`. Oboje chytil beh nasucho, nie testy.

**Logo** vyriešil Ján tým, že ho nahral znova — zapísal ho existujúci kód, bez skriptu.

**D5 — audit dotazov** je len výpis (`docs/D90_audit_dotazov.md`). Najväčšie nálezy:
posudok, spätná väzba a kurácia sa zapisujú podľa `_id` bez organizácie, a osoba
sa hľadá len podľa e-mailu. Mimochodom: funkcie produkcie bežia v `iad1` (USA) —
nikde v dokumentácii to nie je, pýtam sa.

**Čo by som nabudúce urobil inak:** v predmete prvého commitu je preklep („naprec")
a je už na `main`. Správu commitu si pred pushom prečítať celú, nie len kód.

---

## 2026-09-17 (skoro ráno) — kostry, a jedna prestavba v horúcej ceste

Ján: „chýbajú mi inteligentné pekné preloadery na stránkach … ideálne v štýle
Skeleton Loaders.“ Prvé, čo som urobil, bolo, že som to šiel zmerať v kóde,
a výsledok bol jednoznačný: **nula `loading.tsx`, nula `Suspense`** na 34
routách. Nebolo teda čo vylepšovať — nebolo tam nič.

**Kde som skoro urobil kostru zle.** Prvý návrh mal `SkeletonPanel` všade.
Potom som sa pozrel, z čoho sú zoznamy naozaj postavené: `/documents`,
`/people`, `/hr` aj `/library` sú stĺpce `.card`, nie panel s riadkami. Kostra
z panela by mala o medzery medzi kartami menej a po načítaní by sa zoznam
roztiahol. Poučenie je to isté ako pri dokumentácii: **tvar sa berie z kódu,
nie z predstavy.**

**`AppShell` nie je v `layout.tsx`** — vyžiada si ho každá stránka sama. To som
zistil až pri prvom `loading.tsx` a je to pre kostru určujúce: `loading.tsx`
nahrádza stránku, takže počas čakania zmizne aj pás odkazov. Preto
`SkeletonShell` s obrysom navigácie a `min-height: 44px` — to isté číslo, aké
majú skutočné položky pásu.

**Prestavba `/api/chat` bola jediné možné čestné riešenie.** Jánovi som
dopredu napísal, že hlášky typu „hľadám v predpisoch…“ sa dajú urobiť buď
pravdivo (práca dovnútra streamu a udalosti `phase`), alebo ako animácia bez
vzťahu k skutočnosti. Vybral pravdivú cestu. Stálo to dve zmeny správania,
ktoré sú zapísané v hlavičke route aj v changelogu: hlavičky `X-Search-Mode`
a spol. nahradila udalosť `meta` (hlavičky sa nastavujú pred prácou, teda
by boli prázdne) a nezhoda vektorového priestoru už nie je HTTP 500, ale
`error` v streame. Ani jedno nikto v repozitári nečítal — overené grepom,
nie odhadom.

**Čo som nedokázal overiť sám.** Ako to vyzerá. `tsc`, lint (0 chýb),
1318 testov aj `npm run build` prešli, ale kostra je vec oka a na to
potrebujem prehliadač. Zostáva to na vizuálnu kontrolu po nasadení —
a skôr než ju niekto urobí, platí, že počty riadkov v kostrách sú odhad,
nie meranie. Zapísané ako otvorený bod v TODO, nie zamlčané.

**A vizuálna kontrola našla chybu, ktorú by `tsc` nikdy nenašiel.** Zostavil
som statickú ukážku kostier s **ostrým `globals.css` z nasadeného buildu**
(nie s približnou kópiou) a otvoril ju na 375 px. Na telefóne bol vidno pás
odkazov **aj** zásuvku naraz. Príčina: `.skeleton-nav` mala `display: flex`
a je v súbore nižšie než `@media (max-width: 939px) { .app-nav--topbar {
display: none } }` — rovnaká špecifickosť, neskôr vyhráva. Oprava je nič
nedeklarovať: `display` si dodá `.app-nav`. Poučenie na kostry ako celok:
**trieda, ktorá sa pridáva k existujúcej, nesmie prepisovať to, čo tá
existujúca rieši cez `@media`.**

**Lint ma chytil na `setBusy(false)` priamo v efekte.** Reťazové vykreslenie.
Oprava je `requestAnimationFrame` — pre oko to isté, pre React obyčajná zmena
stavu. Dobré pravidlo bolo v nástroji skôr než v mojej hlave.

---

## 2026-09-16 (neskorá noc) — Vercel nedostal webhook druhýkrát

Včera som si do tohto denníka napísal, že stratený webhook bol **jednorazový
výpadok**. Nebol. Dnešný `621b014` má na GitHube `state: pending` a **0 commit
statuses** — presne ten istý obraz ako vtedy. Vercel sa o pushi nedozvedel.

Dva rovnaké príznaky nie sú náhoda, sú jav. Záver „jednorazový“ som postavil na
tom, že dva nasledujúce pushe prešli — teda na tom, že sa chyba neopakovala
hneď. To nie je dôkaz, to je krátke okno. Rovnaká chyba ako pri O18: vzal som
záver namiesto toho, aby som ho odvodil z toho, čo naozaj viem.

Záchranná cesta zabrala oba razy rovnako: `POST /v13/deployments` s `gitSource`
(`repoId`, `ref: main`, `sha`). Zapísaná je v TODO, aby sa nemusela vymýšľať
tretíkrát.

**Nabudúce:** ručné nasadenie je liečenie príznaku. Pri treťom výskyte ísť na
doručovanie webhookov GitHub App (Recent Deliveries), nie znova na API.

---

## 2026-09-16 (noc) — web dobehnutý, a jedno rozhodnutie navyše

Druhá dávka opráv webu. Ján pritom povedal vetu, ktorá zmenila tón celého
balíka: **„v prvom kole musíme rozbehať Anthropic a MongoDB riešenie, až keď
príde hardware, pojdeme na onpremise"**.

To nie je detail, to je roadmapa. Namiesto vágneho „pripravujeme" je odteraz na
webe pri každom on-prem tvrdení napísané, že **prvé nasadenie príde
s hardvérom**. Je to poctivejšie a zároveň silší predajný príbeh než sľub bez
dátumu — a v obstarávaní sa to dá obhájiť.

### Čo ma pri opravách prekvapilo

**Ukážka kódu na stránke Technológia si protirečila sama so sebou.** Mala
`embedding: [0.0123, …]` v dokumente a zároveň `embeddingProvider: "atlas-auto"`.
Pri Automated Embedding sa vektor v dokumente **neukladá** — drží ho Atlas,
a `tenantProfile.ts` dokonca vyhodí chybu, keď `vectorPath` ukazuje na
`embedding`. Stránku Technológia číta práve ten čitateľ, ktorý si toho všimne.

**Slovenské úvodzovky ma dobehli tretíkrát.** `„sedí / nesedí"` — zatvárací
znak musí byť `“`, nie `"`. Tentoraz to zhodilo `require()` na slovníku, nie
`tsc`. **Začína to byť vzor, nie náhoda:** keď generíš kód so slovenským textom,
skontroluj úvodzovky ešte pred spustením.

---

## 2026-09-16 (neskoro večer) — audit webu a moja druhá chyba v O18

Ján dal skontrolovať marketingový web proti skutočnosti. Rovnaká metóda ako pri
dokumentácii, iný kľúč triedenia: web **smie** hovoriť o vízii, nesmie ju vydávať
za dnešok. Výsledok: **48 tvrdení, ktoré opísujú ako hotové niečo, čo nie je** —
a každé tri razy, lebo slovník má SK, CZ aj EN.

### Chyba, ktorú našiel audit webu u mňa

Pri O18 som dvakrát napísal, že text opúšťa infraštruktúru „na dvoch miestach".
Je to **štyrikrát**: prepis dotazu (Anthropic Haiku), embedding, preradenie
a generovanie. Prepis dotazu som vynechal úplne — beží pred vyhľadávaním
a predvolene je zapnutý.

Najčastejšie by som povedal, že som to prehliadol. Ale stalo sa niečo konkrétnejšie:
`AKO_TO_BEZI.md` má nad tabuľkou vetu „text otázky opustí EÚ **trikrát**" a pod ňou
tabuľku so **štyrmi riadkami**. Prevzal som číslo z vety namiesto toho, aby som
spočítal riadky. **Keď dokument uvádza číslo aj zoznam, platí zoznam** — presne
ako pri kóde a dokumentácii. Opravené na oboch miestach vrátane samotného
`AKO_TO_BEZI.md`, ktorý si protirečil od júla.

### Čo to znamená pre web

Tri najzavažnejšie veci nie sú štýlové. Web sľubuje **on-prem a „data ostanú
u vás"** (segment, ktorý si podľa toho vyberá dodáváteľa), **helpdesk a ticketing**
(v názve produktu, v pilieroch aj v deme) a **prihlásenie cez sportnet.online**
v prípadovej štúdii. Ani jedno neexistuje. Text sa nepíše sám — predložené Jánovi
ako plán, nie opravé potichu: je to jeho pozicioning, nie moja vec.

---

## 2026-09-16 (večer) — O17: z auditu vyšla prvá zmena kódu

Audit skôr dnes našiel zásadu o pseudonymizácii a kolekciu, ktorá ju nespĺňa.
Ján sa spýtal to správne: **„potrebujeme e-mail? nestačí nejaké internal/external
ID?"** — a tá otázka rozhodla celý návrh.

### Čo ma na tom prekvapilo

**Tretí prípad neexistoval.** Ján váhal medzi `personId` a externým ID, lebo si
predstavil človeka prihláseného cez cudzí systém. Keď som sa pozrel do kódu,
`persons` už nesie `externalRef { sportnetId, entraObjectId, googleSub }`
a D47 osobu pri prihlásení zakladá automaticky — takže taký človek **má
`personId`**. Otázka sa tým zmenšila z troch možností na dve. Poučenie:
keď sa návrh láme na „čo keď nastane X", najprv over, či X vôbec môže nastať.

**Argument, ktorý som skoro nepovedal.** Chcel som porovnávať `personId`
a externé ID podľa toho, ktoré je „bezpečnejšie". Nie je to tak: **oba sú
pseudonymné identifikátory a oba sú osobný údaj.** Zisk nie je v tvare
identifikátora, ale v tom, že väzba zomrie s osobou. Bez tejto vety by sa
rozhodovalo o nesprávnej veci.

**Skoro som zachoval literál, ktorý už nič neznamená.** Plán rátal s tým, že
`"anonym"` treba nechať kvôli `delete_test_data.mjs`. Spočítal som to a v produkcii
je **0 takých záznamov** — skript už nemá čo robiť a obmedzenie zmizlo.

### Detail, ktorý sa oplatí držať

Invariant v `npm run check` (žiadne `@` v podpisových poliach) nie je opatrnosť navyše.
Sú to polia, ktoré sa bežne nečítajú — keby ich jeden zabudnutý volajúci začal
plniť e-mailom, nezistilo by sa to málokedy, ale **nikdy**.

---

## 2026-09-16 — audit dokumentácie proti kódu

**Zadanie Jána:** „Doplnme správne dokumentáciu nech je to v súlade so
skutočnosťou, oprav aj tie docstringy."

### Ako sa to robilo

Nie čítaním od začiatku. Najprv som z kódu vytiahol **pravdu**: zoznam ciest
(`find src/app -name page.tsx`), `npm run` príkazov z `package.json`, kolekcií
(konštanty `*_COLLECTION` + `getCollection()`) a rolí. Až potom sa proti tomuto
zoznamu merali dokumenty — v štyroch paralelných dávkach, každá s tým istým
zadaním a tým istým kľúčom triedenia: **A** nepravdivý opis súčasnosti,
**B** datovaný zápis, **C** plán. Bez toho kľúča by audit skončil návrhom
prepísať históriu — a to je horšie než zastaralý zápis.

Výsledok: **93 nezrovnalostí typu A**, 31 typu B. Nič z toho nebolo vidieť
„pri bežnom čítaní"; väčšina vyzerá správne, kým si nečítate kód.

### Čo ma prekvapilo

**Dokument o prístupových právach mlčal o polovici mechanizmu prístupu.**
`PRISTUPOVE_PRAVA.md` popisuje polia na obsahu, ale o tom, že `accessLevel`
kurovaných odpovedí sa **odvodzuje**, nemal ani vetu. Nie je to nepravdivé
tvrdenie — je to diera, a diery audit nájde ťažšie než omyly.

**Najhorší nález bol pravdivý opak.** `INGESTION` tvrdilo, že prevod skenov
robí model s automatickým ústupom. D53 pritom zakázala práve ten tichý ústup
a hlavička `conversion.ts` to vysvetľuje na desiatich riadkoch. Dokument
a kód si protirečili v zásade, nie v detaile.

**Hlavičky modulov klamali plošne.** Devätnásť súborov v `lib/` sa
predstavovalo slovenským menom z čias pred premenovaním. Našlo sa to jedným
cyklom — porovnaj prvý riadok hlavičky s `basename`. Taký test by mohol byť
v `npm run check`.

### Druhá polovica (po schválení)

Dva balíky som najprv **nechal na schválenie** — prepis stavových sekcií (tam sa
nemení meno, ale obsah kapitoly) a GDPR (podklad pre DPO). Ján ich schválil
a dobehli v ten istý deň.

**Najužitočnejší krok celého dňa bol jeden príkaz:** `vercel env ls production`.
Dokument tvrdil, že nastavená je `NEXTAUTH_URL` (ktorá nastavená byť **nesmie**)
a že chýbajú `VERCEL_TOKEN` a `OAUTH_SECRET_ENCRYPTION_KEY`. Skutočnosť bola
presne opačná v oboch smeroch. Tri otvorené položky v troch dokumentoch tým
padli. **Poučenie:** keď sa dokument odvoláva na stav vonkajšieho systému,
overiť sa dá priamo — a spravidla to trvá kratšie než prečítať odsek o ňom.

**Čo som odmietol prepísať.** Dve zásady v GDPR sú napísané ako splnené
a splnené nie sú: `evaluations` drží e-maily doslovne, a hoci úložisko je v EÚ,
embedding a rerank idú cez Atlas. Opraviť ich „formuláciou" by znamenalo
zamiesť problém pod dokument, ktorý ide DPO. Sú označené ako **O17** a **O18**
a čakajú na rozhodnutie.

### Poznámka bokom

`docs/SPRAVA_TENANTOV.md` má v hlavičke e-mail správcovského konta. Oznámené
Jánovi; **rozhodol nechať** — je to všeobecné firemné konto, nie osobný ani
prístupový údaj. Pravidlo o tajomstvách sa naň nevzťahuje.

---

## 2026-09-15 — meranie kvality: von so zlatou sadou, dnu s prevádzkou

**Commity:** `75a494d`, `98af0a8`, `e38eec8`, `b556a00`, `29285f5`, `0533101`,
`3abeae5`, `7b90ac4`. Deň mal jednu líniu: reťaz *bežný človek → hodnotiteľ →
overená odpoveď v znalostiach*.

### Rozhodnutia (Ján Letko)

- **Zlatá sada von, celá.** Nie odložiť, nie zmenšiť — zrušiť. Dva mesiace bez
  jediného posudku sú odpoveď. `docs/decisions/ADR-008-zrusenie-zlatej-sady.md`.
- **Rola `evaluator`.** Bežný človek povie „sedí / nesedí" a čo mu vadilo;
  posudok potvrdzuje a opravuje hodnotiteľ. Identifikátor po anglicky,
  preklady SK/CZ/EN.
- **Kurácia ako stav na zázname** (varianta A), nie nová kolekcia.
- **„Únik cez `accessLevel` nikdy nesmie nastať."** Táto veta určila návrh
  celej kurácie viac než čokoľvek iné.
- **Štítok „overená odpoveď"** v zozname zdrojov.
- **Premenovať `spravca-obsahu` → `content-admin`.**

### Čo nevyšlo a čo sa z toho dá vziať

**Založil som kolekciu `answer_reports`, ktorá duplikovala `evaluations`.**
Najdrahšia chyba dňa a celá moja. Hlásenie nepresnosti *je* pole existujúceho
záznamu o odpovedi — otázka aj odpoveď už v ňom sú. Opravené v `75a494d`,
kolekcia zahodená. Poučenie je krátke: **pred novou kolekciou sa pozrieť, čo
už existuje**, nie navrhovať od nuly.

**Vercel 86 minút nenasadil `98af0a8`.** Diagnostika po vrstvách, nie hádanie:
projekt nie je pozastavený (`paused: null`), väzba na git drží
(`productionBranch: main`, sedí `repoId`), `commandForIgnoringBuildStep` nie je
nastavený, konto aktívne. Rozhodol až pohľad do GitHubu: `main` na správnom
SHA, ale **0 commit statuses** oproti štyrom pri predchádzajúcom commite —
teda Vercel sa o pushi nikdy nedozvedel. Stratené doručenie webhooku GitHub
App. Riešené vytvorením nasadenia cez API (`POST /v13/deployments` s
`gitSource`). Ďalšie dva pushe sa nasadili samy, takže to bol jednorazový
výpadok. [**Oprava 2026-09-16:** nebol jednorazový — o deň neskôr to
isté; pozri zápis zo 16. 9. (neskorá noc).] **Nabudúce:** ak nasadenie
nenabehne do pár minút, ísť rovno na commit statuses v GitHube; to je
najkratšia cesta k rozlíšeniu „Vercel to
nevzal" od „Vercel to nedostal".

**Skript na úpravu `i18n.ts` prestrelil koniec skupiny.** Typový blok sa
zatvára `  }` bez čiarky, hľadalo sa `  },` — tak zmizli aj `admin`, `org`,
`people` a `errors`. Chytil to `tsc` (~30 chýb), nie oko. `git checkout --` a
skript prepísať tak, aby uznal oba tvary.

**Slovenské úvodzovky mi dvakrát ukončili reťazec.** `„Nesedí"` — zatvárací
znak je `“`, nie `"`. TS1002/TS1005. Pri generovaní TSX z Pythonu je to pasca,
do ktorej sa dá spadnúť opakovane.

**Skoro som odstránil `preset`.** Vyzeralo to ako zvyšok po zlatej sade; v
skutočnosti je to odovzdanie otázky z hlavičky na `/ask?q=`. Chytil `tsc`.
Doplnený komentár, nech to nabudúce nevyzerá ako sirota.

**`.next/types/validator.ts` sa odvolával na zmazanú routu.** Typová kontrola
padala na súbore, ktorý sa generuje. `rm -rf .next/types` pred každým `tsc`.

**Git na Macu si vypýtal licenciu Xcode** uprostred práce. Dočasne
`/Library/Developer/CommandLineTools/usr/bin/git`, potom to Ján vyriešil
natrvalo (`xcodebuild -license`).

### Nález, ktorý stál za celý deň

Pri štítku sa ukázalo, že **`saveMetadata()` prepisoval `accessLevel` na
všetkých úsekoch dokumentu vrátane kurovaných párov**. Pár odvodený z troch
predpisov by prevzal úroveň jedného z nich — stačilo prepnúť ten jeden na
verejný. Nenašlo sa to premýšľaním o kurácii, ale čítaním všetkých ciest
zápisu do knižnice. Odvtedy je v hlavičke `lib/curation.ts` napísané, čo každá
z nich s párom robí, aby sa to pri štvrtej ceste (RSS, e-mail, ISSF) nemuselo
objavovať znova.

### Vedomé obmedzenie

`buildSources()` doteraz neniesol `chunkId`, takže **odpovede spred dneška sa
kurovať nedajú** — nedá sa spätne povedať, z ktorých úsekov vznikli, a úroveň
prístupu by bola odhad. Radšej nič než pár, ktorého úroveň je odhad.

### Stav na konci dňa

`main` nasadený na `intranet.futbalsfz.sk`, `npm run check` bez nálezu, 1318
testov zelených, `eslint` 0 errors. Overované na produkcii, nie na dôvere:
čitateľova cesta („nesedí" + poznámka → fronta), posudok hodnotiteľa
(`evaluatedAt`/`evaluatedBy` v databáze, položka z fronty zmizne), kurácia
(pripraviť → zverejniť → štítok v živej odpovedi → archivovať) aj premenovanie
roly (pred migráciou, po nej a po odstránení prechodu).

**Otvorené** je v `docs/TODO.md` — tlmenie páru v poradí (spúšťač: po prvých
desiatich pároch), štvrtá cesta zápisu, brána pred go-live nad rámec tvrdého
prahu na únik, retencia `evaluations` a zmienka o „eval sade D9" na verejnom
webe.
