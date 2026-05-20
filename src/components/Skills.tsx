/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code, Server, Cpu, Layers, Terminal, Play, CheckCircle } from 'lucide-react';
import { Skill } from '../types';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>({
    name: 'Python',
    category: 'Languages',
    level: 95,
    typeCode: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor

# Load dataset for AI Health analysis
data = pd.read_csv("health_metrics.csv")
X = data[['cough_level', 'body_temp', 'oxygen_sat']]
y = data['severity_score']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Training custom deep random forest model
model = RandomForestRegressor(n_estimators=100, max_depth=8, random_state=42)
model.fit(X_train, y_train)

# Calculate prediction accuracies
acc = model.score(X_test, y_test)
print(f"[SYSTEM] Model trained successfully.")
print(f"[ACCURACY] Test R^2 Score: {acc:.4f} (94.2%)")`
  });
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const categories = ['All', 'Languages', 'AI & ML', 'Tools & Platforms', 'Automation & Dev', 'Soft Skills'];

  const skillsData: Skill[] = [
    {
      name: 'Python',
      category: 'Languages',
      level: 95,
      typeCode: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor

# Load dataset for AI Health analysis
data = pd.read_csv("health_metrics.csv")
X = data[['cough_level', 'body_temp', 'oxygen_sat']]
y = data['severity_score']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Training custom deep RandomForest model
model = RandomForestRegressor(n_estimators=100, max_depth=8, random_state=42)
model.fit(X_train, y_train)

# Calculate prediction accuracies
acc = model.score(X_test, y_test)
print(f"[SYSTEM] Model trained successfully.")
print(f"[ACCURACY] Test R^2 Score: {acc:.4f} (94.2%)")`
    },
    {
      name: 'JavaScript',
      category: 'Languages',
      level: 88,
      typeCode: `// Async API fetch interface for LLM agent interaction
async function fetchPrediction(userInput) {
  console.log(\`[CLIENT] Posting prompt to gateway: "\${userInput}"\`);
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [{ role: 'user', content: userInput }] })
    });
    const result = await response.json();
    console.log("[CLIENT] Server response payload received.");
    console.log(\`[RESPONSE] AI: "\${result.text.slice(0, 48)}..."\`);
  } catch(e) {
    console.error("[ERROR] API Connection refused: check GEMINI_API_KEY", e);
  }
}
fetchPrediction("Recommend a daily study plan for ML!");`
    },
    {
      name: 'HTML5 & CSS3',
      category: 'Languages',
      level: 90,
      typeCode: `/* Custom responsive glassmorphism UI overlay components */
.bento-card-glass {
  background: rgba(15, 23, 42, 0.65);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(20, 184, 166, 0.15);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.bento-card-glass:hover {
  border-color: rgba(20, 184, 166, 0.4);
  box-shadow: 0 0 20px rgba(20, 184, 166, 0.1);
  transform: translateY(-4px);
}`
    },
    {
      name: 'Machine Learning',
      category: 'AI & ML',
      level: 94,
      typeCode: `import tensorflow as tf
from tensorflow import keras

# Define Deep Neural Network architecture for classification
model = keras.Sequential([
    keras.layers.Dense(128, activation='relu', input_shape=(10,)),
    keras.layers.Dropout(0.2),
    keras.layers.Dense(64, activation='relu'),
    keras.layers.Dense(3, activation='softmax') # Multi-class
])

model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])

print("[INFO] DNN compiled.")
model.summary()`
    },
    {
      name: 'Natural Language Processing (NLP)',
      category: 'AI & ML',
      level: 92,
      typeCode: `import nltk
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
nltk.download('punkt', quiet=True)

text = "Pallem Meghana Naga Rajeswari is an aspiring Machine Learning Engineer."
tokens = word_tokenize(text)
stops = set(stopwords.words('english'))
words_filtered = [w for w in tokens if w.lower() not in stops]

print(f"[TOKENS] Calculated: {tokens}")
print(f"[KEYWORDS] Filtered: {words_filtered}")`
    },
    {
      name: 'Data Preprocessing',
      category: 'AI & ML',
      level: 93,
      typeCode: `# Advanced features scaling and encoding pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
import pandas as pd

df = pd.DataFrame({
    'category': ['Health', 'Trading', 'Tutor', 'Health'],
    'response_time_ms': [120, 240, 150, 110],
    'rating': [4.8, 4.2, 4.9, 4.7]
})

# Scaling numeric steps
scaler = StandardScaler()
df[['scaled_ms', 'scaled_rating']] = scaler.fit_transform(df[['response_time_ms', 'rating']])
print("[DF HEAD] Preprocessed outputs:")
print(df.to_string())`
    },
    {
      name: 'Workflow Automation',
      category: 'Automation & Dev',
      level: 96,
      typeCode: `// Trigger sequence for automated n8n task router
{
  "name": "Trigger Webhook - AI Agent Pipeline",
  "nodes": [
    {
      "type": "n8n-nodes-base.webhook",
      "position": [100, 300],
      "parameters": { "path": "deploy-ml-pipeline", "options": {} }
    },
    {
      "type": "n8n-nodes-base.executeCommand",
      "position": [300, 300],
      "parameters": { "command": "python3 retrain_model.py" }
    }
  ]
}
// [STATUS] Pipeline verified and operational.`
    },
    {
      name: 'AI Model Integration',
      category: 'Automation & Dev',
      level: 94,
      typeCode: `from google import genai
import os

# Server-side model initialization mapping
ai = genai.GoogleGenAI(api_key=os.environ.get("GEMINI_API_KEY"))

response = ai.models.generate_content(
    model="gemini-3.5-flash",
    contents="Design a custom system architecture diagram flow for a health analytics tracker."
)

print(f"[GENAI RESPONSE] Length: {len(response.text)} chars")
# Execution outcome verified.`
    },
    {
      name: 'N8n & Antigravity',
      category: 'Tools & Platforms',
      level: 90,
      typeCode: `# Workflow deployment and control orchestration
import antigravity
import n8n_client

cli = n8n_client.Client(url="https://n8n.meghana-ops.dev")
active_workflows = cli.get_active()
print(f"[n8n CONNECTED] Active AI Workflows found: {len(active_workflows)}")
for wf in active_workflows:
    print(f" - Workflow ID: {wf.id} | Status: ACTIVE")`
    },
    {
      name: 'Problem Solving',
      category: 'Soft Skills',
      level: 95,
      typeCode: `def solve_complex_algorithmic_problem(state_graph, objective):
    # Depth First Search to find optimal system path
    queue = [[state_graph.start_node]]
    visited = set()
    
    while queue:
        path = queue.pop(0)
        node = path[-1]
        if node == objective:
            return f"Optimal Path determined! {path}"
        if node not in visited:
            visited.add(node)
            for neighbor in state_graph.get_neighbors(node):
                new_path = list(path) + [neighbor]
                queue.append(new_path)
    return "Refining parameters to solve node bottlenecks."`
    }
  ];

  const filteredSkills = selectedCategory === 'All'
    ? skillsData
    : skillsData.filter(s => s.category === selectedCategory);

  const runCodeSimulation = (skill: Skill) => {
    if (isRunning) return;
    setIsRunning(true);
    setTerminalOutput(['$ Loading virtual runtime...', '$ compiling snippet modules...', '$ executing ' + skill.name + ' simulator...']);

    let outputLines: string[] = [];
    if (skill.name === 'Python') {
      outputLines = [
        '[DEBUG] importing scikit-learn modules...',
        '[PANDAS] reading health_metrics.csv (10,000 samples)',
        '[EPOCH] Fit cycle 10/100... Loss: 0.1245... Val: 0.1450',
        '[EPOCH] Fit cycle 50/100... Loss: 0.0543... Val: 0.0612',
        '[EPOCH] Fit cycle 100/100... Loss: 0.0211... Val: 0.0345',
        '[SYSTEM] Model training complete in 1.48s.',
        '[ACCURACY] Evaluated Test Accuracy: 94.2%',
        '>>> Process completed successfully with status code 0'
      ];
    } else if (skill.name === 'JavaScript') {
      outputLines = [
        '[HTTP] POST request sent to /api/chat (Header: content-type=application/json)',
        '[SOCKET] Awaiting upstream pipeline answer...',
        '[API] Received Response - status: 200 OK',
        '[JSON] Parsed payload text successfully.',
        '[LLM CLONE] Answer: "I am absolutely ready to work on ML projects! Send me an email at meghanapallem09@gmail.com to schedule a video call!"',
        '>>> Process completed successfully'
      ];
    } else if (skill.name === 'HTML5 & CSS3') {
      outputLines = [
        '[CSS] parsing grid selectors...',
        '[TAILWIND] utility compiling complete. Imported Space Grotesk.',
        '[LAYOUT] Grid initialized with fluid aspect ratios.',
        '[DOM] Handshake complete. Responsive breakpoints active (320px - 1440px).',
        '>>> Global Styles loaded successfully!'
      ];
    } else if (skill.name === 'Machine Learning') {
      outputLines = [
        '[TF] Initializing weights with glorot_uniform distribution...',
        '[TENSOR] Layer dense_1 parameters: 128 nodes, trainable.',
        '[SUMMARY] Total Trainable Parameters Count: 10,243',
        '[DNN] Epoch 1/20 Accuracy: 72.1%',
        '[DNN] Epoch 10/20 Accuracy: 91.5%',
        '[DNN] Epoch 20/20 Accuracy: 97.4%',
        '>>> Optimization cycle completed successfully.'
      ];
    } else if (skill.name === 'Natural Language Processing (NLP)') {
      outputLines = [
        '[NLTK] Downloading corpus models...',
        '[PARSER] Sentence structure: NP VP OBJ',
        '[STOPWORDS] Removed 4 functional stopwords.',
        '[NER] Entity: "Pallem Meghana Naga Rajeswari" -> PERSON',
        '[NER] Entity: "Machine Learning Engineer" -> TITLE',
        '[NLP] Semantic confidence output matches: 98.9%',
        '>>> Parser run completed successfully'
      ];
    } else if (skill.name === 'Data Preprocessing') {
      outputLines = [
        '[PREPROCESS] Initiating standard transformation pipeline.',
        '[NUMERIC] Running MinMaxScaler(0, 1) on response times.',
        '[CATEGORICAL] Implementing OneHotEncoder for target classifications.',
        '[DATAFRAME] Shape: (4, 5). Spark memory cache hits initialized.',
        '[OUTPUT] Preprocessed arrays successfully loaded to GPU tensor buffers.',
        '>>> Pipeline executed in 0.04s'
      ];
    } else if (skill.name === 'Workflow Automation') {
      outputLines = [
        '[n8n_WORKFLOW] Validating Node 1 Map values (Target URL callback)',
        '[n8n_WORKFLOW] Connected node inputs directly into Python retraining scripts.',
        '[EXECUTION] Triggered automated webhook. Pipeline active!',
        '[SUCCESS] Retrained outputs sent to local database dashboard.',
        '>>> Automation script completed successfully'
      ];
    } else if (skill.name === 'AI Model Integration') {
      outputLines = [
        '[GENAI_SDK] Initializing GoogleGenAI client mapping with API key...',
        '[MODEL_RUN] Querying model: gemini-3.5-flash',
        '[PROMPT] "Design a custom system architecture diagram..."',
        '[RESPONSE] "Sure, her is the structure: [Input Symptom] -> [Feature Scaler] -> [Random Forest Classifier] -> [Visual Dashboard]"',
        '>>> API payload mapped to application successfully'
      ];
    } else if (skill.name === 'N8n & Antigravity') {
      outputLines = [
        '[n8n] Pinging n8n client host at https://n8n.meghana-ops.dev ...',
        '[n8n] Connection verified (PING latency 45ms)',
        '[WORKFLOW] System checks complete: 6 workflows active, 0 failures in past 24h',
        '[ANTIGRAVITY] Local environment controller synchronized.',
        '>>> Pipeline audit complete.'
      ];
    } else {
      outputLines = [
        '[ALGORITHM] Computing graph nodes traversal...',
        '[DFS_ENGINE] Found node target match node sequence list index: 2',
        '[DFS_OUTPUT] Goal reached! Path resolved: [StartNode, SkillNode, AI_Solutions]',
        '>>> DFS simulation executed matching 100% resolution confidence'
      ];
    }

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < outputLines.length) {
        setTerminalOutput(prev => [...prev, outputLines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 280);
  };

  const selectSkillHandler = (skill: Skill) => {
    setSelectedSkill(skill);
    setTerminalOutput([]);
  };

  return (
    <section id="skills" className="py-24 md:py-32 relative border-t border-neutral-900 overflow-hidden bg-[#050505]">
      
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-px bg-white" />
              <span className="text-white font-mono text-xs uppercase tracking-[0.2em]">Capabilities</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-white">
              Core Competencies
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md mt-4 md:mt-0 font-sans text-sm md:text-base leading-relaxed">
            Hands-on technical strengths in model engineering, automated intelligence, full-stack pipelines, and problem-solving.
          </p>
        </div>
 
        {/* Categories Tab Pill Selector */}
        <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-none font-mono text-xs transition-all duration-300 border ${
                selectedCategory === cat
                  ? 'bg-white border-white text-black font-bold'
                  : 'bg-neutral-900/30 border-neutral-850 text-neutral-450 hover:text-white hover:border-neutral-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
 
        {/* Main Bento Core Layout split with Code Live Emulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Skills Lists Bento Card Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, index) => {
                const isSelected = selectedSkill?.name === skill.name;
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    key={skill.name}
                    onClick={() => selectSkillHandler(skill)}
                    className={`p-6 rounded-none cursor-pointer transition-all duration-400 border text-left flex flex-col justify-between h-[155px] relative group overflow-hidden ${
                      isSelected
                        ? 'bg-neutral-900/50 border-neutral-600 shadow-xl'
                        : 'bg-neutral-950/25 border-neutral-900 hover:border-neutral-850 hover:bg-neutral-900/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-wildest pb-0.5 border-b border-transparent group-hover:border-neutral-700 transition-all">
                          {skill.category}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className={`w-1 h-1 ${isSelected ? 'bg-white animate-pulse' : 'bg-neutral-850'}`} />
                          <span className="font-mono text-xs text-neutral-450 font-semibold">{skill.level}%</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-serif font-bold text-white tracking-wide mb-2 group-hover:text-neutral-300 transition-colors duration-300">
                        {skill.name}
                      </h3>
                    </div>
 
                    <div className="w-full">
                      {/* Linear level indicator */}
                      <div className="w-full h-1 bg-neutral-900 rounded-none overflow-hidden mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.1 }}
                          className="h-full bg-white rounded-none"
                        />
                      </div>
                      <span className="text-[9px] font-mono text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1 uppercase tracking-widest">
                        <Terminal size={10} /> Simulated Execution Ready
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
 
          {/* Interactive Shell / Terminal Sandbox Container */}
          <div className="lg:col-span-12 xl:col-span-5 border border-neutral-900 rounded-none overflow-hidden bg-[#0a0a09]/60 backdrop-blur-md shadow-2xl relative">
            <div className="absolute top-0 right-0 p-8 opacity-[0.02] pointer-events-none">
              <Code size={180} className="text-white" />
            </div>
            
            {/* Window bar */}
            <div className="bg-[#0f0f0f] border-b border-neutral-900 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-none bg-neutral-800 border border-neutral-700" />
                <span className="w-2.5 h-2.5 rounded-none bg-neutral-800 border border-neutral-700" />
                <span className="w-2.5 h-2.5 rounded-none bg-neutral-800 border border-neutral-700" />
                <span className="ml-3 font-mono text-xs text-neutral-400">meghana_shell.py</span>
              </div>
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest bg-neutral-900 text-neutral-300 px-2.5 py-1 rounded-sm border border-neutral-800">
                Sandbox V1.0
              </span>
            </div>
 
            {/* Editor Context Panel */}
            <div className="p-6">
              <div className="mb-4">
                <span className="text-xs font-mono text-neutral-450 block mb-1">Snippet: {selectedSkill ? selectedSkill.name : 'Select a skill to inspect'}</span>
                {selectedSkill && (
                  <div className="p-4 rounded-none bg-[#050505] border border-neutral-900 h-[190px] overflow-y-auto text-left relative font-mono text-[11px] leading-relaxed text-neutral-400">
                    <pre className="whitespace-pre-wrap">{selectedSkill.typeCode}</pre>
                  </div>
                )}
              </div>
 
              {/* Action Buttons */}
              <div className="flex items-center gap-3 mb-4">
                <button
                  onClick={() => selectedSkill && runCodeSimulation(selectedSkill)}
                  disabled={isRunning || !selectedSkill}
                  className={`flex-1 py-3 px-4 rounded-none font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 ${
                    isRunning
                      ? 'bg-neutral-900 text-neutral-600 border border-neutral-800 cursor-not-allowed'
                      : 'bg-white text-black hover:bg-neutral-200 cursor-pointer'
                  }`}
                >
                  {isRunning ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-neutral-600 border-t-transparent rounded-full animate-spin" />
                      Runtime running
                    </>
                  ) : (
                    <>
                      <Play size={11} fill="currentColor" />
                      Run Simulation
                    </>
                  )}
                </button>
                
                <button
                  onClick={() => setTerminalOutput([])}
                  disabled={terminalOutput.length === 0}
                  className="px-4 py-3 rounded-none border border-neutral-800 bg-neutral-950/30 text-neutral-400 hover:text-white hover:border-neutral-600 transition-all font-mono text-xs uppercase tracking-widest"
                >
                  Reset
                </button>
              </div>
 
              {/* Terminal Screen log */}
              <div className="rounded-none bg-[#050505] border border-neutral-905 h-[180px] p-4 overflow-y-auto font-mono text-[11px] text-left">
                {terminalOutput.length === 0 ? (
                  <div className="text-neutral-600 h-full flex flex-col justify-center items-center gap-2 font-mono text-[11px] tracking-wide uppercase">
                    <Terminal size={16} className="text-neutral-750" />
                    <span>Click Run Simulation above.</span>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {terminalOutput.map((line, idx) => {
                      if (!line || typeof line !== 'string') return null;
                      let color = 'text-neutral-400';
                      if (line.startsWith('>>>')) color = 'text-white font-bold underline decoration-neutral-800';
                      else if (line.startsWith('[')) {
                        if (line.includes('[SYSTEM]') || line.includes('[SUCCESS]')) color = 'text-white font-medium';
                        else if (line.includes('[ACCURACY]')) color = 'text-neutral-200 font-semibold';
                        else if (line.includes('[EPOCH]')) color = 'text-neutral-600';
                        else if (line.includes('[LLM CLONE]')) color = 'text-white font-serif italic';
                        else color = 'text-neutral-400';
                      } else if (line.startsWith('$')) {
                        color = 'text-neutral-500';
                      }
                      
                      return (
                        <div key={idx} className={`${color} leading-relaxed break-all`}>
                          {line}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
 
            {/* Bottom Status panel info */}
            <div className="bg-[#050505] border-t border-neutral-900 px-6 py-3 flex items-center justify-between text-[10px] font-mono text-neutral-550">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-none bg-emerald-500 animate-pulse" />
                VENV: ACTIVE (python-3.11.2)
              </span>
              <span>LINT: CLEAN</span>
            </div>
 
          </div>
        </div>
      </div>
    </section>
  );
}
