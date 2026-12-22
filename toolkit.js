import {siNodedotjs, siNestjs, siExpress, siJavascript, siPrisma, siMongodb, siPostgresql, siMysql, siAsterisk, siDocker, siNginx, siPm2} from 'simple-icons/icons'

const groups = {
  Backend: [
    ['Node.js', siNodedotjs, 'JavaScript services and the backend of my Urdu language platform.'],
    ['NestJS', siNestjs, 'Structured APIs for listing classic cars on CollectorCarDepot.'],
    ['Express', siExpress, 'HTTP endpoints for mobile and web applications at MAC World Technology.'],
    ['JavaScript', siJavascript, 'Application logic across web interfaces and Node.js services.'],
  ],
  Data: [
    ['MongoDB', siMongodb, 'Vehicle listings stored as documents and modeled with Mongoose.'],
    ['PostgreSQL', siPostgresql, 'Relational data, constraints and SQL queries.'],
    ['MySQL', siMysql, 'Persistent application data and relational schemas.'],
    ['Prisma', siPrisma, 'Schema modeling and type-safe database access.'],
  ],
  'Voice & AI': [
    ['Asterisk', siAsterisk, 'Phone call handling for Mia Tradie.'],
    ['SIP', null, 'Call signaling between phone systems and the voice service.'],
    ['OpenAI', null, 'Language model integration for conversational applications.'],
    ['Grok', null, 'Language model integration for AI chatbots.'],
  ],
  Cloud: [
    ['AWS', null, 'Cloud deployment and S3 object storage.'],
    ['Docker', siDocker, 'Containerized application environments.'],
    ['Nginx', siNginx, 'Reverse proxy configuration and HTTPS for deployed services.'],
    ['PM2', siPm2, 'Node.js process management on virtual private servers.'],
  ],
}

const categories = document.querySelector('.categories')
const grid = document.querySelector('.technologies')
const note = document.querySelector('.tech-note')
function choose(group, target) {
  for (const button of group.children) button.setAttribute('aria-pressed', button === target)
}
for (const [name, items] of Object.entries(groups)) {
  const category = document.createElement('button')
  category.textContent = name
  categories.append(category)
  category.onclick = () => {
    choose(categories, category)
    grid.replaceChildren()
    for (const [label, icon, usage] of items) {
      const button = document.createElement('button')
      button.innerHTML = icon ? `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icon.path}"/></svg>` :
        `<b aria-hidden="true">${label === 'OpenAI' ? 'AI' : label}</b>`
      button.append(label)
      button.onclick = () => {
        choose(grid, button)
        note.textContent = usage
      }
      grid.append(button)
    }
    grid.firstElementChild.click()
  }
}
categories.firstElementChild.click()
