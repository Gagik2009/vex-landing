/**
 * Приём заявок с сайта VEX в Google Sheets.
 *
 * Как использовать: откройте свою таблицу -> Расширения -> Apps Script,
 * вставьте этот файл целиком, затем Deploy -> New deployment -> Web app
 * (Execute as: Me, Who has access: Anyone). Подробности в файле
 * НАСТРОЙКА-GOOGLE-SHEETS.md в корне проекта.
 */

var SHEET_NAME = 'Заявки';

var HEADERS = [
  'Дата и время',
  'Имя',
  'Email',
  'Компания',
  'Тема',
  'Сообщение',
  'Страница',
];

/** Куда слать уведомление о новой заявке. Пустая строка — не слать. */
var NOTIFY_EMAIL = '';

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: 'Пустой запрос' });
    }

    var data = JSON.parse(e.postData.contents);
    var sheet = getSheet_();

    sheet.appendRow([
      new Date(),
      data.name || '',
      data.email || '',
      data.company || '',
      data.topic || '',
      data.message || '',
      data.page || '',
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        'Новая заявка с сайта VEX: ' + (data.name || 'без имени'),
        'Имя: ' + (data.name || '-') +
          '\nEmail: ' + (data.email || '-') +
          '\nКомпания: ' + (data.company || '-') +
          '\nТема: ' + (data.topic || '-') +
          '\n\n' + (data.message || ''),
      );
    }

    return jsonResponse_({ ok: true });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Открыв адрес веб-приложения в браузере, можно проверить, что оно живо. */
function doGet() {
  return jsonResponse_({ ok: true, status: 'VEX lead endpoint is running' });
}

/** Лист с заявками; создаётся вместе с шапкой при первом обращении. */
function getSheet_() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 160);
    sheet.setColumnWidth(6, 420);
  }

  return sheet;
}

/** Разовая проверка из редактора Apps Script: добавляет тестовую строку. */
function testAppend() {
  doPost({
    postData: {
      contents: JSON.stringify({
        name: 'Тестовая заявка',
        email: 'test@example.com',
        company: 'VEX',
        topic: 'Инвестиции',
        message: 'Проверка связи',
        page: 'local',
      }),
    },
  });
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
