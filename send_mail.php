<?php
/**
 * send_mail.php — Gscheidhelfer Kontaktformular E-Mail-Handler
 *
 * Verarbeitet POST-Anfragen von zwei Formularen:
 *   1. Mehrstufiges Beratungsformular  (form_type = "consultation")
 *   2. Buchungsmodal-Formular          (form_type = "booking")
 *
 * ══════════════════════════════════════════════════════════════
 * WARUM mail() AUF VIELEN HOSTS NICHT FUNKTIONIERT:
 * PHP's mail() ist auf modernen Shared-Hosts oft deaktiviert oder
 * landet im Spam, weil keine SPF/DKIM-Signierung möglich ist.
 *
 * DIESE DATEI nutzt eine dreistufige Strategie:
 *   1. Versucht PHPMailer via SMTP (falls konfiguriert)
 *   2. Fällt auf native PHP mail() zurück
 *   3. Schreibt alle Anfragen IMMER in eine Log-Datei als Backup
 *
 * SCHNELLSTE LÖSUNG FÜR JEDEN HOSTER:
 * Tragen Sie unten Ihre SMTP-Zugangsdaten ein.
 * Kostenlose Optionen: SMTP2GO (1.000/Monat frei), Brevo, Mailgun.
 * ══════════════════════════════════════════════════════════════
 */

/* ── Managed VPS: Sendmail-Pfad sicherstellen ── */
if (!ini_get('sendmail_path')) {
    $paths = ['/usr/sbin/sendmail', '/usr/lib/sendmail', '/usr/bin/sendmail'];
    foreach ($paths as $p) {
        if (file_exists($p)) {
            @ini_set('sendmail_path', $p . ' -t -i');
            break;
        }
    }
}

/* ── Nur POST akzeptieren ── */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}


/* ── Session + Rate Limiting ── */
session_start();

header('Content-Type: application/json; charset=utf-8');

if (!isset($_SESSION['last_submit'])) {
    $_SESSION['last_submit'] = 0;
}

if ((time() - $_SESSION['last_submit']) < 15) {
    http_response_code(429);
    echo json_encode([
        'success' => false,
        'error' => 'Too many requests. Please wait before submitting again.'
    ]);
    exit;
}

$_SESSION['last_submit'] = time();

/* ── Honeypot Spam Protection ── */
if (!empty($_POST['website'])) {
    http_response_code(403);
    echo json_encode([
        'success' => false,
        'error' => 'Spam detected'
    ]);
    exit;
}

/* ══════════════════════════════════════════════
   ▶▶ KONFIGURATION — HIER ANPASSEN ◀◀
   ══════════════════════════════════════════════ */

/* Empfänger-E-Mail (Asneth) */
define('TO_EMAIL',   'asnethschmid@gscheidhelfer.de');
define('TO_NAME',    'Asneth Schmid – Gscheidhelfer');

/* Absender — nutzen Sie Ihre eigene Domain für beste Zustellbarkeit */
define('FROM_EMAIL', 'noreply@gscheidhelfer.de');
define('FROM_NAME',  'Gscheidhelfer Website');

/* ── SMTP-Konfiguration (empfohlen für 100% Zustellbarkeit) ──
 * Tragen Sie hier Ihre SMTP-Zugangsdaten ein.
 * Kostenlose Anbieter: smtp2go.com (1.000 E-Mails/Monat kostenlos)
 *                      brevo.com (300/Tag kostenlos)
 *                      mailgun.com (100/Tag kostenlos)
 *
 * Wenn Sie noch keinen SMTP-Anbieter haben:
 *   → Gehen Sie zu smtp2go.com → Registrieren → Einstellungen → SMTP
 *   → Tragen Sie die Daten unten ein → fertig.
 *
 * Wenn SMTP_ENABLED = false, wird PHP mail() verwendet (Fallback).
 */
define('SMTP_ENABLED',  true); // Configure SMTP credentials below            // true = SMTP nutzen, false = PHP mail()
define('SMTP_HOST',     'mail.smtp2go.com'); // z.B. mail.smtp2go.com, smtp.brevo.com
define('SMTP_PORT',     587);              // 587 (TLS) oder 465 (SSL)
define('SMTP_SECURE',   'tls');            // 'tls' oder 'ssl'
define('SMTP_USER',     '');              // Ihr SMTP-Benutzername
define('SMTP_PASS',     '');              // Ihr SMTP-Passwort

/* ── Log-Datei (BACKUP — alle Anfragen werden immer gespeichert) ── */
define('LOG_FILE', __DIR__ . '/form_submissions.log');
define('LOG_ENABLED', true);  // true = Anfragen in Datei speichern (empfohlen)

/* ══════════════════════════════════════════════
   HILFSFUNKTIONEN
   ══════════════════════════════════════════════ */

/* Eingabe bereinigen */
function clean($key) {
    return isset($_POST[$key]) ? htmlspecialchars(strip_tags(trim($_POST[$key])), ENT_QUOTES, 'UTF-8') : '';
}

/* In Log-Datei schreiben */
function writeLog($formType, $data) {
    if (!LOG_ENABLED) return;
    $line  = str_repeat('=', 60) . "\n";
    $line .= "ZEITSTEMPEL: " . date('d.m.Y H:i:s') . "\n";
    $line .= "FORMULAR:    " . strtoupper($formType) . "\n";
    $line .= "IP:          " . ($_SERVER['REMOTE_ADDR'] ?? 'unbekannt') . "\n";
    foreach ($data as $k => $v) {
        $line .= strtoupper(str_pad($k, 12)) . " " . $v . "\n";
    }
    $line .= str_repeat('=', 60) . "\n\n";
    file_put_contents(LOG_FILE, $line, FILE_APPEND | LOCK_EX);
}

/* E-Mail via SMTP senden (direkter Socket, kein PHPMailer nötig) */
function sendViaSMTP($to, $toName, $subject, $body, $replyTo = '') {
    $host    = SMTP_HOST;
    $port    = SMTP_PORT;
    $user    = SMTP_USER;
    $pass    = SMTP_PASS;
    $secure  = SMTP_SECURE;
    $from    = FROM_EMAIL;
    $fromName = FROM_NAME;

    /* Verbindung aufbauen */
    $context = stream_context_create();
    if ($secure === 'ssl') {
        $conn = @stream_socket_client("ssl://{$host}:{$port}", $errno, $errstr, 30, STREAM_CLIENT_CONNECT, $context);
    } else {
        $conn = @stream_socket_client("tcp://{$host}:{$port}", $errno, $errstr, 30);
    }
    if (!$conn) return false;

    $read = function() use ($conn) { return fgets($conn, 1024); };
    $cmd  = function($c) use ($conn) { fwrite($conn, $c . "\r\n"); };

    $read(); // Banner
    $cmd("EHLO " . gethostname());
    $resp = '';
    while ($line = fgets($conn, 1024)) {
        $resp .= $line;
        if (substr($line, 3, 1) === ' ') break;
    }

    /* STARTTLS für Port 587 */
    if ($secure === 'tls') {
        $cmd("STARTTLS");
        $read();
        stream_socket_enable_crypto($conn, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
        $cmd("EHLO " . gethostname());
        while ($line = fgets($conn, 1024)) {
            if (substr($line, 3, 1) === ' ') break;
        }
    }

    /* Authentifizierung */
    $cmd("AUTH LOGIN");
    $read();
    $cmd(base64_encode($user));
    $read();
    $cmd(base64_encode($pass));
    $authResp = $read();
    if (strpos($authResp, '235') === false) { fclose($conn); return false; }

    /* Senden */
    $cmd("MAIL FROM:<{$from}>");
    $read();
    $cmd("RCPT TO:<{$to}>");
    $read();
    $cmd("DATA");
    $read();

    $encodedSubject  = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $encodedFromName = '=?UTF-8?B?' . base64_encode($fromName) . '?=';
    $encodedToName   = '=?UTF-8?B?' . base64_encode($toName) . '?=';

    $msg  = "From: {$encodedFromName} <{$from}>\r\n";
    $msg .= "To: {$encodedToName} <{$to}>\r\n";
    if ($replyTo) $msg .= "Reply-To: {$replyTo}\r\n";
    $msg .= "Subject: {$encodedSubject}\r\n";
    $msg .= "MIME-Version: 1.0\r\n";
    $msg .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $msg .= "Content-Transfer-Encoding: base64\r\n";
    $msg .= "X-Mailer: Gscheidhelfer-Mailer/2.0\r\n";
    $msg .= "\r\n";
    $msg .= chunk_split(base64_encode($body));
    $msg .= "\r\n.";
    $cmd($msg);
    $dataResp = $read();

    $cmd("QUIT");
    fclose($conn);

    return strpos($dataResp, '250') !== false;
}

/* E-Mail via PHP mail() senden (Fallback) */
function sendViaMail($to, $subject, $body, $replyTo = '') {
    $encodedSubject  = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $headers  = "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $headers .= "Content-Transfer-Encoding: base64\r\n";
    $headers .= "From: " . '=?UTF-8?B?' . base64_encode(FROM_NAME) . '?=' . " <" . FROM_EMAIL . ">\r\n";
    if ($replyTo) {
        $headers .= "Reply-To: {$replyTo}\r\n";
    }
    $headers .= "X-Mailer: Gscheidhelfer-Mailer/2.0\r\n";
    $headers .= "X-Priority: 1\r\n";  // Hohe Priorität
    // -f sets envelope sender — required on many Managed VPS (Postfix/Sendmail)
    $additionalParams = '-f' . FROM_EMAIL;
    return mail($to, $encodedSubject, chunk_split(base64_encode($body)), $headers, $additionalParams);
}

/* Hauptversand-Funktion (SMTP → mail() Fallback) */
function sendEmail($subject, $body, $replyTo = '') {
    if (SMTP_ENABLED && SMTP_USER && SMTP_PASS) {
        $sent = sendViaSMTP(TO_EMAIL, TO_NAME, $subject, $body, $replyTo);
        if ($sent) return true;
        // SMTP fehlgeschlagen → Fallback auf mail()
        error_log('[Gscheidhelfer] SMTP fehlgeschlagen, verwende PHP mail() als Fallback');
    }
    return sendViaMail(TO_EMAIL, $subject, $body, $replyTo);
}

/* JSON-Antwort senden */
function respond($success, $extra = []) {
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(array_merge(['success' => $success], $extra));
    exit;
}

/* ══════════════════════════════════════════════
   FORMULAR 1 — Mehrstufiges Beratungsformular
   ══════════════════════════════════════════════ */
$formType = clean('form_type');

if ($formType === 'consultation') {

    $firstName = clean('firstName');
    $lastName  = clean('lastName');
    $phone     = clean('phone');
    $service   = clean('service');
    $email     = clean('email');   // optional
    $message   = clean('message'); // optional

    /* Pflichtfelder prüfen */
    if (!$firstName || !$lastName || !$phone || !$service) {
        http_response_code(400);
        respond(false, ['error' => 'Pflichtfelder fehlen']);
    }

    /* Log-Eintrag (immer, unabhängig vom E-Mail-Versand) */
    writeLog('consultation', [
        'name'    => $firstName . ' ' . $lastName,
        'telefon' => $phone,
        'service' => $service,
        'email'   => $email ?: '(keine)',
        'nachricht' => $message ?: '(keine)',
    ]);

    /* E-Mail-Text aufbauen */
    $subject  = 'Neue Beratungsanfrage — ' . $firstName . ' ' . $lastName;
    $body     = "Neue Beratungsanfrage über das Kontaktformular auf gscheidhelfer.de\n";
    $body    .= str_repeat('-', 52) . "\n\n";
    $body    .= "Name:       " . $firstName . " " . $lastName . "\n";
    $body    .= "Telefon:    " . $phone . "\n";
    $body    .= "Leistung:   " . $service . "\n";
    if ($email)   { $body .= "E-Mail:     " . $email . "\n"; }
    if ($message) { $body .= "\nNachricht:\n" . $message . "\n"; }
    $body    .= "\n" . str_repeat('-', 52) . "\n";
    $body    .= "Gesendet:   " . date('d.m.Y H:i') . " Uhr\n";
    $body    .= "Formular:   Beratungsanfrage (gscheidhelfer.de)\n";

    /* Reply-To setzen wenn E-Mail vorhanden */
    $replyTo = $email ? ($firstName . ' ' . $lastName . ' <' . $email . '>') : '';

    $sent = sendEmail($subject, $body, $replyTo);
    respond($sent);
}

/* ══════════════════════════════════════════════
   FORMULAR 2 — Buchungsmodal-Formular
   ══════════════════════════════════════════════ */
if ($formType === 'booking') {

    $name    = clean('bk_name');
    $telefon = clean('bk_telefon');
    $email   = clean('bk_email');
    $service = clean('bk_service');
    $date    = clean('bk_date');
    $time    = clean('bk_time');
    $privacy = isset($_POST['privacy']) ? trim($_POST['privacy']) : '';

    /* Pflichtfelder prüfen */
    if (!$name || !$telefon || !$email || !$service || !$date || !$time) {
        http_response_code(400);
        respond(false, ['error' => 'Pflichtfelder fehlen']);
    }

    /* Datenschutz-Zustimmung prüfen */
    if (!$privacy) {
        http_response_code(400);
        respond(false, ['error' => 'Datenschutzzustimmung fehlt']);
    }

    /* Log-Eintrag */
    writeLog('booking', [
        'name'    => $name,
        'telefon' => $telefon,
        'email'   => $email,
        'service' => $service,
        'datum'   => $date,
        'uhrzeit' => $time,
    ]);

    /* E-Mail-Text aufbauen */
    $subject  = 'Neue Terminanfrage — ' . $name;
    $body     = "Neue Terminanfrage über das Buchungsformular auf gscheidhelfer.de\n";
    $body    .= str_repeat('-', 52) . "\n\n";
    $body    .= "Name:       " . $name . "\n";
    $body    .= "Telefon:    " . $telefon . "\n";
    $body    .= "E-Mail:     " . $email . "\n";
    $body    .= "Leistung:   " . $service . "\n";
    $body    .= "Wunschdatum:" . $date . "\n";
    $body    .= "Uhrzeit:    " . $time . " Uhr\n";
    $body    .= "\n" . str_repeat('-', 52) . "\n";
    $body    .= "Gesendet:   " . date('d.m.Y H:i') . " Uhr\n";
    $body    .= "Formular:   Buchungsmodal (gscheidhelfer.de)\n";

    $sent = sendEmail($subject, $body);
    respond($sent);
}

/* ── Unbekannter Formulartyp ── */
http_response_code(400);
respond(false, ['error' => 'Unbekannter Formulartyp']);
