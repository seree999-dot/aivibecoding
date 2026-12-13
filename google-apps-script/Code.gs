/**
 * AI Vibe Code — Student Data Collection Backend (Google Apps Script)
 * Target Google Sheet ID: 1NE5G79bSHJFuCZyMWb7FExFyHM8wU9kUtjermYmSnuI
 *
 * วิธีติดตั้ง (ใช้เวลา 1 นาที):
 * 1. เปิด Google Sheet: https://docs.google.com/spreadsheets/d/1NE5G79bSHJFuCZyMWb7FExFyHM8wU9kUtjermYmSnuI/edit
 * 2. ไปที่เมนู Extensions (ส่วนขยาย) > Apps Script
 * 3. วางโค้ดนี้ลงในไฟล์ Code.gs แล้วกด Save
 * 4. กดปุ่ม Deploy (ทำให้ใช้งานได้) > New deployment (การทำให้ใช้งานได้รายการใหม่)
 * 5. เลือกประเภทเป็น Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. กด Deploy แล้วคัดลอก Web App URL ไปวางในหน้าเว็บ (หรือในตัวแปร GOOGLE_SHEET_CONFIG.webAppUrl ใน script.js)
 */

const SPREADSHEET_ID = '1NE5G79bSHJFuCZyMWb7FExFyHM8wU9kUtjermYmSnuI';
const SHEET_NAME = 'Students';
const QUIZ_SHEET_NAME = 'QuizScores';
const CHAT_SHEET_NAME = 'ChatLogs';
const ACTIVITY_SHEET_NAME = 'ActivityLogs';

const HEADERS = [
  'Timestamp',
  'Student ID',
  'Full Name',
  'Email',
  'Faculty / Major',
  'Year',
  'Coding Experience',
  'Project Idea',
  'UI Language',
  'Status'
];

const QUIZ_HEADERS = [
  'Timestamp',
  'Student ID',
  'Full Name',
  'Score',
  'Total',
  'Percent',
  'Result',
  'UI Language'
];

const CHAT_HEADERS = [
  'Timestamp',
  'Question',
  'Answer',
  'Matched Topic',
  'UI Language'
];

const ACTIVITY_HEADERS = [
  'Timestamp',
  'Session ID',
  'Action',
  'Target',
  'Detail',
  'UI Language',
  'Theme',
  'Font Size'
];

/**
 * เตรียมชีตและหัวตารางอัตโนมัติ (สร้างให้ทันทีหากยังไม่มี)
 */
function getOrCreateStudentsSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setFontWeight('bold')
      .setBackground('#4f46e5')
      .setFontColor('#ffffff')
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, HEADERS.length);
  }

  return sheet;
}

function getOrCreateQuizSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(QUIZ_SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(QUIZ_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(QUIZ_HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, QUIZ_HEADERS.length);
    headerRange
      .setFontWeight('bold')
      .setBackground('#0891b2')
      .setFontColor('#ffffff')
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, QUIZ_HEADERS.length);
  }

  return sheet;
}

function getOrCreateChatSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(CHAT_SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(CHAT_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(CHAT_HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, CHAT_HEADERS.length);
    headerRange
      .setFontWeight('bold')
      .setBackground('#7c3aed')
      .setFontColor('#ffffff')
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, CHAT_HEADERS.length);
  }

  return sheet;
}

function getOrCreateActivitySheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(ACTIVITY_SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(ACTIVITY_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(ACTIVITY_HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, ACTIVITY_HEADERS.length);
    headerRange
      .setFontWeight('bold')
      .setBackground('#0f766e')
      .setFontColor('#ffffff')
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, ACTIVITY_HEADERS.length);
  }

  return sheet;
}

/**
 * รับข้อมูลนักศึกษา คะแนนแบบทดสอบ ประวัติแชทบอท หรือ Activity Logfile ผ่าน HTTP POST
 */
function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const timestamp = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd HH:mm:ss');

    if (data.type === 'activity_batch' && Array.isArray(data.logs) && data.logs.length > 0) {
      const actSheet = getOrCreateActivitySheet();
      const rows = data.logs.map(function (item) {
        return [
          String(item.timestamp || timestamp),
          String(item.sessionId || ''),
          String(item.action || ''),
          String(item.target || ''),
          String(item.detail || ''),
          String(item.language || 'th'),
          String(item.theme || 'dark'),
          String(item.fontSize || 'md')
        ];
      });
      const startRow = actSheet.getLastRow() + 1;
      actSheet.getRange(startRow, 1, rows.length, ACTIVITY_HEADERS.length).setValues(rows);
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, type: 'activity_batch', count: rows.length }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (data.type === 'chat') {
      const chatSheet = getOrCreateChatSheet();
      const chatRow = [
        timestamp,
        String(data.question || '').trim(),
        String(data.answer || '').trim(),
        String(data.matchedTopic || 'fallback').trim(),
        String(data.language || 'th').trim()
      ];
      chatSheet.appendRow(chatRow);
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, type: 'chat', timestamp: timestamp }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (data.type === 'quiz') {
      const quizSheet = getOrCreateQuizSheet();
      const quizRow = [
        timestamp,
        String(data.studentId || '').trim(),
        String(data.fullName || '').trim(),
        Number(data.score || 0),
        Number(data.total || 10),
        String(data.percent || 0) + '%',
        String(data.grade || '').trim(),
        String(data.language || 'th').trim()
      ];
      quizSheet.appendRow(quizRow);
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, type: 'quiz', timestamp: timestamp }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = getOrCreateStudentsSheet();

    const rowValues = [
      timestamp,
      String(data.studentId || '').trim(),
      String(data.fullName || '').trim(),
      String(data.email || '').trim(),
      String(data.major || '').trim(),
      String(data.year || '').trim(),
      String(data.experience || '').trim(),
      String(data.projectIdea || '').trim(),
      String(data.language || 'th').trim(),
      'Registered'
    ];

    // ตรวจสอบรหัสนักศึกษาซ้ำ: หากมีอยู่แล้วให้ทับแถวเดิมเพื่ออัปเดตข้อมูลล่าสุด
    const studentId = rowValues[1];
    const lastRow = sheet.getLastRow();
    let updatedRow = -1;

    if (studentId && lastRow > 1) {
      const idColumn = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
      for (let i = 0; i < idColumn.length; i++) {
        if (String(idColumn[i][0]).trim() === studentId) {
          updatedRow = i + 2;
          break;
        }
      }
    }

    if (updatedRow > 0) {
      sheet.getRange(updatedRow, 1, 1, rowValues.length).setValues([rowValues]);
    } else {
      sheet.appendRow(rowValues);
    }

    return ContentService
      .createTextOutput(JSON.stringify({
        ok: true,
        action: updatedRow > 0 ? 'updated' : 'inserted',
        timestamp: timestamp
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        ok: false,
        error: String(err)
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * ตรวจสอบสถานะการเชื่อมต่อ จำนวนนักศึกษา และดึงรายการทั้งหมดสำหรับหน้า Admin (?action=list)
 */
function doGet(e) {
  const sheet = getOrCreateStudentsSheet();
  const lastRow = sheet.getLastRow();
  const count = Math.max(0, lastRow - 1);
  const action = e && e.parameter && e.parameter.action ? String(e.parameter.action) : '';

  const payload = {
    ok: true,
    spreadsheetId: SPREADSHEET_ID,
    sheetName: SHEET_NAME,
    totalStudents: count
  };

  if (action === 'list' && lastRow > 1) {
    const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    payload.students = rows.map(function (r) {
      return {
        timestamp: r[0] instanceof Date
          ? Utilities.formatDate(r[0], 'Asia/Bangkok', 'yyyy-MM-dd HH:mm:ss')
          : String(r[0] || ''),
        studentId: String(r[1] || ''),
        fullName: String(r[2] || ''),
        email: String(r[3] || ''),
        major: String(r[4] || ''),
        year: String(r[5] || ''),
        experience: String(r[6] || ''),
        projectIdea: String(r[7] || ''),
        language: String(r[8] || 'th'),
        status: String(r[9] || 'Registered'),
        synced: true
      };
    });
  } else if (action === 'list') {
    payload.students = [];
  }

  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
