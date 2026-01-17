// Mock AI functionality for faster builds
export interface MatchSkillsInput {
  developerSkills: string;
  projectRequirements: string;
}

export async function matchSkills(input: MatchSkillsInput): Promise<{
  fitScore: number;
  reasoning: string;
}> {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Return mock response
  return {
    fitScore: 0.85 + Math.random() * 0.15, // Random score between 85-100%
    reasoning: "Based on your skills and the project requirements, you're a great match! Your experience with the required technologies aligns well with what the client is looking for."
  };
}
