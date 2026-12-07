'use strict';
const messages = {
  "Powiadomienia o wydruku": "Print notifications",
  "Powiadomienia działają, gdy aplikacja jest otwarta.": "Notifications work while the app is open.",
  "Ostatnie powiadomienia": "Recent notifications",
  "Twoja drukarka.": "Your printer",
  "WSZYSTKO POD KONTROLĄ": "PRINTER OVERVIEW",
  "Drukarka": "Printer",
  "Twoje następne pomysły.": "Your print files",
  "OD MODELU DO WYDRUKU": "FILES AND PRINTS",
  "Pliki": "Files",
  "Paleta Twojego warsztatu.": "Filaments",
  "CZTERY SLOTY. WIELE MOŻLIWOŚCI.": "FOUR FILAMENT SLOTS",
  "Materiały": "Filaments",
  "Kamera": "Camera",
  "Diagnostyka i kalibracja": "Diagnostics and calibration",
  "Diagnostyka": "Diagnostics",
  "Lokalnie. Po Twojemu.": "App settings",
  "Ustawienia": "Settings",
  "Sesja dostępu mogła wygasnąć. Odśwież całą stronę i zaloguj się ponownie.": "Your session may have expired. Reload and sign in again.",
  "Serwer zwrócił nieprawidłową odpowiedź (HTTP ": "Invalid server response (HTTP ",
  "Operacja nie powiodła się.": "The operation failed.",
  "TRYB DEMO · BEZ DRUKARKI": "DEMO MODE · NO PRINTER",
  "LOKALNE POŁĄCZENIE": "LOCAL CONNECTION",
  "Każda operacja wymaga Twojego potwierdzenia.": "Commands require your confirmation.",
  "Pauza, wznowienie i anulowanie są wyłączone.": "Pause, resume and cancel are disabled.",
  " godz. ": " h ",
  "Wolny": "Empty",
  "Gotowy do pracy": "Ready",
  "Zapisane: ": "Saved: ",
  "Brak wykrytego filamentu": "No filament detected",
  "Edytuj filament": "Edit filament",
  "brak koloru": "no color",
  "biały": "white",
  "czarny": "black",
  "szary": "gray",
  "jasnoszary": "light gray",
  "czerwony": "red",
  "różowy": "pink",
  "brązowy": "brown",
  "pomarańczowy": "orange",
  "żółty": "yellow",
  "zielony": "green",
  "turkusowy": "turquoise",
  "niebieski": "blue",
  "fioletowy": "purple",
  "Załadowany": "Loaded",
  " · Pusty": " · Empty",
  "Brak koloru w danych": "No color reported",
  "Pusty slot": "Empty slot",
  "Regulacja jest wyłączona.": "Print tuning is disabled.",
  "Aktualnie: prędkość ": "Current speed: ",
  "% · wentylator ": "% · fan ",
  "Dostępne podczas druku, od drugiej warstwy.": "Available during printing from layer two.",
  "Silent włączony · wróć do 100%": "Silent on · restore 100%",
  "Włącz Silent · 50%": "Enable Silent · 50%",
  "Wyjście wentylatora komory": "Chamber fan output",
  "Wentylator modelu": "Part cooling fan",
  "Prędkość druku": "Print speed",
  "Wpisz prawidłowy procent.": "Enter a valid percentage.",
  "Zastosuj": "Apply",
  "W trakcie drukowania": "Printing",
  "Wstrzymano": "Paused",
  "Gotowa do pracy": "Ready",
  "Wydruk zakończony": "Print complete",
  "Drukarka zajęta": "Printer busy",
  "Rozgrzewanie": "Heating",
  "Sprawdź drukarkę": "Check the printer",
  "Następny pomysł czeka na Ciebie": "No active print",
  "Warstwa ": "Layer ",
  "Odczyt ": "Updated ",
  "cel ": "target ",
  "To podgląd demonstracyjny. Dane są przykładowe, a żadna operacja nie łączy się z drukarką.": "Demo mode uses sample data and does not connect to a printer.",
  "● Brak aktualnego połączenia": "● Connection unavailable",
  " Wyświetlone dane mogą być nieaktualne.": " Displayed data may be out of date.",
  "Podgląd: ": "Preview: ",
  "Nie udało się pobrać miniatury (HTTP ": "Could not fetch thumbnail (HTTP ",
  "Serwer nie zwrócił obrazu. Odśwież stronę lub zaloguj się ponownie.": "No image received. Reload or sign in again.",
  "Nie udało się odczytać obrazu.": "Could not read the image.",
  "Ładowanie podglądu…": "Loading preview…",
  "Zamknij": "Close",
  "Szacunkowy czas: ": "Estimated time: ",
  "brak danych": "no data",
  "Łącznie filament: ": "Total filament: ",
  "Drukarka nie udostępniła szczegółów materiału.": "The printer did not report material details.",
  "brak ilości": "quantity unavailable",
  "Nieznany typ": "Unknown type",
  "Kolor w pliku: ": "File color: ",
  "IFS przy wysyłaniu: slot ": "IFS slot at upload: ",
  "Brak zapisanego wyboru slotu IFS dla tego pliku.": "No IFS slot selection saved for this file.",
  "Drukuj": "Print",
  "Dodaj do kolejki": "Add to queue",
  "Zaplanuj": "Schedule",
  "Potwierdzam, że stół jest pusty i drukarka jest przygotowana.": "Confirm the bed is clear and the printer is ready.",
  "Wybierz slot IFS": "Select an IFS slot",
  "Wypoziomuj stół przed drukiem": "Level the bed before printing",
  "Data i godzina na tym urządzeniu": "Date and time on this device",
  "Lub opóźnienie w minutach": "Or delay in minutes",
  "Rozpocznij druk": "Start print",
  "Zaplanuj automatyczny start": "Schedule automatic start",
  "Wybierz wszystkie sloty IFS.": "Select all IFS slots.",
  "Wybierz godzinę lub wprowadź opóźnienie.": "Select a time or enter a delay.",
  "Sprawdzanie startu…": "Checking print start…",
  "Start za ": "Starts in ",
  "Nie ma zapisanych pozycji.": "No saved jobs.",
  "W kolejce": "Queued",
  "Zaplanowano": "Scheduled",
  "Wysyłanie": "Sending",
  "Polecenie wysłane": "Command sent",
  "Pominięto": "Skipped",
  "Przygotowanie": "Preparing",
  "Anuluj termin": "Cancel schedule",
  "Usuń z kolejki": "Remove from queue",
  "Wykasuj z historii": "Remove from history",
  "Usuń plik": "Delete file",
  "Usunie tylko wpis w AD5X Local.": "This removes the AD5X Local history entry.",
  "Plik zostanie usunięty z pamięci drukarki.": "This deletes the file from printer storage.",
  "Wpis wykasowany z historii.": "History entry removed.",
  "Plik usunięty.": "File deleted.",
  "Zapisany na drukarce": "Stored on printer",
  "Drukarka potwierdziła odbiór. Zapis w pamięci nie został potwierdzony.": "The printer accepted the upload. Storage has not been confirmed.",
  "Brakuje danych filamentu. Prześlij ponownie pocięty plik z OrcaSlicer.": "Filament details are missing. Upload the sliced file from OrcaSlicer again.",
  "Usuń": "Delete",
  "Nie udało się odczytać listy ostatnich zadań z drukarki.": "Could not read recent jobs from the printer.",
  "Brak plików na liście ostatnich zadań.": "No files in recent jobs.",
  "Potwierdź": "Confirm",
  "Wstrzymać wydruk?": "Pause the print?",
  "Wznowić wydruk?": "Resume the print?",
  "Przerwać wydruk?": "Cancel the print?",
  "Tak, wstrzymaj": "Yes, pause",
  "Tak, wznów": "Yes, resume",
  "Tak, przerwij": "Yes, cancel",
  "Aktualne zadanie": "Current job",
  "Aby wydrukować ten model, trzeba będzie rozpocząć od początku.": "Printing this model will require starting over.",
  "Zadanie zmieniło się. Sprawdź aktualny stan wydruku.": "The job changed. Check the current print status.",
  "Drukarka przyjęła polecenie.": "The printer accepted the command.",
  "Przesyłanie jest wyłączone. Włącz allow_uploads w opcjach dodatku HA.": "Uploads are disabled. Enable allow_uploads in the Home Assistant app options.",
  "Poczekaj na stan gotowości drukarki. Nie wysyłamy plików w trakcie wydruku.": "Wait until the printer is idle before uploading.",
  "Plik przekracza 100 MB.": "The file exceeds 100 MB.",
  "Sprawdzanie pociętej płyty…": "Checking the sliced plate…",
  "Slot dla filamentu ": "Slot for filament ",
  "Kolor gotowego wydruku zależy od załadowanej szpuli. Plik o tej samej nazwie może zastąpić zapisany plik.": "The print uses the color of the loaded spool. Uploading a file with the same name may overwrite it.",
  "WYŚLIJ TYLKO PLIK. Wydruk nie zostanie uruchomiony.": "Upload only. Printing will not start.",
  "Wybierz materiały. Wyślij plik.": "Select materials and upload",
  "Wyślij bez drukowania": "Upload without printing",
  "Nie wybrano wszystkich slotów. Wybierz plik ponownie.": "Select all slots and try again.",
  "Symulacja zakończona. ": "Simulation complete. ",
  " Nie udało się zapisać historii w aplikacji.": " Could not save the upload history.",
  "Drukarka przyjęła ": "The printer accepted ",
  ". Wydruk nie został uruchomiony.": ". Printing has not started.",
  "Stan": "Status",
  "Kod błędu": "Error code",
  "Dysza": "Nozzle",
  "Stół": "Bed",
  "Stół ": "Bed ",
  "Dysza ": "Nozzle ",
  "Kompensacja Z": "Z offset",
  "Wolne miejsce": "Free space",
  "Chłodzenie modelu": "Part cooling",
  "Chłodzenie komory": "Chamber cooling",
  "Lewy wentylator": "Left fan",
  "Niewykryty": "Not detected",
  "Niewykryty · ": "Not detected · ",
  " · błąd ": " · error ",
  "Brak zapisanych zdarzeń.": "No recorded events.",
  "Rodzaj filamentu": "Filament type",
  "Wybierz rodzaj filamentu": "Select filament type",
  "Kolor filamentu": "Filament color",
  "Zapisz filament": "Save filament",
  "Drukarka przyjęła ustawienia filamentu.": "The printer accepted the filament settings.",
  "Potwierdź po zdjęciu modelu ze stołu roboczego.": "Confirm after removing the model from the bed.",
  "Czy stół jest pusty?": "Is the bed clear?",
  "Potwierdź pusty stół": "Confirm bed is clear",
  "Drukarka przyjęła potwierdzenie.": "The printer accepted the confirmation.",
  "Oświetlenie": "Lighting",
  "Włącz LED": "Turn LED on",
  "Wyłącz LED": "Turn LED off",
  "Oświetlenie LED": "LED lighting",
  "Bazować osie XYZ?": "Home XYZ axes?",
  "Sprawdź, czy stół jest pusty i nic nie blokuje ruchu głowicy.": "Check the bed is clear and the print head can move freely.",
  "Bazuj osie": "Home axes",
  "Wysyłanie polecenia…": "Sending command…",
  "LED włączone.": "LED on.",
  "LED wyłączone.": "LED off.",
  "Brak plików w Moonrakerze.": "No files in Moonraker.",
  "Siatka": "Mesh",
  " (aktywna)": " (active)",
  "Profil siatki stołu": "Bed mesh profile",
  "Brak punktów pomiaru w tym profilu.": "This profile has no probe points.",
  "Różnica wysokości: ": "Height range: ",
  "Brak zapisanych lub aktywnych siatek.": "No saved or active meshes.",
  "Brak komunikatów.": "No messages.",
  "Kamera wymaga włączonej obsługi Z-Mod.": "Camera requires Z-Mod support.",
  "Moduł TimeLapse jest niedostępny w Moonrakerze.": "The Moonraker timelapse module is unavailable.",
  "Aktywny tryb jednej klatki na zmianę warstwy.": "One frame per layer is active.",
  "Sprawdź tryb i włączenie TimeLapse w Fluidd.": "Check the timelapse mode and enable it in Fluidd.",
  "Brak zapisanych filmów poklatkowych.": "No saved timelapses.",
  "Zakończ zbieranie": "Stop capture",
  "Zbieraj klatki": "Capture frames",
  "Zbieranie klatek włączone.": "Frame capture is enabled.",
  "Zbieranie klatek wyłączone.": "Frame capture is disabled.",
  " klatek": " frames",
  " · pominięte warstwy: ": " · missed layers: ",
  "Pobierz ZIP": "Download ZIP",
  "Usuń klatki": "Delete frames",
  "Usunąć klatki sesji „": "Delete frames for “",
  "” z Home Assistanta?": "” from Home Assistant?",
  "Podgląd kamery jest niedostępny. Użyj Odśwież.": "Camera unavailable. Select Refresh to retry.",
  "Kamera nie udostępniła zdjęcia.": "The camera did not return a snapshot.",
  "Zdjęcie gotowe do pobrania.": "Snapshot ready to download.",
  "Poczekaj na obraz z kamery.": "Wait for the camera image.",
  "Ta przeglądarka nie obsługuje nagrywania obrazu.": "This browser does not support video recording.",
  "Nagraj film": "Record video",
  "Nagranie gotowe do pobrania.": "Video ready to download.",
  "Brak zapisanego nagrania.": "No video recorded.",
  "Zatrzymaj i pobierz": "Stop and download",
  "Nagrywanie bez dźwięku. Pozostaw widok otwarty. Limit 10 minut.": "Recording without sound. Keep this view open. Limit: 10 minutes.",
  "Nie udało się rozpocząć nagrywania w tej przeglądarce.": "Could not start recording in this browser.",
  "TWOJE STUDIO DRUKU": "YOUR PRINT WORKSPACE",
  "Bez chmury producenta": "Local operation",
  "Twoja domowa sieć.": "Your local network",
  "DOMOWE STUDIO / AD5X": "AD5X / LOCAL WORKSPACE",
  "Łączenie…": "Connecting…",
  "Zainstaluj na telefonie ↗": "Install on phone ↗",
  "PRYWATNE POŁĄCZENIE": "PRIVATE CONNECTION",
  "Witaj w swoim studio.": "Sign in",
  "Zaloguj się przez panel Home Assistant lub użyj osobnego hasła aplikacji.": "Open through Home Assistant or use the app password.",
  "Hasło aplikacji": "App password",
  "Zaloguj się →": "Sign in →",
  "● Łączenie": "● Connecting",
  "Oczekiwanie na dane drukarki": "Waiting for printer data",
  "Pokaż IFS ↗": "Show IFS ↗",
  "POSTĘP WYDRUKU": "PRINT PROGRESS",
  "POZOSTAŁO": "TIME LEFT",
  "Warstwa — / —": "Layer — / —",
  "Oczekiwanie na odczyt": "Waiting for status",
  "Temperatury": "Temperatures",
  "NA ŻYWO": "LIVE",
  "cel —°": "target —°",
  "Stół roboczy": "Print bed",
  "Prędkość i chłodzenie": "Speed and cooling",
  "Prędkość (%)": "Speed (%)",
  "Ustaw": "Set",
  "Wentylator modelu (%)": "Part cooling fan (%)",
  "Wyjście wentylatora komory (%)": "Chamber fan output (%)",
  "Silent zmienia tylko prędkość. Ponowne stuknięcie ustawia 100%.": "Silent changes print speed. Tap again to restore 100%.",
  "Sterowanie": "Controls",
  "Z POTWIERDZENIEM": "CONFIRMATION REQUIRED",
  "Ⅱ Pauza": "Ⅱ Pause",
  "▷ Wznów": "▷ Resume",
  "□ Przerwij": "□ Cancel",
  "Przełącz LED": "Toggle LED",
  "Pliki i przesyłanie": "Files and uploads",
  "Odśwież stan": "Refresh status",
  "Potwierdź zakończenie": "Acknowledge completion",
  "Sterowanie domyślnie wyłączone w konfiguracji dodatku.": "Controls are disabled by default in app configuration.",
  "Przesłanie pliku nie uruchamia wydruku.": "Uploading a file does not start printing.",
  "Ty decydujesz, kiedy drukarka zaczyna pracę.": "Start printing when you are ready.",
  "Od pomysłu do pliku.": "Upload a print file",
  "Wyeksportuj pociętą płytę z OrcaSlicer i wybierz plik": "Export a sliced plate from OrcaSlicer and select the",
  "Wybierz plik z urządzenia ↗": "Choose a file ↗",
  "JEDNA PŁYTA": "ONE PLATE",
  "DO 100 MB": "UP TO 100 MB",
  "Najpierw sprawdzimy materiał i wybierzemy sloty IFS. Aplikacja wysyła plik z wyłączonym startem druku.": "Review the material and select IFS slots before uploading.",
  "Pliki na drukarce": "Printer files",
  "Odśwież ↻": "Refresh ↻",
  "Ostatnie zadania z drukarki i pliki przyjęte przez drukarkę po wysłaniu z tej aplikacji.": "Recent printer jobs and files uploaded through this app.",
  "Pamięć Z-Mod": "Z-Mod storage",
  "Kolejka i zaplanowane starty": "Queue and scheduled prints",
  "Pliki z kolejki czekają na ręczny wybór. Tylko zaplanowane pozycje uruchamiają się automatycznie.": "Queued files start manually. Scheduled prints start automatically.",
  "Materiały gotowe do pracy.": "Loaded materials",
  "IFS · 4 SLOTY": "IFS · 4 SLOTS",
  "Odczyt z drukarki. Materiał pliku musi zgadzać się z materiałem wybranego slotu; kolory mogą się różnić.": "Match the file material to the selected slot. Colors may differ.",
  "Kamera drukarki": "Printer camera",
  "Odśwież": "Refresh",
  "Pobierz zdjęcie": "Download snapshot",
  "Zdjęcia według warstw": "Layer snapshots",
  "Klatki zapisują się w Home Assistant. Po zakończeniu możesz pobrać ZIP i złożyć film na komputerze.": "Frames are saved in Home Assistant. Download the ZIP after capture to assemble a video.",
  "Filmy poklatkowe": "Timelapses",
  "W OrcaSlicer dodaj": "In OrcaSlicer, add",
  "w kodzie G przed zmianą warstwy. Z-Mod zapisze po jednej klatce na wywołanie.": "to the before-layer-change G-code. Z-Mod saves one frame per call.",
  "Stan drukarki": "Printer status",
  "Kalibracja i logi serwisowe": "Calibration and service logs",
  "Kalibrację uruchamia się z ekranu AD5X po zakończeniu wydruku i zdjęciu modelu ze stołu. Karta stanu pokazuje bieżący odczyt kompensacji osi Z.": "After printing, clear the bed and start calibration from the AD5X screen. The status card shows the current Z offset.",
  "Pełne logi firmware można skopiować na USB z ekranu drukarki przez": "Copy the firmware logs to USB from the printer screen using",
  "Siatka stołu": "Bed mesh",
  "Ostatnie komunikaty Klippera": "Recent Klipper messages",
  "Zdarzenia z lokalnego API": "Local API events",
  "Do 200 zmian stanu i kodu błędu wykrytych podczas odczytów aplikacji.": "Up to 200 status and error-code changes detected by the app.",
  "OTWARTE ŹRÓDŁA. PRYWATNE DANE.": "OPEN SOURCE · LOCAL DATA",
  "Twój sprzęt, Twoje zasady.": "App preferences",
  "Połączenie z drukarką": "Printer connection",
  "Lokalne API · LAN": "Local API · LAN",
  "Konfiguracja": "Configuration",
  "Opcje dodatku Home Assistant": "Home Assistant app options",
  "Dane parowania pozostają na serwerze. Ta aplikacja nie korzysta z konta Flashforge, zewnętrznych fontów, analityki ani chmury producenta.": "Pairing details stay on the server. The app uses no FlashForge account, external fonts, analytics or manufacturer cloud.",
  "Na Androidzie wybierz w menu przeglądarki „Zainstaluj aplikację” lub „Dodaj do ekranu głównego”. Wymagane HTTPS; podgląd przez ingress może zależeć od przeglądarki.": "On Android, select Install app or Add to Home screen in your browser. HTTPS is required. Ingress support depends on the browser.",
  "Kamera i pełny menedżer pamięci nie są częścią wersji 0.1. Nie zmieniamy firmware drukarki.": "Camera and storage features depend on your firmware and app configuration.",
  "Wyloguj sesję aplikacji": "Sign out",
  "Stworzone dla Twojego domowego warsztatu.": "Local printer control",
  "SPRAWDŹ PRZED WYSŁANIEM": "REVIEW BEFORE UPLOADING",
  "Wróć": "Back",
  "Język": "Language",
  "Start i planowanie wymagają włączenia opcji allow_print_start w Home Assistant.": "Enable allow_print_start in Home Assistant to start or schedule prints.",
  "Odśwież stan drukarki": "Refresh printer status",
  "Regulacja wydruku": "Print tuning",
  "Aktualne kolory slotów IFS": "Current IFS slot colors",
  "Podgląd wydruku": "Print preview",
  "Kamera jest niedostępna.": "The camera is unavailable."
};
let language = 'en';
try { if (localStorage.getItem('ad5x-local.language') === 'pl') language = 'pl'; } catch {}
const uiLocale = language === 'pl' ? 'pl-PL' : 'en-GB';
function tr(text) { return language === 'en' && Object.hasOwn(messages, text) ? messages[text] : text; }
document.documentElement.lang = language;
if (language === 'en') {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const label = node.data.trim();
    if (Object.hasOwn(messages, label)) node.data = node.data.replace(label, messages[label]);
  }
  for (const element of document.querySelectorAll('[aria-label], [placeholder], [title], [alt]')) {
    for (const attribute of ['aria-label', 'placeholder', 'title', 'alt']) {
      const label = element.getAttribute(attribute);
      if (label && Object.hasOwn(messages, label)) element.setAttribute(attribute, messages[label]);
    }
  }
}
const languagePicker = document.getElementById('ui-language');
languagePicker.value = language;
languagePicker.addEventListener('change', () => {
  try { localStorage.setItem('ad5x-local.language', languagePicker.value); }
  catch { languagePicker.value = language; return; }
  location.reload();
});
const $=id=>document.getElementById(id);
const views={printer:[tr('Twoja drukarka.'),tr('WSZYSTKO POD KONTROLĄ'),'▧',tr('Drukarka')],files:[tr('Twoje następne pomysły.'),tr('OD MODELU DO WYDRUKU'),'▱',tr('Pliki')],materials:[tr('Paleta Twojego warsztatu.'),tr('CZTERY SLOTY. WIELE MOŻLIWOŚCI.'),'◉',tr('Materiały')],camera:[tr('Kamera'),'', '◉',tr('Kamera')],diagnostics:[tr('Diagnostyka i kalibracja'),'', '⊕',tr('Diagnostyka')],settings:[tr('Lokalnie. Po Twojemu.'),'AD5X LOCAL / COMMUNITY EDITION','⚙',tr('Ustawienia')]};
let session={},current=null,busy=false,installPrompt=null,refreshing=false;
function node(tag,text,cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;}
const notificationKey = 'ad5x-local.notifications';
let previousPrintStatus = null;
let notificationsEnabled = false;
try { notificationsEnabled = localStorage.getItem(notificationKey) === 'on'; } catch {}
const notificationToggle = $('print-notifications');
notificationToggle.checked = notificationsEnabled;

function notificationCopy(english, polish) {
  return language === 'pl' ? polish : english;
}

function printNotificationKind(previous, status) {
  if (!previous || !status.online) return null;
  if (status.state === 'error' &&
      (previous.state !== 'error' || previous.error_code !== status.error_code)) return 'error';
  if (previous.filename && status.filename && previous.filename !== status.filename) return null;
  if (!['printing', 'paused'].includes(previous.state)) return null;
  if (status.state === 'completed') return 'completed';
  if (previous.state === 'printing' && status.state === 'paused') return 'paused';
  return null;
}

async function showPrintNotification(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    const registration = await navigator.serviceWorker?.getRegistration(document.baseURI);
    if (registration?.active) await registration.showNotification(title, {body});
    else new Notification(title, {body});
  } catch {
    $('notification-help').textContent = notificationCopy(
      'System notifications are unavailable here. Events still appear in this app.',
      'Powiadomienia systemowe są tu niedostępne. Zdarzenia nadal pojawiają się w aplikacji.');
  }
}

notificationToggle.addEventListener('change', async () => {
  notificationsEnabled = notificationToggle.checked;
  try { localStorage.setItem(notificationKey, notificationsEnabled ? 'on' : 'off'); } catch {}
  if (!notificationsEnabled) return;
  let permission;
  try {
    if ('Notification' in window && window.isSecureContext) {
      permission = Notification.permission === 'default'
        ? await Notification.requestPermission() : Notification.permission;
    }
  } catch {}
  $('notification-help').textContent = permission === 'granted'
    ? notificationCopy('System notifications are enabled while the app is running.',
                       'Powiadomienia systemowe są włączone, gdy aplikacja działa.')
    : notificationCopy('Events appear in the app. The browser may block system notifications.',
                       'Zdarzenia pojawiają się w aplikacji. Przeglądarka może blokować powiadomienia systemowe.');
});

function trackPrintNotification(status) {
  if (!status.online || session.demo) return;
  const previous = previousPrintStatus;
  previousPrintStatus = status;
  if (!notificationsEnabled) return;
  const kind = printNotificationKind(previous, status);
  if (!kind) return;
  const titles = {
    error: notificationCopy('Printer error', 'Błąd drukarki'),
    completed: notificationCopy('Print complete', 'Wydruk zakończony'),
    paused: notificationCopy('Print paused', 'Wydruk wstrzymany')
  };
  const title = titles[kind];
  const body = [status.filename || previous.filename, kind === 'error' && status.error_code]
    .filter(Boolean).join(' · ');
  const row = node('li', [new Date().toLocaleTimeString(uiLocale), title, body].filter(Boolean).join(' · '));
  const list = $('print-notification-events');
  list.prepend(row);
  if (list.children.length > 20) list.lastElementChild.remove();
  $('print-notification-banner').textContent = [title, body].filter(Boolean).join(' · ');
  $('print-notification-banner').hidden = false;
  void showPrintNotification('AD5X Local · ' + title, body);
}

function notice(text){$('notice').textContent=text;$('notice').hidden=!text;}
function view(name){if(!views[name])name='printer';for(const key of Object.keys(views))$(key+'-view').hidden=key!==name||!session.authenticated;$('view-title').textContent=views[name][0];$('view-kicker').textContent=views[name][1];for(const button of document.querySelectorAll('.nav-item'))button.classList.toggle('active',button.dataset.view===name);if(name==='files'&&session.authenticated)loadFiles();if(name==='diagnostics'&&session.authenticated)loadDiagnostics();if(name==='camera'&&session.authenticated)openCamera();else closeCamera();}
for(const nav of document.querySelectorAll('nav'))for(const [key,info]of Object.entries(views)){const button=node('button',undefined,'nav-item');button.dataset.view=key;button.append(node('span',info[2],'nav-symbol'),node('span',info[3]));button.addEventListener('click',()=>{location.hash=key;view(key);});nav.append(button);}
$('open-ifs').addEventListener('click', () => {
  location.hash = 'materials';
  view('materials');
  window.scrollTo(0, 0);
});
window.addEventListener('hashchange',()=>view(location.hash.slice(1)));
async function api(path,options={}){const headers=new Headers(options.headers||{});if(options.method&&options.method!=='GET'){headers.set('X-CSRF-Token',session.csrf||'');if(!(options.body instanceof FormData))headers.set('Content-Type','application/json');}const response=await fetch(new URL('api/'+path,document.baseURI),{...options,headers,credentials:'same-origin',cache:'no-store'});let data;try{data=await response.json();}catch{if(response.redirected){throw new Error(tr('Sesja dostępu mogła wygasnąć. Odśwież całą stronę i zaloguj się ponownie.'));}throw new Error(tr('Serwer zwrócił nieprawidłową odpowiedź (HTTP ')+response.status+').');}if(!response.ok){if(response.status===401){session.authenticated=false;showSession();}throw new Error(tr(data.error)||tr('Operacja nie powiodła się.'));}return data;}
function showSession(){$('login').hidden=!!session.authenticated;for(const key of Object.keys(views))$(key+'-view').hidden=true;if(session.authenticated)view(location.hash.slice(1)||'printer');$('mode').textContent=session.demo?tr('TRYB DEMO · BEZ DRUKARKI'):session.ingress?'HOME ASSISTANT · LAN':tr('LOKALNE POŁĄCZENIE');$('logout').hidden=session.ingress||session.demo;$('write-status').textContent=session.controls?tr('Każda operacja wymaga Twojego potwierdzenia.'):tr('Pauza, wznowienie i anulowanie są wyłączone.');}
function duration(seconds){if(!Number.isFinite(seconds)||seconds<=0)return '—';const mins=Math.ceil(seconds/60);return mins>=60?`${Math.floor(mins/60)}${tr(" godz. ")}${mins%60} min`:`${mins} min`;}
function temperature(value){return Number.isFinite(value)?Math.round(value):'—';}
function slots(target,items){const grid=$(target);const rendered=JSON.stringify([items,session.controls,current?.state]);if(grid.dataset.rendered===rendered)return;grid.dataset.rendered=rendered;grid.replaceChildren();for(const id of [1, 4, 2, 3]){const slot=items.find(s=>s.id===id)||{id,loaded:false};const card=node('div',undefined,'slot'+(slot.loaded?'':' empty'));const spool=node('div',undefined,'spool');spool.style.borderColor=/^#[a-fA-F0-9]{6}$/.test(slot.color)?slot.color:'#667085';const label=node('div');label.append(node('span',`SLOT ${id.toString().padStart(2,'0')}`,'slot-number'),node('strong',slot.loaded?slot.material:tr('Wolny')),node('small',slot.loaded?tr('Gotowy do pracy'):slot.material && slot.material !== '?' ? tr('Zapisane: ') + slot.material + ' · ' + colorName(slot.color) : tr('Brak wykrytego filamentu')));card.append(spool,label);
  if (target === 'material-slots' && slot.loaded && slot.material && session.controls) {
    const edit = node('button', tr('Edytuj filament'), 'text-button');
    edit.type = 'button';
    edit.disabled = !['ready', 'idle', 'completed'].includes(current?.state);
    edit.addEventListener('click', () => editSlotFilament(slot));
    label.append(edit);
  }
  grid.append(card);}}
function buttons(){
  for (const button of document.querySelectorAll('[data-hardware]')) {
    button.disabled = busy || !session.controls || !current?.online ||
      (button.dataset.hardware === 'home-axes' && !['ready', 'idle'].includes(current.state));
  }
  const clear = $('clear-completed');
  clear.hidden = current?.state !== 'completed';
  clear.disabled = busy || !session.controls || !current?.online;
for(const button of document.querySelectorAll('[data-action]')){const action=button.dataset.action;button.disabled=busy||!session.controls||!current?.online||!(action==='resume'?current.state==='paused':action==='pause'?current.state==='printing':['printing','paused'].includes(current.state));}}
function colorName(value) {
  if (!/^#?[a-f0-9]{6}$/i.test(value || '')) return tr('brak koloru');
  const [r, g, b] = value.replace('#', '').match(/../g).map(part => parseInt(part, 16) / 255);
  const high = Math.max(r, g, b), low = Math.min(r, g, b), range = high - low;
  const light = (high + low) / 2;
  if (light <= .12) return tr('czarny');
  if (light >= .92) return tr('biały');
  if (range < .12) return light >= .72 ? tr('jasnoszary') : tr('szary');
  const sector = high === r ? (g - b) / range : high === g ? 2 + (b - r) / range : 4 + (r - g) / range;
  const hue = (sector * 60 + 360) % 360;
  if (hue < 15 || hue >= 345) return light > .68 ? tr('różowy') : tr('czerwony');
  if (hue < 45) return light < .44 ? tr('brązowy') : tr('pomarańczowy');
  if (hue < 68) return tr('żółty');
  if (hue < 155) return tr('zielony');
  if (hue < 193) return tr('turkusowy');
  if (hue < 255) return tr('niebieski');
  if (hue < 315) return tr('fioletowy');
  return tr('różowy');
}
function renderPhotoIfs(items) {
  const rack = $('photo-ifs');
  rack.replaceChildren();
  for (let id = 1; id <= 4; id++) {
    const slot = items.find(item => item.id === id);
    const color = slot?.loaded && /^#[a-f0-9]{6}$/i.test(slot.color) ? slot.color : null;
    const reel = $('spool-tint-' + id);
    reel.hidden = !slot?.loaded;
    $('filament-paint-' + id).setAttribute('flood-color', color || '#7b827f');
    const chip = node('span', undefined, 'photo-ifs-chip');
    const dot = node('span', undefined, 'photo-ifs-dot');
    if (color) { dot.style.backgroundColor = color; dot.classList.add('loaded'); }
    chip.append(dot, node('span', slot?.loaded ? id + ' · ' + (slot.material || tr('Załadowany')) + (color ? ' · ' + colorName(color) : '') : id + tr(' · Pusty')));
    chip.title = color ? colorName(color) : (slot?.loaded ? tr('Brak koloru w danych') : tr('Pusty slot'));
    rack.append(chip);
  }
}
let jobPreviewName = null;
let jobBounds = null;
let jobRemaining = 100;
function positionJobShadow() {
  const card = $('job-preview');
  const image = $('job-preview-image');
  if (!jobBounds || !card.clientHeight || !image.naturalHeight) return;
  const scale = Math.min(card.clientWidth / image.naturalWidth, card.clientHeight / image.naturalHeight);
  const offset = card.clientHeight - image.naturalHeight * scale;
  const boundary = offset + (jobBounds.top + (jobBounds.bottom - jobBounds.top) * jobRemaining / 100) * scale;
  card.style.setProperty('--model-boundary', boundary + 'px');
}
function measureJobModel(image) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext('2d', {willReadFrequently: true});
  if (!context) return null;
  context.drawImage(image, 0, 0, 128, 128);
  const pixels = context.getImageData(0, 0, 128, 128).data;
  let top = 128, bottom = 0;
  for (let y = 0; y < 128; y++) {
    for (let x = 0; x < 128; x++) {
      if (pixels[(y * 128 + x) * 4 + 3] > 32) {
        top = Math.min(top, y);
        bottom = y + 1;
        break;
      }
    }
  }
  if (bottom <= top) return null;
  return {top: top * image.naturalHeight / 128, bottom: bottom * image.naturalHeight / 128};
}
new ResizeObserver(positionJobShadow).observe($('job-preview'));
function renderJobPreview(status) {
  const card = $('job-preview');
  const image = $('job-preview-image');
  const shadow = $('job-preview-shadow');
  const name = status.filename || '';
  const reported = Number(status.progress) || 0;
  const layerEstimate = status.layers > 0 ? 100 * status.layer / status.layers : 0;
  const progress = status.state === 'completed' ? 100 : reported || layerEstimate;
  jobRemaining = 100 - Math.max(0, Math.min(100, progress));
  card.style.setProperty('--remaining-height', jobRemaining + '%');
  positionJobShadow();
  if (name === jobPreviewName) return;
  jobPreviewName = name;
  jobBounds = null;
  card.style.removeProperty('--model-boundary');
  card.hidden = true;
  image.removeAttribute('src');
  shadow.removeAttribute('src');
  if (!name) return;
  const url = new URL('api/files/thumbnail', document.baseURI);
  url.searchParams.set('name', name);
  image.onload = () => {
    card.hidden = false;
    try { jobBounds = measureJobModel(image); } catch { jobBounds = null; }
    positionJobShadow();
  };
  image.src = url.href;
  shadow.src = url.href;
}
function renderTuning(status) {
  const allowed = session.tuning === true && status?.online && status.state === 'printing' && status.layer >= 2
    && Number.isInteger(status.speed_percent) && Number.isInteger(status.model_fan_percent);
  const chamberAllowed = allowed && Number.isInteger(status.chamber_fan_percent);
  $('tuning-chamber').disabled = !chamberAllowed;
  $('apply-chamber').disabled = !chamberAllowed;
  const silent = status?.speed_percent === 50;
  $('tuning-status').textContent = !session.tuning ? tr('Regulacja jest wyłączona.')
    : allowed ? tr('Aktualnie: prędkość ') + status.speed_percent + tr('% · wentylator ') + status.model_fan_percent + '%'
    : tr('Dostępne podczas druku, od drugiej warstwy.');
  for (const id of ['tuning-speed','tuning-fan','apply-speed','apply-fan','silent-toggle']) $(id).disabled = !allowed;
  $('silent-toggle').setAttribute('aria-pressed', String(silent));
  $('silent-toggle').textContent = silent ? tr('Silent włączony · wróć do 100%') : tr('Włącz Silent · 50%');
}
async function applyTuning(action, value) {
  if (!$(action === 'chamber-fan' ? 'apply-chamber' : 'apply-speed').disabled && !dialog.open && current?.filename) {
    const name = current.filename;
    const fan = action === 'fan' || action === 'chamber-fan';
    const label = action === 'chamber-fan' ? tr('Wyjście wentylatora komory') : fan ? tr('Wentylator modelu') : tr('Prędkość druku');
    const target = action === 'silent' ? 50 : value;
    if (!Number.isInteger(target) || target < (fan ? 0 : 25) || target > 100) {
      notice(tr('Wpisz prawidłowy procent.')); return;
    }
    if (!await ask(label, node('p', name + ' · ' + target + '%'), tr('Zastosuj'))) return;
    try {
      await api('print-tuning', {method:'POST', body:JSON.stringify({name,action,value,confirmed:true})});
      await refresh();
    } catch (error) { notice(error.message); }
  }
}
$('apply-speed').onclick = () => applyTuning('speed', $('tuning-speed').valueAsNumber);
$('apply-fan').onclick = () => applyTuning('fan', $('tuning-fan').valueAsNumber);
$('apply-chamber').onclick = () => applyTuning('chamber-fan', $('tuning-chamber').valueAsNumber);
$('silent-toggle').onclick = () => current?.speed_percent === 50 ? applyTuning('speed', 100) : applyTuning('silent', 50);
renderTuning(null);
function render(status){trackPrintNotification(status);current=status;renderTuning(status);renderJobPreview(status);renderPhotoIfs(status.slots);const names={printing:tr('W trakcie drukowania'),paused:tr('Wstrzymano'),ready:tr('Gotowa do pracy'),idle:tr('Gotowa do pracy'),completed:tr('Wydruk zakończony'),busy:tr('Drukarka zajęta'),heating:tr('Rozgrzewanie'),error:tr('Sprawdź drukarkę')};$('printer-state').textContent='● '+(names[status.state]||status.state);$('job-name').textContent=status.filename||tr('Następny pomysł czeka na Ciebie');$('progress').replaceChildren(document.createTextNode(String(Math.round(status.progress))),node('small','%'));$('progress-fill').style.width=status.progress+'%';$('remaining').textContent=duration(status.remaining);$('layers').textContent=`${tr("Warstwa ")}${status.layer} / ${status.layers}`;$('freshness').textContent=tr('Odczyt ')+new Date().toLocaleTimeString(uiLocale,{hour:'2-digit',minute:'2-digit'});for(const key of ['nozzle','bed']){$(key).replaceChildren(document.createTextNode(String(temperature(status[key]))),node('small','°C'));$(key+'-target').textContent=`${tr("cel ")}${temperature(status[key+'_target'])}°`;$(key+'-fill').style.width=Math.max(0,Math.min(100,status[key]/(key==='bed'?120:300)*100))+'%';}$('firmware').textContent=status.firmware||'—';slots('material-slots',status.slots);buttons();}
async function refresh(){if(refreshing||!session.authenticated)return;refreshing=true;void refreshPlans().catch(()=>{});try{render(await api('status'));if(session.demo)notice(tr('To podgląd demonstracyjny. Dane są przykładowe, a żadna operacja nie łączy się z drukarką.'));else notice('');}catch(error){if(current)current.online=false;renderTuning(current);buttons();$('printer-state').textContent=tr('● Brak aktualnego połączenia');notice(error.message+tr(' Wyświetlone dane mogą być nieaktualne.'));}finally{refreshing=false;}}
function filePreview(name) {
  const button = node('button', undefined, 'file-preview-button');
  button.type = 'button';
  button.setAttribute('aria-label', tr('Podgląd: ') + name);
  const fallback = node('span', '▱', 'file-glyph');
  const image = node('img');
  image.alt = '';
  image.width = 40;
  image.height = 40;
  image.hidden = true;
  const url = new URL('api/files/thumbnail', document.baseURI);
  url.searchParams.set('name', name);
  const load = async () => {
    const response = await fetch(url, {credentials: 'same-origin', cache: 'no-store'});
    if (!response.ok) throw new Error(tr('Nie udało się pobrać miniatury (HTTP ') + response.status + ').');
    const blob = await response.blob();
    if (!['image/png', 'image/jpeg'].includes(blob.type)) {
      throw new Error(tr('Serwer nie zwrócił obrazu. Odśwież stronę lub zaloguj się ponownie.'));
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error(tr('Nie udało się odczytać obrazu.')));
      reader.readAsDataURL(blob);
    });
  };
  const pending = load().then(src => ({src}), error => ({error: error.message}));
  image.onload = () => { image.hidden = false; fallback.hidden = true; };
  button.append(fallback, image);
  void pending.then(({src, error}) => {
    if (src) image.src = src;
    else button.title = error;
  });
  button.onclick = () => {
    if (dialog.open) return;
    const content = node('div');
    content.append(node('p', tr('Ładowanie podglądu…')));
    void ask(name, content, tr('Zamknij'));
    void pending.then(({src, error}) => {
      if (!src) {
        content.replaceChildren(node('p', error));
        return;
      }
      const preview = node('img', undefined, 'file-preview-large');
      preview.alt = tr('Podgląd: ') + name;
      preview.src = src;
      content.replaceChildren(preview);
    });
  };
  return button;
}
function fileDetails(file) {
  const link = node('button', file.name, 'text-button file-name');
  link.type = 'button';
  link.onclick = () => {
    if (dialog.open) return;
    const content = node('div');
    content.append(node('p', tr('Szacunkowy czas: ') + (file.seconds ? duration(file.seconds) : tr('brak danych'))));
    content.append(node('p', tr('Łącznie filament: ') + (file.grams ? file.grams.toLocaleString(uiLocale) + ' g' : tr('brak danych'))));
    const tools = file.tools || [];
    if (!tools.length) content.append(node('p', tr('Drukarka nie udostępniła szczegółów materiału.')));
    for (const tool of tools) {
      const grams = tool.grams ? tool.grams.toLocaleString(uiLocale) + ' g' : tr('brak ilości');
      content.append(node('p', [tool.material || tr('Nieznany typ'), tr('Kolor w pliku: ') + colorName(tool.color), grams].join(' · ')));
      const mapping = file.upload_mapping?.find(item => item.toolId === tool.tool);
      if (mapping) content.append(node('p', `${tr("IFS przy wysyłaniu: slot ")}${mapping.slotId} · ${mapping.materialName} · ${colorName(mapping.slotMaterialColor)}`));
    }
    if (tools.length && !file.upload_mapping?.length) content.append(node('p', tr('Brak zapisanego wyboru slotu IFS dla tego pliku.')));
    void ask(file.name, content, tr('Zamknij'));
  };
  return link;
}
function fileActions(file, enabled, queue = true) {
  const actions = node('div', undefined, 'file-actions');
  for (const [mode, label] of [['start',tr('Drukuj')], ['queue',tr('Dodaj do kolejki')], ['schedule',tr('Zaplanuj')]]) {
    if (mode === 'queue' && !queue) continue;
    const button = node('button', label, 'text-button');
    button.type = 'button';
    button.disabled = mode !== 'queue' && (!enabled || !file.tools?.length);
    button.onclick = () => void planFile(file, mode);
    actions.append(button);
  }
  return actions;
}
async function planFile(file, mode) {
  if (dialog.open) return;
  const body = node('div');
  const choices = {};
  const payload = {name: file.name, mode, confirmed: true};
  let timeInput, delayInput, levelingInput;
  if (mode !== 'queue') {
    body.append(node('p',tr('Potwierdzam, że stół jest pusty i drukarka jest przygotowana.')));
    for (const tool of file.tools) {
      const label = node('label', tool.material + ' · ' + colorName(tool.color), 'mapping-label');
      const select = node('select');
      select.append(new Option(tr('Wybierz slot IFS'),''));
      for (const slot of (current?.slots || []).filter(slot => slot.loaded && slot.material.toUpperCase() === tool.material.toUpperCase())) {
        select.append(new Option('Slot ' + slot.id + ' · ' + colorName(slot.color), String(slot.id)));
      }
      if (select.options.length === 2) select.selectedIndex = 1;
      label.append(select);
      body.append(label);
      choices[tool.tool] = select;
    }
    const levelingLabel = node('label', undefined, 'mapping-label');
    levelingInput = node('input');
    levelingInput.type = 'checkbox';
    levelingInput.className = 'leveling-checkbox';
    levelingLabel.append(levelingInput, document.createTextNode(tr('Wypoziomuj stół przed drukiem')));
    body.append(levelingLabel);
  }
  if (mode === 'schedule') {
    const dateLabel = node('label',tr('Data i godzina na tym urządzeniu'),'mapping-label');
    timeInput = node('input');
    timeInput.type = 'datetime-local';
    dateLabel.append(timeInput);
    const delayLabel = node('label',tr('Lub opóźnienie w minutach'),'mapping-label');
    delayInput = node('input');
    delayInput.type = 'number';
    delayInput.min = '1';
    delayInput.max = '10080';
    delayLabel.append(delayInput);
    timeInput.oninput = () => { if (timeInput.value) delayInput.value = ''; };
    delayInput.oninput = () => { if (delayInput.value) timeInput.value = ''; };
    body.append(dateLabel, delayLabel);
  }
  const label = {start:tr('Rozpocznij druk'), queue:tr('Dodaj do kolejki'), schedule:tr('Zaplanuj automatyczny start')}[mode];
  if (!await ask(file.name, body, label)) return;
  try {
    if (mode !== 'queue') {
      payload.leveling = levelingInput.checked;
      payload.slots = Object.fromEntries(Object.entries(choices).map(([key, select]) => [key, Number(select.value)]));
      if (Object.values(payload.slots).some(slot => !slot)) throw new Error(tr('Wybierz wszystkie sloty IFS.'));
    }
    if (mode === 'schedule') {
      payload.at = delayInput.value ? Date.now() / 1000 + 60 * Number(delayInput.value) : new Date(timeInput.value).getTime() / 1000;
      if (!Number.isFinite(payload.at)) throw new Error(tr('Wybierz godzinę lub wprowadź opóźnienie.'));
    }
    await api('plans', {method:'POST', body:JSON.stringify(payload)});
    await loadFiles();
  } catch (error) { notice(error.message); }
}
let plansSnapshot = null;
let plansRead = null;
let visibleFiles = [];
const planDate = new Intl.DateTimeFormat('pl-PL', {weekday:'long', day:'numeric', month:'long',
  year:'numeric', hour:'2-digit', minute:'2-digit'});
function scheduleTime(at) {
  const row = node('span', undefined, 'schedule-time');
  row.append(node('span', planDate.format(new Date(at * 1000))));
  const countdown = node('strong');
  countdown.dataset.startsAt = at;
  row.append(countdown);
  return row;
}
function updateCountdowns() {
  const now = Date.now() / 1000;
  for (const label of document.querySelectorAll('[data-starts-at]')) {
    const seconds = Math.ceil(Number(label.dataset.startsAt) - now);
    if (seconds <= 0) { label.textContent = tr('Sprawdzanie startu…'); continue; }
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds % 3600 / 60);
    label.textContent = tr('Start za ') + (hours ? hours + tr(' godz. ') : '') + (minutes ? minutes + ' min ' : '')
      + (hours ? '' : seconds % 60 + ' s');
  }
}
function renderPlans() {
  if (!plansSnapshot) return;
  const {rows, enabled} = plansSnapshot;
  const scheduled = rows.filter(row => row.state === 'scheduled' && Number.isFinite(row.at)).sort((a,b) => a.at-b.at);
  const hero = $('next-print');
  hero.hidden = !scheduled.length;
  hero.replaceChildren();
  if (scheduled.length) hero.append(node('span','Najbliższy zaplanowany wydruk','eyebrow'),
    node('strong',scheduled[0].name), scheduleTime(scheduled[0].at));
  for (const marker of document.querySelectorAll('[data-plan-file]')) {
    marker.replaceChildren(...scheduled.filter(row => row.name === marker.dataset.planFile).map(row => scheduleTime(row.at)));
  }
  const queue = $('print-plans');
  queue.replaceChildren();
  if (!enabled) queue.append(node('p',tr('Start i planowanie wymagają włączenia opcji allow_print_start w Home Assistant.'),'quiet'));
  if (!rows.length) queue.append(node('p',tr('Nie ma zapisanych pozycji.'),'quiet'));
  const labels = {queued:tr('W kolejce'), scheduled:tr('Zaplanowano'), dispatching:tr('Wysyłanie'), sent:tr('Polecenie wysłane'),
    skipped:tr('Pominięto'), unknown:tr('Sprawdź drukarkę'), ready:tr('Przygotowanie')};
  for (const item of rows) {
    const row = node('div', undefined, 'plan-row');
    row.append(node('strong',item.name), node('small',[labels[item.state], item.message].filter(Boolean).join(' · ')));
    if (item.state === 'scheduled' && Number.isFinite(item.at)) row.append(scheduleTime(item.at));
    else if (item.at) row.append(node('small', planDate.format(new Date(item.at * 1000))));
    const file = visibleFiles.find(file => file.name === item.name);
    if (item.state === 'queued' && file) row.append(fileActions(file, enabled, false));
    const remove = node('button', item.state === 'scheduled' ? tr('Anuluj termin') : tr('Usuń z kolejki'), 'text-button');
    remove.disabled = ['dispatching','ready'].includes(item.state);
    remove.onclick = async () => {
      try { await api('plans/' + encodeURIComponent(item.id), {method:'DELETE'}); await loadFiles(); }
      catch (error) { notice(error.message); }
    };
    row.append(remove);
    queue.append(row);
  }
  updateCountdowns();
}
async function refreshPlans() {
  if (!session.authenticated) return;
  if (plansRead) return plansRead;
  plansRead = api('plans').then(data => {
    if (JSON.stringify(data) !== JSON.stringify(plansSnapshot)) {
      plansSnapshot = data;
      renderPlans();
    }
    return data;
  }).finally(() => { plansRead = null; });
  return plansRead;
}
async function removeListedFile(file, history) {
  if (dialog.open) return;
  const label = history ? tr('Wykasuj z historii') : tr('Usuń plik');
  const body = node('div');
  body.append(node('p', file.name), node('p', history
    ? tr('Usunie tylko wpis w AD5X Local.')
    : tr('Plik zostanie usunięty z pamięci drukarki.')));
  if (!await ask(label + '?', body, label)) return;
  try {
    await api('files', {method: 'DELETE', body: JSON.stringify({
      name: file.name, mode: history ? 'history' : 'printer', confirmed: true
    })});
    await loadFiles();
    notice(history ? tr('Wpis wykasowany z historii.') : tr('Plik usunięty.'));
  } catch (error) {
    notice(error.message);
  }
}

async function loadFiles() {
  if (session.zmod) void loadZmodFiles();
  try {
    const [data, plans] = await Promise.all([api('files'), refreshPlans()]);
    visibleFiles = data.files;
    const list = $('file-list');
    list.replaceChildren();
    for (const file of visibleFiles) {
      const row = node('div', undefined, 'file-row');
      const info = node('div', undefined, 'file-info');
      info.append(fileDetails(file), node('small', file.grams ? file.grams.toLocaleString(uiLocale, {maximumFractionDigits:1}) + ' g · ' + duration(file.seconds) : tr('Zapisany na drukarce')));
      const marker = node('div', undefined, 'file-schedule');
      marker.dataset.planFile = file.name;
      if (file.upload_receipt) {
        info.append(node('small', tr('Drukarka potwierdziła odbiór. Zapis w pamięci nie został potwierdzony.'), 'quiet'));
      } else {
        info.append(marker, fileActions(file, plans.enabled));
        if (!file.tools?.length) info.append(node('small', tr('Brakuje danych filamentu. Prześlij ponownie pocięty plik z OrcaSlicer.'), 'quiet'));
      }
      if (file.upload_receipt || (file.deletable && session.controls)) {
        const remove = node('button', file.upload_receipt ? tr('Wykasuj z historii') : tr('Usuń'), 'text-button');
        remove.type = 'button';
        remove.onclick = () => void removeListedFile(file, file.upload_receipt);
        info.append(remove);
      }
      row.append(filePreview(file.name), info, node('span','3MF','file-ready'));
      list.append(row);
    }
    if (data.recent_unavailable) list.prepend(node('p',tr('Nie udało się odczytać listy ostatnich zadań z drukarki.')));
    else if (!visibleFiles.length) list.append(node('p',tr('Brak plików na liście ostatnich zadań.')));
    renderPlans();
  } catch (error) { $('file-list').replaceChildren(node('p',error.message)); }
}
const dialog=$('confirm-dialog');
function ask(title,content,ok=tr('Potwierdź')){return new Promise(resolve=>{$('dialog-title').textContent=title;$('dialog-content').replaceChildren(content);$('dialog-ok').textContent=ok;let done=false;const finish=value=>{if(done)return;done=true;dialog.close();resolve(value);};$('dialog-ok').onclick=()=>finish(true);$('dialog-back').onclick=()=>finish(false);dialog.oncancel=event=>{event.preventDefault();finish(false);};dialog.showModal();});}
for (const button of document.querySelectorAll('[data-action]')) {
  button.addEventListener('click', async () => {
    if (busy || button.disabled || dialog.open) return;
    const action = button.dataset.action;
    const filename = current?.filename;
    const titles = {pause: tr('Wstrzymać wydruk?'), resume: tr('Wznowić wydruk?'), cancel: tr('Przerwać wydruk?')};
    const labels = {pause: tr('Tak, wstrzymaj'), resume: tr('Tak, wznów'), cancel: tr('Tak, przerwij')};
    const body = node('div');
    body.append(node('p', filename || tr('Aktualne zadanie')));
    if (action === 'cancel') body.append(node('p', tr('Aby wydrukować ten model, trzeba będzie rozpocząć od początku.')));
    if (!await ask(titles[action], body, labels[action])) return;
    if (busy || button.disabled || current?.filename !== filename) {
      notice(tr('Zadanie zmieniło się. Sprawdź aktualny stan wydruku.'));
      return;
    }
    busy = true;
    buttons();
    try {
      await api('control/' + action, {method: 'POST', body: JSON.stringify({confirm: true})});
      await refresh();
      notice(tr('Drukarka przyjęła polecenie.'));
    } catch (error) {
      notice(error.message);
    } finally {
      busy = false;
      buttons();
    }
  });
}
function uploadNotice(message){const label=$('upload-status');label.textContent=message;label.hidden=!message;}
$('file-input').addEventListener('change',async event=>{const file=event.target.files[0];event.target.value='';if(!file||busy)return;if(!session.uploads){uploadNotice(tr('Przesyłanie jest wyłączone. Włącz allow_uploads w opcjach dodatku HA.'));return;}if(!current?.online||!['ready','idle','completed'].includes(current.state)){uploadNotice(tr('Poczekaj na stan gotowości drukarki. Nie wysyłamy plików w trakcie wydruku.'));return;}if(file.size>100*1024*1024){uploadNotice(tr('Plik przekracza 100 MB.'));return;}busy=true;buttons();let staged=null;try{uploadNotice(tr('Sprawdzanie pociętej płyty…'));const form=new FormData();form.append('file',file);staged=await api('uploads/stage',{method:'POST',body:form});const body=node('div');body.append(node('p',staged.name,'mono'),node('p',`${staged.grams} g · ${duration(staged.seconds)}`));const selectors=[];for(const tool of staged.tools){const label=node('label',undefined,'mapping-label');const chip=node('span',undefined,'color-chip');chip.style.backgroundColor=tool.color;label.append(chip,document.createTextNode(`Filament ${tool.tool+1} · ${tool.material}`));const select=node('select');select.setAttribute('aria-label',`${tr("Slot dla filamentu ")}${tool.tool+1}`);select.append(new Option(tr('Wybierz slot IFS'),''));for(const slot of current.slots.filter(s=>s.loaded&&s.material.toUpperCase()===tool.material.toUpperCase()))select.append(new Option(`Slot ${slot.id} · ${slot.material} · ${colorName(slot.color)}`,String(slot.id)));const matching=current.slots.filter(s=>s.loaded&&s.material.toUpperCase()===tool.material.toUpperCase());if(matching.length===1)select.value=String(matching[0].id);selectors.push({tool,select});body.append(label,select);}body.append(node('p',tr('Kolor gotowego wydruku zależy od załadowanej szpuli. Plik o tej samej nazwie może zastąpić zapisany plik.'),'mapping-note'),node('p',tr('WYŚLIJ TYLKO PLIK. Wydruk nie zostanie uruchomiony.'),'quiet'));const accepted=await ask(tr('Wybierz materiały. Wyślij plik.'),body,tr('Wyślij bez drukowania'));if(!accepted)return;const choices={};for(const {tool,select}of selectors){if(!select.value)throw new Error(tr('Nie wybrano wszystkich slotów. Wybierz plik ponownie.'));choices[String(tool.tool)]=Number(select.value);}const response=await api('uploads/commit',{method:'POST',body:JSON.stringify({id:staged.id,slots:choices,upload_only:true,start_now:false})});staged=null;uploadNotice((session.demo?tr('Symulacja zakończona. '):'')+`${tr("Drukarka przyjęła ")}${response.name}${tr(". Wydruk nie został uruchomiony.")}${response.history_saved === false ? tr(' Nie udało się zapisać historii w aplikacji.') : ''}`);loadFiles();}catch(error){uploadNotice(error.message);}finally{if(staged)try{await api('uploads/discard',{method:'POST',body:JSON.stringify({id:staged.id})});}catch{}busy=false;buttons();}});
$('refresh').addEventListener('click',refresh);$('refresh-files').addEventListener('click',loadFiles);
$('login-form').addEventListener('submit',async event=>{event.preventDefault();try{await api('login',{method:'POST',body:JSON.stringify({password:$('password').value})});$('password').value='';session=await api('session');showSession();await refresh();}catch(error){notice(error.message);}});
$('logout').addEventListener('click',async()=>{try{await api('logout',{method:'POST',body:'{}'});session=await api('session');showSession();}catch(error){notice(error.message);}});
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;$('install').hidden=false;});$('install').addEventListener('click',async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null;$('install').hidden=true;}});
async function boot(){try{session=await api('session');showSession();await refresh();}catch(error){notice(error.message);}if('serviceWorker'in navigator&&window.isSecureContext)navigator.serviceWorker.register(new URL('sw.js',document.baseURI),{scope:new URL('./',document.baseURI).pathname}).catch(()=>{});}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});setInterval(()=>{if(!document.hidden || notificationsEnabled)refresh();},10000);setInterval(()=>{if(!document.hidden)updateCountdowns();},1000);boot();

async function loadDiagnostics() {
  const statusBox = $('diagnostics-status');
  const eventsBox = $('diagnostics-events');
  const button = $('diagnostics-refresh');
  if (button.disabled) return;
  button.disabled = true;
  if (session.zmod) void loadZmodDiagnostics();
  const [status] = await Promise.allSettled([api('status')]);
  statusBox.replaceChildren();
  if (status.status === 'fulfilled') {
    const data = status.value;
    const unit = (value, suffix) => value == null ? '—' : value.toLocaleString(uiLocale) + suffix;
    const fields = [
      [tr('Stan'), data.state], ['Firmware', data.firmware || '—'], [tr('Kod błędu'), data.error_code || '—'],
      [tr('Dysza'), unit(data.nozzle, ' °C')], [tr('Stół'), unit(data.bed, ' °C')],
      [tr('Kompensacja Z'), unit(data.z_offset, ' mm')], [tr('Wolne miejsce'), unit(data.storage_gb, ' GB')],
      [tr('Chłodzenie modelu'), unit(data.model_fan_percent, '%')],
      [tr('Chłodzenie komory'), unit(data.chamber_fan_percent, '%')],
      [tr('Lewy wentylator'), unit(data.left_fan_percent, '%')],
      ...data.slots.map(slot => ['IFS ' + slot.id, slot.loaded ? slot.material + ' · ' + colorName(slot.color) : slot.material && slot.material !== '?' ? tr('Niewykryty · ') + slot.material + ' · ' + colorName(slot.color) : tr('Niewykryty')]),
    ];
    for (const [label, value] of fields) {
      const row = node('div', undefined, 'settings-row');
      row.append(node('span', label), node('strong', value));
      statusBox.append(row);
    }
  } else {
    statusBox.append(node('p', status.reason.message));
  }
  try {
    const data = await api('diagnostics/events');
    eventsBox.replaceChildren();
    for (const event of data.events) {
      const row = node('div', undefined, 'settings-row');
      row.append(node('span', new Date(event.timestamp * 1000).toLocaleString(uiLocale)),
        node('strong', event.error_code ? event.state + tr(' · błąd ') + event.error_code : event.state));
      eventsBox.append(row);
    }
    if (!data.events.length) eventsBox.append(node('p', tr('Brak zapisanych zdarzeń.')));
  } catch (error) {
    eventsBox.replaceChildren(node('p', error.message));
  } finally {
    button.disabled = false;
  }
}
$('diagnostics-refresh').addEventListener('click', loadDiagnostics);

async function editSlotFilament(slot) {
  if (dialog.open) return;
  const body = node('div');
  const materialLabel = node('label', tr('Rodzaj filamentu'));
  const material = node('select');
  material.append(new Option(tr('Wybierz rodzaj filamentu'), ''));
  for (const name of session.ifs_materials || []) material.append(new Option(name, name));
  material.value = (session.ifs_materials || []).includes(slot.material) ? slot.material : '';
  materialLabel.append(material);
  const label = node('label', tr('Kolor filamentu'));
  const input = node('input');
  input.type = 'color';
  input.value = slot.color;
  label.append(input);
  body.append(materialLabel, label);
  if (!await ask('Slot IFS ' + slot.id, body, tr('Zapisz filament'))) return;
  try {
    await api('ifs/color', {method: 'POST', body: JSON.stringify({slot: slot.id, color: input.value,
      material: material.value || undefined})});
    await refresh();
    notice(tr('Drukarka przyjęła ustawienia filamentu.'));
  } catch (error) {
    notice(error.message);
  }
}

$('clear-completed').addEventListener('click', async () => {
  if (busy || dialog.open || current?.state !== 'completed') return;
  const body = node('p', tr('Potwierdź po zdjęciu modelu ze stołu roboczego.'));
  if (!await ask(tr('Czy stół jest pusty?'), body, tr('Potwierdź pusty stół'))) return;
  busy = true;
  buttons();
  try {
    await api('control/clear-completed', {method: 'POST', body: JSON.stringify({confirm: true})});
    await refresh();
    notice(tr('Drukarka przyjęła potwierdzenie.'));
  } catch (error) {
    notice(error.message);
  } finally {
    busy = false;
    buttons();
  }
});

$('open-files').addEventListener('click', () => {
  if (location.hash === '#files') view('files');
  else location.hash = 'files';
  window.scrollTo(0, 0);
});
$('refresh-controls').addEventListener('click', refresh);
for (const button of document.querySelectorAll('[data-hardware]')) {
  button.addEventListener('click', async () => {
    if (busy || button.disabled || dialog.open) return;
    let action = button.dataset.hardware;
    if (action === 'led-toggle' && (!session.zmod || session.demo)) {
      const label = node('label', tr('Oświetlenie'));
      const select = node('select');
      select.append(new Option(tr('Włącz LED'), 'led-on'), new Option(tr('Wyłącz LED'), 'led-off'));
      label.append(select);
      if (!await ask(tr('Oświetlenie LED'), label, tr('Zastosuj'))) return;
      action = select.value;
    }
    if (action === 'home-axes' && !await ask(tr('Bazować osie XYZ?'),
      node('p', tr('Sprawdź, czy stół jest pusty i nic nie blokuje ruchu głowicy.')), tr('Bazuj osie'))) return;
    const result = $('hardware-result');
    busy = true;
    buttons();
    result.hidden = false;
    result.textContent = tr('Wysyłanie polecenia…');
    try {
      const reply = await api('control/' + action, {method: 'POST', body: JSON.stringify({confirm: true})});
      result.textContent = action === 'led-toggle' ? (reply.led_enabled ? tr('LED włączone.') : tr('LED wyłączone.')) : tr('Drukarka przyjęła polecenie.');
      await refresh();
    } catch (error) {
      result.textContent = error.message;
    } finally {
      busy = false;
      buttons();
    }
  });
}

async function loadZmodFiles() {
  $('zmod-files').hidden = false;
  const list = $('zmod-file-list');
  try {
    const data = await api('zmod/files');
    const rows = data.files.map(file => {
      const row = node('div', undefined, 'settings-row');
      row.append(node('span', file.path), node('strong', Number.isFinite(file.size)
        ? Math.round(file.size / 1024).toLocaleString(uiLocale) + ' kB' : '—'));
      return row;
    });
    list.replaceChildren(...(rows.length ? rows : [node('p', tr('Brak plików w Moonrakerze.'))]));
  } catch (error) {
    list.replaceChildren(node('p', error.message));
  }
}

async function loadZmodDiagnostics() {
  $('zmod-diagnostics').hidden = false;
  const [status, messages] = await Promise.allSettled([api('zmod/status'), api('zmod/messages')]);
  const state = $('zmod-status');
  const mesh = $('zmod-mesh');
  mesh.replaceChildren();
  if (status.status === 'fulfilled') {
    const data = status.value;
    state.replaceChildren(node('p', [data.print.state, data.print.filename,
      tr('Dysza ') + temperature(data.nozzle.temperature) + ' °C',
      tr('Stół ') + temperature(data.bed.temperature) + ' °C'].filter(Boolean).join(' · ')));
    const profiles = [...(data.mesh.profiles || [])];
    if (data.mesh.points?.flat().length) {
      profiles.push({name: (data.mesh.name || tr('Siatka')) + tr(' (aktywna)'), points: data.mesh.points});
    }
    if (profiles.length) {
      const picker = node('select');
      picker.setAttribute('aria-label', tr('Profil siatki stołu'));
      profiles.forEach((profile, index) => picker.append(new Option(profile.name, String(index))));
      picker.selectedIndex = profiles.length - 1;
      const output = node('div');
      function renderMesh() {
        const profile = profiles[picker.selectedIndex];
        const points = profile.points.flat().filter(Number.isFinite);
        output.replaceChildren();
        if (!points.length) {
          output.append(node('p', tr('Brak punktów pomiaru w tym profilu.')));
          return;
        }
        const delta = Math.max(...points) - Math.min(...points);
        output.append(node('p', tr('Różnica wysokości: ') + delta.toLocaleString(uiLocale, {maximumFractionDigits: 3}) + ' mm'),
          node('pre', profile.points.map(row => row.map(value => Number(value).toFixed(2)).join('  ')).join('\n'), 'mono'));
      }
      picker.addEventListener('change', renderMesh);
      mesh.append(picker, output);
      renderMesh();
    } else mesh.append(node('p', tr('Brak zapisanych lub aktywnych siatek.')));
  } else state.replaceChildren(node('p', status.reason.message));
  $('zmod-messages').textContent = messages.status === 'fulfilled'
    ? messages.value.messages.map(row => new Date(row.time * 1000).toLocaleTimeString(uiLocale) + ' ' + row.message).join('\n') || tr('Brak komunikatów.')
    : messages.reason.message;
}

let cameraRecorder;
let cameraTimer;
let cameraLimit;
function cameraUrl(path) {
  return new URL('api/camera/' + path, document.baseURI);
}
const screenImage = $('printer-screen-image');
const screenToggle = $('printer-screen-toggle');
const screenStatus = $('printer-screen-status');
let screenTimer, screenLoading = false, screenSending = false, screenReady = false;

function showScreenTouch(enabled) {
  screenToggle.setAttribute('aria-pressed', String(enabled));
  screenToggle.textContent = enabled ? 'Wyłącz dotyk' : 'Włącz dotyk';
  screenImage.classList.toggle('touch-enabled', enabled);
}
function refreshPrinterScreen() {
  if (!screenLoading && !document.hidden) {
    screenLoading = true;
    screenImage.src = new URL('api/screen?t=' + Date.now(), document.baseURI).href;
  }
}
screenImage.onload = () => {
  screenLoading = false;
  screenReady = true;
  screenToggle.disabled = !session.controls;
  screenStatus.textContent = '';
};
screenImage.onerror = () => {
  screenLoading = screenReady = false;
  screenToggle.disabled = true;
  showScreenTouch(false);
  screenStatus.textContent = 'Nie udało się pobrać obrazu ekranu.';
};
screenToggle.onclick = () => showScreenTouch(screenToggle.getAttribute('aria-pressed') !== 'true');
screenImage.onclick = async event => {
  if (!screenReady || screenSending || dialog.open || screenToggle.getAttribute('aria-pressed') !== 'true') return;
  const rect = screenImage.getBoundingClientRect();
  const x = Math.floor(800 * (event.clientX - rect.left) / rect.width);
  const y = Math.floor(480 * (event.clientY - rect.top) / rect.height);
  if (x < 0 || x >= 800 || y < 0 || y >= 480) return;
  screenSending = true;
  try {
    await api('screen', {method: 'POST', body: JSON.stringify({x, y})});
    refreshPrinterScreen();
  } catch (error) {
    showScreenTouch(false);
    screenStatus.textContent = error.message;
    notice(error.message);
  } finally {
    screenSending = false;
  }
};

function closeCamera() {
  clearInterval(screenTimer);
  screenTimer = undefined;
  showScreenTouch(false);
  screenToggle.disabled = true;
  screenLoading = screenReady = false;
  screenImage.removeAttribute('src');
  if (cameraRecorder?.state === 'recording') cameraRecorder.stop();
  $('camera-preview').removeAttribute('src');
  $('camera-preview').hidden = true;
}
async function openCamera() {
  const image = $('camera-preview');
  const message = $('camera-status');
  const supported = Boolean(session.zmod);
  $('printer-screen-panel').hidden = !supported || session.demo;
  if (!$('printer-screen-panel').hidden && !screenTimer) {
    screenToggle.disabled = true;
    refreshPrinterScreen();
    screenTimer = setInterval(refreshPrinterScreen, 1000);
  }
  $('camera-photo').disabled = !supported;
  $('camera-record').disabled = !supported || typeof MediaRecorder === 'undefined';
  if (!supported) {
    message.textContent = tr('Kamera wymaga włączonej obsługi Z-Mod.');
    return;
  }
  if (!image.getAttribute('src')) {
    image.hidden = false;
    image.src = cameraUrl('live');
  }
  void refreshCameraFrames();
  const library = $('camera-timelapse');
  try {
    const result = await api('camera/timelapse');
    if (!result.available) {
      library.replaceChildren(node('p', tr('Moduł TimeLapse jest niedostępny w Moonrakerze.')));
      return;
    }
    const status = result.enabled && result.mode === 'layermacro'
      ? tr('Aktywny tryb jednej klatki na zmianę warstwy.') : tr('Sprawdź tryb i włączenie TimeLapse w Fluidd.');
    library.replaceChildren(node('p', status));
    if (!result.files.length) library.append(node('p', tr('Brak zapisanych filmów poklatkowych.')));
    for (const name of result.files) {
      const item = node('p');
      const link = node('a', name, 'text-button');
      link.href = cameraUrl('timelapse/' + encodeURIComponent(name));
      link.download = name;
      item.append(link);
      library.append(item);
    }
  } catch (error) {
    library.replaceChildren(node('p', error.message));
  }
}

let captureEnabled = false;
let captureRequest = false;
async function refreshCameraFrames(enabled, removeId) {
  if (captureRequest || !session.zmod || !session.authenticated) return;
  captureRequest = true;
  const button = $('camera-frames-toggle');
  const status = $('camera-frames-status');
  if (typeof enabled === 'boolean') button.disabled = true;
  try {
    const data = removeId
      ? await api('camera/frames/' + removeId, {method: 'DELETE'})
      : typeof enabled === 'boolean'
      ? await api('camera/frames', {method: 'POST', body: JSON.stringify({enabled})})
      : await api('camera/frames');
    captureEnabled = data.enabled;
    button.textContent = data.enabled ? tr('Zakończ zbieranie') : tr('Zbieraj klatki');
    status.textContent = tr(data.error) || (data.enabled ? tr('Zbieranie klatek włączone.') : tr('Zbieranie klatek wyłączone.'));
    const list = $('camera-frames-list');
    list.replaceChildren();
    for (const run of data.runs) {
      const row = node('div', undefined, 'settings-row');
      const label = node('div');
      const missed = run.finished === 'completed' && run.expected
        ? run.expected - run.layers.length : Math.max(0, Math.max(...run.layers, 0) - run.layers.length);
      label.append(node('strong', run.name), node('p', run.layers.length + tr(' klatek') +
        (missed > 0 ? tr(' · pominięte warstwy: ') + missed : '')));
      row.append(label);
      if (run.finished && run.layers.length) {
        const link = node('a', tr('Pobierz ZIP'), 'text-button');
        link.href = cameraUrl('frames/' + run.id);
        link.download = '';
        row.append(link);
      }
      if (run.finished) {
        const remove = node('button', tr('Usuń klatki'), 'text-button');
        remove.type = 'button';
        remove.addEventListener('click', () => {
          if (window.confirm(tr('Usunąć klatki sesji „') + run.name + tr('” z Home Assistanta?'))) {
            void refreshCameraFrames(undefined, run.id);
          }
        });
        row.append(remove);
      }
      list.append(row);
    }
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = !session.controls;
    captureRequest = false;
  }
}
$('camera-frames-toggle').addEventListener('click', () => refreshCameraFrames(!captureEnabled));
setInterval(() => {
  if (!$('camera-view').hidden && session.zmod) void refreshCameraFrames();
}, 5000);
$('camera-preview').addEventListener('error', () => {
  $('camera-status').textContent = tr('Podgląd kamery jest niedostępny. Użyj Odśwież.');
});
$('camera-refresh').addEventListener('click', () => {
  closeCamera();
  $('camera-status').textContent = '';
  openCamera();
});
function saveCameraBlob(blob, extension) {
  const link = node('a');
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = 'AD5X-' + new Date().toISOString().replace(/[:.]/g, '-') + '.' + extension;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
$('camera-photo').addEventListener('click', async () => {
  const button = $('camera-photo');
  const message = $('camera-status');
  button.disabled = true;
  try {
    const reply = await fetch(cameraUrl('snapshot'), {cache: 'no-store'});
    if (!reply.ok || !reply.headers.get('Content-Type')?.startsWith('image/jpeg')) {
      throw new Error(tr('Kamera nie udostępniła zdjęcia.'));
    }
    saveCameraBlob(await reply.blob(), 'jpg');
    message.textContent = tr('Zdjęcie gotowe do pobrania.');
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
$('camera-record').addEventListener('click', () => {
  if (cameraRecorder?.state === 'recording') {
    cameraRecorder.stop();
    return;
  }
  const image = $('camera-preview');
  const button = $('camera-record');
  const message = $('camera-status');
  if (!image.naturalWidth || !image.naturalHeight) {
    message.textContent = tr('Poczekaj na obraz z kamery.');
    return;
  }
  const canvas = node('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  if (!canvas.captureStream) {
    message.textContent = tr('Ta przeglądarka nie obsługuje nagrywania obrazu.');
    return;
  }
  const context = canvas.getContext('2d');
  if (!context) return;
  let stream;
  try {
    context.drawImage(image, 0, 0);
    stream = canvas.captureStream(8);
    cameraRecorder = new MediaRecorder(stream, {videoBitsPerSecond: 1500000});
    const parts = [];
    cameraRecorder.ondataavailable = event => { if (event.data.size) parts.push(event.data); };
    cameraRecorder.onstop = () => {
      clearInterval(cameraTimer);
      clearTimeout(cameraLimit);
      stream.getTracks().forEach(track => track.stop());
      const mime = cameraRecorder.mimeType;
      if (parts.length) saveCameraBlob(new Blob(parts, {type: mime}), mime.includes('mp4') ? 'mp4' : 'webm');
      cameraRecorder = null;
      button.textContent = tr('Nagraj film');
      message.textContent = parts.length ? tr('Nagranie gotowe do pobrania.') : tr('Brak zapisanego nagrania.');
    };
    cameraRecorder.start(1000);
    cameraTimer = setInterval(() => {
      if (image.naturalWidth) context.drawImage(image, 0, 0);
    }, 125);
    cameraLimit = setTimeout(() => {
      if (cameraRecorder?.state === 'recording') cameraRecorder.stop();
    }, 600000);
    button.textContent = tr('Zatrzymaj i pobierz');
    message.textContent = tr('Nagrywanie bez dźwięku. Pozostaw widok otwarty. Limit 10 minut.');
  } catch {
    stream?.getTracks().forEach(track => track.stop());
    cameraRecorder = null;
    message.textContent = tr('Nie udało się rozpocząć nagrywania w tej przeglądarce.');
  }
});
