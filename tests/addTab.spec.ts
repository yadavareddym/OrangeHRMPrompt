import ExcelJS from 'exceljs';
import { randomBytes, randomInt } from 'crypto';
import path from 'path';
import { expect } from '@playwright/test';
import { test } from '../fixture/orangehrmfixture';
import { AddTab, SystemUserData } from '../pages/AddTab';

test('add a system user from the Admin tab', async ({ orangehrmPage }) => {
    const baseUrl = process.env.BASE_URL;
    if (!baseUrl) {
        throw new Error('BASE_URL must be set in ENV.env');
    }

    const uniqueId = String(randomInt(100000, 1000000));
    const user: SystemUserData = {
        username: `pwuser${uniqueId}`,
        employeeName: 'Alex Fixture Test',
        role: 'ESS',
        status: 'Enabled',
        password: `${randomBytes(16).toString('hex')}Aa1!`,
    };

    const addTab = new AddTab(orangehrmPage);
    await addTab.open(baseUrl);
    await addTab.addUser(user);
    await addTab.expectUserAdded(user);

    const tableData = await addTab.getVisibleTableData();
    expect(tableData.headers.length).toBeGreaterThan(0);
    expect(tableData.rows).toHaveLength(1);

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

    const outputPath = path.resolve(__dirname, '..', 'test-data', 'add-tab.xlsx');
    await workbook.xlsx.writeFile(outputPath);

    const savedWorkbook = new ExcelJS.Workbook();
    await savedWorkbook.xlsx.readFile(outputPath);
    const savedWorksheet = savedWorkbook.getWorksheet('Admin Users');
    if (!savedWorksheet) {
        throw new Error('Worksheet "Admin Users" was not saved');
    }
    expect(savedWorksheet.rowCount).toBe(tableData.rows.length + 1);
    expect(savedWorksheet.getCell(2, 1).text).toBe(user.username);
});
