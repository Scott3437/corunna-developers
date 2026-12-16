/** Rallyreign, our mobile strategy game, and the public pages the app stores link to. */
export const game = {
  name: 'Rallyreign',
  bundleId: 'com.corunnadevelopers.rallyreign',
  publisher: 'Corunna Developers Pty Ltd',
  abn: '13 703 453 623',
  address: '214/242 Glen Huntly Road, Elsternwick VIC 3185, Australia',
  /** Fixed, so the prerendered pages don't change from one build to the next */
  copyrightYear: 2026,
  updated: '16 December 2026',
}

export type PageId = 'home' | 'privacy' | 'terms' | 'support' | 'delete-account'

/** Each page has a stable URL that App Store Connect and Google Play Console point to. Don't rename them. */
export const pages: { id: PageId; path: string; label: string; title: string; description: string }[] = [
  {
    id: 'home',
    path: '/rallyreign',
    label: 'Overview',
    title: 'Rallyreign',
    description: 'Rallyreign is a mobile strategy game for iOS and Android by Corunna Developers.',
  },
  {
    id: 'support',
    path: '/rallyreign/support',
    label: 'Support',
    title: 'Rallyreign support',
    description: 'Get help with Rallyreign: contact support, restore purchases, recover your account and more.',
  },
  {
    id: 'privacy',
    path: '/rallyreign/privacy',
    label: 'Privacy',
    title: 'Rallyreign privacy policy',
    description: 'How Rallyreign collects, uses and protects your personal information.',
  },
  {
    id: 'terms',
    path: '/rallyreign/terms',
    label: 'Terms',
    title: 'Rallyreign terms of service',
    description: 'The terms for playing Rallyreign, including in-app purchases and refunds.',
  },
  {
    id: 'delete-account',
    path: '/rallyreign/delete-account',
    label: 'Delete account',
    title: 'Delete your Rallyreign account',
    description: 'How to delete your Rallyreign account and data: in the game under More, or by email without the game.',
  },
]
