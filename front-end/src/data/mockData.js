export const sampleProfile = {
  username: "@suspicious_user_2024",
  riskScore: 67,
  riskLevel: "Medium",
  stats: {
    followers: 245,
    following: 1890,
    posts: 89,
    accountAge: 45
  },
  breakdown: {
    profileCompleteness: 45,
    activityPattern: 72,
    networkAnalysis: 68,
    contentQuality: 55,
    botProbability: 34
  },
  redFlags: [
    { id: 1, text: "High posting frequency", severity: "medium" },
    { id: 2, text: "Low follower engagement", severity: "high" },
    { id: 3, text: "Recently created account", severity: "medium" },
    { id: 4, text: "Suspicious follower-to-following ratio", severity: "high" }
  ]
};

export const dashboardMetrics = {
  profilesAnalyzed: 1247,
  threatsDetected: 89,
  safeProfiles: 1158,
  avgRiskScore: 23
};

export const activityData = [
  { day: 'Mon', posts: 12 },
  { day: 'Tue', posts: 8 },
  { day: 'Wed', posts: 15 },
  { day: 'Thu', posts: 23 },
  { day: 'Fri', posts: 18 },
  { day: 'Sat', posts: 7 },
  { day: 'Sun', posts: 6 }
];
