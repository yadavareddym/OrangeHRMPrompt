import ExcelJS from 'exceljs';
import path from 'path';
import { expect, test } from '../fixture/orangehrmfixture';
import { LeaveListPage } from '../pages/LeaveListPage';
import { MyLeaveDetailsPage } from '../pages/MyLeaveDetailsPage';

test('export Leave List and My Leave Details to Excel', async ({ orangehrmPage }) => {
    const baseUrl = process.env.BASE_URL;
    if (!baseUrl) {
        throw new Error('BASE_URL must be set in ENV.env');
    }

    const leaveListPage = new LeaveListPage(orangehrmPage);
    await leaveListPage.open(baseUrl);
    await leaveListPage.searchAllStatuses();
    await leaveListPage.expectEmployeeRequest('Ramana Reddy', 'Pending Approval');
    const leaveListData = await leaveListPage.getVisibleTableData();
    const requestId = await leaveListPage.getFirstRequestId();

    const myLeaveDetailsPage = new MyLeaveDetailsPage(orangehrmPage);
    await myLeaveDetailsPage.open(baseUrl, requestId);
    const myLeaveDetailsData = await myLeaveDetailsPage.getVisibleTableData();

    const detailStatuses = myLeaveDetailsData.rows.map((row) => row[4]);
    expect(leaveListData.rows).toHaveLength(1);
    expect(myLeaveDetailsData.rows).toHaveLength(16);
    expect(detailStatuses.filter((status) => status === 'Pending Approval')).toHaveLength(12);
    expect(detailStatuses.filter((status) => status === 'Weekend')).toHaveLength(4);

    const workbook = new ExcelJS.Workbook();
    const leaveListSheet = workbook.addWorksheet('Leave List');
    leaveListSheet.addRow(leaveListData.headers);
    leaveListData.rows.forEach((row) => leaveListSheet.addRow(row));

    const detailsSheet = workbook.addWorksheet('My Leave Details');
    detailsSheet.addRow(myLeaveDetailsData.headers);
    myLeaveDetailsData.rows.forEach((row) => detailsSheet.addRow(row));

    for (const worksheet of workbook.worksheets) {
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
    }

    await workbook.xlsx.writeFile(
        path.resolve(__dirname, '..', 'test-data', 'leavelist.xlsx'),
    );
});
