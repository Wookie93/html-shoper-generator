# Dokumentacja wzorców opisu produktu

Dokumentacja zawiera opis powtarzalnych elementów HTML używanych w opisach produktów, w tym bloki treści oraz układy kolumnowe.


---

## Spis treści

1. [Układy (Layouts)](#układy-layouts)
   - [Układ jednokolumnowy](#1-układ-jednokolumnowy)
   - [Układ dwukolumnowy](#2-układ-dwukolumnowy)
   - [Układ trzykolumnowy](#3-układ-trzykolumnowy)
   - [Układ obrazek + tekst (naprzemiennie)](#4-układ-obrazek--tekst-naprzemiennie)
2. [Bloki treści](#bloki-treści)
   - [Box funkcji (z tytułem)](#1-box-funkcji-z-tytułem)
   - [Box funkcji (prosty)](#2-box-funkcji-prosty)
   - [Banner informacyjny](#3-banner-informacyjny)
   - [Blok tekstowy](#4-blok-tekstowy)
   - [Sekcja z listą punktowaną](#5-sekcja-z-listą-punktowaną)
   - [Obrazek pełnej szerokości](#6-obrazek-pełnej-szerokości)
3. [Tabela podsumowująca](#tabela-podsumowująca)

---

## Układy (Layouts)

### 1. Układ jednokolumnowy

**Klasy CSS:** `grid__col` (bez modyfikatorów szerokości)

**Zachowanie responsywne:**
- Wszystkie breakpointy: 1 kolumna (100% szerokości)

**Zastosowanie:** Bloki tekstowe, nagłówki sekcji, pełnoszerokościowe obrazki

#### Wariant A: Blok tekstowy

```html
<div class="grid__row mb-xs-4">
    <div class="grid__col">
        <h4 class="mb-xs-1">Tytuł sekcji</h4>
        <p>Pierwszy akapit tekstu opisowego produktu.</p>
        <p>Drugi akapit z dodatkowymi informacjami.</p>
    </div>
</div>
```

#### Wariant B: Pełnoszerokościowy obrazek

```html
<div class="grid__row mb-xs-4">
    <img src="/userdata/public/assets/product_img/maszyna_do_szycia.webp" alt="maszyna do szycia" width="990" height="660">
</div>
```

#### Wariant C: Nagłówek sekcji (jako osobny wiersz)

```html
<div class="grid__row mb-xs-4">
    <div class="grid__col grid__col_xs-12 mb-xs-2">
        <h4>Tytuł sekcji nad wielokolumnową treścią</h4>
    </div>
    <!-- poniżej kolumny z treścią -->
</div>
```

> [!NOTE]
> Układ jednokolumnowy jest domyślny - wystarczy użyć klasy `grid__col` bez dodatkowych modyfikatorów szerokości.

---

### 2. Układ dwukolumnowy

**Klasy CSS:** `grid__col_xs-12 grid__col_lg-6`

**Zachowanie responsywne:**
- Mobile: 1 kolumna (100% szerokości)
- Tablet: 1 kolumna (100% szerokości)
- Desktop: 2 kolumny (50% + 50%)

**Zastosowanie:** Specyfikacje techniczne, porównania cech

```html
<div class="grid__row mb-xs-4">
    <div class="grid__col grid__col_xs-12 mb-xs-2">
        <h4>Tytuł sekcji</h4>
    </div>
    <div class="grid__col grid__col_xs-12 grid__col_lg-6">
        <ul>
            <li>Element listy 1</li>
            <li>Element listy 2</li>
            <li><strong>Wyróżniony element</strong></li>
        </ul>
    </div>
    <div class="grid__col grid__col_xs-12 grid__col_lg-6">
        <ul>
            <li>Element listy 3</li>
            <li>Element listy 4</li>
        </ul>
    </div>
</div>
```

---

### 3. Układ trzykolumnowy

**Klasy CSS:** `grid__col_xs-12 grid__col_sm-6 grid__col_lg-4`

**Zachowanie responsywne:**
- Mobile: 1 kolumna
- Tablet: 2 kolumny
- Desktop: 3 kolumny

**Zastosowanie:** Lista wyposażenia, akcesoria, karty produktowe

```html
<div class="grid__row grid__row-stretch mb-xs-4">
    <div class="grid__col grid__col_xs-12 mb-xs-2">
        <h4>Tytuł sekcji</h4>
    </div>
    
    <div class="grid__col grid__col_xs-12 grid__col_sm-6 grid__col_lg-4 mb-xs-4">
        <div class="grid__fill">
            <img class="mb-xs-2" src="/userdata/public/assets/icons/check-circle.svg" alt="ikonka" width="24" height="24">
            <p>Opis elementu 1</p>
        </div>
    </div>

    <div class="grid__col grid__col_xs-12 grid__col_sm-6 grid__col_lg-4 mb-xs-4">
        <div class="grid__fill">
            <img class="mb-xs-2" src="/userdata/public/assets/icons/check-circle.svg" alt="ikonka" width="24" height="24">
            <p>Opis elementu 2</p>
        </div>
    </div>

    <div class="grid__col grid__col_xs-12 grid__col_sm-6 grid__col_lg-4 mb-xs-4">
        <div class="grid__fill">
            <img class="mb-xs-2" src="/userdata/public/assets/icons/check-circle.svg" alt="ikonka" width="24" height="24">
            <p>Opis elementu 3</p>
        </div>
    </div>
</div>
```

> [!NOTE]
> Klasa `grid__row-stretch` wyrównuje wysokość wszystkich kolumn w wierszu. Klasa `grid__fill` dodaje tło do boxa.
> Użycie klasy `grid__border` zamiast `grid__fill` dodaje obramowanie do boxa.
---

### 4. Układ obrazek + tekst (naprzemiennie)

**Klasy CSS:** `grid__col_xs-12 grid__col_sm-6` + opcjonalnie `grid__reverse` + `grid__row-bg`

**Zachowanie responsywne:**
- Mobile: 1 kolumna (obrazek nad tekstem)
- Tablet/Desktop: 2 kolumny obok siebie

**Zastosowanie:** Prezentacja funkcji produktu, wyróżnienie kluczowych cech

#### Wariant A: Obrazek po lewej, tekst po prawej (z tłem)

```html
<div class="grid__row grid__row-bg mb-xs-4 ml-xs-0 mr-xs-0">
    <div class="grid__col grid__col_xs-12 grid__col_sm-6 mb-xs-3 mb-sm-0">
        <img src="/userdata/public/assets/product_img/chip.png" alt="Chip" width="463" height="240">
    </div>
    <div class="grid__col grid__col_xs-12 grid__col_sm-6">
        <h4 class="mb-xs-4">Tytuł funkcji</h4>
        <p>Opis funkcji produktu</p>
    </div>
</div>
```

#### Wariant B: Tekst po lewej, obrazek po prawej (z `grid__reverse` i tłem)

```html
<div class="grid__row grid__row-bg grid__reverse mb-xs-4 ml-xs-0 mr-xs-0">
    <div class="grid__col grid__col_xs-12 grid__col_sm-6">
        <h4 class="mb-xs-4">Tytuł funkcji</h4>
        <p>Opis funkcji produktu</p>
    </div>
    <div class="grid__col grid__col_xs-12 grid__col_sm-6 mb-xs-3 mb-sm-0">
        <img src="/userdata/public/assets/product_img/korpus.png" alt="Korpus" width="463" height="240">
    </div>
</div>
```

> [!IMPORTANT]
> - Klasa `grid__reverse` odwraca kolejność kolumn na mobile.
> - Klasa `grid__row-bg` dodaje tło do sekcji z obrazkiem i tekstem.

---

## Bloki treści

### 1. Box funkcji (z tytułem)

**Zastosowanie:** Prezentacja automatycznych funkcji, zalet produktu

```html
<div class="grid__col grid__col_xs-12 grid__col_sm-6 mb-xs-2 pr-sm-1">
    <div class="grid__border">
        <img class="mb-xs-2" src="/userdata/public/assets/icons/check-circle.svg" alt="ikonka" width="24" height="24">
        <h4 class="mb-xs-2">Tytuł funkcji</h4>
        <p>Szczegółowy opis funkcji lub zalety produktu. Może zawierać kilka zdań tekstu.</p>
    </div>
</div>
```

**Struktura:**
- Ikonka checkmark (24x24px)
- Nagłówek `<h4>` z marginesem dolnym
- Paragraf z opisem

---

### 2. Box funkcji (prosty)

**Zastosowanie:** Lista elementów wyposażenia, krótkie informacje

```html
<div class="grid__col grid__col_xs-12 grid__col_sm-6 grid__col_lg-4 mb-xs-2 pr-sm-1">
    <div class="grid__border">
        <img class="mb-xs-2" src="/userdata/public/assets/icons/check-circle.svg" alt="ikonka" width="24" height="24">
        <p>Krótki opis elementu</p>
    </div>
</div>
```

**Struktura:**
- Ikonka checkmark (24x24px)
- Paragraf z krótkim opisem (bez nagłówka)

---

### 3. Banner informacyjny

**Zastosowanie:** Informacje o gwarancji, dostawie, ważne komunikaty

#### Wariant A: Banner z ramką na pełnej szerokości

```html
<div class="grid__row grid__row-border primaryColor mb-xs-4 ml-xs-0 mr-xs-0">
    <div class="grid__col grid__col_xs-12 grid__col_sm-auto">
        <img src="/userdata/public/assets/icons/check-circle.svg" alt="ikonka" width="24" height="24">
    </div>
    <div class="grid__col grid__col_xs-12 grid__col_sm-grow pl-sm-0">
        <p>Treść informacyjna. Może być dłuższa i zawierać szczegółowe informacje.</p>
    </div>
</div>
```

#### Wariant B: Banner z ramką i marginesami bocznymi

```html
<div class="grid__row mb-xs-4">
    <div class="grid__col grid__col_xs_grow grid__border primaryColor ml-xs-2 mr-xs-2">
        <div class="grid__row">
            <div class="grid__col grid__col_xs-12 grid__col_sm-auto">
                <img src="/userdata/public/assets/icons/check-circle.svg" alt="ikonka" width="24" height="24">
            </div>
            <div class="grid__col grid__col_xs-12 grid__col_sm-grow pl-sm-0">
                <p>Treść informacyjna. Może być dłuższa i zawierać szczegółowe informacje.</p>
            </div>
        </div>
    </div>
</div>
```

#### Wariant C: Banner z przyciskiem CTA

```html
<div class="grid__row mb-xs-4">
    <div class="grid__col grid__col_xs_grow grid__border primaryColor ml-xs-2 mr-xs-2">
        <div class="grid__row">
            <div class="grid__col grid__col_xs-12 grid__col_sm-auto">
                <img src="/userdata/public/assets/icons/check-circle.svg" alt="ikonka" width="24" height="24">
            </div>
            <div class="grid__col grid__col_xs-12 grid__col_sm-grow pl-sm-0">
                <p class="mb-xs-2">Treść informacyjna z przyciskiem akcji poniżej.</p>
                <a class="btn btn_secondary" href="#">Tekst przycisku</a>
            </div>
        </div>
    </div>
</div>
```

**Struktura:**
- Pełna szerokość z marginesami bocznymi
- Ikonka po lewej stronie
- Tekst rozciągający się na pozostałą przestrzeń
- Opcjonalny przycisk CTA

---

### 4. Blok tekstowy

**Zastosowanie:** Opisy produktów, sekcje informacyjne

```html
<div class="grid__row mb-xs-4">
    <div class="grid__col">
        <h4 class="mb-xs-1">Tytuł sekcji</h4>
        <p>Pierwszy akapit tekstu opisowego.</p>
        <p>Drugi akapit tekstu opisowego z dodatkowymi informacjami.</p>
    </div>
</div>
```

**Struktura:**
- Nagłówek `<h4>` z małym marginesem
- Jeden lub więcej paragrafów tekstu

---

### 5. Sekcja z listą punktowaną

**Zastosowanie:** Specyfikacje techniczne, lista funkcji

```html
<div class="grid__col grid__col_xs-12 grid__col_lg-6">
    <ul>
        <li>Standardowy element listy</li>
        <li><strong>Wyróżniony element listy</strong></li>
        <li><strong>Wyróżniony tytuł:</strong> dodatkowy opis</li>
    </ul>
</div>
```

**Formatowanie tekstu:**
- Zwykły tekst dla standardowych informacji
- `<strong>` dla wyróżnienia ważnych cech
- `<strong>` + dwukropek dla tytułu z opisem

---

### 6. Obrazek pełnej szerokości

**Zastosowanie:** Główne zdjęcie produktu, galeria

```html
<div class="grid__row mb-xs-4">
    <img src="/userdata/public/assets/product_img/maszyna_do_szycia.webp" alt="maszyna do szycia" width="990" height="660">
</div>
```

> [!TIP]
> Zawsze podawaj atrybuty `width` i `height` dla lepszego CLS (Cumulative Layout Shift) i wydajności ładowania strony.

---

## Tabela podsumowująca

| Wzorzec | Klasy układu | Kolumny (Mobile/Tablet/Desktop) | Zastosowanie |
|---------|-------------|--------------------------------|--------------|
| Jednokolumnowy | `grid__col` | 1 / 1 / 1 | Bloki tekstowe, nagłówki |
| Dwukolumnowy (listy) | `grid__col_lg-6` | 1 / 1 / 2 | Specyfikacje techniczne |
| Trzykolumnowy (karty) | `grid__col_sm-6 grid__col_lg-4` | 1 / 2 / 3 | Wyposażenie, akcesoria |
| Dwukolumnowy (funkcje) | `grid__col_sm-6` | 1 / 2 / 2 | Boxy z funkcjami |
| Obrazek + Tekst | `grid__reverse` + `grid__col_sm-6` | 1* / 2 / 2 | Prezentacja cech produktu |
| Banner pełnej szerokości | `grid__col_xs_grow` | 1 / 1 / 1 | Komunikaty, gwarancja |

\* Na mobile obrazek wyświetla się nad tekstem

---

## Klasy pomocnicze

### System nazewnictwa klas odstępów (margin/padding)

Klasy odstępów mają trójczłonową strukturę: **`{kierunek}-{breakpoint}-{rozmiar}`**

#### Pierwszy człon - kierunek odstępu

| Prefix | Typ | Kierunek |
|--------|-----|----------|
| `mt` | margin | top (górny) |
| `mr` | margin | right (prawy) |
| `mb` | margin | bottom (dolny) |
| `ml` | margin | left (lewy) |
| `pt` | padding | top (górny) |
| `pr` | padding | right (prawy) |
| `pb` | padding | bottom (dolny) |
| `pl` | padding | left (lewy) |

#### Środkowy człon - breakpoint

| Breakpoint | Urządzenie |
|------------|------------|
| `xs` | telefon (mobile-first, domyślny) |
| `sm` | tablet |
| `lg` | laptop |
| `xxl` | ekran większy od laptopa |

#### Ostatni człon - rozmiar

Przelicznik: **wartość w klasie / 2 = wartość w rem**

| Wartość | Rozmiar | rem |
|---------|---------|-----|
| `2` | mały | 1rem |
| `4` | średni | 2rem |
| `6` | duży | 3rem |

#### Przykłady

| Klasa | Znaczenie |
|-------|-----------|
| `mb-xs-6` | margines dolny 3rem dla telefonów |
| `pt-sm-4` | padding górny 2rem dla tabletów i większych |
| `mr-lg-2` | margines prawy 1rem dla laptopów i większych |
| `pb-xs-6` | padding dolny 3rem dla telefonów |

---

### System klas układu (Grid)

Podział layoutu opiera się na systemie **12 kolumn**. Klasy kolumn mają strukturę: **`grid__col_{breakpoint}_{wartość}`**

#### Klasy szerokości kolumn

| Klasa | Znaczenie |
|-------|-----------|
| `grid__col_sm_2` | dla tabletu i większych: kolumna zajmuje 2/12 szerokości |
| `grid__col_sm_4` | dla tabletu i większych: kolumna zajmuje 4/12 (1/3) szerokości |
| `grid__col_sm_6` | dla tabletu i większych: kolumna zajmuje 6/12 (1/2) szerokości |
| `grid__col_lg_4` | dla laptopa i większych: kolumna zajmuje 4/12 (1/3) szerokości |

#### Klasy specjalne

| Klasa | Znaczenie |
|-------|-----------|
| `grid__col_sm_auto` | szerokość kolumny zależy od jej zawartości |
| `grid__col_sm_grow` | kolumna zajmuje całą dostępną przestrzeń |
| `grid__col_xs_grow` | kolumna rozciąga się na całą dostępną szerokość (mobile) |

---

### Marginesy - szybka referencja

| Klasa | Opis |
|-------|------|
| `mb-xs-1` do `mb-xs-6` | Margines dolny (mobile-first) |
| `mb-sm-0` | Reset marginesu na tablet+ |
| `ml-xs-2`, `mr-xs-2` | Marginesy boczne |

### Paddingi - szybka referencja

| Klasa | Opis |
|-------|------|
| `pr-sm-1` | Padding prawy na tablet+ |
| `pl-sm-1` | Padding lewy na tablet+ |
| `pl-sm-0` | Reset paddingu lewego na tablet+ |

### Klasy wierszy (Row modifiers)

| Klasa | Znaczenie |
|-------|-----------|
| `grid__row-stretch` | wyrównuje wysokość wszystkich kolumn w wierszu |
| `grid__row-border` | dodaje ramkę do całego wiersza (dla bannerów) |
| `grid__row-bg` | dodaje tło do wiersza (dla sekcji obrazek + tekst) |

### Klasy wewnętrzne kolumn

| Klasa | Znaczenie |
|-------|-----------|
| `grid__border` | ramka wokół zawartości kolumny |
| `grid__fill` | tło w boxie |

### Klasy kolorystyczne

| Klasa | Znaczenie |
|-------|-----------|
| `primaryColor` | stosuje główny kolor akcentu do elementu |

### Elementy wspólne

| Element | Ścieżka/Klasa |
|---------|---------|
| Ikonka check | `/userdata/public/assets/icons/check-circle.svg` |
| Przycisk główny | `btn btn_primary` |
| Przycisk drugorzędny | `btn btn_secondary` |

---

## Przykład kompletnej struktury strony

```html
<!-- Sekcja 1: Parametry techniczne (2 kolumny) -->
<div class="grid__row mb-xs-4">
    <!-- ... układ dwukolumnowy z listami ... -->
</div>

<!-- Sekcja 2: Wyposażenie standardowe (3 kolumny) -->
<div class="grid__row mb-xs-4">
    <!-- ... układ trzykolumnowy z boxami ... -->
</div>

<!-- Sekcja 3: Banner informacyjny -->
<div class="grid__row mb-xs-4">
    <!-- ... banner pełnej szerokości ... -->
</div>

<!-- Sekcja 4: Opis produktu -->
<div class="grid__row mb-xs-4">
    <!-- ... blok tekstowy ... -->
</div>

<!-- Sekcja 5: Główne zdjęcie -->
<div class="grid__row mb-xs-4">
    <!-- ... obrazek pełnej szerokości ... -->
</div>

<!-- Sekcja 6: Funkcje automatyczne (2 kolumny z boxami) -->
<div class="grid__row">
    <!-- ... boxy funkcji w układzie 2-kolumnowym ... -->
</div>

<!-- Sekcja 7: Naprzemiennie obrazek + tekst -->
<div class="grid__row mb-xs-4 grid__reverse">
    <!-- ... obrazek + tekst (wariant A) ... -->
</div>
<div class="grid__row mb-xs-4">
    <!-- ... obrazek + tekst (wariant B) ... -->
</div>
```

---

*Dokumentacja zaktualizowana: 2026-01-22*
