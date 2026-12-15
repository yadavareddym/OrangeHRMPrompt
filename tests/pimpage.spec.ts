import { randomBytes, randomInt } from 'crypto';
import { test } from '../fixture/orangehrmfixture';
import { PIMPage } from '../pages/PIMPage';

test('add a PIM employee with unique login details', async ({ orangehrmPage }) => {
    const baseUrl = process.env.BASE_URL;
    if (!baseUrl) {
        throw new Error('BASE_URL must be set in ENV.env');
    }

    const employeeId = String(randomInt(10000000, 100000000));
    const pimPage = new PIMPage(orangehrmPage);
    await pimPage.open(baseUrl);
    await pimPage.addEmployee({
        firstName: 'PIM',
        middleName: 'Automation',
        lastName: 'Test',
        employeeId,
        username: `PimTest${employeeId}`,
        password: `${randomBytes(16).toString('hex')}Aa1!`,
    });
    await pimPage.expectEmployeeSaved();
});
