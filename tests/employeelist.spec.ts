import ExcelJS from 'exceljs';
import path from 'path';
import { test } from '../fixture/orangehrmfixture';
import { EmployeeListPage } from '../pages/EmployeeListPage';

test('search employee list by employee ID', async ({ orangehrmPage }) => {
    const baseUrl = process.env.BASE_URL;
    if (!baseUrl) {
        throw new Error('BASE_URL must be set in .env');
    }

    const employeeListPage = new EmployeeListPage(orangehrmPage);
    await employeeListPage.open(baseUrl);
    await employeeListPage.searchByEmployeeId('92911325');
    await employeeListPage.expectEmployeeFound('92911325', 'Alex Fixture', 'Test');

    const tableData = await employeeListPage.getVisibleTableData();
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Employee List');
    worksheet.addRow(tableData.headers);
    tableData.rows.forEach((row) => worksheet.addRow(row));
    worksheet.getRow(1).font = { bold: true };
    tableData.headers.forEach((header, index) => {
        worksheet.getColumn(index + 1).width = Math.max(header.length + 2, 18);
    });

    await workbook.xlsx.writeFile(
        path.resolve(__dirname, '..', 'test-data', 'employee-list.xlsx'),
    );
});
