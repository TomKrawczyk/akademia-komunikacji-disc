window.ACADEMY = {
  id: 'disc',
  icon: '◆',
  kicker: 'Komunikacja',
  title: 'Akademia Komunikacji DISC',
  subtitle: 'Cztery kolory, jeden język. Kurs o tym, jak czytać drugiego człowieka w rozmowie handlowej, dopasować argument do jego sposobu myślenia i przestać grać w zgadywanie. DISC nie jest testem osobowości. To mapa zachowania, którą można sprawdzić w ciągu jednej rozmowy.',
  chips: ['4 typy zachowania', 'Adaptacja języka', 'Obiekcje per typ', 'Zespół i konflikt'],
  stats: [{ b: '8', l: 'modułów' }, { b: '4', l: 'kolory' }, { b: '60 s', l: 'na hipotezę' }],
  intro: [
    { t: 'p', v: 'Większość szkoleń z DISC kończy się na tym, że uczestnik zna swój kolor i tydzień później nie robi z tym nic. Ten kurs jest zbudowany odwrotnie: wychodzimy od konkretnej rozmowy z klientem i pytamy, co zmienić w zdaniu, w tempie, w kolejności argumentów.' },
    { t: 'p', v: 'DISC odpowiada na pytanie <b>jak</b> ktoś działa, nie <b>dlaczego</b>. Nie mówi, czy klient jest dobry, mądry albo wart zachodu. Mówi, w jakim formacie chce dostać informację i w jakim rytmie podejmie decyzję. To wystarczy, żeby znacząco podnieść skuteczność bez zmiany oferty.' }
  ],
  parts: [
    {
      name: 'Część I — Fundament',
      modules: [
        {
          n: '01',
          title: 'Cztery filtry percepcji',
          lede: 'Skąd się wziął DISC, co realnie mierzy i dlaczego mylenie go z testem osobowości psuje całą resztę.',
          blocks: [
            { t: 'p', v: 'Model DISC wywodzi się z pracy <b>Williama Moultona Marstona</b> z 1928 roku (<i>Emotions of Normal People</i>). Marston nie budował narzędzia rekrutacyjnego. Opisywał coś prostszego i dużo bardziej użytecznego: że ludzie w tej samej sytuacji zachowują się różnie, bo inaczej odbierają otoczenie. Jedni widzą w nim zadanie, inni ludzi. Jedni poruszają się szybko, inni potrzebują spokoju.' },
            { t: 'h', v: 'Dwie osie, cztery światy' },
            { t: 'p', v: 'Z tych dwóch wymiarów powstają cztery kombinacje. Każdy człowiek ma wszystkie cztery w sobie, ale zwykle jeden dominuje — szczególnie pod presją, w stresie i w pierwszym kontakcie.' },
            { t: 'tbl', head: ['Typ', 'Pytanie w głowie', 'Tempo', 'Na czym się skupia'], rows: [
              ['<b>D</b> — Dominujący', '„Co mam z tego mieć? Jaki wynik?”', 'szybkie, decyzyjne', 'na celu i efekcie'],
              ['<b>I</b> — Wpływowy', '„Kto mnie tu doceni? Kto jest ze mną?”', 'szybkie, ekspresyjne', 'na ludziach i relacji'],
              ['<b>S</b> — Stabilny', '„Czy to bezpieczne? Czy nic nie zepsuję?”', 'spokojne, jednostajne', 'na stabilności i zespole'],
              ['<b>C</b> — Sumienny', '„Czy to się zgadza? Gdzie dowody?”', 'analityczne, ostrożne', 'na jakości i danych']
            ] },
            { t: 'quote', v: '<b>DISC opisuje zachowanie, nie wartość człowieka.</b> To filtr, przez który ktoś odbiera twoją ofertę — nie wyrok o jego charakterze.' },
            { t: 'psy', v: '<b>Uczciwie o trafności:</b> modele typu DISC są powszechnie używane w biznesie, ale ich wartość nie leży w przewidywaniu sukcesu zawodowego. Leży w czymś innym: dają zespołowi wspólny, nieoceniający język opisu różnic i konkretne wskazówki adaptacji w rozmowie. Tak też traktujemy go w tym kursie — jako narzędzie komunikacji, nie diagnozę.' },
            { t: 'warn', v: '<b>Najczęstszy błąd:</b> traktowanie koloru jako etykiety („on jest C, więc się nie zdecyduje”). Typ to hipoteza do sprawdzenia w rozmowie, a nie segregacja. Ludzie zmieniają zachowanie razem z rolą: ten sam człowiek inaczej działa jako właściciel firmy, inaczej jako pracownik działu technicznego.' }
          ],
          key: [
            'DISC to język opisu zachowania, nie test osobowości i nie narzędzie oceny człowieka.',
            'Cztery typy wynikają z dwóch osi: tempo działania i orientacja (zadanie vs ludzie).',
            'Pod presją kolor dominujący staje się wyraźniejszy — dlatego trudna rozmowa pokazuje typ szybciej niż spokojna.',
            'Typ to hipoteza, którą sprawdzasz pytaniami, a nie etykieta na całą znajomość.'
          ],
          quiz: {
            q: 'Klient odbiera telefon, mówi szybko, przerywa w połowie twojego zdania i pyta: „Ile to trwa i ile kosztuje?”. Jaką hipotezę stawiasz?',
            opts: ['Profil S — potrzebuje czasu i bezpieczeństwa', 'Profil D — chce wyniku i decyzji, nie kontekstu', 'Profil C — potrzebuje danych i specyfikacji', 'Profil I — chce najpierw porozmawiać o relacji'],
            a: 1,
            why: 'Tempo, przerywanie i pytanie o efekt zamiast o szczegóły to klasyczny sygnał D. Uwaga: to hipoteza. Jeśli po podaniu liczby klient zacznie drążyć warunki gwarancji, możesz mieć D z wysokim C.'
          }
        },
        {
          n: '02',
          title: 'Twoje domyślne ustawienie',
          lede: 'Nie da się czytać innych, jeśli nie wie się, co samemu zakłada się o ludziach. Krótki autodiagnostyk przed pracą z klientem.',
          blocks: [
            { t: 'p', v: 'Każdy handlowiec ma jeden dominujący sposób działania i — co ważniejsze — jedno domyślne założenie o tym, czego potrzebuje klient. Sprzedawca D zakłada, że każdy chce szybko i konkretnie. Sprzedawca S zakłada, że każdy potrzebuje czasu. Oba założenia są prawdziwe w około jednej czwartej przypadków.' },
            { t: 'h', v: 'Cztery pytania autodiagnostyczne' },
            { t: 'ol', v: [
              'Kiedy masz nowe zadanie bez instrukcji — zaczynasz działać czy najpierw szukasz informacji?',
              'Kiedy klient milczy — przerywasz ciszę czy pozwalasz jej trwać?',
              'W mailu do klienta piszesz najpierw efekt, czy najpierw kontekst i dane?',
              'Kiedy ktoś się z tobą nie zgadza — wchodzisz w spór czy wycofujesz się, żeby nie psuć relacji?'
            ] },
            { t: 'p', v: 'Odpowiedzi układają się w profil. Ważniejsze od samego wyniku jest jednak to drugie pytanie: <b>które zachowanie pielęgnujesz jako swoją mocną stronę i gdzie je nadużywasz?</b>' },
            { t: 'tbl', head: ['Mocna strona', 'Kiedy przesadzasz', 'Koszt dla rozmowy'], rows: [
              ['D — tempo i decyzyjność', 'za szybko przechodzisz do oferty', 'klient czuje presję i zamyka się'],
              ['I — łatwość kontaktu i entuzjazm', 'za dużo mówisz o sobie i o firmie', 'klient nie ma kiedy powiedzieć, czego chce'],
              ['S — spokój i cierpliwość', 'za długo nie domykasz', 'rozmowa trwa tygodniami bez decyzji'],
              ['C — precyzja i rzetelność', 'zasypujesz szczegółami', 'klient gubi sens i odkłada decyzję']
            ] },
            { t: 'quote', v: 'Twoja największa mocna strona jest też źródłem twoich najdroższych błędów. Nie dlatego, że jest zła — dlatego, że używasz jej zawsze.' },
            { t: 'p', v: 'Praktyka na ten tydzień: w trzech rozmowach świadomie zrób <b>jedną rzecz wbrew swojemu domyślnemu nawykowi</b>. D niech zapyta i poczeka. I niech mówi o 30% mniej. S niech zaproponuje konkretny termin. C niech poda jedną liczbę zamiast tabeli.' }
          ],
          key: [
            'Każdy handlowiec ma domyślne założenie o kliencie — i jest ono trafne tylko w części przypadków.',
            'Nadużywana mocna strona kosztuje więcej niż brak kompetencji.',
            'Zmiana jednego zachowania na rozmowę wystarcza, żeby zobaczyć różnicę w reakcji klienta.'
          ],
          quiz: {
            q: 'Handlowiec C wysyła klientowi 9-stronicową analizę przed pierwszą rozmową. Klient nie odpowiada. Co najprawdopodobniej się stało?',
            opts: ['Klient nie jest zainteresowany ofertą', 'Klient utonął w szczegółach i odłożył decyzję na później', 'Klient czeka na telefon', 'Klient przekazał mail do działu prawnego'],
            a: 1,
            why: 'Dla C dokument jest dowodem rzetelności. Dla D i I to mur. Pierwszy kontakt powinien podać jedną liczbę i jedno pytanie, a dokument wysłać po ustaleniu, że klient chce go czytać.'
          }
        }
      ]
    },
    {
      name: 'Część II — Cztery kolory w praktyce',
      modules: [
        {
          n: '03',
          title: 'D — Dominujący: wynik ponad wszystko',
          lede: 'Jak wygląda rozmowa z człowiekiem, dla którego liczy się efekt, czas i kontrola — i jak jej nie przegrać w pierwszych pięciu zdaniach.',
          blocks: [
            { t: 'p', v: 'D jest nastawiony na cel. Nie interesuje go proces, tylko wynik: ile, kiedy, za ile, co z tego będzie. Mówi krótko, decyduje sam, nie znosi dygresji. W biznesie to najczęściej właściciel firmy, dyrektor zarządzający, kierownik produkcji.' },
            { t: 'h', v: 'Sygnały w pierwszych 60 sekundach' },
            { t: 'ul', v: [
              'mówi szybko, zdaniami oznajmującymi, przerywa',
              'pierwsze pytanie dotyczy pieniędzy, terminu albo efektu — nie procesu',
              'nie odpowiada na pytania otwarte typu „proszę opowiedzieć o firmie”',
              'szybko przechodzi do „konkretnie, co proponujecie”',
              'decyzję ogłasza, nie konsultuje'
            ] },
            { t: 'h', v: 'Pięć zasad rozmowy z D' },
            { t: 'ol', v: [
              '<b>Wynik w pierwszym zdaniu.</b> Nie „chciałbym opowiedzieć o naszej firmie”, a „możemy skrócić czas obsługi zamówienia o połowę, we wdrożeniu gotowym w 6 tygodni od podpisu”.',
              '<b>Maksymalnie trzy opcje.</b> Dziesięć wariantów to dla D dziesięć powodów, żeby odłożyć decyzję.',
              '<b>Mów efektem, nie procesem.</b> Nie „przeprowadzimy audyt, potem projekt, potem zgłoszenie”, a „od podpisu do uruchomienia 8 tygodni, formalności po naszej stronie”.',
              '<b>Daj wybór, nie instrukcję.</b> „Wariant A czy B?” działa lepiej niż „proponuję A”.',
              '<b>Nie broń się, gdy testuje.</b> D sprawdza cię naciskiem. Spokojna, konkretna odpowiedź buduje zaufanie szybciej niż uprzejmość.'
            ] },
            { t: 'scene', title: 'Scenka: D testuje handlowca', lines: [
              { who: 'Klient D', cls: 'k', text: 'Ile to kosztuje? Tylko bez prezentacji.' },
              { who: 'Handlowiec', cls: 'c', text: 'Wdrożenie na 40 stanowisk: 68 tysięcy netto, abonament 2 tysiące miesięcznie, zwrot około 5 lat przy waszej skali. Start w 6 tygodni. Chce pan wariant podstawowy czy zintegrowany z waszym systemem finansowym?' },
              { who: 'Klient D', cls: 'k', text: 'A dlaczego tak drogo? Konkurent dał 61.' },
              { who: 'Handlowiec', cls: 'c', text: 'Bo u nich nie ma opieki powdrożeniowej i reakcji w 48 godzinach. Jeśli cena jest jedynym kryterium, jestem droższy o 7 tysięcy. Jeśli liczy się czas przestoju — jestem tańszy.' }
            ], note: 'D nie chce być lubiany. Chce wiedzieć, czy jesteś konkretny i czy umiesz się postawić.' },
            { t: 'warn', v: '<b>D nie znaczy agresywny.</b> Wiele osób D jest rzeczowych i spokojnych, tylko bardzo szybkich. Nie myl tempa z wrogością — i nie przepraszaj za zajmowanie czasu, bo to dla D sygnał słabości.' }
          ],
          key: [
            'D kupuje efekt, czas i kontrolę — nie proces i nie relację.',
            'Wynik w pierwszym zdaniu, trzy opcje, zero dygresji.',
            'Nacisk to test, nie atak. Odpowiadaj konkretem, nie przepraszaniem.'
          ],
          quiz: {
            q: 'Klient D mówi: „Konkurent dał 61 tysięcy”. Co odpowiadasz?',
            opts: ['„Mogę zejść do 60, żeby zamknąć temat”', '„Rozumiem, porównajmy zakresy — u nas w cenie jest serwis w 48h i monitoring”', '„Nasza jakość jest po prostu lepsza”', '„Muszę to skonsultować z szefem i wrócę z ofertą”'],
            a: 1,
            why: 'D szanuje konkret i porównanie na faktach. Natychmiastowa zniżka bez zmiany zakresu uczy klienta, że cena jest negocjowalna zawsze. „Jakość jest lepsza” bez dowodu to dla D pusty frazes.'
          }
        },
        {
          n: '04',
          title: 'I — Wpływowy: ludzie, emocje, historia',
          lede: 'Klient, który kupuje relację i poczucie wyjątkowości. Największe ryzyko: entuzjazm, który nigdy nie staje się decyzją.',
          blocks: [
            { t: 'p', v: 'I jest nastawiony na ludzi i uznanie. Mówi obrazowo, opowiada, wciąga innych. Decyzję podejmuje pod wpływem emocji i otoczenia: kto jeszcze to ma, kto polecił, jak będzie się czuł po zakupie. Najczęściej to handlowiec, marketing, manager sprzedaży, właściciel firmy rodzinnej z silną marką osobistą.' },
            { t: 'h', v: 'Sygnały' },
            { t: 'ul', v: [
              'mówi dużo, w dygresjach, z emocjami i przykładami',
              'pada mnóstwo imion: „Marek z firmy obok też to robił”',
              'reaguje entuzjazmem: „super”, „świetnie”, „to jest ciekawe”',
              'pyta o ludzi, nie o parametry: kto to montuje, kto będzie serwisował',
              'rzadko mówi „nie”, częściej „muszę to przemyśleć”'
            ] },
            { t: 'h', v: 'Jak rozmawiać z I' },
            { t: 'ul', v: [
              'pokaż ludzi i historie: realizacja u podobnej firmy działa lepiej niż tabela',
              'daj poczucie wyjątkowości: „u was zrobimy to inaczej niż u pozostałych”',
              'nie zasypuj dokumentami w trakcie rozmowy — wyślij po, jako podsumowanie',
              'domykaj terminem: „rezerwuję ekipę na 12 maja, potwierdzam w piątek?”',
              'spisz ustalenia w mailu tego samego dnia — inaczej entuzjazm wyparuje'
            ] },
            { t: 'warn', v: '<b>„Super” nie znaczy „tak”.</b> U I entuzjazm jest formą uprzejmości i budowania relacji, nie deklaracją zakupową. Test: zadaj pytanie o konkretny termin i konkretną osobę decyzyjną. Jeśli odpowiedź się rozmywa, entuzjazm był towarzyski.' },
            { t: 'scene', title: 'Scenka: entuzjazm bez decyzji', lines: [
              { who: 'Klient I', cls: 'k', text: 'Rewelacja, naprawdę. Muszę o tym opowiedzieć żonie, ona się interesuje nowymi technologiami.' },
              { who: 'Handlowiec', cls: 'c', text: 'Świetnie. Żeby to nie zostało w sferze rozmowy: mam wolne dwa terminy montażu — 12 i 19 maja. Który wpisać wstępnie?' },
              { who: 'Klient I', cls: 'k', text: 'Hmm, może ten drugi. A mogę jeszcze pogadać z Markiem, on ma podobną firmę?' },
              { who: 'Handlowiec', cls: 'c', text: 'Tak, wyślę panu jednostronicowe podsumowanie, które można przesłać Markowi. Wracam w czwartek o 10:00 — wtedy potwierdzimy 19 maja albo przesuniemy.' }
            ], note: 'I potrzebuje entuzjazmu, ale decyzję trzeba mu pomóc zapisać w kalendarzu.' }
          ],
          key: [
            'I kupuje relację, historię i poczucie wyjątkowości.',
            'Entuzjazm nie jest zgodą — sprawdzaj konkretnym terminem.',
            'Ustalenia na piśmie tego samego dnia, inaczej rozmowa się rozmyje.'
          ],
          quiz: {
            q: 'Klient I mówi trzy razy „super” i nie odpowiada na pytanie o termin. Co robisz?',
            opts: ['Wysyłam ofertę i czekam', 'Proponuję dwa konkretne terminy i pytam, który wstępnie rezerwować', 'Mówię, że oferta jest ważna tylko do piątku', 'Proszę o podpisanie umowy od razu'],
            a: 1,
            why: 'Konkretny termin przenosi rozmowę z emocji do decyzji, nie budując presji. Sztuczna presja („ważne do piątku”) u I działa krótko i psuje relację.'
          }
        },
        {
          n: '05',
          title: 'S — Stabilny: bezpieczeństwo i spokój',
          lede: 'Klient, który nie powie „nie” — po prostu przestanie odpowiadać. Jak nie pomylić ostrożności z brakiem zainteresowania.',
          blocks: [
            { t: 'p', v: 'S jest nastawiony na stabilność i ludzi, których zna. Ceni spokój, przewidywalność, dobre relacje w zespole. Decyzje podejmuje wolno, często po konsultacji z zaufaną osobą. Najczęściej to księgowa, kierownik działu, wieloletni pracownik administracji, właściciel firmy, która działa od 20 lat bez zmian.' },
            { t: 'h', v: 'Sygnały' },
            { t: 'ul', v: [
              'mówi spokojnie, wolniej, pełnymi zdaniami',
              'pyta o gwarancję, serwis, co jeśli coś pójdzie nie tak',
              '„muszę to skonsultować”, „porozmawiam z żoną / wspólnikiem”',
              'nie przerywa, nie podnosi głosu, rzadko mówi wprost „nie”',
              'unika zobowiązań terminowych, jeśli nie jest pewien'
            ] },
            { t: 'h', v: 'Jak rozmawiać z S' },
            { t: 'ul', v: [
              'zwolnij — tempo S jest twoim tempem, nie odwrotnie',
              'rozbij decyzję na małe kroki: audyt, potem wizja lokalna, potem oferta',
              'daj dowody ciągłości: referencje, lata na rynku, serwis, gwarancja, zapisy w umowie',
              'usuń ryzyko: „jeśli po roku nie będzie oszczędności, dopłacamy różnicę” — jeśli możesz to obiecać',
              'nigdy nie ustawiaj sztucznego terminu. „Tylko do piątku” u S wywołuje wycofanie, nie decyzję'
            ] },
            { t: 'warn', v: '<b>Milczenie S to nie odmowa.</b> Cisza w słuchawce oznacza, że klient przetwarza i waży ryzyko. Jeśli w nią wejdziesz z kolejnym argumentem, zabierasz mu czas na decyzję. Policz do pięciu.' },
            { t: 'scene', title: 'Scenka: ostrożność, nie opór', lines: [
              { who: 'Klient S', cls: 'k', text: 'A co, jeśli po dwóch latach system przestanie być wspierany? Firma będzie jeszcze istnieć?' },
              { who: 'Handlowiec', cls: 'c', text: 'Rozumiem obawę. Działamy od 2016 roku, mamy 1 400 wdrożeń, reakcję w 48 godzin i 12 lat wsparcia zapisane w umowie. Mogę panu podać trzy numery do klientów, którzy pracują z nami od czterech lat.' },
              { who: 'Klient S', cls: 'k', text: '...' },
              { who: 'Handlowiec', cls: 'c', text: '(po chwili) Jeśli to pomoże, wyślę umowę w PDF, żeby pan spokojnie przeczytał, i zadzwonię w poniedziałek. Bez pośpiechu.' }
            ], note: 'S potrzebuje czasu i dowodu, że nikt go nie popędza.' }
          ],
          key: [
            'S nie odmawia wprost — wycofuje się po cichu, jeśli czuje ryzyko.',
            'Zwolnij tempo, rozbij decyzję na małe kroki, daj dowody ciągłości.',
            'Sztuczne terminy działają na S odwrotnie niż na D.'
          ],
          quiz: {
            q: 'Klient S po twojej ofercie milczy 15 sekund. Co robisz?',
            opts: ['Powtarzam najważniejszą korzyść', 'Czekam, aż sam zabierze głos', 'Pytam, czy wszystko jasne', 'Proponuję rabat, żeby przełamać impas'],
            a: 1,
            why: 'Cisza to czas na decyzję. Powtarzanie korzyści brzmi jak nacisk, a rabat bez powodu uruchamia podejrzliwość: „skoro schodzi z ceny, coś jest nie tak”.'
          }
        },
        {
          n: '06',
          title: 'C — Sumienny: dane i porządek',
          lede: 'Klient, który przeczyta umowę do końca i znajdzie w niej błąd. Traktuj to jako prezent, nie przeszkodę.',
          blocks: [
            { t: 'p', v: 'C jest nastawiony na jakość, dokładność i porządek. Pyta o szczegóły, chce dokumentów, sprawdza liczby. Brak entuzjazmu nie oznacza braku zainteresowania — to jego sposób okazywania powagi. Najczęściej to technik, audytor, księgowy, kierownik utrzymania ruchu, inżynier.' },
            { t: 'h', v: 'Sygnały' },
            { t: 'ul', v: [
              'pytania precyzyjne, często o parametr, normę, certyfikat',
              'prosi o ofertę na piśmie, specyfikację, kartę techniczną',
              'wyłapuje niespójności: „tu jest 40 stanowisk, a tu 38”',
              'nie mówi komplementów, mówi fakty',
              'chce wiedzieć, co dokładnie jest w cenie, a co nie'
            ] },
            { t: 'h', v: 'Jak rozmawiać z C' },
            { t: 'ul', v: [
              'przyjdź przygotowany: dane, wyliczenia, założenia, źródła',
              'podaj margines błędu i warunki, w których wyliczenie się zmienia',
              'nie improwizuj — jedno zmyślone „na pewno” kosztuje całe zaufanie',
              'przyznaj, czego nie wiesz, i podaj termin odpowiedzi',
              'dokumenty numerowane, spójne, z datą i wersją'
            ] },
            { t: 'warn', v: '<b>Nie mów „na pewno”, jeśli nie masz danych.</b> C zapamiętuje każde niedotrzymane zapewnienie. Lepiej: „sprawdzę i odpowiem do czwartku” niż „tak, oczywiście, że tak”.' },
            { t: 'scene', title: 'Scenka: pytanie, które ratuje deal', lines: [
              { who: 'Klient C', cls: 'k', text: 'W ofercie jest 6 200 zł za stanowisko, a w kalkulacji 6 350. Która liczba obowiązuje?' },
              { who: 'Handlowiec', cls: 'c', text: 'Dobrze, że pan to zauważył. Obowiązuje 6 350 — 6 200 było z poprzedniej wersji cennika. Poprawiam ofertę i wysyłam nową wersję z datą dzisiejszą, żeby nie było wątpliwości.' },
              { who: 'Klient C', cls: 'k', text: 'Dobrze. A co jeśli w drugim kwartale zamówienia spadną o 20%?' },
              { who: 'Handlowiec', cls: 'c', text: 'W naszym modelu przyjęliśmy 1 400 zamówień miesięcznie na stanowisko, to wartość konserwatywna dla tej branży. Przy 1 100 zwrot wydłuża się z 5,2 do 6,1 roku. Wysyłam arkusz, w którym może pan zmienić to założenie.' }
            ], note: 'C nie szuka dziury, żeby wygrać. Szuka potwierdzenia, że jesteś wiarygodny.' }
          ],
          key: [
            'C kupuje wiarygodność: dane, spójność, dokumenty.',
            'Brak entuzjazmu u C to norma, nie sygnał ostrzegawczy.',
            'Przyznanie się do niewiedzy z terminem odpowiedzi buduje zaufanie mocniej niż improwizacja.'
          ],
          quiz: {
            q: 'Klient C pyta o parametr, którego nie znasz. Co robisz?',
            opts: ['Podaję prawdopodobną wartość, żeby nie wyglądać na nieprzygotowanego', 'Mówię, że sprawdzę i podaję konkretny termin odpowiedzi', 'Zmieniam temat na korzyści finansowe', 'Mówię, że to nieistotny szczegół'],
            a: 1,
            why: 'U C wiarygodność jest walutą. Zmyślona liczba, którą potem trzeba prostować, kończy rozmowę. Termin odpowiedzi to dowód, że traktujesz go poważnie.'
          }
        }
      ]
    },
    {
      name: 'Część III — Adaptacja w praktyce',
      modules: [
        {
          n: '07',
          title: 'Rozpoznawanie typu w 60 sekund',
          lede: 'Trzy kanały obserwacji, jeden test hipotezy i lista rzeczy, które najczęściej mylą diagnozę.',
          blocks: [
            { t: 'p', v: 'Nie diagnozujesz człowieka. Stawiasz hipotezę i sprawdzasz ją jednym pytaniem. Cała procedura ma trzy kroki i zajmuje mniej niż minutę.' },
            { t: 'h', v: 'Trzy kanały obserwacji' },
            { t: 'tbl', head: ['Kanał', 'D', 'I', 'S', 'C'], rows: [
              ['<b>Tempo i rytm</b>', 'szybkie, urywane', 'szybkie, falujące', 'wolne, równe', 'średnie, precyzyjne'],
              ['<b>Słowa-klucze</b>', 'wynik, koszt, czas, decyzja', 'ludzie, pomysł, wrażenie', 'spokój, zespół, bezpiecznie', 'dane, norma, dokładnie'],
              ['<b>Pierwsze pytanie</b>', '„ile i kiedy?”', '„kto i jak to wygląda?”', '„co jeśli...?”', '„jakie parametry?”']
            ] },
            { t: 'h', v: 'Test hipotezy' },
            { t: 'p', v: 'Po pierwszej rozmowie nie zgaduj dalej. Zadaj pytanie, które działa różnicująco — najlepiej o powód zakupu i o sposób decyzji:' },
            { t: 'ul', v: [
              '<b>D:</b> „Co musi się wydarzyć, żeby pan podpisał w tym kwartale?” — D odpowie konkretem.',
              '<b>I:</b> „Kto jeszcze powinien to zobaczyć, komu to pokażecie?” — I wymieni ludzi.',
              '<b>S:</b> „Co byłoby dla pana największym ryzykiem w tej decyzji?” — S opowie o obawach.',
              '<b>C:</b> „Jakie dane potrzebuje pan, żeby to ocenić?” — C wymieni dokumenty.'
            ] },
            { t: 'warn', v: '<b>Trzy pułapki:</b> (1) rola maskuje typ — dział techniczny nie zawsze znaczy C; (2) stres wyostrza kolor — klient w kryzysie może wyglądać jak D, choć nim nie jest; (3) uprzejmość bywa mylona z S, a to często I w trybie służbowym.' },
            { t: 'p', v: 'Diagnoza po jednym telefonie jest warta tyle, ile jedna próbka. Zapisuj w CRM hipotezę i weryfikuj ją przy każdym kontakcie — po trzech rozmowach trafność rośnie wyraźnie.' }
          ],
          key: [
            'Trzy kanały: tempo, słowa-klucze, pierwsze pytanie.',
            'Hipotezę sprawdzasz jednym pytaniem różnicującym, nie kolejną analizą.',
            'Rola, stres i uprzejmość to trzy najczęstsze źródła pomyłek.'
          ],
          quiz: {
            q: 'Które pytanie najszybciej rozróżni C od D?',
            opts: ['„Ile macie pracowników?”', '„Jakie dane potrzebuje pan, żeby ocenić ofertę?”', '„Czy znacie naszą firmę?”', '„Kiedy możemy się spotkać?”'],
            a: 1,
            why: 'Pytanie o dane różnicuje wprost: C zacznie wymieniać dokumenty i parametry, D spyta, po co mu to i ile to potrwa.'
          }
        },
        {
          n: '08',
          title: 'Adaptacja: ten sam argument w czterech językach',
          lede: 'Jak przełożyć jedną ofertę na cztery sposoby mówienia, jak odpowiadać na obiekcje per typ i jak nie wywołać konfliktu w zespole.',
          blocks: [
            { t: 'p', v: 'Masz jedną ofertę i czterech klientów. Nie zmieniasz produktu ani ceny. Zmieniasz kolejność, język i nośnik argumentu. Poniżej ten sam argument — wdrożenie systemu obsługi zamówień — powiedziany cztery razy.' },
            { t: 'tbl', head: ['Element', 'Do D', 'Do I', 'Do S', 'Do C'], rows: [
              ['<b>Otwarcie</b>', '„Zwrot w 5 lat, start w 6 tygodni”', '„Sąsiad z ulicy obok ma to od roku i poleca”', '„Sprawdzone wdrożenie, 12 lat wsparcia”', '„Model z trzema scenariuszami zamówień”'],
              ['<b>Dowód</b>', 'liczba i termin', 'zdjęcie realizacji i nazwa firmy', 'referencje i zapis w umowie', 'karta techniczna i wyliczenia'],
              ['<b>Zamknięcie</b>', '„A czy B?”', '„Rezerwuję termin, potwierdzam w piątek”', '„Prześlemy umowę, wracam w poniedziałek”', '„Wysyłam arkusz do weryfikacji”']
            ] },
            { t: 'h', v: 'Obiekcje per typ' },
            { t: 'tbl', head: ['Obiekcja', 'Co naprawdę znaczy', 'Odpowiedź'], rows: [
              ['D: „Za drogo”', 'szuka dźwigni, testuje cię', 'porównanie zakresów, nie zniżka'],
              ['I: „Muszę pogadać z żoną”', 'potrzebuje społecznego potwierdzenia', 'daj materiał do pokazania i termin powrotu'],
              ['S: „Jeszcze się zastanowię”', 'boi się ryzyka i zmiany', 'rozbij na krok, dodaj gwarancję, zdejmij presję'],
              ['C: „Wyślijcie ofertę, przeanalizuję”', 'chce sprawdzić spójność', 'wyślij komplet, spójny, z założeniami']
            ] },
            { t: 'h', v: 'Mail i telefon to różne kanały' },
            { t: 'ul', v: [
              'D: mail na 5 linijek, temat z liczbą („68 tys. netto, montaż w 6 tyg.”), decyzja w treści',
              'I: mail z historią i zdjęciem realizacji, jedno pytanie na końcu',
              'S: mail spokojny, punktowany, bez czerwieni i wykrzykników, z jasnym „co dalej”',
              'C: mail z załącznikiem, numeracją, wersją i datą, bez marketingu'
            ] },
            { t: 'h', v: 'Typy w zespole i w konflikcie' },
            { t: 'p', v: 'Najczęstsze spięcia to D–S (tempo vs bezpieczeństwo) oraz C–I (dane vs entuzjazm). D odbiera S jako opóźnienie, S odbiera D jako zagrożenie. I uważa C za blokadę, C uważa I za brak rzetelności. Rozwiązanie nie polega na tym, żeby ktoś zmienił charakter, a na tym, żeby ustalić <b>format pracy</b>: D dostaje decyzję i termin, S dostaje czas i pisemne potwierdzenie, C dostaje dane przed spotkaniem, I dostaje widoczne uznanie.' },
            { t: 'quote', v: 'Adaptacja nie jest manipulacją. Manipulacja zmienia to, co klient myśli. Adaptacja zmienia to, jak mu to mówisz — żeby w ogóle mógł to usłyszeć.' }
          ],
          key: [
            'Jedna oferta, cztery sposoby mówienia — zmieniasz kolejność i nośnik, nie treść.',
            'Każdy typ ma inną obiekcję ukrytą pod tym samym zdaniem.',
            'W zespole nie zmieniaj ludzi, ustal format pracy dopasowany do typu.'
          ],
          quiz: {
            q: 'Klient S mówi „jeszcze się zastanowię”. Najlepsza odpowiedź?',
            opts: ['„Rozumiem, ale oferta jest ważna tylko do piątku”', '„Jasne. Co byłoby tu największym ryzykiem? Rozbijmy to na dwa mniejsze kroki”', '„A co konkretnie budzi wątpliwości? Proszę o listę”', '„Może spotkamy się jeszcze raz w tym tygodniu”'],
            a: 1,
            why: 'S potrzebuje zdjęcia ryzyka i mniejszego kroku. Presja terminu wywołuje wycofanie, a żądanie listy wątpliwości brzmi jak egzamin.'
          }
        }
      ]
    }
  ]
};
