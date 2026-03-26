function createUser() {
  const rand = Math.random().toString(16).slice(2, 8)
  return {
    firstName: `Ana-${rand}`,
    lastName: `QA-${rand}`,
    zipCode: `${Math.floor(10000 + Math.random() * 89999)}`,
  }
}

module.exports = { createUser }

