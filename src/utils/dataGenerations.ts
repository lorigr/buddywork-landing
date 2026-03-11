export function generateFakeData(companyId: string): CompanyScores[] {
  const userResponses: CompanyScores[] = [];

  // Define base ranges for departments
  const normalRanges: Record<string, [number, number]> = {
    Relationship: [60, 65],
    "Work-life balance": [55, 60],
    "Job satisfaction": [55, 60],
    "Job demand": [55, 60],
    "Professional Development": [55, 60],
    "Job Autonomy": [55, 60],
    Purpose: [55, 60],
    Change: [30, 35],
    Anxiety: [30, 35],
  };

  const financeRanges: Record<string, [number, number]> = {
    Relationship: [30, 35],
    "Work-life balance": [30, 35],
    "Job satisfaction": [30, 35],
    "Job demand": [60, 65],
    "Professional Development": [60, 65],
    "Job Autonomy": [30, 35],
    Purpose: [30, 35],
    Change: [60, 65],
    Anxiety: [60, 65],
  };

  // List of user IDs
  const userIds = [
    "6606eb324c447681fb43d8af",
    "661bad21e1968aa5318cb095",
    "67408fc35447a8f237d59096",
    "66c7399b7e262976b820003c",
    "6637bcb7aa29c88746da5f15",
    "6637bf2baa29c88746da632f",
    "663b7e663ee2650e5d20c78e",
    "6645b6a7c4f480b877281c70",
    "66490b6417f4d77a7f419bda",
    "6664abc0e52696ce6bd6c5f2",
    "6665b09ed60c722c6826c35c",
    "666829f578ca101f905670b2",
    "666ace0c1f38fdbf2893434c",
    "666c784a8c98d140a56a00d3",
    "666ef8332598a7e7919a1151",
    "6671ba912b41ffdfdad76438",
    "6676fea24e4d9dbd935c4f6d",
    "669680c6f8096e6e931194fc",
    "669e8a8e1133c3d4acac38b1",
    "66aead96a25ac9710d8b1630",
    "66aeaefe98178666652a3637",
    "66aeaf3598178666652a3645",
    "66bdc763bbc1fab2b7c8c980",
    "66c2491e51da63fb6db4c615",
    "66c5e00837a2ee6717741895",
    "66f5cf4ea585b7e78b0ab1da",
    "66f7d195ceb45ad127f9bc95",
    "66f81fff6972a6b7d8de59b8",
    "672c8c6e5a4578b6af4d2f2f",
    "672ca34c2905aae1fc417a94",
    "673b9b13535e2a7464f8f631",
    "678e2ddc61aafc1cd7b5978a",
    "671d4a4a093fec6a7d876334",
    "677ce1c38a8a78e891065eff",
    "66e02727f1bd0920d8748d67",
    "67613e1c9f52a84c4266ee3e",
    "678bf83761aafc1cd7b0ba4e",
    "678bfb3261aafc1cd7b12b78",
    "678e0f8661aafc1cd7b588d8",
    "660c29e234d9f93831e37b66",
  ];

  // Calculate date range
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 60); // End date is 2 months from now
  const startDate = new Date(endDate);
  startDate.setDate(startDate.getDate() - 100); // Start date is 100 days before end date

  const numElements = 180;
  const dayRange = Math.floor(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
  );

  for (let i = 0; i < numElements; i++) {
    // Generate a random date within the range
    const randomDayOffset = Math.floor(Math.random() * dayRange);
    const quizDate = new Date(startDate);
    quizDate.setDate(startDate.getDate() + randomDayOffset);

    // Select random department
    const userDept = ["IT", "HR", "Marketing", "Finance"][
      Math.floor(Math.random() * 4)
    ];

    // Choose appropriate ranges based on department
    const ranges = userDept === "Finance" ? financeRanges : normalRanges;

    // Generate scores
    const scores: Score[] = Object.entries(ranges).map(
      ([construct, [min, max]]) => ({
        construct,
        value: Math.floor(Math.random() * (max - min + 1) + min),
      }),
    );

    const userResponse: CompanyScores = {
      company_id: companyId,
      quiz_date: quizDate,
      user_dept: userDept,
      scores,
      user_id: userIds[Math.floor(Math.random() * userIds.length)],
    };

    userResponses.push(userResponse);
  }

  return userResponses;
}
