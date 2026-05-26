<?php
// api/send-email.php
declare(strict_types=1);
header('Content-Type: application/json');

// CORS (ajusta a tu dominio real)
header('Access-Control-Allow-Origin: https://wonderglam.mx');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }

// === Cargar PHPMailer manualmente ===
require_once __DIR__ . '/phpmailer/PHPMailer.php';
require_once __DIR__ . '/phpmailer/SMTP.php';
require_once __DIR__ . '/phpmailer/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

try {
  if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed']);
    exit;
  }

  // Leer datos JSON
  $raw = file_get_contents('php://input');
  $data = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);

  $name    = trim($data['name']    ?? '');
  $email   = trim($data['email']   ?? '');
  $phone   = trim($data['phone']   ?? '');
  $message = trim($data['message'] ?? '');

  if ($name === '' || $phone === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Datos inválidos']);
    exit;
  }

  // === Configuración SMTP ===
  $SMTP_HOST = 'wonderglam.mx';
  $SMTP_PORT = 587;
  $SMTP_USER = 'no-reply@wonderglam.mx';
  $SMTP_PASS = 'NeXJX6dHe58A9Nv';
  $FROM_EMAIL = 'no-reply@wonderglam.mx';
  $FROM_NAME  = 'Wonderglam Website';
  $TO_EMAIL   = 'hola@wonderglam.mx';

  // === Envío del correo ===
  $mail = new PHPMailer(true);

  $mail->isSMTP();
  $mail->Host       = $SMTP_HOST;
  $mail->SMTPAuth   = true;
  $mail->Username   = $SMTP_USER;
  $mail->Password   = $SMTP_PASS;
  $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
  $mail->Port       = $SMTP_PORT;

  // Encabezados
  $mail->setFrom($FROM_EMAIL, $FROM_NAME);
  $mail->addAddress($TO_EMAIL);
  $mail->addReplyTo($email, $name);
  $mail->Subject = 'Información Diplomado Maquillaje Profesional';

  // Cuerpo
  $bodyText = "Nombre: $name\nEmail: $email\nTeléfono: $phone\n\nMensaje:\n$message";
  $bodyHtml = "
    <h2>Nuevo mensaje de contacto</h2>
    <p><b>Nombre:</b> " . htmlspecialchars($name) . "</p>
    <p><b>Email:</b> " . htmlspecialchars($email) . "</p>
    <p><b>Teléfono:</b> " . htmlspecialchars($phone) . "</p>
    <p><b>Mensaje:</b><br>" . nl2br(htmlspecialchars($message)) . "</p>
  ";

  $mail->isHTML(true);
  $mail->Body    = $bodyHtml;
  $mail->AltBody = $bodyText;

  $mail->send();

  echo json_encode(['ok' => true, 'message' => 'Mensaje enviado correctamente']);
} catch (Exception $e) {
  http_response_code(500);
  echo json_encode([
    'ok' => false,
    'message' => 'Error al enviar',
    'detail' => $e->getMessage()
  ]);
} catch (Throwable $e) {
  http_response_code(500);
  echo json_encode([
    'ok' => false,
    'message' => 'Error interno',
    'detail' => $e->getMessage()
  ]);
}