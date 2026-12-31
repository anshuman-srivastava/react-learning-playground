export function filterTopics(topics, query) {
  const normalizedQuery = query.trim().toLowerCase();
  return topics.filter(topic => topic.toLowerCase().includes(normalizedQuery));
}
