/* ------------------ common helpers ------------------ */
function $(q){return document.querySelector(q)}
function $all(q){return Array.from(document.querySelectorAll(q))}

/* set years in footers */
[ 'year','year2','year3','year4','year5'].forEach(id=>{
  const el = document.getElementById(id); if(el) el.textContent = new Date().getFullYear()
})

/* highlight active nav link by href filename */
document.addEventListener('DOMContentLoaded', ()=>{
  const path = location.pathname.split('/').pop() || 'index.html'
  $all('nav a').forEach(a=>{
    if(a.getAttribute('href')===path) a.classList.add('active')
  })
})

/* smooth scroll for hash anchors (if any) */
$all('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault()
    const t = document.querySelector(a.getAttribute('href'))
    if(t) t.scrollIntoView({behavior:'smooth'})
  })
})

/* ------------------ Demo data (replace with real later) ------------------ */
const demoData = [
  { type:'blood', name:'Ramesh Kumar', blood:'A+', city:'Lucknow', phone:'9000000001', details:'Available now' },
  { type:'blood', name:'Sana Khan', blood:'O-', city:'Kanpur', phone:'9000000002', details:'Can donate on weekends' },
  { type:'organ', name:'City Hospital', organ:'kidney', city:'Lucknow', contact:'hospital@example.com', details:'Transplant coordinator' },
  { type:'centre', name:'Lucknow Blood Bank', city:'Lucknow', phone:'0522-123456', details:'Open 9am-5pm' }
]

/* ------------------ Render helpers ------------------ */
function renderCards(containerSelector, items, kind){
  const container = $(containerSelector)
  if(!container) return
  container.innerHTML = ''
  if(items.length===0){
    container.innerHTML = '<div class="result-card"><em>No results found.</em></div>'; return
  }
  items.forEach(it=>{
    const div = document.createElement('div'); div.className='result-card'
    let html = `<strong>${it.name}</strong><div class="muted">${it.city||''}</div>`
    if(it.blood) html += `<div>Blood group: ${it.blood}</div>`
    if(it.organ) html += `<div>Organ: ${it.organ}</div>`
    if(it.details) html += `<div>${it.details}</div>`
    if(it.phone||it.contact) html += `<div>Contact: ${it.phone||it.contact}</div>`
    div.innerHTML = html
    container.appendChild(div)
  })
}

/* ------------------ Search handlers ------------------ */
const bloodSearchBtn = $('#blood-search')
if(bloodSearchBtn) bloodSearchBtn.addEventListener('click', ()=>{
  const bg = ($('#blood-group').value || '').trim()
  const city = ($('#blood-city').value || '').trim().toLowerCase()
  const results = demoData.filter(d=>d.type==='blood' && (bg==='' || (d.blood||'').toLowerCase()===bg.toLowerCase()) && (city==='' || (d.city||'').toLowerCase().includes(city)))
  renderCards('#blood-results', results, 'blood')
})

const organSearchBtn = $('#organ-search')
if(organSearchBtn) organSearchBtn.addEventListener('click', ()=>{
  const organ = ($('#organ-type').value || '').trim().toLowerCase()
  const city = ($('#organ-city').value || '').trim().toLowerCase()
  const results = demoData.filter(d=>d.type==='organ' && (organ==='' || (d.organ||'').toLowerCase()===organ) && (city==='' || (d.city||'').toLowerCase().includes(city)))
  renderCards('#organ-results', results, 'organ')
})

/* centres list */
if($('#centres-list')) renderCards('#centres-list', demoData.filter(d=>d.type==='centre'))

/* ------------------ Donation form show/hide ------------------ */
function showForm(){
  const t = ($('#donationType') && $('#donationType').value) || ''
  if($('#bloodForm')) $('#bloodForm').classList.add('hidden')
  if($('#organForm')) $('#organForm').classList.add('hidden')
  if(t==='blood' && $('#bloodForm')) $('#bloodForm').classList.remove('hidden')
  if(t==='organ' && $('#organForm')) $('#organForm').classList.remove('hidden')
}

/* ------------------ Form submit handling (front-end only) ------------------ */
function handleSubmit(e){
  e.preventDefault()
  const form = e.target
  const formData = new FormData(form)
  const obj = {}
  for(const [k,v] of formData.entries()){
    // for file inputs, store file name only (do not upload). In production, send to backend or cloud storage.
    if(v instanceof File){
      obj[k] = v.name || ''
    } else {
      obj[k] = v
    }
  }
  obj.submittedAt = new Date().toISOString()
  // store to localStorage for demo
  const key = form.id === 'organForm' ? 'organ_registrations' : 'blood_registrations'
  const arr = JSON.parse(localStorage.getItem(key) || '[]')
  arr.push(obj)
  localStorage.setItem(key, JSON.stringify(arr))

  // user feedback
  $('#formMessage').textContent = 'Thank you! Your registration was saved (demo). We stored a record in your browser.'
  $('#formMessage').style.color = 'green'
  // optionally clear form
  form.reset()
  showForm() // hide forms after submit
  // redirect after short delay (optional)
  setTimeout(()=>{ location.href = 'index.html' }, 1600)
}

/* expose showForm & handleSubmit to global scope for inline onChange/onsubmit usage in HTML */
window.showForm = showForm
window.handleSubmit = handleSubmit

/* ------------------ small helper: donateNow used in older version if present ------------------ */
function donateNow(){
  alert('Redirecting to donation form')
  location.href = 'donate.html'
}
window.donateNow = donateNow
