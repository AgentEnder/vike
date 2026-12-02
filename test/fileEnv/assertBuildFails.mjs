// This fixture must not build. Exit 0 only if vike rejects it with the expected error.
// Exit explicitly because a rethrown error still exits 0 once vike's build has run.

import { stripVTControlCharacters } from 'node:util'
import { build } from 'vike/api'

const expected =
  'Server-only file /pages/index/secret.server.js (https://vike.dev/file-env) imported on the client-side by /pages/index/+Page.jsx'

try {
  await build()
} catch (err) {
  if (stripVTControlCharacters(String(err?.message)).includes(expected)) {
    console.log('Build failed as expected.')
    process.exit(0)
  }
  console.error(err)
  console.error(`Build failed, but without the expected error: ${expected}`)
  process.exit(1)
}
console.error(`Build succeeded, but it should have failed with: ${expected}`)
process.exit(1)
