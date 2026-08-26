import { EvaluationRecord } from '../types';

const STORAGE_KEY = 'dhoran5_math_baseline_records_v1';

export function loadRecords(): EvaluationRecord[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as EvaluationRecord[];
  } catch (err) {
    console.error('Failed to load records from localStorage', err);
    return [];
  }
}

export function saveRecords(records: EvaluationRecord[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return true;
  } catch (err) {
    console.error('Failed to save records to localStorage', err);
    return false;
  }
}

export function saveSingleRecord(record: EvaluationRecord): EvaluationRecord[] {
  const existing = loadRecords();
  // Check if updating existing or adding new
  const index = existing.findIndex(r => r.id === record.id);
  let updated: EvaluationRecord[];
  if (index >= 0) {
    updated = [...existing];
    updated[index] = record;
  } else {
    updated = [record, ...existing];
  }
  saveRecords(updated);
  return updated;
}

export function deleteRecord(id: string): EvaluationRecord[] {
  const existing = loadRecords();
  const filtered = existing.filter(r => r.id !== id);
  saveRecords(filtered);
  return filtered;
}

export function exportBackupJSON(): void {
  const records = loadRecords();
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(records, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `dhoran5_math_baseline_backup_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}
