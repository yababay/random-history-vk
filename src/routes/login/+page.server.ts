import { randomBytes, createHash } from 'crypto'
import type { ChallengeAndVerifier } from '$lib/types'

export const csr = true

export const load = (): ChallengeAndVerifier => {
    const codeVerifier = randomBytes(50).toString('hex')
    const state = randomBytes(50).toString('hex')
    const sha256 = createHash('sha256')
    const codeChallenge = sha256.update(codeVerifier).digest('base64url')
    return { codeVerifier, codeChallenge, state }
}
