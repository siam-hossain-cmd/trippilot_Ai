'use server';

import { generateText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { getVerifiedVisaData, getAllVisaRules, deleteVisaRule, saveVisaRule } from '@/services/visa-data'; // Added imports
import { revalidatePath } from 'next/cache'; // Added import

export async function generateVisaExplanation(nationality: string, destination: string) {
    // 1. Get VERIFIED DATA (The "System" Layer)
    const visaData = await getVerifiedVisaData(nationality, destination);

    if (!visaData) {
        return {
            error: "Data unavailable for this specific country pair in our demo database. Try 'Bangladesh' -> 'France'."
        };
    }

    // 2. Inject Data into the SAFE PROMPT
    const prompt = `
You are an AI Travel Assistant.

IMPORTANT RULES:
- You do NOT decide visa rules.
- You do NOT change visa requirements.
- You do NOT generate official links.
- You do NOT guarantee visa approval.
- You ONLY explain the information provided to you.

You will receive VERIFIED DATA from the system database.
Your job is to explain it clearly to the user in simple language.

========================
INPUT DATA (FROM SYSTEM)
========================
Destination Country: ${visaData.destination_country}
Passport Nationality: ${visaData.passport_nationality}

Visa Required: ${visaData.visa_required}
Visa Type: ${visaData.visa_type}
Maximum Stay: ${visaData.max_stay_days} days

Visa Application Steps:
${visaData.visa_steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}

Required Documents:
${visaData.required_documents.map(doc => `- ${doc}`).join('\n')}

Official Links (already verified):
${visaData.official_links.join('\n')}

========================
YOUR TASK
========================
1. Start with a clear answer:
   - "Yes, a visa is required" OR
   - "No, a visa is not required"

2. Explain WHY the visa is required or not in simple words.

3. If visa is required:
   - Explain the visa type
   - Explain the step-by-step application process
   - Explain each required document and why it is needed
   - Explain what each official link is used for

4. Mention the maximum allowed stay.

5. Give general preparation tips.
   - No legal advice
   - No guarantees

6. Use friendly, clear, and easy English.
7. Use headings and bullet points.
8. Do NOT add new rules, documents, or links.

If any data is missing, clearly say:
"Some visa information is currently unavailable. Please check the official embassy website."

========================
OUTPUT FORMAT
========================
Visa Status:
Explanation:
Visa Type:
Allowed Stay:
Application Steps:
Required Documents:
Official Links:
Helpful Tips:
`;

    // 3. Call AI (The "Explanation" Layer)
    try {
        const { text } = await generateText({
            model: openai('gpt-4o'), // Or 'gpt-3.5-turbo' depending on budget
            prompt: prompt,
            temperature: 0.2, // Low temperature for deterministic behavior
        });

        return { success: true, markdown: text };
    } catch (error) {
        console.error("AI Generation Failed:", error);
        return { error: "Failed to generate explanation. Please try again." };
    }

}

// --- ADMIN ACTIONS ---

export async function fetchAllRulesAction() {
    return await getAllVisaRules();
}

export async function deleteVisaRuleAction(id: string) {
    const success = await deleteVisaRule(id);
    if (success) {
        revalidatePath('/admin'); // Refresh the dashboard
    }
    return success;
}

export async function createVisaRuleAction(formData: FormData) {
    const rawData = {
        destination_country: formData.get('destination_country') as string,
        passport_nationality: formData.get('passport_nationality') as string,
        visa_required: formData.get('visa_required') as 'YES' | 'NO',
        visa_type: formData.get('visa_type') as string,
        max_stay_days: parseInt(formData.get('max_stay_days') as string),
        // Split text areas by new line
        visa_steps: (formData.get('visa_steps') as string).split('\n').filter(s => s.trim() !== ''),
        required_documents: (formData.get('required_documents') as string).split('\n').filter(s => s.trim() !== ''),
        official_links: (formData.get('official_links') as string).split('\n').filter(s => s.trim() !== ''),
    };

    const result = await saveVisaRule(rawData);
    if (result.success) {
        revalidatePath('/admin');
    }
    return result;
}

// --- PLANNER ACTIONS ---

export async function generateItinerary(destination: string, days: number, interests: string[]) {
    const prompt = `
You are an expert Travel Planner AI.

TASK:
Create a detailed, day-by-day itinerary for a trip to ${destination} for ${days} days.
The user is interested in: ${interests.join(', ')}.

REQUIREMENTS:
1. Divide the trip into Days (Day 1, Day 2, etc.).
2. For each day, list Morning, Afternoon, and Evening activities.
3. Suggest specific real places, restaurants, or experiences.
4. Keep it logical (group nearby places).
5. Add a "Local Tip" for each day.

OUTPUT FORMAT (Markdown):
# Trip to ${destination}

## Day 1: [Theme of the Day]
- **Morning**: [Activity 1] - [Description]
- **Afternoon**: [Activity 2] - [Description]
- **Evening**: [Activity 3] - [Description]
> **💡 Local Tip**: [Tip]

... (Repeat for all days)
`;

    try {
        const { text } = await generateText({
            model: openai('gpt-4o'),
            prompt: prompt,
            temperature: 0.7, // Higher temp for creativity
        });

        return { success: true, markdown: text };
    } catch (error) {
        console.error("AI Planning Failed:", error);
        return { error: "Failed to generate itinerary. Please try again." };
    }
}


