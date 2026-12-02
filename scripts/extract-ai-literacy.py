"""Convert Think_Sriram_AI_Literacy_V5.4.docx into reader-friendly lesson files.

Usage:  python -I scripts/extract-ai-literacy.py Think_Sriram_AI_Literacy_V5.4.docx

Writes content/learn/ai-literacy/NN-slug.md (one file per lesson). The site renders
these at /learn/ai/literacy/<slug>.

Editorial choices (kept deliberately simple, "read and gain knowledge"):
  - Assessment and certification material is left out: competency levels and matrix,
    baseline self-check, knowledge check, final 50-question assessment and answer key,
    pass thresholds, evidence-to-submit lines, productivity worksheet, testing protocol,
    pilot and facilitator guide, release notes and the notes page.
  - Reference markers such as [R3] are removed from the text; the sources are listed
    on their own page.
  - Diagrams are rebuilt as text step lists (::steps blocks) instead of images.
"""
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'

OUT = Path('content/learn/ai-literacy')

# ---------------------------------------------------------------- read the docx

def read_blocks(src):
    z = zipfile.ZipFile(src)
    doc = ET.fromstring(z.read('word/document.xml'))
    styles = {}
    for s in ET.fromstring(z.read('word/styles.xml')).iter(W + 'style'):
        n = s.find(W + 'name')
        styles[s.get(W + 'styleId')] = n.get(W + 'val') if n is not None else s.get(W + 'styleId')
    rels = {r.get('Id'): r.get('Target') for r in ET.fromstring(z.read('word/_rels/document.xml.rels'))}

    def text(p):
        out = []
        for node in p.iter():
            if node.tag == W + 't' and node.text:
                out.append(node.text)
            elif node.tag == W + 'tab':
                out.append('\t')
            elif node.tag == W + 'br':
                out.append('\n')
            elif node.tag == A + 'blip':
                target = rels.get(node.get(R + 'embed'), '')
                out.append(f'[IMG {Path(target).stem}]')
        return ''.join(out).strip()

    def style(p):
        ps = p.find(f'{W}pPr/{W}pStyle')
        return styles.get(ps.get(W + 'val'), 'Normal') if ps is not None else 'Normal'

    blocks = []
    for el in doc.find(W + 'body'):
        if el.tag == W + 'p':
            t = text(el)
            if t:
                blocks.append((style(el), t))
        elif el.tag == W + 'tbl':
            rows = [[' / '.join(filter(None, (text(p) for p in tc.iter(W + 'p')))) for tc in tr.findall(W + 'tc')]
                    for tr in el.iter(W + 'tr')]
            blocks.append(('table', rows))
    return blocks


def sections(blocks):
    """Map 'H1 title' and 'H1 title > H2 title' to their blocks (headings excluded)."""
    out, h1, h2 = {}, None, None
    for kind, value in blocks:
        if kind == 'heading 1':
            h1, h2 = value, None
            out[h1] = []
        elif kind == 'heading 2':
            h2 = value
            out[f'{h1} > {h2}'] = []
        elif h1:
            out[f'{h1} > {h2}' if h2 else h1].append((kind, value))
    return out

# ---------------------------------------------------------------- diagrams as text

STEPS = {
    'image3': ('AI, ML and generative AI', [('AI', 'Broad field of intelligent systems'), ('Machine learning', 'Learns patterns from examples'), ('Generative models', 'Produce new content')]),
    'image4': ('Language generation', [('Input', 'Prompt and available context'), ('Model', 'Computes token probabilities'), ('Generation', 'Selects tokens sequentially'), ('Review', 'Check the resulting claims')]),
    'image5': ('Two ways to supply evidence', [('Direct context', 'Provide relevant text to the model'), ('Retrieval', 'Search a collection for relevant passages'), ('Generation', 'Use supplied evidence to answer'), ('Verification', 'Open and check the original source')]),
    'image6': ('Delegated work and controls', [('Goal', 'Define scope and success criteria'), ('Tools', 'Read only authorised resources'), ('Review', 'Check intermediate results'), ('Approval', 'Human approves consequential action')]),
    'image7': ('Connected applications', [('Assistant', 'Requests a permitted operation'), ('Connector / MCP', 'Exposes tools and resources'), ('Service', 'Enforces identity and access'), ('Audit', 'Record and review actions')]),
    'image8': ('Deep research workflow', [('Question', 'Define scope and date range'), ('Evidence', 'Locate primary sources'), ('Synthesis', 'Compare claims and disagreements'), ('Audit', 'Check each material citation')]),
    'image9': ('Repeatable workflow', [('Trigger', 'Scheduled or event-based start'), ('Process', 'Read, transform and validate'), ('Approval', 'Review before external effects'), ('Record', 'Log results and stop on failure')]),
    'image10': ('Prompt design', [('Task', 'What should be done?'), ('Context', 'What facts and audience matter?'), ('Format', 'What should the result look like?'), ('Constraints', 'What must not be invented?'), ('Evidence', 'How will the result be checked?')]),
    'image11': ('Verification loop', [('Inspect', 'Identify factual claims'), ('Compare', 'Check original evidence'), ('Correct', 'Fix errors and omissions'), ('Decide', 'Use, revise or reject')]),
    'image12': ('Thirty-day learning journey', [('Days 1–7', 'Foundations and safe use'), ('Days 8–14', 'Prompting and verification'), ('Days 15–21', 'Tool practice and comparison'), ('Days 22–28', 'Role application and economics'), ('Days 29–30', 'Capstone and review')]),
    'image13': ('Quality-adjusted time saving', [('Manual', '20 minutes'), ('AI draft', '8 minutes'), ('Review + correction', '5 + 3 = 8 minutes'), ('Net time saved', '4 minutes (20%)')]),
    'image14': ('Training versus inference', [('Training data', ''), ('Parameter adjustment', ''), ('Learned model', ''), ('Inference', 'New input → output')]),
    'image15': ('Confidence is not evidence', [('Fluent assertion', ''), ('Check source', ''), ('Supported?', ''), ('Accept or revise', '')]),
    'image16': ('Retrieval failure', [('Question', ''), ('Retrieve relevant passages', ''), ('Missing passage?', ''), ('Flag gap before answering', '')]),
    'image17': ('Choosing a tool', [('Task requirements', ''), ('Quality and safety gate', ''), ('Compare cost and speed', ''), ('Select smallest adequate option', '')]),
    'image18': ('Spreadsheet verification', [('Raw rows', ''), ('Check types and units', ''), ('Calculate independently', ''), ('Reconcile totals', '')]),
    'image19': ('Search and synthesis', [('Search', 'Locate sources'), ('Read original evidence', ''), ('AI', 'Synthesise'), ('Verify each claim', '')]),
    'image20': ('Evaluation loop', [('Representative cases', ''), ('Expected outcomes', ''), ('Score actual outputs', ''), ('Correct and retest', '')]),
    'image21': ('When to abstain', [('High consequence?', ''), ('Missing authority or evidence?', ''), ('Escalate or defer', ''), ('Proceed only when cleared', '')]),
    'image22': ('Independent thinking', [('Own hypothesis', ''), ('AI counterargument', ''), ('Evidence check', ''), ('Own decision', '')]),
    'image23': ('Prompt injection boundary', [('Untrusted document', ''), ('Extract relevant facts', ''), ('Ignore embedded commands', ''), ('Authorised task only', '')]),
    'image24': ('Agent approval', [('Draft action', ''), ('Validate scope', ''), ('Human approval', ''), ('Execute or stop', '')]),
    'image26': ('Illustrative token segmentation', [('Text', 'unbelievable'), ('Possible split', 'un / believ / able'), ('Tokenizer', 'Determines the actual split'), ('Measure', 'Do not guess')]),
}
# Diagrams that repeat a table right above them, or belong to omitted material.
SKIP_IMAGES = {'image1', 'image2', 'image25', 'image27', 'image28'}


def steps_block(image, note=''):
    title, steps = STEPS[image]
    lines = [f'::steps {title}'] + [f'{label} | {desc}' if desc else label for label, desc in steps]
    if note:
        lines.append(f'note: {note}')
    return '\n'.join(lines + ['::'])

# ---------------------------------------------------------------- text clean-up

DROP_PREFIXES = ('Reading and evidence:', 'Evidence to submit:', 'Five-dimension evidence:', '[R',
                 'This is a proposed Think Sriram teaching framework', 'Instructional illustration')
DROP_SENTENCES = [
    'Complete when the rubric scores at least 8/10 with accuracy and safety at 2.',
]


def clean(text):
    text = re.sub(r'\s*\[R\d+(?:\s*[–-]\s*R?\d+)?(?:\s*[,/]\s*R?\d+)*\]', '', text)
    for sentence in DROP_SENTENCES:
        text = text.replace(sentence, '')
    # Bare URLs become readable links: https://chatgpt.com -> [chatgpt.com](https://chatgpt.com)
    def link(m):
        url = m.group(0).rstrip('.,;')
        tail = m.group(0)[len(url):]
        label = re.sub(r'^https?://(www\.)?', '', url).rstrip('/')
        return f'[{label}]({url}){tail}'
    text = re.sub(r'https?://[^\s)\]]+', link, text)
    return re.sub(r'\s{2,}', ' ', text).strip()


def bold_label(text):
    """'Worked example: a support model…' -> '**Worked example:** a support model…'"""
    # The dimension tag in "Learning objective (Verify):" belongs to the omitted assessment scheme.
    text = re.sub(r'^Learning objective \(\w+\):', 'Learning objective:', text)
    m = re.match(r'^([A-Z][^:\n]{0,48}?):\s+(?=\S)', text)
    # Instructions such as "Use fictional sales: North 120…" are sentences, not labels.
    imperative = m and m.group(1).split()[0] in {'Allow', 'Draft', 'Compare', 'Use', 'Add', 'Research'}
    if m and not imperative and len(m.group(1).split()) <= 6 and not text.startswith('['):
        return f'**{m.group(1)}:** {text[m.end():]}'
    return text


# Answers to exercises are closed by default so readers try first ("Show model answer").
ANSWER_LABELS = ('Model answer', 'Beginner sample answer', 'Sample output', 'Worked deliverable', 'Follow-up message')


def hide_answer(text):
    m = re.match(r'^\*\*(' + '|'.join(ANSWER_LABELS) + r'):\*\* (.+)$', text, re.S)
    return f'::answer {m.group(1)}\n{m.group(2)}\n::' if m else text


def paragraphs(text):
    return [p.strip() for p in text.split('\n') if p.strip()]


def table_md(rows):
    width = max(len(r) for r in rows)
    rows = [r + [''] * (width - len(r)) for r in rows]
    esc = lambda c: clean(c).replace('|', '/')
    out = ['| ' + ' | '.join(esc(c) for c in rows[0]) + ' |', '|' + '---|' * width]
    out += ['| ' + ' | '.join(esc(c) for c in r) + ' |' for r in rows[1:]]
    return '\n'.join(out)


def render(blocks, *, h3='###', bullets=False, list_numbers=False):
    """Turn a section's blocks into Markdown chunks."""
    chunks = []
    i = 0
    while i < len(blocks):
        kind, value = blocks[i]
        caption = ''
        if kind == 'table':
            chunks.append(table_md(value))
        elif kind == 'caption':
            pass  # captions are attached to their diagram below
        elif kind == 'heading 3':
            chunks.append(f'{h3} {clean(value)}')
        elif value.startswith('[IMG '):
            image = value[5:-1]
            if i + 1 < len(blocks) and blocks[i + 1][0] == 'caption':
                caption = re.sub(r'^Figure \d+\.\s*', '', blocks[i + 1][1])
            if image not in SKIP_IMAGES:
                chunks.append(steps_block(image, caption))
        else:
            for p in paragraphs(value):
                if p.startswith(DROP_PREFIXES):
                    continue
                p = clean(p)
                if not p:
                    continue
                if bullets:
                    chunks.append(f'- {p}')
                elif list_numbers and re.match(r'^\d+\.\s', p):
                    chunks.append(p)
                else:
                    chunks.append(hide_answer(bold_label(p)))
        i += 1
    # Consecutive list items must sit on adjacent lines to form one list.
    out = []
    for chunk in chunks:
        is_item = re.match(r'^(?:- |\d+\.\s)', chunk)
        if out and is_item and re.match(r'^(?:- |\d+\.\s)', out[-1].split('\n')[-1]):
            out[-1] += '\n' + chunk
        else:
            out.append(chunk)
    return out


def section(sec, key, heading=None, **kw):
    title = heading if heading is not None else key.split(' > ')[-1]
    body = render(sec[key], **kw)
    return ([f'## {title}'] if title else []) + body

# ---------------------------------------------------------------- lessons

def build(sec):
    P0 = 'Getting started: competence before convenience'
    P1 = 'Part 1 — The landscape, in plain language'
    P2 = 'Part 2 — Prompt engineering and output evaluation'
    P3 = 'Part 3 — Six guided tool labs'
    P4 = 'Part 4 — AI in your function'
    P5 = 'Part 5 — Mistakes, privacy, ethics and verification'
    P6 = 'Part 6 — 100 ready-to-use prompts'
    P7 = 'Part 7 — Your 30-day learning plan'
    G = 'Quick reference and glossary'
    REF = 'References and edition notes'
    k = lambda part, h2: f'{part} > {h2}'
    lessons = []

    # 1. Before you start -------------------------------------------------
    five = [b for b in sec[k(P0, 'Five dimensions of AI literacy')] if b[0] in ('table',) or b[1].startswith('[IMG')]
    five = five[:1]  # the five-dimension table only; competency levels are omitted
    safety = sec[k(P0, 'Safety before your first prompt')]
    body = render(sec[k(P0, 'Editorial introduction')])
    body += ['## The five parts of AI literacy'] + render(five)
    body += ['## Safety before your first prompt'] + render(safety)
    body.append('Classifying information is a decision aid, not permission by itself.')
    lessons.append(('before-you-start', 'Before you start',
                    'What AI literacy means, and the one safety habit to learn before your first prompt.', body))

    # 2. How AI works ------------------------------------------------------
    body = []
    for h2 in ['AI, ML and generative AI', 'How we arrived here', 'Models, products and reasoning',
               'Training, adaptation and inference', 'Why fluent answers can be wrong',
               'Retrieval, context and memory', 'Embeddings and retrieval']:
        body += section(sec, k(P1, h2))
    lessons.append(('how-ai-works', 'How AI works, in plain language',
                    'What AI, machine learning and generative AI are, and why a fluent answer can still be wrong.', body))

    # 3. What today's AI tools can do -------------------------------------
    agents = sec[k(P1, 'Agents, computer use and interoperability')]
    multimodal = sec[k(P1, 'Multimodality and synthetic media')]
    # The "Connected applications" diagram (MCP) sits under multimodality in the document;
    # it explains connectors, so it moves to the agents section.
    moved = [b for b in multimodal if b[1] == '[IMG image7]' or (b[0] == 'caption' and 'protocol' in b[1])]
    multimodal = [b for b in multimodal if b not in moved]
    body = ['## Agents, computer use and interoperability'] + render(agents + moved)
    body += ['## Multimodality and synthetic media'] + render(multimodal)
    for h2 in ['Small models, open weights and local AI', 'Developments to understand in late 2026',
               'Deep research: evidence, not just answers', 'From chat to finished artifacts',
               'Repeatable workflows', 'India and workforce implications']:
        body += section(sec, k(P1, h2))
    lessons.append(('what-ai-can-do', 'What today’s AI tools can do',
                    'Agents, connected tools, deep research, finished documents and automated workflows, explained simply.', body))

    # 4. Using AI wisely ---------------------------------------------------
    body = []
    for h2 in ['Choosing the right model and tool', 'Documents and spreadsheets', 'AI search versus conventional search',
               'Reliable workflows and evaluation', 'When not to use AI', 'Independent thinking and personal learning']:
        body += section(sec, k(P1, h2))
    lessons.append(('using-ai-wisely', 'Using AI wisely',
                    'How to choose the right tool, check numbers and sources, and know when not to use AI at all.', body))

    # 5. Writing better prompts -------------------------------------------
    intro = [b for b in sec[P2] if b[0] != 'heading 3' or not b[1].startswith('Twenty')]
    first_example = next(i for i, b in enumerate(intro) if b[0] == 'heading 3')
    body = render(intro[:first_example])
    body.append(steps_block('image10', 'Role labels are optional; evidence is essential for factual work.'))
    body += ['## Twenty worked examples'] + render(intro[first_example:])
    practice = [b for b in sec[k(P2, 'Practice and answer')] if not b[1].startswith('[IMG') and b[0] != 'caption']
    body += ['## Practice'] + render(practice)
    rubric = next(b for b in sec[k(P2, 'Output quality rubric')] if b[0] == 'table')[1]
    rows = [['Criterion', 'Weak', 'Acceptable', 'Strong']]
    rows += [[name] + [part.strip()[0].upper() + part.strip()[1:] for part in levels.split('/')] for name, levels in rubric[1:]]
    body += ['## How to judge an AI answer', table_md(rows),
             'For consequential work, accuracy and safety must both be strong. This is a teaching rubric, not a guarantee. '
             'Compare time including verification and correction against the manual baseline.',
             steps_block('image11', 'Verification is an independent activity.')]
    lessons.append(('writing-better-prompts', 'Writing better prompts',
                    'A simple five-part recipe for prompts, with twenty before-and-after examples.', body))

    # 6. Try six AI tools --------------------------------------------------
    body = render(sec[P3])
    for h2 in ['ChatGPT — Draft a client update', 'Claude — Compare policy text', 'Gemini — Explain spreadsheet changes',
               'NotebookLM — Source-grounded research', 'Microsoft 365 Copilot — Summarise work',
               'Perplexity — Research a public fact']:
        blocks = [(kind, re.sub(r'\s*•\s*\w+$', '', v) if kind == 'heading 3' else v) for kind, v in sec[k(P3, h2)]]
        body += ['## ' + h2] + render(blocks)
    lessons.append(('try-six-ai-tools', 'Try six AI tools',
                    'Guided practice with ChatGPT, Claude, Gemini, NotebookLM, Microsoft 365 Copilot and Perplexity.', body))

    # 7. Six workplace projects --------------------------------------------
    body = ['Each project gives you fictional inputs and a deliverable to produce. Try it yourself first, then compare '
            'your work with the model answer. Model answers are illustrative, not live tool outputs.']
    projects = [b for b in sec[k(P3, 'Six end-to-end professional projects')] if b[0] != 'Normal' or not b[1].startswith('Use the supplied')]
    body += render(projects, h3='##')
    body += section(sec, k(P3, 'Cross-tool workflow'))
    lessons.append(('workplace-projects', 'Six workplace projects',
                    'Six end-to-end tasks with model answers, from a client update to a public research brief.', body))

    # 8. AI in your job ----------------------------------------------------
    body = ['Pick your function below. Each one shows where AI helps most, a prompt to try, the boundary not to cross, '
            'and a small practice case.']
    for h2 in ['Human Resources', 'Finance', 'Sales', 'Marketing', 'Legal', 'Operations', 'People Managers']:
        blocks = sec[k(P4, h2)]
        # In the document a function's "Transfer exercise" opens its section; it reads better at the end.
        transfer = [b for b in blocks if b[1].startswith('Transfer exercise')]
        blocks = [b for b in blocks if b not in transfer] + transfer
        out, mode = [f'## {h2}'], None
        for kind, value in blocks:
            if kind == 'heading 3':
                mode = 'bullets' if value == 'Where AI Helps Most' else None
                out.append('### ' + {'Where AI Helps Most': 'Where AI helps most', 'Try This Prompt': 'Try this prompt'}.get(value, value))
            else:
                out += render([(kind, value)], bullets=(mode == 'bullets'))
        # merge adjacent bullet chunks
        merged = []
        for chunk in out:
            if merged and chunk.startswith('- ') and merged[-1].split('\n')[-1].startswith('- '):
                merged[-1] += '\n' + chunk
            else:
                merged.append(chunk)
        body += merged
    lessons.append(('ai-in-your-job', 'AI in your job',
                    'Where AI helps most in HR, finance, sales, marketing, legal, operations and people management.', body))

    # 9. Staying safe ------------------------------------------------------
    body = render(sec[P5])
    for h2 in ['Prompt injection', 'Agent oversight', 'Bias and accountability', 'Copyright and privacy',
               'Verification checklist', 'Scenario check']:
        body += section(sec, k(P5, h2))
    value = [b for b in sec[k(P5, 'Measuring the real value of AI at work')]]
    body += ['## Measuring the real value of AI at work'] + render(value[:1])
    body.append(steps_block('image13', 'Compare equivalent quality and include all review effort.'))
    body += render(value[1:])
    lessons.append(('staying-safe', 'Staying safe: privacy, ethics and checking',
                    'Prompt injection, agent oversight, bias, privacy, and how to tell whether AI really saves time.', body))

    # 10. 100 prompts ------------------------------------------------------
    body = render(sec[P6])
    for key in [key for key in sec if key.startswith(P6 + ' > ')]:
        body += section(sec, key, list_numbers=True)
    lessons.append(('100-prompts', '100 ready-to-use prompts',
                    'Ready-made prompts for email, meetings, research, reports, planning, HR, finance, sales, learning and decisions.', body))

    # 11. 30-day plan ------------------------------------------------------
    plan = sec[P7]
    days, out = [], []
    for kind, value in plan:
        if kind == 'heading 3' and value.startswith('Day 29'):
            days.append('day29')
        if kind == 'heading 3' and value.startswith('Day 30'):
            days.append('day30')
        if days and days[-1] == 'day29' and value.startswith('Learning objective'):
            value = value.replace('Practice: Use one project above; submit artifact, prompt, evidence and decision.',
                                  'Practice: Choose one project from the Six workplace projects lesson. Produce the artifact, your prompt, your source checks and a decision.')
            value = re.sub(r'\nModel answer:.*$', '', value)
            # Plain wording in place of the scoring language of the omitted assessment.
            value = value.replace('Accuracy and safety are non-compensatory gates.',
                                  'Accuracy and safety cannot be traded off against other strengths.')
            value = value.replace('Which failure would block release despite a high total?',
                                  'Which mistake would stop you using the result, however polished it looks?')
        if days and days[-1] == 'day30' and value.startswith('Learning objective'):
            value = value.replace('Practice: Repeat baseline and compare day 29 work. Identify next goal.',
                                  'Practice: Compare your Day 2 work with your Day 29 work. Identify your next learning goal.')
            value = re.sub(r'\nModel answer:.*$', '', value)
        out.append((kind, value))
    # Drop the trailing time-saving diagram (it lives in the safety lesson) and everything after the plan.
    out = [b for b in out if b[1] != '[IMG image13]' and not (b[0] == 'caption' and 'review effort' in b[1])]
    body = render(out, h3='##')
    lessons.append(('30-day-plan', 'Your 30-day learning plan',
                    'Thirty short daily exercises, about 35 minutes each, that build the habit one step at a time.', body))

    # 12. Glossary ---------------------------------------------------------
    quick = sec[G][0][1]  # "Before: … During: … After: …"
    steps = re.findall(r'(Before|During|After): (.+?)(?= (?:During|After):|$)', quick)
    body = ['## Quick reference', 'A three-step habit for every task:',
            '\n'.join(f'- **{label}:** {text[0].upper() + text[1:]}' for label, text in steps)]
    body += ['## Key terms'] + render(sec[G][1:])
    extra = sec[k(G, 'Additional terms')][0][1]
    for term, definition in re.findall(r'([A-Z][a-z]+(?: [a-z]+)*?): (.+?\.)(?= [A-Z][a-z]+(?: [a-z]+)*?:|$)', extra):
        body += [f'### {term[0].upper() + term[1:]}', definition[0].upper() + definition[1:]]
    lessons.append(('glossary', 'Glossary and quick reference',
                    'Plain definitions of the AI terms used in this guide, plus a three-step habit for every task.', body))

    # 13. Sources ----------------------------------------------------------
    refs = []
    for kind, value in sec[k(REF, 'Reference and claim register')]:
        m = re.match(r'^\[R\d+\]\s*(.+?)\.?\s+(https?://\S+)', value.split('\n')[0])
        if m:
            title, url = m.group(1).rstrip('. '), m.group(2).rstrip('.;')
            site = re.sub(r'^https?://(www\.)?', '', url).split('/')[0]
            end = '' if title.endswith('?') else '.'
            refs.append(f'- {title}{end} [{site}]({url})')
    body = ['These are the published sources behind the guide, for anyone who wants to read further. '
            'AI products change quickly, so check each tool’s current official help pages before relying on a feature.',
            '\n'.join(refs)]
    lessons.append(('sources', 'Sources and further reading',
                    'Where the facts in this guide come from, for further reading.', body))
    add_practice(lessons)
    return lessons

# ---------------------------------------------------------------- practice inside each lesson

COURSE = '/learn/ai/literacy'
# Topic lesson -> matching 30-day exercises, tool labs, projects and prompts (by number).
# Labs and projects are linked (they are long walkthroughs); exercises and prompts are repeated in full.
PRACTICE = {
    'before-you-start': {'days': [2, 5, 28], 'prompts': [2, 22]},
    'how-ai-works': {'days': [1, 3, 4, 6], 'prompts': [22, 83, 88]},
    'what-ai-can-do': {'days': [7, 18, 20], 'labs': ['NotebookLM — Source-grounded research', 'Perplexity — Research a public fact'],
                       'projects': ['Evidence brief — NotebookLM', 'Public research brief — Perplexity'], 'prompts': [29, 25, 30]},
    'using-ai-wisely': {'days': [16, 17, 21, 23], 'labs': ['Claude — Compare policy text', 'Gemini — Explain spreadsheet changes'],
                        'projects': ['Policy comparison — Claude', 'Regional performance — Gemini'], 'prompts': [35, 62, 93, 95]},
    'writing-better-prompts': {'days': [8, 9, 10, 11, 12, 13, 14, 15], 'labs': ['ChatGPT — Draft a client update'],
                               'projects': ['Client status brief — ChatGPT'], 'prompts': [3, 5, 11, 21, 31, 82]},
    'ai-in-your-job': {'days': [22, 24], 'by_function': {
        'Human Resources': [51, 52, 53, 54, 57], 'Finance': [62, 63, 64, 66, 70], 'Sales': [71, 73, 74, 75, 77],
        'Marketing': [79, 72, 24, 34], 'Legal': [26, 28, 69, 35], 'Operations': [31, 43, 46, 49],
        'People Managers': [53, 57, 60, 92, 95]}},
    'staying-safe': {'days': [19, 25, 26, 27], 'labs': ['Microsoft 365 Copilot — Summarise work'],
                     'projects': ['Meeting action register — Microsoft 365 Copilot'], 'prompts': [42, 94, 97]},
}


def anchor(heading):
    """Matches the heading ids the site gives h2/h3 (components/Markdown.tsx articleBlocks)."""
    return 'section-' + re.sub(r'[^\w]+', '-', heading.lower()).strip('-').replace('_', '-')


def add_practice(lessons):
    by_slug = {slug: body for slug, _, _, body in lessons}

    # Days of the 30-day plan: "## Day 08 — Task clarity" followed by its field paragraphs.
    days, current = {}, None
    for chunk in by_slug['30-day-plan']:
        m = re.match(r'^## Day (\d+) — (.+)$', chunk)
        if m:
            current = int(m.group(1))
            days[current] = [f'### Day {current} — {m.group(2)}']
        elif chunk.startswith('## '):
            current = None
        elif current:
            days[current].append(chunk)

    prompts = {}
    for chunk in by_slug['100-prompts']:
        for line in chunk.split('\n'):
            m = re.match(r'^(\d+)\.\s+(.+)$', line)
            if m:
                prompts[int(m.group(1))] = m.group(2)
    bullets = lambda numbers: '\n'.join(f'- {prompts[n]}' for n in numbers)

    for slug, plan in PRACTICE.items():
        body = by_slug[slug]
        body += ['## Practise this',
                 'Try these after reading. Attempt each exercise before you read the model answer, and use only '
                 'fictional or public information.']
        for number in plan['days']:
            body += days[number]
        links = [f'- [{lab}]({COURSE}/try-six-ai-tools#{anchor(lab)}) — guided lab' for lab in plan.get('labs', [])]
        links += [f'- [{project}]({COURSE}/workplace-projects#{anchor(project)}) — workplace project' for project in plan.get('projects', [])]
        if links:
            body += ['### Try it in a real tool', 'Each walkthrough gives you practice material, the mistake to watch for and a sample answer.', '\n'.join(links)]
        if plan.get('prompts'):
            body += ['### Prompts to try', bullets(plan['prompts']),
                     f'More in [100 ready-to-use prompts]({COURSE}/100-prompts).']
        for function, numbers in plan.get('by_function', {}).items():
            body += [f'### Prompts for {function}', bullets(numbers)]
        if plan.get('by_function'):
            body.append(f'More in [100 ready-to-use prompts]({COURSE}/100-prompts).')

    # The reference lessons say where their pieces are also used.
    by_slug['30-day-plan'].insert(1, 'You can follow the plan day by day here. Each exercise also appears at the end of the lesson it practises, under “Practise this”.')


def main():
    src = sys.argv[1] if len(sys.argv) > 1 else 'Think_Sriram_AI_Literacy_V5.4.docx'
    sec = sections(read_blocks(src))
    lessons = build(sec)
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob('*.md'):
        old.unlink()
    for number, (slug, title, summary, body) in enumerate(lessons, 1):
        text = '\n\n'.join(chunk for chunk in body if chunk.strip())
        front = f'---\ntitle: {title}\nsummary: {summary}\n---\n\n'
        (OUT / f'{number:02d}-{slug}.md').write_text(front + text + '\n', encoding='utf-8')
        words = len(re.sub(r'[|#*:\-\[\]()]', ' ', text).split())
        print(f'{number:02d}-{slug}.md  {words} words')


if __name__ == '__main__':
    main()
