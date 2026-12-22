const studies = [
  {
    problem: 'A customer calls a trades business while the team is out on a job. The call needs an answer and a way to follow up.',
    steps: [
      ['Phone call', 'Asterisk handles the call over SIP and connects the caller to the voice service.'],
      ['Voice agent', 'The language model interprets the request and responds during the call.'],
      ['Follow-up', 'The call workflow can trigger a text message or email so the conversation continues after the caller hangs up.'],
    ],
  },
  {
    problem: 'Mobile subscribers need quick answers to service questions without having to sift through unrelated instructions.',
    steps: [
      ['Question', 'The subscriber asks a mobile service question through FlyingKiwi.'],
      ['Support bot', 'The chatbot handles the request in the context of a mobile network provider that uses Octane.'],
      ['Response', 'I focused the reply on the specific service question so the customer has a clear next step.'],
    ],
  },
  {
    problem: 'A classic car marketplace needs to serve browsers and give a separate team control over the vehicle listings.',
    steps: [
      ['React CMS', 'Editors work with listing details in the content management interface.'],
      ['NestJS API', 'The API separates listing operations from the React interface and provides data for the marketplace.'],
      ['MongoDB', 'Mongoose defines a consistent shape for the vehicle records stored in MongoDB.'],
    ],
  },
  {
    problem: 'Urdu language tools are spread across different services. My final year project brought those tools into a shared interface.',
    steps: [
      ['Angular', 'One web interface lets a user choose a language service and provide Urdu text.'],
      ['Node.js', 'The backend handles service requests independently of the interface.'],
      ['Sequelize', 'The data layer uses Sequelize models to keep database operations separate from the service logic.'],
    ],
  },
]

const script = [
  'Caller · “Can I arrange a repair for Friday?”',
  'Voice agent · “I can pass that on. Can we text you at this number?”',
  'SMS · “We received your request for Friday and will confirm a time.”',
]

let timer
export function stopDemo() {
  clearInterval(timer)
}

export function renderStudy(dialog, index) {
  stopDemo()
  const {problem, steps} = studies[index]
  dialog.querySelector('.problem').textContent = problem
  const flow = dialog.querySelector('.flow')
  flow.innerHTML = `<h3>How it works</h3>
    <div class="nodes" role="group" aria-label="Explore the system">
      ${steps.map(([label], i) => `<button><small>0${i + 1}</small>${label}</button>`).join('')}
    </div><p aria-live="polite"></p>`
  const demo = dialog.querySelector('.demo')
  demo.replaceChildren()
  const buttons = flow.querySelectorAll('button')
  let step = 0
  function select(i) {
    step = i
    buttons.forEach((b, n) => b.setAttribute('aria-pressed', n === i))
    flow.querySelector('p').textContent = steps[i][1]
    if (!index) demo.querySelector('p').textContent = script[i]
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    if (!index) pause('Play from here')
    select(i)
  }))
  if (index) return select(0)

  demo.innerHTML = `<div><button>Play example</button>
    <div class="wave" aria-hidden="true">${Array.from({length: 36}, (_, i) =>
      `<i style="--level:${Math.round(16 + Math.abs(Math.sin(i * 1.3) * Math.sin(i * .27)) * 84)}%;--delay:-${i * 97}ms"></i>`).join('')}</div></div>
    <p></p><small>Simulated call · No audio</small>`
  const play = demo.querySelector('button')
  function pause(label) {
    stopDemo()
    demo.classList.remove('playing')
    play.textContent = label
  }
  demo.classList.remove('playing')
  play.addEventListener('click', () => {
    if (demo.classList.contains('playing')) return pause('Resume')
    if (play.textContent === 'Replay') select(0)
    play.textContent = 'Pause'
    demo.classList.add('playing')
    timer = setInterval(() => {
      if (step === steps.length - 1) pause('Replay')
      else select(step + 1)
    }, 3900)
  })
  select(0)
}
