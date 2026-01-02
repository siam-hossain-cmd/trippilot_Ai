import fs from 'fs/promises';
import path from 'path';

export interface VisaData {
  id: string; // Added ID for CRUD
  destination_country: string;
  passport_nationality: string;
  visa_required: 'YES' | 'NO';
  visa_type: string;
  max_stay_days: number;
  visa_steps: string[];
  required_documents: string[];
  official_links: string[];
}

const DB_PATH = path.join(process.cwd(), 'src', 'data', 'visa-db.json');

// --- READ --
export async function getAllVisaRules(): Promise<VisaData[]> {
  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Database Error:", error);
    return [];
  }
}

export async function getVerifiedVisaData(nationality: string, destination: string): Promise<VisaData | null> {
  const rules = await getAllVisaRules();
  const rule = rules.find(
    (d) =>
      d.passport_nationality.toLowerCase() === nationality.toLowerCase() &&
      d.destination_country.toLowerCase() === destination.toLowerCase()
  );
  return rule || null;
}

// --- DUPLICATE CHECK ---
export async function checkRuleExists(nationality: string, destination: string): Promise<boolean> {
  const rules = await getAllVisaRules();
  return rules.some(
    (r) =>
      r.passport_nationality.toLowerCase() === nationality.toLowerCase() &&
      r.destination_country.toLowerCase() === destination.toLowerCase()
  );
}

// --- WRITE (ADD/UPDATE) ---
export async function saveVisaRule(newRule: Omit<VisaData, 'id'>): Promise<{ success: boolean; error?: string }> {
  try {
    const rules = await getAllVisaRules();

    // Check if exists (simple check, in production we might edit existing)
    const exists = rules.find(r =>
      r.passport_nationality.toLowerCase() === newRule.passport_nationality.toLowerCase() &&
      r.destination_country.toLowerCase() === newRule.destination_country.toLowerCase()
    );

    if (exists) {
      return { success: false, error: "A rule for this Nationality -> Destination pair already exists." };
    }

    const ruleWithId = { ...newRule, id: crypto.randomUUID() };
    rules.push(ruleWithId);

    await fs.writeFile(DB_PATH, JSON.stringify(rules, null, 2));
    return { success: true };
  } catch (error) {
    console.error("Save Error:", error);
    return { success: false, error: "Failed to save to database." };
  }
}

// --- DELETE ---
export async function deleteVisaRule(id: string): Promise<boolean> {
  try {
    let rules = await getAllVisaRules();
    rules = rules.filter(r => r.id !== id);
    await fs.writeFile(DB_PATH, JSON.stringify(rules, null, 2));
    return true;
  } catch (error) {
    return false;
  }
}
