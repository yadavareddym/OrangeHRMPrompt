import { randomBytes, randomInt } from 'crypto';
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
});
