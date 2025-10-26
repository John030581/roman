// Portfolio configuration utility
export type PortfolioType = 'blockchain' | 'general';

export interface Slide {
  image: string;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  category: string;
  slides?: Slide[];
}

export interface PortfolioConfig {
  type: PortfolioType;
  title: string;
  description: string;
  role: string;
  focus: string;
  projectsHeader: string;
  skills: string;
  projects: Project[];
}

export const getPortfolioConfig = (): PortfolioConfig => {
  let type: PortfolioType = 'blockchain';
  const envType = process.env.NEXT_PUBLIC_PORTFOLIO_TYPE;
  if (envType === 'general') {
    type = 'general';
  }
  
  if (type === 'blockchain') {
    return {
      type: 'blockchain',
      title: 'Roman Pavlyk - Blockchain Developer',
      description: 'Portfolio website showcasing blockchain development projects and expertise',
      role: 'Blockchain Developer',
      focus: 'Smart contracts, DeFi protocols, and blockchain solutions',
      projectsHeader: 'Blockchain & DeFi Projects',
      skills: 'Blockchain & Smart Contract Development',
      projects: [
        {
          title: 'Wolf Index',
          description: 'Smart contract development for decentralized index protocol with automated portfolio management and cross-chain asset tracking.',
          tags: ['DeFi', 'Index', 'Smart Contracts'],
          image: '/project/wolf-index/1.png',
          category: 'defi',
          slides: [
            { image: '/project/wolf-index/1.png', description: 'Solidity smart contracts powering the Wolf Index platform for managing custom cryptocurrency token portfolios with automated rebalancing.' },
            { image: '/project/wolf-index/2.png', description: 'Backend architecture for real-time portfolio optimization algorithms and risk management across multi-chain token ecosystems.' },
            { image: '/project/wolf-index/3.png', description: 'Advanced smart contract implementation for stop/loss mechanisms and automated liquidation protection systems.' }
          ]
        },
        /*{
          title: 'Wolf Bridge',
          description: 'Cross-chain bridge infrastructure enabling seamless asset transfers between Ethereum and Solana with minimal fees and maximum security.',
          tags: ['Cross-chain', 'Bridge', 'Smart Contracts'],
          image: '/project/wolf-bridge/1.png',
          category: 'smart-contracts',
          slides: [
            { image: '/project/wolf-bridge/1.png', description: 'Bridge smart contract architecture implementing multi-signature validation and cross-chain message passing protocols.' }
          ]
        },*/
        {
          title: 'Upstaking',
          description: 'Advanced staking platform backend with auto-compounding rewards and liquid staking derivatives integration.',
          tags: ['Staking', 'Yield Farming', 'DeFi'],
          image: '/project/upstaking/1.png',
          category: 'defi',
          slides: [
            { image: '/project/upstaking/1.png', description: 'Smart contract infrastructure for secure SOL, SUI, and USDC staking with optimized yield strategies and auto-compounding mechanisms.' },
            { image: '/project/upstaking/2.png', description: 'Scalable backend systems for portfolio tracking and yield optimization across multiple blockchain networks.' },
            { image: '/project/upstaking/3.png', description: 'Integration of advanced smart contract optimization techniques and gas-efficient reward distribution protocols.' }
          ]
        },
        {
          title: 'ApeDragon',
          description: 'Solana smart contract development for meme token ecosystem with community governance and staking mechanisms.',
          tags: ['Solana', 'Smart Contracts', 'Tokenomics'],
          image: '/project/apedragon/1.png',
          category: 'smart-contracts',
          slides: [
            { image: '/project/apedragon/1.png', description: 'SPL token smart contract development for ApeDragon meme token with integrated governance and staking features.' },
            { image: '/project/apedragon/2.png', description: 'Backend architecture for dynamic tokenomics and roadmap implementation with automated reward distribution.' },
            { image: '/project/apedragon/3.png', description: 'Smart contract security auditing and gas optimization for Solana-based meme token ecosystems.' }
          ]
        },
        {
          title: 'Mizuki',
          description: 'Comprehensive Web3 backend API services for real-time blockchain data processing and transaction management.',
          tags: ['Backend', 'API', 'Web3'],
          image: '/project/mizuki/1.png',
          category: 'backend',
          slides: [
            { image: '/project/mizuki/1.png', description: 'API development with real-time blockchain data synchronization.' },
            { image: '/project/mizuki/2.png', description: 'Microservices architecture for handling high-frequency trading data and wallet integration with enterprise-grade security.' },
            { image: '/project/mizuki/3.png', description: 'Backend optimization for low-latency transaction processing and automated trading strategy execution.' }
          ]
        },
        {
          title: 'Dank',
          description: 'Ethereum smart contract development for meme token with 0% tax structure and community governance features.',
          tags: ['Ethereum', 'Smart Contracts', 'Tokenomics'],
          image: '/project/dank/1.png',
          category: 'smart-contracts',
          slides: [
            { image: '/project/dank/1.png', description: 'ERC-20 smart contract implementation with custom tokenomics and automated liquidity management systems.' },
            { image: '/project/dank/2.png', description: 'Smart contract architecture for 0% tax mechanisms and burnt liquidity pools with transparent governance protocols.' },
            { image: '/project/dank/3.png', description: 'Community-driven smart contract features with decentralized governance and automated reward distribution.' }
          ]
        },
        {
          title: 'Richbot World',
          description: 'Web3 gaming platform backend with TON integration and automated smart contract interactions for gaming mechanics.',
          tags: ['Web3 Gaming', 'TON', 'Backend'],
          image: '/project/richbot-world/1.png',
          category: 'backend',
          slides: [
            { image: '/project/richbot-world/1.png', description: 'Backend infrastructure for Web3 gaming platform with Telegram bot integration and smart contract gaming mechanics.' },
            { image: '/project/richbot-world/2.png', description: 'Smart contract development for TON lotteries and decentralized casino games with provably fair algorithms.' },
            { image: '/project/richbot-world/3.png', description: 'NFT smart contract integration for Richbot Revolution SUPER NFTs with exclusive gaming benefits and access control.' }
          ]
        }
      ]
    };
  } else {
    return {
      type: 'general',
      title: 'Roman Pavlyk - Full Stack Developer',
      description: 'Portfolio website showcasing web development, frontend, and full-stack projects',
      role: 'Full Stack Developer',
      focus: 'Web applications, frontend development, and scalable backend systems',
      projectsHeader: 'Web & Full-Stack Projects',
      skills: 'Full Stack Development',
      projects: [
        {
          title: 'Mizuki',
          description: 'Crypto-themed project with a striking ninja character design, featuring Shiba Inu and cat companions against cherry blossom backdrops.',
          tags: ['Frontend', 'UI'],
          image: '/project/mizuki/1.png',
          category: 'frontend',
          slides: [
            { image: '/project/mizuki/1.png', description: 'Mizuki, a crypto-themed project featuring a striking logo with a ninja character, Shiba Inu, and cat, set against a vibrant cherry blossom backdrop.' },
            { image: '/project/mizuki/2.png', description: 'Dynamic page layout with bold typography and an action-oriented ninja illustration, emphasizing the project\'s mission and call-to-action.' },
            { image: '/project/mizuki/3.png', description: 'Warm sunset-themed interface with a cozy design, showcasing a ninja holding Bitcoin alongside her pets, enhancing the project\'s inviting aesthetic.' }
          ]
        },
        {
          title: 'Dank',
          description: 'Humorous meme token on Ethereum with vibrant character design, featuring 0% tax and burnt liquidity structure for transparency.',
          tags: ['Frontend', 'UI'],
          image: '/project/dank/1.png',
          category: 'frontend',
          slides: [
            { image: '/project/dank/1.png', description: 'Dank, a humorous meme token on Ethereum, featuring a vibrant character with a bong and cloud backdrop, symbolizing its playful ethos.' },
            { image: '/project/dank/2.png', description: 'Engaging page with a whimsical cloud motif and a mischievous character illustration, emphasizing community-driven excitement.' },
            { image: '/project/dank/3.png', description: 'Colorful layout with a bold orange character design, highlighting important token features with transparency and appeal.' }
          ]
        },
        {
          title: 'Richbot World',
          description: 'Web3 gaming platform on Telegram with cosmic theme and token sale integration, featuring TON Lotteries and Decentralized Casino Games.',
          tags: ['Frontend', 'Automation'],
          image: '/project/richbot-world/1.png',
          category: 'frontend',
          slides: [
            { image: '/project/richbot-world/1.png', description: 'Richbot World, a pioneering Web3 gaming platform on Telegram, featuring a sleek interface with a cosmic theme and token sale integration.' },
            { image: '/project/richbot-world/2.png', description: 'Vibrant layout showcasing all the important features of the project, enhanced by intuitive icons and a dark blue aesthetic.' },
            { image: '/project/richbot-world/3.png', description: 'Eye-catching sections with a bold design, highlighting exclusive benefits and a dynamic game access structure.' }
          ]
        },
        /*{
          title: 'Wolf Bridge',
          description: 'Minimalist design featuring a sleek steel structure with a single-lane layout, highlighted by a rustic red paint finish for a timeless portfolio appeal.',
          tags: ['Design', 'Infrastructure'],
          image: '/project/wolf-bridge/1.png',
          category: 'design',
          slides: [
            { image: '/project/wolf-bridge/1.png', description: 'Wolf Bridge, a minimalist design featuring a sleek steel structure with a single-lane layout, highlighted by a rustic red paint finish for a timeless portfolio appeal.' }
          ]
        },*/
        {
          title: 'Upstaking',
          description: 'Platform for securely staking SOL, SUI, and USDC for competitive yields on the Solana network with a focus on user experience.',
          tags: ['Frontend', 'DeFi'],
          image: '/project/upstaking/1.png',
          category: 'frontend',
          slides: [
            { image: '/project/upstaking/1.png', description: 'Upstaking project for securely staking SOL, SUI, and USDC for competitive yields on the Solana network.' },
            { image: '/project/upstaking/2.png', description: 'User-friendly interface enabling seamless portfolio tracking and asset management with a focus on scalability and performance.' },
            { image: '/project/upstaking/3.png', description: 'Integration of smart contracts and optimization techniques honed through advanced blockchain development expertise.' }
          ]
        },
        {
          title: 'Wolf Index',
          description: 'Platform for managing portfolios with premade or custom packs of cryptocurrency tokens, designed for investment diversification.',
          tags: ['Frontend', 'DeFi'],
          image: '/project/wolf-index/1.png',
          category: 'frontend',
          slides: [
            { image: '/project/wolf-index/1.png', description: 'Wolf Index platform for managing portfolios with premade or custom packs of cryptocurrency tokens.' },
            { image: '/project/wolf-index/2.png', description: 'Intuitive tools for optimizing investment diversification and risk management across selected token packs.' },
            { image: '/project/wolf-index/3.png', description: 'Advanced stop/loss setup features ensuring precise control over portfolio performance and protection.' }
          ]
        },
        {
          title: 'ApeDragon',
          description: 'Meme token on the Solana blockchain, designed to unite and empower the crypto community with growth potential.',
          tags: ['Frontend', 'UI'],
          image: '/project/apedragon/1.png',
          category: 'frontend',
          slides: [
            { image: '/project/apedragon/1.png', description: 'ApeDragon, a meme token on the Solana blockchain, designed to unite and empower the crypto community with growth potential.' },
            { image: '/project/apedragon/2.png', description: 'Engaging layout with vibrant panels and a eye-catching artwork, enhancing visual appeal and user interaction.' },
            { image: '/project/apedragon/3.png', description: 'Sleek interface design featuring strategic phase highlights, complemented by bold typography and an iconic logo.' }
          ]
        }
      ]
    };
  }
};

export const isBlockchainPortfolio = (): boolean => {
  return getPortfolioConfig().type === 'blockchain';
};

export const isGeneralPortfolio = (): boolean => {
  return getPortfolioConfig().type === 'general';
};