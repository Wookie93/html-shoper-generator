Stack: HTML, CSS, JS (osobne pliki)
Podczas tworzenia kodu pamiętaj o zasadzie DRY oraz czystym kodzie.
Kod powienien być modularny i łatwy do utrzymania a projekt łatwy do skalowania, ponieważ w przyszłości będą dodwane kolejne opcje do edycji.

UX/UI style:
 - minimalizm
 - jasny
 - lekko zaokrąglone elementy z delikatnym cieniem
 

MVP aplikacji powinno zawierać:
1. Switch pomiędzy widokiem edycji i widokiem wyświetlania kodu HTML.
2. Przyciski "stwórz sam" oraz "dodaj gotowca"
3. Przycisk "Dodaj gotowca" otwiera panel z boku z gotowymi sekcjami (zgodnie z dokumentacją)
2. Widok edycji powinien zawierać prosty podgląd sekcji. Sekcje mają być przedstawione w postaci prostych schematów.
3. Każdy element schematu musi być klikalny i mieć swoje ustawienia
4. Po kliknięciu na dany element z boku otwiera się panel z ustawieniami, gdzie można edytować:
   wszystkie elementy: 
    - padding, margin
   znaczniki treści (np. nagłówekparagraf, lista, obrazek itp)
    - dodatkowo możliwość edycji ich treści 
5. Każda sekcja ma switcha do jednego ustawienia lub dla każdego urządzenia osobno (mobile, tablet, desktop, greater than desktop)
6. Wybór nagłówków od h1 do h6, możliwość wyboru p, ul, ol, a, img, dodanie a z klasą btn
7. Powinna być możliwość pogrubienia, podkreślenia, kursywy wybranego fragmentu tesktu
8. dodatkowe opcje powinny być prezentowane jako checkboxy

Kiedy tworzę sekcję z kolumnami sam, to każda nowa kolumna powinna mieć domyślnie klasę grid__col-xs-12 oraz grid__col_sm_grow
Dopiero w ustawieniach kolumny można zmienić jej szerokość (auto, grow lub stała szerokość czyli np grid__col_sm_4)



