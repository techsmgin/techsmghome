/**
 * TechSMG (techsmg.in) — Free Lead Capture Webhook for Google Sheets + Email Alerts
 *
 * Setup Instructions:
 * 1. Create a new Google Sheet (e.g. "TechSMG Leads").
 * 2. Open Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs and save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 * 5. Set "Execute as": Me, and "Who has access": Anyone.
 * 6. Authorize the script when prompted and copy the Web app URL (ends in /exec).
 * 7. Add that URL as a GitHub Repository Variable named NEXT_PUBLIC_QUERY_SCRIPT_URL
 *    (Settings -> Secrets and variables -> Actions -> Variables).
 */

const SHEET_NAME = "Leads";
const NOTIFY_EMAIL = ""; // Optional: leave blank to notify the sheet owner's Google account

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    if (!data.name || !data.email || !data.brief) {
      return jsonResponse({ ok: false, error: "Missing required fields." });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "Timestamp",
        "Ref ID",
        "Services",
        "Freelance Mode",
        "Business Stage",
        "Timeline",
        "Budget Band",
        "Name",
        "Company",
        "Email",
        "Phone / WhatsApp",
        "Website",
        "Project Brief",
        "Source",
      ]);
      sheet.setFrozenRows(1);
    }

    const timestamp = new Date();
    sheet.appendRow([
      timestamp,
      data.refId || "",
      data.services || "",
      data.freelanceMode || "N/A",
      data.businessStage || "",
      data.timeline || "",
      data.budget || "",
      data.name || "",
      data.company || "",
      data.email || "",
      data.phone || "",
      data.website || "",
      data.brief || "",
      data.source || "techsmg.in",
    ]);

    const recipient = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
    if (recipient) {
      const subject = `[TechSMG Query ${data.refId || ""}] ${data.name}${
        data.company ? " (" + data.company + ")" : ""
      }`;
      const body = [
        "New Project Query submitted on techsmg.in",
        "------------------------------------------",
        "Ref ID: " + (data.refId || "-"),
        "Services: " + (data.services || "-"),
        "Freelance Mode: " + (data.freelanceMode || "N/A"),
        "Business Stage: " + (data.businessStage || "-"),
        "Timeline: " + (data.timeline || "-"),
        "Budget Band: " + (data.budget || "-"),
        "",
        "Name: " + (data.name || "-"),
        "Company: " + (data.company || "-"),
        "Email: " + (data.email || "-"),
        "Phone/WhatsApp: " + (data.phone || "-"),
        "Website: " + (data.website || "-"),
        "",
        "Brief:",
        data.brief || "-",
      ].join("\n");

      MailApp.sendEmail({
        to: recipient,
        replyTo: data.email,
        subject: subject,
        body: body,
      });
    }

    return jsonResponse({ ok: true, refId: data.refId || "" });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
