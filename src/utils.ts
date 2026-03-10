// Utility Functions

function formatDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function sortBy(items, key, direction) {
  return [...items].sort((a, b) => {
    if (direction === "desc") {
      return a[key] > b[key] ? -1 : 1;
    }
    return a[key] > b[key] ? 1 : -1;
  });
}

function groupBy(items, key) {
  return items.reduce((groups, item) => {
    const value = item[key];
    if (!groups[value]) {
      groups[value] = [];
    }
    groups[value].push(item);
    return groups;
  }, {});
}

module.exports = { formatDate, generateId, validateEmail, sortBy, groupBy };
