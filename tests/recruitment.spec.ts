import { randomInt } from 'crypto';
import { test } from '../fixture/orangehrmfixture';
import { CandidateData, RecruitmentPage } from '../pages/RecruitmentPage';

test('add a candidate from the Recruitment Candidates page', async ({ orangehrmPage }) => {
    const baseUrl = process.env.BASE_URL;
    if (!baseUrl) {
        throw new Error('BASE_URL must be set in ENV.env');
    }

    const uniqueId = String(randomInt(100000, 1000000));
    const candidate: CandidateData = {
        firstName: 'Recruitment',
        middleName: 'Automation',
        lastName: `Test${uniqueId}`,
        email: `qa${uniqueId}@example.com`,
        contactNo: '5550101234',
        keywords: 'Playwright automation',
        comment: 'Candidate added by the Recruitment test',
    };

    const recruitmentPage = new RecruitmentPage(orangehrmPage);
    await recruitmentPage.openCandidates(baseUrl);
    await recruitmentPage.addCandidate(candidate);
    await recruitmentPage.expectCandidateAdded(candidate);
});
