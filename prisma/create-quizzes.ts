import { prisma } from '@/lib/prisma';

type QuizOptionSeed = {
  text: string;
  isCorrect: boolean;
  order: number;
};

type QuizQuestionSeed = {
  order: number;
  prompt: string;
  explanation: string;
  options: QuizOptionSeed[];
};

type ModuleQuizSeed = {
  moduleSlug: string;
  questions: QuizQuestionSeed[];
};

const quizSeeds: ModuleQuizSeed[] = [
  {
    moduleSlug: 'bitcoin',
    questions: [
      {
        order: 1,
        prompt: 'What best describes Bitcoin?',
        explanation:
          'Bitcoin is a decentralized digital currency that operates without a central authority.',
        options: [
          {
            text: 'A decentralized digital currency',
            isCorrect: true,
            order: 1,
          },
          { text: 'A mutual fund', isCorrect: false, order: 2 },
          { text: 'A company stock', isCorrect: false, order: 3 },
          { text: 'A central bank product', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 2,
        prompt: 'Why do some people compare Bitcoin to digital gold?',
        explanation:
          'Bitcoin is often compared to gold because it has a limited supply and is viewed by some as a store of value.',
        options: [
          {
            text: 'It has a fixed maximum supply',
            isCorrect: true,
            order: 1,
          },
          { text: 'It is backed by gold reserves', isCorrect: false, order: 2 },
          { text: 'It is issued by central banks', isCorrect: false, order: 3 },
          { text: 'It pays guaranteed interest', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 3,
        prompt: 'Which is a major risk of investing in Bitcoin?',
        explanation:
          'Bitcoin can be highly volatile, meaning its price can rise or fall sharply in short periods.',
        options: [
          { text: 'High price volatility', isCorrect: true, order: 1 },
          { text: 'Guaranteed negative returns', isCorrect: false, order: 2 },
          {
            text: 'Ownership is controlled by a bank',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'It cannot be divided into smaller units',
            isCorrect: false,
            order: 4,
          },
        ],
      },
      {
        order: 4,
        prompt: 'What is the smallest unit of Bitcoin called?',
        explanation:
          'Bitcoin can be divided into much smaller units, and the smallest unit is called a satoshi.',
        options: [
          { text: 'Satoshi', isCorrect: true, order: 1 },
          { text: 'Wei', isCorrect: false, order: 2 },
          { text: 'Bitnote', isCorrect: false, order: 3 },
          { text: 'Gwei', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 5,
        prompt: 'Why might someone find Bitcoin useful?',
        explanation:
          'Bitcoin allows people to transfer value digitally without relying on a central intermediary like a bank.',
        options: [
          {
            text: 'It allows peer-to-peer transfer of value',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'It guarantees profits on every investment',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'It is issued and controlled by governments',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'It can only be used during stock market hours',
            isCorrect: false,
            order: 4,
          },
        ],
      },
    ],
  },
  {
    moduleSlug: 'altcoins',
    questions: [
      {
        order: 1,
        prompt: 'What is an altcoin?',
        explanation: 'An altcoin is any cryptocurrency other than Bitcoin.',
        options: [
          {
            text: 'Any cryptocurrency other than Bitcoin',
            isCorrect: true,
            order: 1,
          },
          { text: 'A type of mutual fund', isCorrect: false, order: 2 },
          { text: 'A Bitcoin mining company', isCorrect: false, order: 3 },
          {
            text: 'A government-issued digital currency',
            isCorrect: false,
            order: 4,
          },
        ],
      },
      {
        order: 2,
        prompt: 'Why do altcoins exist?',
        explanation:
          'Altcoins often exist to experiment with different features, use cases, or improvements over Bitcoin’s original design.',
        options: [
          {
            text: 'To explore new blockchain features and use cases',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'To replace all stocks and bonds immediately',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'To guarantee fixed investment returns',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'To serve as government-backed savings accounts',
            isCorrect: false,
            order: 4,
          },
        ],
      },
      {
        order: 3,
        prompt: 'What is one reason some investors are interested in altcoins?',
        explanation:
          'Some investors are interested in altcoins because they may offer exposure to innovation and potentially high growth, though with higher risk.',
        options: [
          {
            text: 'They may offer higher growth potential',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'They are all less risky than Bitcoin',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'They are guaranteed to be widely adopted',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'They cannot lose value',
            isCorrect: false,
            order: 4,
          },
        ],
      },
      {
        order: 4,
        prompt: 'Why might someone avoid investing in altcoins?',
        explanation:
          'Many altcoins are highly speculative, may lack adoption, and can be much riskier than more established assets.',
        options: [
          {
            text: 'They can be highly speculative and risky',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'They are all illegal to own',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'They are always backed by physical assets',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'They only trade on weekends',
            isCorrect: false,
            order: 4,
          },
        ],
      },
      {
        order: 5,
        prompt: 'Which statement about altcoins is most accurate?',
        explanation:
          'Altcoins are a broad category and can differ greatly in purpose, design, and quality.',
        options: [
          {
            text: 'Altcoins vary widely in purpose and design',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'All altcoins are identical to Bitcoin',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'Altcoins are only used for gaming',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'Every altcoin has long-term value',
            isCorrect: false,
            order: 4,
          },
        ],
      },
    ],
  },
  {
    moduleSlug: 'blockchain',
    questions: [
      {
        order: 1,
        prompt: 'What is a blockchain?',
        explanation:
          'A blockchain is a distributed digital ledger that records transactions or data across many computers.',
        options: [
          {
            text: 'A distributed digital ledger',
            isCorrect: true,
            order: 1,
          },
          { text: 'A type of stock exchange', isCorrect: false, order: 2 },
          { text: 'A savings account', isCorrect: false, order: 3 },
          { text: 'A physical computer chip', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 2,
        prompt: 'Why is blockchain considered decentralized?',
        explanation:
          'A blockchain is maintained by many participants rather than controlled by a single central authority.',
        options: [
          {
            text: 'It is maintained by many participants',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'It is owned by one global bank',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'It cannot be viewed by anyone',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'It only exists on one server',
            isCorrect: false,
            order: 4,
          },
        ],
      },
      {
        order: 3,
        prompt: 'What is one major benefit of blockchain technology?',
        explanation:
          'Blockchain can provide transparent and tamper-resistant records without relying on a single intermediary.',
        options: [
          {
            text: 'It provides tamper-resistant records',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'It guarantees that all investments are profitable',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'It removes the need for internet access',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'It only works for video games',
            isCorrect: false,
            order: 4,
          },
        ],
      },
      {
        order: 4,
        prompt: 'What helps secure information on a blockchain?',
        explanation:
          'Blockchain systems use cryptography and linked blocks to help secure data and make tampering difficult.',
        options: [
          {
            text: 'Cryptography',
            isCorrect: true,
            order: 1,
          },
          { text: 'Paper records', isCorrect: false, order: 2 },
          { text: 'Manual signatures only', isCorrect: false, order: 3 },
          { text: 'Television signals', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 5,
        prompt: 'Which statement best describes blockchain’s usefulness?',
        explanation:
          'Blockchain is useful when multiple parties need a shared, trustworthy record without relying entirely on a central authority.',
        options: [
          {
            text: 'It allows shared records without a central authority',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'It replaces all forms of technology',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'It only exists for cryptocurrencies',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'It is the same thing as a bank account',
            isCorrect: false,
            order: 4,
          },
        ],
      },
    ],
  },
  {
    moduleSlug: 'mutual-funds',
    questions: [
      {
        order: 1,
        prompt: 'What is a mutual fund?',
        explanation:
          'A mutual fund pools money from many investors and invests it in a portfolio of assets.',
        options: [
          {
            text: 'An investment fund that pools money from many investors',
            isCorrect: true,
            order: 1,
          },
          { text: 'A cryptocurrency wallet', isCorrect: false, order: 2 },
          { text: 'A company savings account', isCorrect: false, order: 3 },
          { text: 'A personal loan', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 2,
        prompt: 'Who typically manages a mutual fund?',
        explanation:
          'Mutual funds are usually managed by professional portfolio managers.',
        options: [
          {
            text: 'Professional portfolio managers',
            isCorrect: true,
            order: 1,
          },
          { text: 'Only the investors themselves', isCorrect: false, order: 2 },
          { text: 'Government regulators', isCorrect: false, order: 3 },
          { text: 'Crypto miners', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 3,
        prompt: 'Why are mutual funds useful for many investors?',
        explanation:
          'Mutual funds make diversification easier by giving investors access to many assets through one investment.',
        options: [
          {
            text: 'They help provide diversification',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'They guarantee market-beating returns',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'They can only hold one stock at a time',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'They are traded only on blockchain networks',
            isCorrect: false,
            order: 4,
          },
        ],
      },
      {
        order: 4,
        prompt: 'How are mutual funds typically priced?',
        explanation:
          'Mutual funds are generally priced once per day based on their net asset value, or NAV.',
        options: [
          {
            text: 'Once per day using net asset value (NAV)',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'Continuously throughout the trading day like stocks',
            isCorrect: false,
            order: 2,
          },
          { text: 'Only once per month', isCorrect: false, order: 3 },
          { text: 'By central bank decision', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 5,
        prompt: 'What is one drawback of mutual funds?',
        explanation:
          'Mutual funds can charge management fees, which may reduce long-term returns.',
        options: [
          {
            text: 'They may charge management fees',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'They cannot hold diversified assets',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'They are illegal in retirement accounts',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'They always outperform the market',
            isCorrect: false,
            order: 4,
          },
        ],
      },
    ],
  },
  {
    moduleSlug: 'exchange-traded-funds',
    questions: [
      {
        order: 1,
        prompt: 'What is an ETF?',
        explanation:
          'An ETF is an investment fund that holds a basket of assets and trades on an exchange like a stock.',
        options: [
          {
            text: 'A fund that trades on an exchange like a stock',
            isCorrect: true,
            order: 1,
          },
          { text: 'A type of bank loan', isCorrect: false, order: 2 },
          { text: 'A private company share only', isCorrect: false, order: 3 },
          { text: 'A cryptocurrency mining rig', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 2,
        prompt: 'How are ETFs different from mutual funds?',
        explanation:
          'A key difference is that ETFs can be traded throughout the day on an exchange, while mutual funds are typically priced once daily.',
        options: [
          {
            text: 'ETFs trade throughout the day on exchanges',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'ETFs cannot hold diversified assets',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'ETFs are always actively managed',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'ETFs are only available to institutions',
            isCorrect: false,
            order: 4,
          },
        ],
      },
      {
        order: 3,
        prompt: 'Why do many investors like ETFs?',
        explanation:
          'ETFs are often popular because they can offer diversification, flexibility, and relatively low costs.',
        options: [
          {
            text: 'They can offer diversification and lower costs',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'They guarantee profits every year',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'They never fluctuate in price',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'They only invest in one asset',
            isCorrect: false,
            order: 4,
          },
        ],
      },
      {
        order: 4,
        prompt: 'What do many ETFs aim to do?',
        explanation:
          'Many ETFs aim to track the performance of a particular index, sector, or market segment.',
        options: [
          {
            text: 'Track an index or market segment',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'Replace all individual stocks permanently',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'Provide government-backed savings',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'Avoid holding any assets at all',
            isCorrect: false,
            order: 4,
          },
        ],
      },
      {
        order: 5,
        prompt: 'What is one potential downside of ETFs?',
        explanation:
          'Some ETFs can still carry market risk, and narrow or specialized ETFs can be more volatile.',
        options: [
          {
            text: 'Specialized ETFs can be more volatile',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'ETFs cannot be bought through brokerages',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'ETFs are never transparent',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'ETFs do not trade during market hours',
            isCorrect: false,
            order: 4,
          },
        ],
      },
    ],
  },
  {
    moduleSlug: 'apr-vs-apy',
    questions: [
      {
        order: 1,
        prompt: 'What does APR stand for?',
        explanation: 'APR stands for Annual Percentage Rate.',
        options: [
          { text: 'Annual Percentage Rate', isCorrect: true, order: 1 },
          { text: 'Annual Profit Return', isCorrect: false, order: 2 },
          { text: 'Average Percentage Ratio', isCorrect: false, order: 3 },
          { text: 'Applied Percentage Revenue', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 2,
        prompt: 'What does APY account for that APR does not?',
        explanation:
          'APY accounts for compounding, while APR usually refers to the simple annual rate without compounding.',
        options: [
          { text: 'Compounding', isCorrect: true, order: 1 },
          { text: 'Inflation only', isCorrect: false, order: 2 },
          { text: 'Stock market growth', isCorrect: false, order: 3 },
          { text: 'Government taxes', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 3,
        prompt:
          'Which metric is usually more useful when evaluating a savings account?',
        explanation:
          'APY is usually more useful for savings because it reflects the effective annual return including compounding.',
        options: [
          { text: 'APY', isCorrect: true, order: 1 },
          { text: 'APR', isCorrect: false, order: 2 },
          { text: 'Neither of them', isCorrect: false, order: 3 },
          { text: 'Stock yield', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 4,
        prompt: 'Which metric is commonly used when comparing loans?',
        explanation:
          'APR is commonly used when comparing loans because it expresses the yearly borrowing cost.',
        options: [
          { text: 'APR', isCorrect: true, order: 1 },
          { text: 'APY', isCorrect: false, order: 2 },
          { text: 'NAV', isCorrect: false, order: 3 },
          { text: 'ETF', isCorrect: false, order: 4 },
        ],
      },
      {
        order: 5,
        prompt: 'Why can APY be higher than APR?',
        explanation:
          'APY can be higher than APR because it includes the effects of compounding interest over time.',
        options: [
          {
            text: 'Because it includes compounding',
            isCorrect: true,
            order: 1,
          },
          {
            text: 'Because it removes all fees automatically',
            isCorrect: false,
            order: 2,
          },
          {
            text: 'Because it only applies to crypto',
            isCorrect: false,
            order: 3,
          },
          {
            text: 'Because it is always set by the government',
            isCorrect: false,
            order: 4,
          },
        ],
      },
    ],
  },
];

const createQuizzes = async () => {
  for (const quizSeed of quizSeeds) {
    const module = await prisma.module.findUnique({
      where: { slug: quizSeed.moduleSlug },
    });

    if (!module) {
      console.warn(
        `Warning! Tried to create quiz for module '${quizSeed.moduleSlug}' but was unable to.`,
      );
      continue;
    }

    for (const question of quizSeed.questions) {
      await prisma.quizQuestion.upsert({
        where: {
          moduleId_order: {
            moduleId: module.id,
            order: question.order,
          },
        },
        update: {
          prompt: question.prompt,
          explanation: question.explanation,
          options: {
            deleteMany: {},
            create: question.options,
          },
        },
        create: {
          moduleId: module.id,
          order: question.order,
          prompt: question.prompt,
          explanation: question.explanation,
          options: {
            create: question.options,
          },
        },
      });
    }
  }
};

export default createQuizzes;
