const fs = require('fs')
const path = require('path')

const dataDir = path.join(process.cwd(), 'src', 'data')
const usersFile = path.join(dataDir, 'users.json')

try {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  if (!fs.existsSync(usersFile)) {
    const initialData = {
      users: {},
      lastUpdated: new Date().toISOString(),
    }

    fs.writeFileSync(usersFile, JSON.stringify(initialData, null, 2), 'utf-8')
    console.log('[init-data] created:', usersFile)
  } else {
    console.log('[init-data] exists:', usersFile)
  }
} catch (e) {
  console.error('[init-data] error:', e)
  process.exit(1)
}
