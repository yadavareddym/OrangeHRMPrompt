import { test } from '../fixture/orangehrmfixture';
import { AdminLogoutPage } from '../pages/AdminLogoutPage';

test('admin can log out of the application', async ({ orangehrmPage }) => {
    const adminLogoutPage = new AdminLogoutPage(orangehrmPage);

    await adminLogoutPage.logout();
    await adminLogoutPage.expectLoggedOut();
});
