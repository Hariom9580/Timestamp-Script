# Timestamp Script (Google App Script)

## What it does
When user types "Approved" in Column A, it automatically adds the current date and time in Column B.

## File
- `TimestampScript.gs` - Google Apps Script code

## How to use

1. Open any Google Sheet
2. Go to **Extensions > Apps Script**
3. Delete any existing code in the editor
4. Copy-paste the code from `TimestampScript.gs`
5. Click **Save** (Ctrl+S)
6. Close the Apps Script editor
7. Go back to your sheet
8. Type "Approved" in any cell in Column A

The timestamp appears automatically in Column B (same row)!

## How it works

- Uses `onEdit(e)` trigger - this function runs automatically whenever any cell is edited
- `e.range.getColumn()` tells us which column was edited
- If Column A (column 1) is edited and value is "Approved", we add timestamp
- `toLowerCase()` makes it case-insensitive (approved, APPROVED, Approved all work)
- `sheet.getRange(row, 2)` gets the cell in Column B for the same row

## Screenshot
After setting up, when you type "Approved" in A2, B2 will show something like:
```
| Column A  | Column B            |
|-----------|---------------------|
| Approved  | 19/02/2026 19:51:18 |
| Approved  | 19/02/2026 19:51:34 |
```
