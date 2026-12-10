const database = require('../database');

/**
 * Recursively trims every string found in a value (objects and arrays included).
 */
function trimStrings(value) {
  if (typeof value === 'string') {
    return value.trim();
  }
  if (Array.isArray(value)) {
    return value.map(trimStrings);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, trimStrings(item)]),
    );
  }
  return value;
}

function cleanUser(user) {
  const trimmedUser = trimStrings(user);

  return {
    ...trimmedUser,
    email: trimmedUser.email.replace(/\s/g, ''),
    gender: trimmedUser.gender.toLowerCase(),
  };
}

// The database is static, so users are cleaned once when the module loads.
const users = database.users.map(cleanUser);

function findAll() {
  return users;
}

function findById(id) {
  return users.find((user) => user.id === id);
}

module.exports = { findAll, findById };
