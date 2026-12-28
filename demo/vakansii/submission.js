// Backend integration point. Keep requestId stable across retries of one draft.
// The backend should deduplicate this key and keep Telegram credentials server-side.
const submissions = new Map();

export async function submitVacancy(values, requestId) {
  if (!submissions.has(requestId)) {
    submissions.set(requestId, {
      requestId,
      mode: 'demo',
      vacancy: {...values}
    });
  }
  return submissions.get(requestId);
}
