import type { CourseItem } from '../utils/academy';

export const COURSES_AI_DATA: CourseItem[] = [
  {
    id: 'intro-to-ai',
    discipline: 'ai-data',
    disciplineLabel: 'AI & Data',
    level: 'Foundations',
    title: 'Introduction to Artificial Intelligence',
    subtitle: 'Understand how intelligent software moves from explicit rules and search trees to supervised learning and modern neural networks.',
    overview: 'This course builds a rigorous, hype-free mental model of artificial intelligence for IT learners. Starting from classical search algorithms and expert rule engines, you will progress through supervised, unsupervised, and reinforcement learning before examining how layered neural networks, backpropagation, and Transformer self-attention power modern generative tools.',
    prerequisites: 'Basic familiarity with computers and elementary algebra; no prior coding or calculus required.',
    toolsCovered: ['Rule Engines', 'Supervised Learning', 'Neural Networks', 'Self-Attention', 'Evaluation Metrics'],
    instructor: 'Dr. Priya Nair',
    instructorRole: 'Applied AI Faculty',
    coverUrl: '/src/assets/images/course_ai_intro_1798304818342.jpg',
    lessons: [
      {
        id: 'ai-intro-1',
        courseId: 'intro-to-ai',
        moduleTitle: 'Section 1 · Foundations',
        title: 'Rules, Search & Machine Learning',
        durationMin: 18,
        summary: 'Compare hand-coded expert rules against systems that learn statistical patterns directly from labeled examples, and understand how train/validation/test splits prevent false confidence.',
        learningObjectives: [
          'Distinguish deterministic rule-based programming from statistical machine learning.',
          'Contrast supervised, unsupervised, and reinforcement learning across real IT use cases.',
          'Explain why separating training, validation, and test datasets prevents overfitting.',
        ],
        paragraphs: [
          'Conventional software solves problems with explicit recipes authored by human engineers: given input X, evaluate condition Y, and return output Z. That paradigm excels for accounting, payroll, routing packets, and database transactions where exact rules are unambiguous and never drift.',
          'Artificial Intelligence extends software to problems where enumerating every rule by hand breaks down—recognizing spoken accents inside a noisy room, flagging subtle credit-card fraud across millions of transactions, or translating idiomatic prose between languages. Instead of hand-writing thousands of brittle `if/else` statements, modern machine learning feeds representative examples into an optimization loop that discovers statistical boundaries automatically.',
        ],
        sections: [
          {
            heading: 'How a Machine Learning Model Actually Learns',
            body: [
              'Every supervised learning pipeline starts with pairs of inputs (called **features**) and desired outputs (called **labels**). A spam classifier might turn each email into numeric features such as word frequencies, sender domain reputation, and link counts, paired with a binary label: `spam` or `not_spam`.',
              'During training, the model makes an initial guess using random internal weights, compares that guess against the true label via a **loss function**, and nudges each weight slightly in the direction that reduces error. Repeating this adjustment over thousands or millions of examples gradually sharpens the decision boundary.',
            ],
            noteTitle: 'Generalization vs. Memorization',
            noteText: 'A high score on training examples alone proves very little. Like a student who memorizes exact answer keys instead of concepts, an overfitted model collapses when new, slightly different inputs arrive in production.',
            code: {
              label: 'Conceptual training loop (pseudocode)',
              snippet: `for epoch in range(num_epochs):
  predictions = model.forward(train_features)
  loss = compute_error(predictions, train_labels)
  gradients = compute_slopes(loss, model.weights)
  model.weights = model.weights - learning_rate * gradients`,
            },
          },
          {
            heading: 'The Three-Split Discipline: Train, Validation & Test',
            body: [
              'Practitioners divide collected data into three distinct sets before fitting models. The **training set** (often 70–80%) updates internal model parameters. The **validation set** (10–15%) helps engineers tune design choices like tree depth, learning rate, or feature engineering without peeking at the final exam.',
              'The **test set** (10–15%) stays locked away until development concludes. Measuring accuracy, precision, and recall once on untouched test data produces an honest estimate of how the model will behave for real users.',
            ],
          },
        ],
        comparisonTable: {
          caption: 'Comparison of primary machine learning paradigms',
          headers: ['Paradigm', 'Training Data Required', 'Core Goal', 'Typical IT Application'],
          rows: [
            ['Supervised Learning', 'Labeled input → output pairs', 'Predict classes or numeric values', 'Spam detection, house price estimation, ticket routing'],
            ['Unsupervised Learning', 'Unlabeled inputs only', 'Discover clusters or hidden patterns', 'Customer segmentation, anomaly detection in logs'],
            ['Reinforcement Learning', 'Environment states & rewards', 'Learn sequential actions maximizing reward', 'Game-playing agents, robotics control, traffic optimization'],
            ['Rule-Based Systems', 'Human-authored logic rules', 'Execute exact deterministic policies', 'Firewall ACLs, tax brackets, input schema validation'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Email Phishing & Spam Filtering',
            description: 'Modern mail gateways combine deterministic rules (SPF/DKIM authentication checks) with supervised classifiers trained on millions of user-reported messages to block newly worded scams.',
          },
          {
            title: 'Server Log Anomaly Detection',
            description: 'Operations teams use unsupervised clustering over latency and CPU metrics to surface unusual traffic spikes even when nobody has written a rule for that exact failure mode yet.',
          },
        ],
        glossary: [
          { term: 'Feature', definition: 'An individual measurable input variable fed into a model (for example, email length or transaction amount).' },
          { term: 'Label', definition: 'The known target output or category that a supervised model tries to predict.' },
          { term: 'Loss Function', definition: 'A mathematical score quantifying how far a model’s predictions deviate from the ground truth.' },
          { term: 'Overfitting', definition: 'When a model memorizes noise and idiosyncrasies in training data and performs poorly on unseen data.' },
          { term: 'Generalization', definition: 'A model’s ability to maintain strong predictive accuracy on brand-new inputs outside its training set.' },
        ],
        keyTakeaways: [
          'Use deterministic code whenever exact rules exist; reach for ML when patterns are fuzzy, noisy, or high-dimensional.',
          'Supervised learning learns from labeled pairs; unsupervised learning clusters unlabeled data; reinforcement learning optimizes sequential rewards.',
          'Always evaluate final model quality on an untouched test split to detect overfitting honestly.',
        ],
        formula: 'Prediction: ŷ = f(x; θ)   |   Training objective: θ* = argmin Σ L(f(xᵢ; θ), yᵢ)',
        quiz: [
          {
            id: 'ai1-q1',
            prompt: 'Which machine learning paradigm trains a model using input-output pairs with known correct answers?',
            options: ['Unsupervised learning', 'Supervised learning', 'Heuristic indexing', 'Static scripting'],
            correctIndex: 1,
            explanation: 'Supervised learning uses labeled examples so the model can measure prediction error against known outcomes and adjust weights iteratively.',
          },
          {
            id: 'ai1-q2',
            prompt: 'Why is a separate test dataset held back during model training and hyperparameter tuning?',
            options: [
              'To reduce hard disk storage requirements',
              'To measure honestly how well the model generalizes to unseen data',
              'To double the learning rate automatically',
              'To replace the need for a loss function',
            ],
            correctIndex: 1,
            explanation: 'Evaluating once on untouched test data catches overfitting—when a model memorizes training examples rather than learning transferable patterns.',
          },
          {
            id: 'ai1-q3',
            prompt: 'A cloud team wants to spot unusual patterns in unlabeled server log streams without prior failure labels. Which approach fits best?',
            options: ['Unsupervised anomaly detection', 'Hardcoded HTML templates', 'Exact tax-table lookup', 'Two’s complement encoding'],
            correctIndex: 0,
            explanation: 'Unsupervised learning finds structure and outliers directly from unlabeled observations without pre-tagged targets.',
          },
        ],
      },
      {
        id: 'ai-intro-2',
        courseId: 'intro-to-ai',
        moduleTitle: 'Section 2 · Modern Systems',
        title: 'Neural Networks & Generative AI',
        durationMin: 20,
        summary: 'Explore how stacked artificial neurons, backpropagation, embeddings, and Transformer self-attention enable image recognition and large language models.',
        learningObjectives: [
          'Explain how weighted sums, bias terms, and nonlinear activations combine inside a neuron.',
          'Describe the intuition behind backpropagation and gradient descent across deep layers.',
          'Understand why Transformer self-attention unlocked modern generative AI—and why hallucinations occur.',
        ],
        paragraphs: [
          'Deep learning scales the idea of tunable weights by arranging simple mathematical units—**artificial neurons**—into dozens or hundreds of stacked layers. Early layers tend to detect simple building blocks (edges in a photograph, common syllables in speech), while deeper layers compose those blocks into faces, objects, syntax, or meaning.',
          'Every neuron computes a weighted sum of incoming numbers, adds a bias offset, and passes the result through a **nonlinear activation function** such as ReLU or GELU. Without that nonlinearity, stacking a hundred linear layers would mathematically collapse into a single flat line unable to learn curves or complex categories.',
        ],
        sections: [
          {
            heading: 'Backpropagation: Assigning Credit Across Layers',
            body: [
              'When a network with millions of parameters makes a wrong prediction, it needs to know which weights caused the error. **Backpropagation** applies the calculus chain rule in reverse—starting at the output loss and passing tiny error signals backward from layer to layer.',
              'Each weight receives a **gradient** indicating whether nudging it upward or downward will decrease the error. An optimizer (such as Adam or SGD) takes a controlled step scaled by the **learning rate**, iterating over mini-batches of examples until validation performance plateaus.',
            ],
          },
          {
            heading: 'Tokens, Embeddings & Self-Attention',
            body: [
              'Language models cannot read letters directly; they slice text into **tokens** (words or common word fragments) and map each token to a high-dimensional numeric vector called an **embedding**. Words appearing in similar contexts end up close together in that geometric space.',
              'Inside a **Transformer**, **self-attention** lets every token look across the entire context window and weigh which earlier tokens matter most right now. In `"The server crashed because it ran out of memory"`, attention links `it` strongly to `server` rather than `memory`.',
            ],
            noteTitle: 'Why Generative Models Hallucinate',
            noteText: 'Autoregressive language models optimize the probability distribution of the next plausible token—not factual database lookup. When asked about obscure dates or unseen private facts, fluent prose can still contain fabricated details unless grounded with verified tools or retrieval.',
          },
        ],
        comparisonTable: {
          caption: 'Key architectural concepts in modern deep learning',
          headers: ['Concept', 'What It Does', 'Why It Matters'],
          rows: [
            ['Activation (ReLU / GELU)', 'Introduces nonlinearity after each weighted sum', 'Allows networks to learn curved, hierarchical patterns'],
            ['Backpropagation', 'Computes error gradients backward through layers', 'Makes training million- to billion-parameter networks tractable'],
            ['Token Embedding', 'Maps words/subwords into numeric vectors', 'Captures semantic similarity mathematically'],
            ['Self-Attention', 'Scores pairwise relevance across all tokens', 'Resolves long-range context inside paragraphs and code'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Medical Imaging Assistance',
            description: 'Convolutional and vision-transformer models highlight suspicious lesions in retinal scans and X-rays, prioritizing urgent cases for radiologists to review first.',
          },
          {
            title: 'Retrieval-Augmented Documentation Search',
            description: 'Support portals convert help articles into embeddings so users searching by meaning—not exact keywords—immediately surface relevant troubleshooting guides.',
          },
        ],
        glossary: [
          { term: 'Activation Function', definition: 'A nonlinear formula applied to a neuron’s weighted sum (for example, ReLU outputs max(0, x)).' },
          { term: 'Backpropagation', definition: 'Efficient algorithm computing how each weight influences the overall loss by walking backward through the network.' },
          { term: 'Token', definition: 'A discrete text unit—often a word, punctuation mark, or subword chunk—processed by a language model.' },
          { term: 'Embedding', definition: 'A dense vector of numbers encoding the contextual meaning of a word, image patch, or document.' },
          { term: 'Hallucination', definition: 'A confident, grammatically fluent model output that is factually incorrect or unsupported by source data.' },
        ],
        keyTakeaways: [
          'Nonlinearity (ReLU, GELU) is what allows stacked neural layers to approximate complex functions.',
          'Backpropagation lets optimizers update millions of parameters systematically using mini-batches.',
          'Self-attention powers Transformers by dynamically weighting relationships across the entire input sequence.',
        ],
        formula: 'Neuron output: a = σ(w₁x₁ + w₂x₂ + … + b)   |   ReLU(z) = max(0, z)',
        quiz: [
          {
            id: 'ai2-q1',
            prompt: 'What role does a nonlinear activation function play inside a neural network?',
            options: [
              'It encrypts model weights for transit',
              'It allows stacked layers to learn complex, non-linear relationships',
              'It deletes duplicate training images',
              'It replaces the need for training data',
            ],
            correctIndex: 1,
            explanation: 'Without nonlinear activations, stacking multiple linear matrix multiplications collapses mathematically into a single linear transform.',
          },
          {
            id: 'ai2-q2',
            prompt: 'Which mechanism allows Transformer models to connect distant words across a long paragraph?',
            options: ['Bubble sorting', 'Self-attention', 'File hashing', 'Manual lookup tables'],
            correctIndex: 1,
            explanation: 'Self-attention calculates dynamic relevance weights between every pair of tokens inside the context window.',
          },
          {
            id: 'ai2-q3',
            prompt: 'Why can a large language model occasionally state an incorrect fact with complete confidence?',
            options: [
              'Because it reads a corrupted hard drive sector',
              'Because next-token prediction optimizes linguistic plausibility rather than querying a verified fact table',
              'Because embeddings cannot represent numbers',
              'Because TLS encryption alters output text',
            ],
            correctIndex: 1,
            explanation: 'Generative LLMs sample statistically plausible continuations; verifying claims against reliable sources or retrieval remains essential.',
          },
        ],
      },
    ],
  },
  {
    id: 'history-of-ai',
    discipline: 'ai-data',
    disciplineLabel: 'AI & Data',
    level: 'Foundations',
    title: 'History of AI',
    subtitle: 'Trace the ideas, breakthroughs, and winters from Turing’s 1950 paper and Dartmouth workshop to deep learning and Transformers.',
    overview: 'Understanding the history of artificial intelligence prevents repeating past mistakes and explains why today’s systems look the way they do. Walk through Alan Turing’s foundational thought experiment, the birth of symbolic AI at Dartmouth, the two AI winters caused by unmet expectations, and the modern convergence of big data, GPU parallelism, and Transformer architectures.',
    prerequisites: 'No prerequisites. Ideal alongside Introduction to Artificial Intelligence and History of Computing.',
    toolsCovered: ['Turing Test', 'Symbolic Logic', 'Expert Systems', 'Backpropagation', 'Deep Learning Timeline'],
    instructor: 'Dr. Arthur Halvorsen',
    instructorRole: 'Historian of Computing',
    coverUrl: '/src/assets/images/course_ai_history_1798304819500.jpg',
    lessons: [
      {
        id: 'ai-hist-1',
        courseId: 'history-of-ai',
        moduleTitle: 'Section 1 · Origins',
        title: 'Turing, Dartmouth & Symbolic AI',
        durationMin: 16,
        summary: 'Examine how post-war mathematicians and logicians formalized machine intelligence through symbolic manipulation, early search programs, and the 1958 Perceptron.',
        learningObjectives: [
          'Summarize Alan Turing’s 1950 Imitation Game and why it reshaped philosophy of computing.',
          'Identify the 1956 Dartmouth workshop’s foundational hypothesis for symbolic AI.',
          'Contrast early rule-manipulation programs (Logic Theorist, ELIZA) with Frank Rosenblatt’s Perceptron.',
        ],
        paragraphs: [
          'Long before modern smartphones or GPU clusters, pioneers asked whether logical machines could imitate human reasoning. In 1950, British mathematician **Alan Turing** published *Computing Machinery and Intelligence*, replacing the vague question "Can machines think?" with a practical behavioral test called the **Imitation Game** (now known as the Turing Test).',
          'Six years later, in the summer of 1956, John McCarthy, Marvin Minsky, Nathaniel Rochester, and Claude Shannon organized the **Dartmouth Summer Research Project on Artificial Intelligence**. That gathering officially coined the term "Artificial Intelligence" and launched an ambitious agenda built on the belief that every aspect of learning and intelligence could be described precisely enough for a machine to simulate.',
        ],
        sections: [
          {
            heading: 'Good Old-Fashioned AI (Symbolic Reasoning)',
            body: [
              'During the 1950s and 1960s, most AI research treated thought as manipulating symbols according to formal logic—a style later nicknamed **GOFAI** (Good Old-Fashioned AI). Newell and Simon’s **Logic Theorist** (1956) proved dozens of theorems from Whitehead and Russell’s *Principia Mathematica*, while Arthur Samuel built a self-improving checkers player.',
              'Joseph Weizenbaum’s **ELIZA** (1966) demonstrated how simple pattern-matching scripts could simulate a Rogerian psychotherapist well enough to surprise users—foreshadowing modern debates about anthropomorphizing conversational software.',
            ],
          },
          {
            heading: 'The Early Connectionist Spark: The Perceptron',
            body: [
              'Alongside symbolic logic, psychologist **Frank Rosenblatt** built the **Perceptron** in 1958—a trainable hardware/software unit inspired loosely by biological neurons. Given labeled visual patterns, it adjusted numerical weights automatically to separate simple shapes.',
              'However, in 1969 Minsky and Papert published *Perceptrons*, proving mathematically that a single-layer perceptron could not solve non-linearly separable problems such as `XOR`. Although multi-layer networks could overcome that limit, funding temporarily swung away from neural networks toward symbolic AI.',
            ],
          },
        ],
        comparisonTable: {
          caption: 'Key milestones from AI’s first two decades',
          headers: ['Year', 'Milestone', 'Primary Approach', 'Lasting Significance'],
          rows: [
            ['1950', 'Turing’s Paper & Imitation Game', 'Behavioral evaluation', 'Framed intelligence empirically rather than metaphysically'],
            ['1956', 'Dartmouth Workshop', 'Symbolic logic & search', 'Formally named AI and founded the academic discipline'],
            ['1958', 'Rosenblatt’s Perceptron', 'Connectionism / weights', 'Early ancestor of modern trainable neural layers'],
            ['1966', 'ELIZA Chatbot', 'Pattern matching scripts', 'Revealed how readily humans project empathy onto text systems'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Business Rule Engines Today',
            description: 'Loan underwriting checks, insurance eligibility trees, and compiler optimizations still rely on deterministic symbolic logic inherited from early AI research.',
          },
          {
            title: 'Modern Evaluation Benchmarks',
            description: 'Although contemporary researchers go far beyond the Turing Test, evaluating AI behavior through standardized task benchmarks descends directly from Turing’s 1950 framing.',
          },
        ],
        glossary: [
          { term: 'Turing Test', definition: 'Behavioral test where a human judge tries to distinguish typed responses from a human and a machine.' },
          { term: 'Symbolic AI (GOFAI)', definition: 'AI paradigm representing world knowledge explicitly using symbols, facts, and logical inference rules.' },
          { term: 'Perceptron', definition: 'Single-layer linear classifier introduced by Frank Rosenblatt in 1958 that updates weights from errors.' },
          { term: 'XOR Problem', definition: 'Classic non-linear logic function proving single-layer perceptrons need hidden layers to separate certain patterns.' },
        ],
        keyTakeaways: [
          'Alan Turing moved the AI debate toward observable capability in 1950.',
          'The 1956 Dartmouth workshop officially established Artificial Intelligence as a research field.',
          'Early hype assumed human-level intelligence was a short engineering sprint away—setting the stage for the first AI winter.',
        ],
        quiz: [
          {
            id: 'aih1-q1',
            prompt: 'Which 1956 gathering formally coined the term "Artificial Intelligence"?',
            options: ['Bletchley Park Symposium', 'Dartmouth Workshop', 'Bell Labs Summit', 'MIT Web Conference'],
            correctIndex: 1,
            explanation: 'Organized by John McCarthy and colleagues in 1956, the Dartmouth workshop established AI as a named academic discipline.',
          },
          {
            id: 'aih1-q2',
            prompt: 'What characterized first-wave Symbolic AI (GOFAI) systems?',
            options: [
              'Training billion-parameter networks on GPUs',
              'Encoding human knowledge as explicit symbols and logical rules',
              'Storing images in browser local storage',
              'Streaming real-time fiber packets',
            ],
            correctIndex: 1,
            explanation: 'Early AI centered on explicit logic, search trees, and rule manipulation rather than statistical learning from massive datasets.',
          },
          {
            id: 'aih1-q3',
            prompt: 'Which mathematical limitation did Minsky and Papert highlight about single-layer perceptrons in 1969?',
            options: [
              'They required liquid helium cooling',
              'They could not learn non-linearly separable functions such as XOR',
              'They violated HTTPS certificates',
              'They ran exclusively on punch tape',
            ],
            correctIndex: 1,
            explanation: 'A single linear threshold unit cannot separate XOR patterns; solving them requires stacked layers with nonlinear activations.',
          },
        ],
      },
      {
        id: 'ai-hist-2',
        courseId: 'history-of-ai',
        moduleTitle: 'Section 2 · Modern Era',
        title: 'AI Winters, Deep Learning & Transformers',
        durationMin: 18,
        summary: 'Learn why AI suffered two major funding droughts—and how backpropagation, ImageNet, GPUs, and the 2017 Transformer triggered the modern era.',
        learningObjectives: [
          'Explain the technical and economic causes behind the AI winters of the 1970s and late 1980s.',
          'Identify the three ingredients that sparked the 2012 deep learning resurgence.',
          'Trace how Transformers reshaped natural language processing from 2017 onward.',
        ],
        paragraphs: [
          'Early symbolic systems impressed observers on tiny textbook puzzles ("toy worlds"), yet struggled when scaled up to noisy, ambiguous real-world environments—a barrier called **combinatorial explosion**. When overly optimistic promises went unmet, governments and corporations sharply cut funding during the first **AI winter** (mid-1970s).',
          'A brief revival in the 1980s centered on commercial **expert systems** that encoded narrow specialist rules (medical triage, hardware configuration). Yet maintaining thousands of conflicting hand-written rules proved expensive and brittle, leading to a second downturn by the late 1980s.',
        ],
        sections: [
          {
            heading: 'The Quiet Breakthrough: Backpropagation & Deep Learning',
            body: [
              'While mainstream funding waned, researchers including Geoffrey Hinton, Yann LeCun, and Yoshua Bengio refined **backpropagation** and **convolutional neural networks (CNNs)** capable of reading handwritten postal codes directly from pixels.',
              'Three ingredients finally aligned around 2012: massive labeled web datasets (**ImageNet** with over 14 million images), massively parallel **GPU processors** originally built for 3D video games, and algorithmic improvements like ReLU and dropout. When **AlexNet** slashed ImageNet error rates dramatically in 2012, the modern deep learning wave began.',
            ],
          },
          {
            heading: 'Attention Is All You Need (2017) & Foundation Models',
            body: [
              'Until 2017, language models processed words sequentially one-by-one using recurrent networks (RNNs/LSTMs), creating training bottlenecks and fading memory over long passages. The landmark paper *Attention Is All You Need* introduced the **Transformer**, replacing recurrence with parallelizable self-attention.',
              'Because Transformers train efficiently across huge GPU clusters, scaling laws emerged: larger models trained on broader internet corpora unlocked emergent capabilities in translation, summarization, reasoning over code, and multimodal understanding.',
            ],
            noteTitle: 'Reading AI History With Perspective',
            noteText: 'Every era of AI combined genuine scientific breakthroughs with exaggerated short-term claims. Strong engineers evaluate tools by measurable accuracy, cost, reliability, and failure modes—not headlines.',
          },
        ],
        comparisonTable: {
          caption: 'Three eras of modern AI progress',
          headers: ['Era', 'Dominant Technique', 'Main Strength', 'Key Limitation'],
          rows: [
            ['1980s Expert Systems', 'Hand-coded IF/THEN knowledge bases', 'Transparent, auditable domain rules', 'Brittle & costly to update manually'],
            ['2012 Deep Learning', 'CNNs & backpropagation on GPUs', 'Breakthrough accuracy on vision & speech', 'Requires large labeled datasets & compute'],
            ['2017+ Transformers', 'Parallel self-attention pretraining', 'Generalizes across text, code & media', 'Compute-intensive; can hallucinate facts'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Automated Check & Mail Processing',
            description: 'Long before 2012, Yann LeCun’s LeNet convolutional network read millions of handwritten checks and ZIP codes reliably inside real banks and postal systems.',
          },
          {
            title: 'Modern Code & Translation Assistants',
            description: 'Today’s Transformer-based translators and developer tools process entire paragraphs or modules simultaneously rather than translating word by word.',
          },
        ],
        glossary: [
          { term: 'AI Winter', definition: 'A multi-year period of reduced research funding and commercial enthusiasm following unmet AI predictions.' },
          { term: 'Expert System', definition: '1980s rule-based program simulating human specialist decisions through explicit IF/THEN rules.' },
          { term: 'ImageNet', definition: 'Landmark labeled dataset of over 14 million images that catalyzed modern computer vision benchmarks.' },
          { term: 'Transformer', definition: 'Parallel neural architecture built on self-attention, introduced in 2017.' },
        ],
        keyTakeaways: [
          'AI winters happened when hype outpaced available compute, data, and algorithmic generalization.',
          'ImageNet + GPUs + deeper neural architectures ignited the 2012 deep learning resurgence.',
          'Transformers removed sequential bottlenecks via self-attention, enabling modern foundation models.',
        ],
        quiz: [
          {
            id: 'aih2-q1',
            prompt: 'Which three ingredients converged in the 2010s to drive the deep learning breakthrough?',
            options: [
              'Floppy disks, dial-up modems, and CRTs',
              'Large datasets, GPU parallel compute, and improved neural architectures',
              'Vacuum tubes, punch cards, and COBOL',
              'Paper ledgers, typewriters, and fax lines',
            ],
            correctIndex: 1,
            explanation: 'Abundant data (like ImageNet), parallel GPU hardware, and refined neural architectures enabled deep learning at scale.',
          },
          {
            id: 'aih2-q2',
            prompt: 'What major architecture was introduced in the 2017 paper "Attention Is All You Need"?',
            options: ['The Transformer', 'The Vacuum Relay', 'The Expert Tree', 'The Analog Drum'],
            correctIndex: 0,
            explanation: 'Transformers replaced sequential recurrent bottlenecks with parallelizable self-attention layers.',
          },
          {
            id: 'aih2-q3',
            prompt: 'Why did many 1980s commercial expert systems eventually lose momentum?',
            options: [
              'They ran out of alphabetical characters',
              'Manually maintaining thousands of brittle IF/THEN rules proved expensive and hard to scale',
              'They could not run indoors',
              'Databases outlawed rules in 1988',
            ],
            correctIndex: 1,
            explanation: 'Hand-crafting rules for ambiguous real-world exceptions became prohibitively costly compared to statistical learning.',
          },
        ],
      },
    ],
  },
  {
    id: 'data-science',
    discipline: 'ai-data',
    disciplineLabel: 'AI & Data',
    level: 'Intermediate',
    title: 'Data Science Essentials',
    subtitle: 'Connect probability distributions, exploratory cleaning, and statistical validation using live simulation trials.',
    overview: 'Data science blends statistics, programming, and domain judgment to turn raw measurements into reliable decisions. In this course you will explore randomness and the Law of Large Numbers via live Monte Carlo dice trials, then learn how systematic data cleaning, outlier analysis, and precision/recall metrics prevent misleading conclusions.',
    prerequisites: 'Comfort reading percentages, averages, and simple bar charts.',
    toolsCovered: ['Probability Distributions', 'Law of Large Numbers', 'Data Cleaning', 'Precision & Recall', 'Data Leakage'],
    instructor: 'Prof. Elena Lindqvist',
    instructorRole: 'Applied Statistics Chair',
    coverUrl: '/src/assets/images/course_probability_math_1798304082553.jpg',
    lessons: [
      {
        id: 'ds-prob-1',
        courseId: 'data-science',
        moduleTitle: 'Section 1 · Probability & Samples',
        title: 'Distributions & The Law of Large Numbers',
        durationMin: 18,
        summary: 'Observe firsthand why small samples mislead analysts and how empirical frequencies steadily converge toward exact combinatorics as sample size grows.',
        learningObjectives: [
          'Differentiate theoretical probability from empirical observed frequency.',
          'Explain why rolling two dice forms a triangular distribution peaking at 7.',
          'Decide when median communicates central tendency more faithfully than mean.',
        ],
        paragraphs: [
          'Before fitting any predictive algorithm, data scientists study **uncertainty and variation**. A single random sample of 10 website visitors or 10 coin flips routinely produces lopsided results purely by chance—mistaking short-run noise for a real trend is one of the costliest mistakes in analytics.',
          'The **Law of Large Numbers** explains why volume clarifies reality: while individual trials remain unpredictable, the average of many independent trials converges steadily toward the true expected probability. Test this directly in the interactive dice simulator below by comparing 10 rolls against 1,000 rolls.',
        ],
        sections: [
          {
            heading: 'Mean, Median & Skewed Real-World Data',
            body: [
              'When measurements sit symmetrically around a center (like human heights or measurement errors), the **mean** (average) and **median** (middle value) closely agree. Real IT and business datasets—page load latency, household income, or customer spend—are often heavily **right-skewed** by occasional extreme outliers.',
              'If nine servers answer in 50 ms and one stalls for 5,000 ms, the mean jumps to 545 ms—hiding the fact that 90% of users experienced snappy responses. Reporting **median (p50)** alongside **95th/99th percentile tail latency (p95, p99)** gives a truthful operational picture.',
            ],
          },
        ],
        comparisonTable: {
          caption: 'Choosing the right summary statistic for skewed vs. symmetric data',
          headers: ['Statistic', 'How It Is Computed', 'Outlier Sensitivity', 'Best Use Case'],
          rows: [
            ['Mean (Average)', 'Sum of all values divided by count', 'High — pulled by extremes', 'Symmetric metrics, total capacity math'],
            ['Median (p50)', 'Exact midpoint of sorted values', 'Low — ignores extreme tails', 'Salaries, housing prices, typical latency'],
            ['p95 / p99 Percentile', 'Value below which 95% / 99% fall', 'Captures worst-case tail', 'SLA monitoring, API response targets'],
            ['Mode', 'Most frequently occurring value', 'None', 'Categorical popularity, peak failure code'],
          ],
        },
        realWorldExamples: [
          {
            title: 'A/B Testing Web Checkout Changes',
            description: 'Product teams calculate required sample sizes before launching an A/B test so they do not declare a false "winner" from 30 lucky early sign-ups.',
          },
          {
            title: 'Cloud API Tail-Latency Monitoring',
            description: 'Engineering dashboards track p50, p95, and p99 response times rather than simple averages so occasional slow database locks never hide behind normal traffic.',
          },
        ],
        glossary: [
          { term: 'Law of Large Numbers', definition: 'Theorem stating that observed averages converge toward expected value as independent trials grow.' },
          { term: 'Distribution', definition: 'The pattern describing how frequently each possible outcome occurs across a dataset.' },
          { term: 'Outlier', definition: 'An observation lying unusually far from the bulk of the remaining measurements.' },
          { term: 'Percentile (p95)', definition: 'Threshold beneath which 95% of ordered measurements fall.' },
        ],
        keyTakeaways: [
          'Small sample sizes magnify random noise; never jump to conclusions from a handful of trials.',
          'Two fair dice produce 36 ordered pairs, with sum 7 appearing 6 times (16.7%).',
          'Pair averages with medians and tail percentiles whenever data can be skewed.',
        ],
        formula: 'P(sum = 7) = 6 / 36 ≈ 16.67%   |   Expected Value E[X] = Σ xᵢ · P(xᵢ)',
        labKind: 'probability-sim',
        quiz: [
          {
            id: 'ds1-q1',
            prompt: 'How many ordered pairs produce a sum of 7 when rolling two fair six-sided dice?',
            options: ['3', '5', '6', '7'],
            correctIndex: 2,
            explanation: '(1,6), (2,5), (3,4), (4,3), (5,2), and (6,1) yield exactly 6 equally likely combinations out of 36.',
          },
          {
            id: 'ds1-q2',
            prompt: 'Why is median often preferred over mean when summarizing skewed salaries or latency?',
            options: [
              'Median requires zero sorting',
              'Extreme outliers distort the mean far more than the median',
              'Mean only works on negative numbers',
              'Median ignores sample size',
            ],
            correctIndex: 1,
            explanation: 'A few exceptionally large values pull the mean sharply upward, whereas the median marks the typical midpoint.',
          },
          {
            id: 'ds1-q3',
            prompt: 'As the number of independent dice rolls increases from 10 to 10,000, what happens to the observed frequency of rolling a 7?',
            options: [
              'It drifts randomly farther from 16.7%',
              'It steadily converges closer to the theoretical 16.7%',
              'It becomes permanently equal to 50%',
              'It drops to zero',
            ],
            correctIndex: 1,
            explanation: 'By the Law of Large Numbers, relative random variance shrinks as sample size rises.',
          },
        ],
      },
      {
        id: 'ds-eval-2',
        courseId: 'data-science',
        moduleTitle: 'Section 2 · Validation',
        title: 'Data Cleaning & Evaluation Metrics',
        durationMin: 16,
        summary: 'Prevent garbage-in/garbage-out failures with structured data cleaning, and evaluate imbalanced models rigorously using precision, recall, and leak-free splits.',
        learningObjectives: [
          'Identify common real-world data defects (missing values, duplicates, unit drift, leakage).',
          'Compute and interpret precision versus recall on imbalanced classification problems.',
          'Spot data leakage before deploying a model with artificially inflated test scores.',
        ],
        paragraphs: [
          'Roughly 60–80% of real data science effort happens before a model ever trains. Production exports routinely arrive with missing timestamps, duplicated customer IDs, mixed units (`"km"` beside `"miles"`), and inconsistent text casing (`"CA"`, `"ca"`, `"Calif."`). Skipping exploratory cleaning silently poisons every downstream chart and prediction.',
          'Evaluating models requires equal discipline. Suppose 99% of credit card transactions are legitimate and 1% are fraudulent. A trivial rule that predicts **"legitimate"** every single time achieves **99% accuracy** while catching **0% of actual fraud**. Understanding **precision** and **recall** prevents that blind spot.',
        ],
        sections: [
          {
            heading: 'Precision vs. Recall Trade-Offs',
            body: [
              '**Precision** asks: *of all cases our model flagged as positive, how many were truly positive?* High precision matters when false alarms are costly—for example, automatically deleting an email as spam or locking a customer’s bank card.',
              '**Recall** asks: *of all truly positive cases in reality, how many did our model catch?* High recall matters when missing a real positive is dangerous—for example, screening cancer biopsies or flagging critical server intrusions.',
            ],
            noteTitle: 'Watch Out for Data Leakage',
            noteText: 'Data leakage happens when future information or test-set statistics sneak into training—for example, scaling features using the entire dataset’s mean before splitting train/test. Leaked models look brilliant offline and fail sharply after launch.',
          },
        ],
        comparisonTable: {
          caption: 'Confusion matrix outcomes & classification metrics',
          headers: ['Metric', 'Formula', 'Plain-English Question', 'Prioritize When…'],
          rows: [
            ['Accuracy', '(TP + TN) / Total', 'How often was the model right overall?', 'Classes are roughly balanced (e.g., 50/50)'],
            ['Precision', 'TP / (TP + FP)', 'When it raises an alarm, is it right?', 'False positives frustrate or block users'],
            ['Recall', 'TP / (TP + FN)', 'Did it catch every true case?', 'Missing a positive case is costly/dangerous'],
            ['F1 Score', '2 · (P · R) / (P + R)', 'Balanced harmonic mean of P & R', 'Both false alarms and misses matter'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Medical Triage Screening',
            description: 'Initial screening tests maximize recall so almost no true patient is missed, then follow-up lab tests provide the precision needed before invasive treatment.',
          },
          {
            title: 'Automated Billing Deduplication',
            description: 'Before running revenue dashboards, data pipelines enforce unique invoice IDs and UTC timestamps so duplicate retries never double-count monthly sales.',
          },
        ],
        glossary: [
          { term: 'Precision', definition: 'Fraction of predicted positive cases that are genuinely positive (TP / (TP + FP)).' },
          { term: 'Recall', definition: 'Fraction of actual positive cases successfully identified by the model (TP / (TP + FN)).' },
          { term: 'Data Leakage', definition: 'Unintentional inclusion of target or future test-set information during training.' },
          { term: 'Imbalanced Dataset', definition: 'Dataset where one class vastly outnumbers another (for example, 99% normal vs. 1% fraud).' },
        ],
        keyTakeaways: [
          'Inspect missing values, duplicates, types, and unit consistency before modeling.',
          'Never rely solely on overall accuracy when one class dominates the dataset.',
          'Fit scalers, encoders, and imputers strictly on the training split to prevent data leakage.',
        ],
        formula: 'Precision = TP / (TP + FP)   |   Recall = TP / (TP + FN)   |   F1 = 2PR / (P + R)',
        quiz: [
          {
            id: 'ds2-q1',
            prompt: 'Why can overall accuracy be misleading on a 99% / 1% imbalanced fraud dataset?',
            options: [
              'Accuracy requires negative numbers',
              'A model predicting "not fraud" for every row still scores 99% accuracy',
              'Databases drop 1% rows automatically',
              'Fraud cannot be measured statistically',
            ],
            correctIndex: 1,
            explanation: 'When one class dominates, accuracy appears high even when the model misses 100% of the minority class.',
          },
          {
            id: 'ds2-q2',
            prompt: 'Which metric tracks the share of actual positives that a model successfully catches?',
            options: ['Recall', 'RGB luminance', 'Latency', 'File size'],
            correctIndex: 0,
            explanation: 'Recall equals true positives divided by all actual positives (TP + FN).',
          },
          {
            id: 'ds2-q3',
            prompt: 'Which scenario illustrates data leakage?',
            options: [
              'Holding out a locked test set until final evaluation',
              'Including a post-purchase refund column when predicting whether a visitor will buy',
              'Removing duplicate rows before splitting',
              'Reporting median alongside mean',
            ],
            correctIndex: 1,
            explanation: 'Using information that only becomes known after the event leaks the answer into training and collapses in real production.',
          },
        ],
      },
    ],
  },
];
