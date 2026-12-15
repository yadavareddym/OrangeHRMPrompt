import ExcelJS from 'exceljs';
import path from 'path';
import { expect, test } from '../fixture/orangehrmfixture';
import { AdminTab } from '../pages/AdminTab';

test('export Admin system users table to Excel', async ({ orangehrmPage }) => {
    const baseUrl = process.env.BASE_URL;
    if (!baseUrl) {
        throw new Error('BASE_URL must be set in ENV.env');
    }

    const adminTab = new AdminTab(orangehrmPage);
    await adminTab.open(baseUrl);

    const tableData = await adminTab.getVisibleTableData();
    expect(tableData.headers.length).toBeGreaterThan(0);
    expect(tableData.rows.length).toBeGreaterThan(0);

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Admin Users');
    worksheet.addRow(tableData.headers);
    tableData.rows.forEach((row) => worksheet.addRow(row));
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).eachCell((cell, columnNumber) => {
        const columnValues = worksheet.getColumn(columnNumber).values
            .slice(1)
            .map((value) => String(value ?? ''));
        worksheet.getColumn(columnNumber).width = Math.min(
            40,
            Math.max(16, ...columnValues.map((value) => value.length + 2)),
        );
    });
    worksheet.autoFilter = {
        from: { row: 1, column: 1 },
        to: { row: worksheet.rowCount, column: worksheet.columnCount },
    };

    const outputPath = path.resolve(__dirname, '..', 'test-data', 'admin-tab.xlsx');
    await workbook.xlsx.writeFile(outputPath);

    const savedWorkbook = new ExcelJS.Workbook();
    await savedWorkbook.xlsx.readFile(outputPath);
    const savedWorksheet = savedWorkbook.getWorksheet('Admin Users');
    if (!savedWorksheet) {
        throw new Error('Worksheet "Admin Users" was not saved');
    }
    expect(savedWorksheet.rowCount).toBe(tableData.rows.length + 1);
});
