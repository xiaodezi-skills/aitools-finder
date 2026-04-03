export interface Tool {
  id: string
  name: string
  description: string
  category: string
  url: string
  pricing: 'Free' | 'Freemium' | 'Paid'
  featured?: boolean
  tags: string[]
  affiliateUrl?: string
  commission?: string
}

export const tools: Tool[] = [
  // AI Chat
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    description: 'OpenAI\'s conversational AI for general tasks, writing, coding, and more.',
    category: 'chat',
    url: 'https://chat.openai.com',
    pricing: 'Freemium',
    featured: true,
    tags: ['chatbot', 'writing', 'coding', 'general']
  },
  {
    id: 'claude',
    name: 'Claude',
    description: 'Anthropic\'s AI assistant with strong reasoning and long context.',
    category: 'chat',
    url: 'https://claude.ai',
    pricing: 'Freemium',
    featured: true,
    tags: ['chatbot', 'analysis', 'writing']
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    description: 'Google\'s multimodal AI with integration to Google services.',
    category: 'chat',
    url: 'https://gemini.google.com',
    pricing: 'Freemium',
    featured: true,
    tags: ['chatbot', 'multimodal', 'google']
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    description: 'AI search engine with real-time information and citations.',
    category: 'chat',
    url: 'https://perplexity.ai',
    pricing: 'Freemium',
    featured: true,
    tags: ['search', 'research', 'information']
  },
  {
    id: 'poe',
    name: 'Poe',
    description: 'Platform to access multiple AI models in one place.',
    category: 'chat',
    url: 'https://poe.com',
    pricing: 'Freemium',
    tags: ['chatbot', 'multi-model', 'platform']
  },
  {
    id: 'character-ai',
    name: 'Character.AI',
    description: 'Create and chat with AI characters and personalities.',
    category: 'chat',
    url: 'https://character.ai',
    pricing: 'Freemium',
    tags: ['chatbot', 'entertainment', 'characters']
  },

  // AI Image
  {
    id: 'midjourney',
    name: 'Midjourney',
    description: 'AI image generation with stunning artistic quality.',
    category: 'image',
    url: 'https://midjourney.com',
    pricing: 'Paid',
    featured: true,
    tags: ['image generation', 'art', 'design']
  },
  {
    id: 'dalle',
    name: 'DALL-E 3',
    description: 'OpenAI\'s image generation with excellent text understanding.',
    category: 'image',
    url: 'https://openai.com/dall-e-3',
    pricing: 'Paid',
    featured: true,
    tags: ['image generation', 'openai', 'text-to-image']
  },
  {
    id: 'stable-diffusion',
    name: 'Stable Diffusion',
    description: 'Open source image generation model. Free and customizable.',
    category: 'image',
    url: 'https://stability.ai',
    pricing: 'Free',
    featured: true,
    tags: ['image generation', 'open source', 'free']
  },
  {
    id: 'leonardo',
    name: 'Leonardo.ai',
    description: 'AI art platform with fine-tuned models for game assets.',
    category: 'image',
    url: 'https://leonardo.ai',
    pricing: 'Freemium',
    featured: true,
    tags: ['image generation', 'game assets', 'art']
  },
  {
    id: 'ideogram',
    name: 'Ideogram',
    description: 'AI image generation with excellent text rendering.',
    category: 'image',
    url: 'https://ideogram.ai',
    pricing: 'Freemium',
    tags: ['image generation', 'text', 'design']
  },

  // AI Video
  {
    id: 'runway',
    name: 'Runway',
    description: 'AI video generation and editing suite for creators.',
    category: 'video',
    url: 'https://runwayml.com',
    pricing: 'Paid',
    featured: true,
    tags: ['video generation', 'editing', 'creative']
  },
  {
    id: 'pika',
    name: 'Pika',
    description: 'AI video generation with simple text prompts.',
    category: 'video',
    url: 'https://pika.art',
    pricing: 'Freemium',
    featured: true,
    tags: ['video generation', 'text-to-video', 'creative']
  },
  {
    id: 'heygen',
    name: 'HeyGen',
    description: 'AI avatar video generation for marketing and training.',
    category: 'video',
    url: 'https://heygen.com',
    pricing: 'Paid',
    featured: true,
    tags: ['video generation', 'avatars', 'marketing']
  },
  {
    id: 'synthesia',
    name: 'Synthesia',
    description: 'AI video creation with realistic avatars.',
    category: 'video',
    url: 'https://synthesia.io',
    pricing: 'Paid',
    tags: ['video generation', 'avatars', 'business']
  },

  // AI Audio
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    description: 'High-quality AI voice generation with natural speech.',
    category: 'audio',
    url: 'https://elevenlabs.io',
    pricing: 'Freemium',
    featured: true,
    tags: ['voice', 'text-to-speech', 'audio']
  },
  {
    id: 'suno',
    name: 'Suno',
    description: 'AI music generation from text descriptions.',
    category: 'audio',
    url: 'https://suno.ai',
    pricing: 'Freemium',
    featured: true,
    tags: ['music', 'audio generation', 'creative']
  },
  {
    id: 'udio',
    name: 'Udio',
    description: 'AI music creation with high-quality vocals.',
    category: 'audio',
    url: 'https://udio.com',
    pricing: 'Freemium',
    featured: true,
    tags: ['music', 'audio generation', 'vocals']
  },
  {
    id: 'whisper',
    name: 'OpenAI Whisper',
    description: 'Open source speech recognition and transcription.',
    category: 'audio',
    url: 'https://openai.com/research/whisper',
    pricing: 'Free',
    tags: ['transcription', 'speech recognition', 'open source']
  },

  // AI Coding
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    description: 'AI pair programmer powered by OpenAI Codex.',
    category: 'coding',
    url: 'https://github.com/features/copilot',
    pricing: 'Paid',
    featured: true,
    tags: ['coding', 'autocomplete', 'developer']
  },
  {
    id: 'cursor',
    name: 'Cursor',
    description: 'AI-first code editor built on VS Code.',
    category: 'coding',
    url: 'https://cursor.sh',
    pricing: 'Freemium',
    featured: true,
    tags: ['coding', 'editor', 'developer']
  },
  {
    id: 'codeium',
    name: 'Codeium',
    description: 'Free AI coding assistant with autocomplete.',
    category: 'coding',
    url: 'https://codeium.com',
    pricing: 'Free',
    featured: true,
    tags: ['coding', 'autocomplete', 'free']
  },
  {
    id: 'tabnine',
    name: 'Tabnine',
    description: 'AI code completion for all major IDEs.',
    category: 'coding',
    url: 'https://tabnine.com',
    pricing: 'Freemium',
    tags: ['coding', 'autocomplete', 'developer']
  },
  {
    id: 'replit-ghostwriter',
    name: 'Replit Ghostwriter',
    description: 'AI coding assistant integrated in Replit.',
    category: 'coding',
    url: 'https://replit.com',
    pricing: 'Paid',
    tags: ['coding', 'cloud IDE', 'developer']
  },

  // AI Writing
  {
    id: 'notion-ai',
    name: 'Notion AI',
    description: 'AI writing assistant integrated in Notion.',
    category: 'writing',
    url: 'https://notion.so',
    pricing: 'Paid',
    featured: true,
    tags: ['writing', 'notes', 'productivity'],
    affiliateUrl: 'https://www.notion.so/product/ai',
    commission: 'Up to 50%'
  },
  {
    id: 'jasper',
    name: 'Jasper',
    description: 'AI writing assistant for marketing content.',
    category: 'writing',
    url: 'https://jasper.ai',
    pricing: 'Paid',
    featured: true,
    tags: ['writing', 'marketing', 'content']
  },
  {
    id: 'copy-ai',
    name: 'Copy.ai',
    description: 'AI copywriting tool for marketing and sales.',
    category: 'writing',
    url: 'https://copy.ai',
    pricing: 'Freemium',
    featured: true,
    tags: ['writing', 'copywriting', 'marketing']
  },
  {
    id: 'grammarly',
    name: 'Grammarly',
    description: 'AI writing assistant for grammar and style.',
    category: 'writing',
    url: 'https://grammarly.com',
    pricing: 'Freemium',
    tags: ['writing', 'grammar', 'editing']
  },

  // Productivity
  {
    id: 'mem',
    name: 'Mem',
    description: 'AI-powered notes and knowledge management.',
    category: 'productivity',
    url: 'https://mem.ai',
    pricing: 'Freemium',
    featured: true,
    tags: ['notes', 'knowledge', 'productivity']
  },
  {
    id: 'otter',
    name: 'Otter.ai',
    description: 'AI meeting transcription and notes.',
    category: 'productivity',
    url: 'https://otter.ai',
    pricing: 'Freemium',
    featured: true,
    tags: ['transcription', 'meetings', 'productivity']
  },
  {
    id: 'reclaim',
    name: 'Reclaim.ai',
    description: 'AI scheduling assistant for calendar management.',
    category: 'productivity',
    url: 'https://reclaim.ai',
    pricing: 'Freemium',
    tags: ['scheduling', 'calendar', 'productivity']
  },

  // Marketing
  {
    id: 'surferseo',
    name: 'SurferSEO',
    description: 'AI-powered SEO content optimization.',
    category: 'marketing',
    url: 'https://surferseo.com',
    pricing: 'Paid',
    featured: true,
    tags: ['SEO', 'content', 'marketing']
  },
  {
    id: 'anyword',
    name: 'Anyword',
    description: 'AI copywriting for performance marketing.',
    category: 'marketing',
    url: 'https://anyword.com',
    pricing: 'Paid',
    tags: ['copywriting', 'marketing', 'ads']
  },

  // Research
  {
    id: 'elicit',
    name: 'Elicit',
    description: 'AI research assistant for literature review.',
    category: 'research',
    url: 'https://elicit.org',
    pricing: 'Freemium',
    featured: true,
    tags: ['research', 'academic', 'literature']
  },
  {
    id: 'consensus',
    name: 'Consensus',
    description: 'AI-powered scientific search engine.',
    category: 'research',
    url: 'https://consensus.app',
    pricing: 'Freemium',
    featured: true,
    tags: ['research', 'science', 'academic']
  },

  // Business
  {
    id: 'tome',
    name: 'Tome',
    description: 'AI-powered storytelling and presentations.',
    category: 'business',
    url: 'https://tome.app',
    pricing: 'Freemium',
    featured: true,
    tags: ['presentations', 'storytelling', 'business']
  },
  {
    id: 'gamma',
    name: 'Gamma',
    description: 'AI presentation and document creation.',
    category: 'business',
    url: 'https://gamma.app',
    pricing: 'Freemium',
    featured: true,
    tags: ['presentations', 'documents', 'business']
  }
]

export const categories = [
  { id: 'chat', name: 'AI Chat', description: 'Conversational AI assistants' },
  { id: 'image', name: 'AI Image', description: 'Image generation and editing' },
  { id: 'video', name: 'AI Video', description: 'Video creation and editing' },
  { id: 'audio', name: 'AI Audio', description: 'Voice, music, and audio tools' },
  { id: 'coding', name: 'AI Coding', description: 'Code generation and assistance' },
  { id: 'writing', name: 'AI Writing', description: 'Writing and content creation' },
  { id: 'productivity', name: 'Productivity', description: 'Productivity and workflow tools' },
  { id: 'marketing', name: 'Marketing', description: 'Marketing and SEO tools' },
  { id: 'research', name: 'Research', description: 'Research and academic tools' },
  { id: 'business', name: 'Business', description: 'Business and presentation tools' }
]
