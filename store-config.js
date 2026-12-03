// Storefront checkout, support & policy configuration — The Damaged Goods Collective
// Primary deliverable email uses Gmail until Google Workspace / Porkbun aliases are finalized.

window.DG_STORE_CONFIG = {
  brand: 'The Damaged Goods Collective',
  developer: 'Eddiebanxz (Eduardo J. Lopez)',
  domain: 'thedamagedgoodsco.com',
  siteUrl: 'https://thedamagedgoodsco.com',
  supportEmail: 'TheDamagedGoodsco@gmail.com',
  ownerEmail: 'TheDamagedGoodsco@gmail.com',
  brandEmails: {
    support: 'support@thedamagedgoodsco.com',
    orders: 'orders@thedamagedgoodsco.com',
    security: 'security@thedamagedgoodsco.com',
    owner: 'eddie.lopez7295@thedamagedgoodsco.com'
  },
  policies: {
    supportSla: '24-hour support & Ed25519 key fulfillment',
    refundWindow: '14-day refund guarantee for unactivated licenses or unresolved technical issues',
    privacy: 'Zero telemetry in all tools; payments processed securely by Gumroad'
  },
  gumroadProfileUrl: 'https://damagedgoods4.gumroad.com',
  githubSponsorsUrl: 'https://github.com/sponsors/thedamagedgoodsco-max',
  products: {
    agenticTeamConsole: {
      soloUrl: 'https://damagedgoods4.gumroad.com/l/agentic-team-console?variant=Solo',
      teamUrl: 'https://damagedgoods4.gumroad.com/l/agentic-team-console?variant=Team',
      enterpriseUrl: 'mailto:TheDamagedGoodsco@gmail.com?subject=Agentic%20Team%20Console%20Enterprise%20License%20(%24299)'
    },
    workflowvideo: {
      buyUrl: 'https://damagedgoods4.gumroad.com/l/workflowvideo-cli'
    },
    victorySimulator: {
      buyUrl: 'https://damagedgoods4.gumroad.com/l/project-victory',
      sandboxUrl: './victory_simulator.html',
      earlyAccessUrl: 'mailto:TheDamagedGoodsco@gmail.com?subject=Project%20Victory%20Early%20Access'
    }
  }
};
