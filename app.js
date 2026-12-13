const $ = id => document.getElementById(id);
const STORE = "form-fitness-v1";
const categories = {
  arms:["💪","手臂"],
  back:["🪽","背部"],
  legs:["🦵","腿部"],
  core:["🔥","核心 / 腰腹"],
  chest:["🎽","胸部"],
  shoulders:["🙆‍♀️","肩部"],
  cardio:["🏃‍♀️","有氧"],
  stretch:["🧘‍♀️","拉伸 / 恢复"],
  other:["🎯","其他"]
};
const iconPaths = {
  calendar:'<rect x="3" y="4.5" width="18" height="17" rx="4" fill="currentColor"/><path d="M7 3v4M17 3v4" stroke="#253020" stroke-width="2.2" stroke-linecap="round"/><path d="M7.5 11h2.5v2.5H7.5zM14 11h2.5v2.5H14zM7.5 16h2.5v2H7.5z" fill="#253020"/>',
  collection:'<path d="M6 3.5h12a2.5 2.5 0 0 1 2.5 2.5v15L12 17l-8.5 4v-15A2.5 2.5 0 0 1 6 3.5Z" fill="currentColor"/><path d="M8 8h8M8 11.5h6" stroke="#253020" stroke-width="1.8" stroke-linecap="round"/>',
  compare:'<rect x="3" y="4" width="8" height="15" rx="2" fill="currentColor"/><rect x="13" y="7" width="8" height="12" rx="2" fill="currentColor" opacity=".62"/><path d="M7 8v7M17 11v4" stroke="#253020" stroke-width="1.7" stroke-linecap="round"/>',
  settings:'<path d="M12 2.8 14 4l2.3-.4 1.2 2 2.1 1-.2 2.4 1.2 2-1.2 2 .2 2.4-2.1 1-1.2 2-2.3-.4-2 1.2-2-1.2-2.3.4-1.2-2-2.1-1 .2-2.4-1.2-2 1.2-2-.2-2.4 2.1-1 1.2-2 2.3.4 2-1.2Z" fill="currentColor"/><circle cx="12" cy="11.8" r="3.2" fill="#253020"/>',
  arms:'<path d="M7.8 20.8c-2.1-.1-3.5-.8-3.8-2.4-.2-1.2.5-3.4 1.2-5.7l1.6-5.2c.3-1.1 1.3-1.8 2.4-1.5 1 .3 1.5 1.3 1.2 2.3l-.8 3.1 2.8-1.2 2.1-3.1c.7-1 2-1.2 2.9-.5.8.7 1 1.8.4 2.7l-2.7 4.2c-.4.6-1 1-1.7 1.2l-3.1 1 .2 5.1" /><path d="M8.8 7.2c.6-2.1 2.6-3.8 5.1-4.2 3.2-.5 6.1 1.1 7.3 3.7 1.2 2.6.5 5.6-1.4 7.7-1.2 1.3-2.8 2.2-4.6 2.5" /><path d="M16.5 16.8c-1.1 1.2-1.7 2.6-1.7 4.1" />',
  back:'<circle cx="12" cy="3.5" r="2.1"/><path d="M9.5 6.2c-1.7 1.2-2.8 2.9-3.2 5.1l-.8 4.8-2 5.2M14.5 6.2c1.7 1.2 2.8 2.9 3.2 5.1l.8 4.8 2 5.2M9.5 6.5c.3 2.4 1.1 3.8 2.5 4.6 1.4-.8 2.2-2.2 2.5-4.6M7 11.5c1.1 1.1 2.3 1.7 5 1.7s3.9-.6 5-1.7M8 13.2l1.4 6.7M16 13.2l-1.4 6.7M9.5 20l2.5-1.2 2.5 1.2" /><path d="M9.2 13.5c.1 1.8.9 3.2 2.8 4.2 1.9-1 2.7-2.4 2.8-4.2" />',
  legs:'<path d="M7 3.2c.1 2.1-.4 4.2-1.1 6.2l-.9 3.1c-.5 1.8-.9 3.8-1.2 6l-.5 2.1c-.2.8.3 1.4 1.1 1.4h2.9c.8 0 1.3-.5 1.3-1.3l.1-1.9c.1-2.1.6-4.1 1.3-6l1.2-3.4M17 3.2c-.1 2.1.4 4.2 1.1 6.2l.9 3.1c.5 1.8.9 3.8 1.2 6l.5 2.1c.2.8-.3 1.4-1.1 1.4h-2.9c-.8 0-1.3-.5-1.3-1.3l-.1-1.9c-.1-2.1-.6-4.1-1.3-6l-1.2-3.4" /><path d="M7 3.2c2.8 1.1 7.2 1.1 10 0M6.3 8.5c1.1 1.1 2.1 1.4 3.1 1.1M17.7 8.5c-1.1 1.1-2.1 1.4-3.1 1.1M7.5 11.5c1.2.8 2.2.9 3.1.5M16.5 11.5c-1.2.8-2.2.9-3.1.5" />',
  core:'<path d="M5 3.5c-.1 2.8.4 5.2 1.6 7.2.8 1.3 1.2 2.7 1.1 4.2l-.6 5.6M19 3.5c.1 2.8-.4 5.2-1.6 7.2-.8 1.3-1.2 2.7-1.1 4.2l.6 5.6M5 3.5c2.3 1.3 4.6 1.8 7 1.8s4.7-.5 7-1.8M6.5 8.8c1.6-.7 3.4-1 5.5-1s3.9.3 5.5 1M7.4 13c1.3.6 2.8.9 4.6.9s3.3-.3 4.6-.9M6.8 17.3c1.6.8 3.3 1.2 5.2 1.2s3.6-.4 5.2-1.2" /><path d="M12 10v1M12 14v1" />',
  chest:'<path d="M5 3.5c-.1 2.2.4 4.1 1.4 5.7l1.1 2.1c.6 1.2 1 2.4 1 3.8v5.4M19 3.5c.1 2.2-.4 4.1-1.4 5.7l-1.1 2.1c-.6 1.2-1 2.4-1 3.8v5.4M5 3.5c2 1.1 4.3 1.7 7 1.7s5-.6 7-1.7" /><path d="M7 8.5c1.4-.9 3-1.3 5-1.3s3.6.4 5 1.3l1.1 3.1c.5 1.5-.2 3.2-1.7 3.8-1.2.5-2.8.7-4.4.7s-3.2-.2-4.4-.7c-1.5-.6-2.2-2.3-1.7-3.8L7 8.5Z" fill="#BDF34A" stroke="#BDF34A"/><path d="M7.5 18.5c1.3-.7 2.8-1 4.5-1s3.2.3 4.5 1" />',
  shoulders:'<path d="M8 3.8c1.1 1.1 2.4 1.6 4 1.6s2.9-.5 4-1.6M8 4c-.9 1.4-2.2 2.3-4 2.8-1.3.4-2.1 1.7-2 3l.4 4.3M16 4c.9 1.4 2.2 2.3 4 2.8 1.3.4 2.1 1.7 2 3l-.4 4.3M4 6.8c1.8.1 3.1 1.2 3.8 3.1.6 1.6.6 3.3.1 5.1l-1.3 5.5M20 6.8c-1.8.1-3.1 1.2-3.8 3.1-.6 1.6-.6 3.3-.1 5.1l1.3 5.5" /><path d="M4.2 8.2c1.8-1 3.6-.7 4.8.9l1.2 2.1-3.8 3.1-2.6-1.7M19.8 8.2c-1.8-1-3.6-.7-4.8.9l-1.2 2.1 3.8 3.1 2.6-1.7" fill="#BDF34A" stroke="#BDF34A"/>',
  cardio:'<circle cx="13.2" cy="3.4" r="1.8"/><path d="M11.5 6.1c-1.2.7-2 1.9-2.3 3.3l-.5 2.4 3.1 2.2 2.1-2.3 2.5 1.4 1.2-1.8-3.8-2.2-.8-1.4M11.8 13.2l-3.2 3.2-3.5 1.1M12 13.5l2.5 3.6 3.4 1.3M9.7 8.2l-2.9.1-1.4 2.2M14.1 7.2l2.6-.7 2 1.2M5.1 20H2.8M7 16.5l-1.8 3.5M17.8 20l2.5 1" /><path d="M3 12.5h3.2l1.2-2.1" />',
  stretch:'<circle cx="13.2" cy="4" r="1.8"/><path d="M12 6.2c-1.4 1.4-2.5 3.2-3.4 5.4l-2.1 5.1M12 7.5l3.7 1.3 2.1-1.1M10.2 10.2l-3.1-1.1M9 12.5l3.8 1.1 2.8 5.5M8 16.7l-3.1 3.1M14 8.5c1.4-2.2 2.5-4.2 3.2-6M14.6 19.1l3.1 1.4M4.2 21h3M17.5 21h3" /><path d="M7 16.7c-1.1 1.2-2.3 1.9-3.7 2.2" />',
  other:'<path d="M4 12.5 8.4 8c.8-.8 2-.8 2.8 0l1.1 1.1 1.1-1.1c.8-.8 2-.8 2.8 0l3.8 3.8c.8.8.8 2 0 2.8l-4.4 4.4c-.8.8-2 .8-2.8 0l-1.1-1.1-1.1 1.1c-.8.8-2 .8-2.8 0L4 15.3c-.8-.8-.8-2 0-2.8Z"/><path d="m8.8 12 2.1 2.1 4.3-4.3" />'
};
function svgIcon(name, extraClass=""){
 const paths=iconPaths[name]||iconPaths.other;
 return `<svg class="ui-icon ${extraClass}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths}</svg>`;
}
const encouragements = {
 arms:[
  '手臂训练完成！每一次稳定发力，都在积累属于你的力量感。',
  '今天认真练了手臂，线条和力量都交给时间慢慢沉淀。',
  '女孩的力量不需要很大声，你完成的每一组都在证明。',
  '弯举、伸展、控制节奏——今天的手臂训练很漂亮。',
  '手臂打卡成功！记得补充营养，让肌肉好好恢复。',
  '不必和别人比较，今天比昨天更有力量一点就很好。',
  '这次手臂训练稳稳完成，你正在练出更自信的自己。',
  '每一次认真控制动作，都是对自己的温柔投资。'
 ],
 back:[
  '背部训练完成！挺拔舒展的姿态，来自你一点点练出的力量。',
  '今天把肩胛稳定和背部发力照顾得很好，继续保持。',
  '女孩也可以拥有强而有力的背，今天又向前一步。',
  '背部打卡成功！认真练习的你，值得为自己骄傲。',
  '每一次划船和下拉，都在帮你建立更稳定的上半身力量。',
  '别急着追求变化，背部力量会在坚持中慢慢累积。',
  '今天练背很专注，记得放松肩颈、好好恢复。',
  '你正在把力量一点点练进身体里，今天做得很棒。'
 ],
 legs:[
  '腿部训练完成！强壮的双腿，带你走向想去的每个地方。',
  '深蹲和弓步都认真完成了，今天的你真的很有力量。',
  '女孩的强大，也可以从稳稳站立、稳稳发力开始。',
  '腿部打卡成功！记得拉伸放松，给肌肉一点恢复时间。',
  '每一次蹬地都算数，你正在建立更扎实的下肢力量。',
  '不必追求某种腿型，健康、有力、舒服才是自己的节奏。',
  '今天的腿部训练完成得很稳，继续相信日积月累的力量。',
  '你为自己留出了训练时间，这份坚持值得被看见。'
 ],
 core:[
  '核心训练完成！稳定的核心，是身体自信与力量的底气。',
  '今天认真练习了腹部控制，记得自然呼吸，不用憋气。',
  '核心打卡成功！不用追求腹部外形，先感受身体变得更稳定。',
  '每一次平板支撑和控制练习，都在积累真正的核心力量。',
  '今天照顾到了腰腹力量，做得很好，也别忘了温柔恢复。',
  '强核心不只关乎外形，更是让日常动作更轻松的能力。',
  '你正在练习更好地控制身体，今天的努力很扎实。',
  '核心训练收工！慢慢来，身体会记住每一次认真练习。'
 ],
 chest:[
  '胸部训练完成！稳定推起的每一下，都是力量的积累。',
  '今天的推胸练习很棒，注意肩胛稳定和舒适的动作范围。',
  '女孩练胸也很重要，力量和平衡都值得认真照顾。',
  '胸部训练打卡成功！不必追求外形变化，专注动作质量就好。',
  '每一次有控制的推举，都让上半身更有力量。',
  '今天认真完成了胸部训练，记得让身体充分恢复。',
  '你不需要练成谁的样子，练出适合自己的力量就很好。',
  '漂亮完成今天的安排，持续训练的你很值得肯定。'
 ],
 shoulders:[
  '肩部训练完成！舒展、有力、稳定，每一点进步都算数。',
  '今天认真照顾了肩部，轻重量下的控制同样很了不起。',
  '女孩的肩部力量也值得被看见，今天练得很棒。',
  '肩部打卡成功！保持舒适幅度，别让脖子代替肩膀发力。',
  '每一次稳定推举和侧平举，都在积累更好的肩部控制。',
  '今天给肩膀安排了恰到好处的练习，记得放松肩颈。',
  '不追求过重的重量，动作稳稳做好就是很好的训练。',
  '你的上半身正在变得更稳定，继续按自己的节奏前进。'
 ],
 cardio:[
  '有氧训练完成！为心肺和好心情都认真充了电。',
  '今天坚持动起来了，速度不重要，适合自己的节奏最重要。',
  '女孩也可以跑得轻盈、走得坚定，今天完成得很棒。',
  '有氧打卡成功！记得补水，运动后慢慢降速放松。',
  '每一分钟都算数，你正在一点点建立耐力和自信。',
  '不必和任何人比配速，今天愿意出发就已经很棒。',
  '今天让身体畅快地动起来了，为自己的坚持点个赞。',
  '心肺训练完成！照顾好呼吸，也照顾好自己的感受。'
 ],
 stretch:[
  '拉伸完成！温柔地照顾身体，也是训练的重要部分。',
  '今天给紧绷的肌肉留了舒展时间，这份自我照顾很珍贵。',
  '柔韧度不需要和别人比较，慢慢找到身体舒服的范围。',
  '恢复打卡成功！深呼吸，给自己一点放松的时间。',
  '每一次舒展都在帮身体找回自在，今天做得很好。',
  '不必勉强拉到极限，舒服、稳定地伸展就足够了。',
  '今天认真照顾了自己，休息和恢复同样值得骄傲。',
  '把节奏放慢一点，感受身体的变化，你已经做得很好。'
 ],
 other:[
  '今天完成一项训练！你正在用自己的方式，一点点变得更强。',
  '不需要每天都做到满分，愿意为自己行动就很棒。',
  '训练打卡成功！把注意力放在自己的进步，不必和别人比较。',
  '今天的努力已经被记录，给坚持照顾自己的你一个赞。',
  '每一次开始都值得肯定，每一次完成都让习惯更稳固。',
  '你可以有自己的节奏，也可以为自己的小进步感到开心。',
  '今天又为自己留出了一段时间，这份认真很珍贵。',
  '训练完成！愿你越来越有力量，也越来越懂得善待自己。'
 ],
};
let recentEncouragements = [];
const defaultState = {tasks:[], entries:[], logo:null, periods:[]};
let photoDB;
let activeDetailEntry = null;
let photoVisibility = false;
let state = loadState();
let viewDate = new Date(); viewDate.setDate(1);
let selectedDate = dateKey(new Date());
let activeCategory = "all";
let toastTimer;
function loadState(){try{return {...defaultState,...JSON.parse(localStorage.getItem(STORE)||"{}")}}catch(e){return {...defaultState}}}
function save(){localStorage.setItem(STORE,JSON.stringify(state))}
function uid(){return "t"+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function dateKey(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function parseDate(s){const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2300)}
function cat(key){const item=categories[key]||categories.other;return [item[0],item[1]]}
function taskById(id){return state.tasks.find(t=>t.id===id)}
function openTaskLink(id){
 const t=taskById(id);if(!t?.url)return;
 const link=document.createElement("a");
 link.href=t.url.trim();
 link.target="_blank";
 link.rel="noopener noreferrer";
 link.style.display="none";
 document.body.appendChild(link);
 link.click();
 link.remove();
}
function entriesFor(day){return state.entries.filter(e=>e.date===day)}
function showModal(id){$(id).classList.add("open")}
function closeModal(id){$(id).classList.remove("open")}
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModal(m.id)}));

function renderCalendar(){
 const y=viewDate.getFullYear(),m=viewDate.getMonth(),first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();
 $("monthLabel").textContent=`${y}年${m+1}月`;
 $("monthSub").textContent=`${["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"][m]} · KEEP SHOWING UP`;
 const grid=$("calendarGrid");grid.innerHTML="";
 for(let i=0;i<first;i++){const blank=document.createElement("div");blank.className="day-cell empty";grid.append(blank)}
 for(let d=1;d<=days;d++){
  const key=dateKey(new Date(y,m,d)),items=entriesFor(key),done=items.filter(e=>e.done).length;
  const b=document.createElement("button");b.className="day-cell"+(key===selectedDate?" selected":"")+(key===dateKey(new Date())?" today":"");
  const period=state.periods.includes(key);
  if(period)b.classList.add("period-day");
  const labels=items.slice(0,2).map(e=>{const t=taskById(e.taskId),category=t?.category||e.category||"other",c=cat(category);return `<span class="calendar-task ${e.done?"done":"pending"} cat-${esc(category)}" title="${esc(t?.name||e.name||"训练")}"><i>${c[0]}</i><b>${esc(t?.name||e.name||"训练")}</b></span>`}).join("");
  b.innerHTML=`<span class="day-number">${d}</span><div class="day-projects">${labels}</div>${items.length>2?`<span class="more-tasks">+${items.length-2}</span>`:""}`;
  b.setAttribute("aria-label",`${key}，${items.length}项训练，完成${done}项`);
  b.addEventListener("click",()=>{selectedDate=key;photoVisibility=false;$("photoDiary").classList.add("hidden");$("togglePhotos").textContent="显示照片";renderCalendar();renderDay()});grid.append(b);
 }
 const monthEntries=state.entries.filter(e=>e.date.startsWith(`${y}-${String(m+1).padStart(2,"0")}`));
 const completed=monthEntries.filter(e=>e.done).length;
 $("monthRate").textContent=monthEntries.length?`${Math.round(completed/monthEntries.length*100)}%`:"—";
}
function renderDay(){
 const d=parseDate(selectedDate),today=dateKey(new Date())===selectedDate;
 $("selectedDateTitle").textContent=`${d.getMonth()+1}月${d.getDate()}日${today?" · 今天":""}`;
 const list=$("dayTasks"),items=entriesFor(selectedDate);
 $("periodToggle").classList.toggle("period-active",state.periods.includes(selectedDate));
 $("periodToggle").textContent=state.periods.includes(selectedDate)?"♥ 已标记生理期 · 取消标记":"♡ 标记生理期";
 list.innerHTML=items.length?items.map(e=>{const t=taskById(e.taskId),name=t?.name||e.name||"已删除的训练项目",c=cat(t?.category||e.category);return `<article class="task-card ${e.done?"is-done":""}">
 <div class="task-icon">${c[0]}</div><div class="task-main task-clickable" data-detail="${esc(e.id)}"><div class="task-name">${esc(name)}</div><div class="task-meta">${esc(c[1])}${e.note?" · "+esc(e.note):""}</div>${e.done?`<div class="done-pill">✓ COMPLETED</div>`:`<div class="pending-pill">● 待完成 · 点击查看详情</div>`}</div>
 <div class="task-actions"><button class="small-icon" data-edit-entry="${esc(e.id)}" title="编辑安排">✎</button><button class="complete-button ${e.done?"checked":""}" data-done="${esc(e.id)}" aria-label="完成训练">${e.done?"✓":"○"}</button></div></article>`}).join(""):`<div class="empty-state"><b>这一天还没有训练安排</b>可以从训练收藏添加项目，也可以先记录当天照片。</div>`;
 list.querySelectorAll("[data-done]").forEach(b=>b.onclick=()=>toggleDone(b.dataset.done));
 list.querySelectorAll("[data-edit-entry]").forEach(b=>b.onclick=()=>editEntry(b.dataset.editEntry));
 list.querySelectorAll("[data-detail]").forEach(b=>b.onclick=()=>showTaskDetail(b.dataset.detail));
 renderPhotoDiary();
}
function renderLibrary(){
 const q=$("searchInput").value.trim().toLowerCase();
 const filtered=state.tasks.filter(t=>(activeCategory==="all"||t.category===activeCategory)&&(`${t.name} ${t.note||""} ${cat(t.category)[1]}`).toLowerCase().includes(q));
 $("libraryCount").textContent=`${filtered.length} 个训练项目`;
 const list=$("libraryList");
 if(!filtered.length){list.innerHTML=`<div class="empty-state"><b>${state.tasks.length?"没有找到匹配项目":"收藏夹还是空的"}</b>${state.tasks.length?"试试其他关键词或分类。":"添加你常做的训练，随时安排进日历。"}</div>`;return}
 list.innerHTML=filtered.map(t=>{const c=cat(t.category);return `<article class="task-card"><div class="task-icon">${c[0]}</div><div class="task-main"><div class="task-name">${esc(t.name)}</div><div class="task-meta">${esc(c[1])}${t.note?" · "+esc(t.note):""}</div>${t.url?`<button class="task-link-button" type="button" data-open-link="${t.id}">↗ 打开训练链接</button>`:""}</div><div class="task-actions"><button class="small-icon" data-schedule="${t.id}" title="加入日历">＋</button><button class="small-icon" data-edit="${t.id}" title="编辑">✎</button><button class="small-icon" data-delete="${t.id}" title="删除">×</button></div></article>`}).join("");
 list.querySelectorAll("[data-open-link]").forEach(b=>b.onclick=()=>openTaskLink(b.dataset.openLink));
 list.querySelectorAll("[data-schedule]").forEach(b=>b.onclick=()=>openSchedule(b.dataset.schedule,selectedDate));
 list.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editTask(b.dataset.edit));
 list.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>deleteTask(b.dataset.delete));
}
function renderFilters(){
 const keys=["all",...Object.keys(categories)];
 $("categoryFilters").innerHTML=keys.map(k=>`<button class="filter-chip ${activeCategory===k?"active":""}" data-filter="${k}">${k==="all"?"全部":`<span class="filter-emoji" aria-hidden="true">${categories[k][0]}</span><span>${categories[k][1]}</span>`}</button>`).join("");
 $("categoryFilters").querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{activeCategory=b.dataset.filter;renderFilters();renderLibrary()});
}
function renderAll(){renderCalendar();renderDay();renderFilters();renderLibrary();applyLogo();renderCompareOptions()}
function toggleDone(id){
 const e=state.entries.find(x=>x.id===id);if(!e)return;e.done=!e.done;save();renderCalendar();renderDay();
 if(e.done){
  const t=taskById(e.taskId),category=t?.category||e.category||"other",pool=encouragements[category]||encouragements.other;
  const available=pool.filter(line=>!recentEncouragements.includes(line));
  const message=(available.length?available:pool)[Math.floor(Math.random()*(available.length||pool.length))];
  recentEncouragements.push(message);if(recentEncouragements.length>12)recentEncouragements.shift();
  toast(`${t?.name||"训练"}：${message}`)
 }else toast("已恢复为待完成");
}
function showTaskDetail(entryId){
 const e=state.entries.find(x=>x.id===entryId),t=e&&taskById(e.taskId);if(!e||!t)return;activeDetailEntry=entryId;
 const c=cat(t.category);$("detailName").textContent=t.name;$("detailInfo").innerHTML=`<div class="detail-cat">${c[0]} ${esc(c[1])} · ${e.done?"已完成":"待完成"}</div><p>${esc(e.date)}</p><div class="detail-note">${esc(t.note||"暂无训练说明")}${e.note?"\n当日备注："+esc(e.note):""}</div>`;
 $("detailOpenLink").style.display=t.url?"block":"none";showModal("taskDetailModal");
}
$("detailOpenLink").onclick=()=>{const e=state.entries.find(x=>x.id===activeDetailEntry);if(e)openTaskLink(e.taskId);};
$("detailMarkDone").onclick=()=>{if(activeDetailEntry)toggleDone(activeDetailEntry);closeModal("taskDetailModal")};
function openTaskForm(t){
 $("taskForm").reset();$("taskId").value=t?.id||"";$("taskName").value=t?.name||"";$("taskCategory").value=t?.category||"arms";$("taskNote").value=t?.note||"";$("taskUrl").value=t?.url||"";
 $("modalTitle").textContent=t?"编辑训练":"新建训练";showModal("taskModal");
}
function editTask(id){const t=taskById(id);if(t)openTaskForm(t)}
function deleteTask(id){
 const t=taskById(id);if(!t)return;
 if(!confirm(`删除「${t.name}」？已安排在日历中的记录也会一并删除。`))return;
 state.tasks=state.tasks.filter(x=>x.id!==id);state.entries=state.entries.filter(e=>e.taskId!==id);save();renderAll();toast("训练项目已删除");
}
$("taskForm").addEventListener("submit",e=>{
 e.preventDefault();const id=$("taskId").value,raw=$("taskUrl").value.trim();
 if(raw&&!/^(https?:\/\/|[a-z][a-z0-9+.-]*:\/\/)/i.test(raw)){toast("请输入有效的网址或 App 深度链接");return}
 const data={id:id||uid(),name:$("taskName").value.trim(),category:$("taskCategory").value,note:$("taskNote").value.trim(),url:raw};
 if(id){state.tasks=state.tasks.map(t=>t.id===id?data:t);toast("训练项目已更新")}else{state.tasks.push(data);toast("已加入训练收藏")}
 save();closeModal("taskModal");renderAll();
});
function openSchedule(id,date){
 const t=taskById(id);if(!t)return;$("scheduleTaskId").value=id;$("scheduleDate").value=date||selectedDate;$("scheduleNote").value="";
 const c=cat(t.category);$("schedulePreview").innerHTML=`<span class="task-icon">${c[0]}</span><div><b>${esc(t.name)}</b><div class="task-meta">${esc(c[1])}</div></div>`;
 showModal("scheduleModal");
}
$("scheduleForm").addEventListener("submit",e=>{
 e.preventDefault();const taskId=$("scheduleTaskId").value,date=$("scheduleDate").value,t=taskById(taskId);if(!t||!date)return;
 state.entries.push({id:uid(),taskId,date,note:$("scheduleNote").value.trim(),done:false});save();selectedDate=date;viewDate=parseDate(date);closeModal("scheduleModal");renderAll();toast("已添加到训练日历");
});
function editEntry(id){
 const e=state.entries.find(x=>x.id===id);if(!e)return;const t=taskById(e.taskId);if(!t)return;
 const choice=prompt("输入 1 修改日期，2 删除这一天的安排，3 修改备注。\n当前日期："+e.date,e.date);
 if(choice===null)return;
 if(choice==="1"){const next=prompt("输入新日期（YYYY-MM-DD）",e.date);if(next&&/^\d{4}-\d{2}-\d{2}$/.test(next)){e.date=next;selectedDate=next;viewDate=parseDate(next);save();renderAll();toast("日期已修改")}else if(next)toast("日期格式不正确")}
 else if(choice==="2"){if(confirm("确定删除这一天的训练安排？收藏项目不会删除。")){state.entries=state.entries.filter(x=>x.id!==id);save();renderAll();toast("日历安排已删除")}}
 else if(choice==="3"){const note=prompt("修改训练备注",e.note||"");if(note!==null){e.note=note;save();renderDay();toast("备注已更新")}}
}
$("prevMonth").onclick=()=>{viewDate.setMonth(viewDate.getMonth()-1);renderCalendar()};
$("nextMonth").onclick=()=>{viewDate.setMonth(viewDate.getMonth()+1);renderCalendar()};
function renderDayPicker(){
 const q=$("dayPickerSearch").value.trim().toLowerCase(),list=$("dayPickerList");
 $("dayPickerDate").textContent=`安排日期：${selectedDate}`;
 const matches=state.tasks.filter(t=>`${t.name} ${t.note||""} ${cat(t.category)[1]}`.toLowerCase().includes(q));
 if(!matches.length){list.innerHTML=`<div class="empty-state"><b>${state.tasks.length?"没有找到匹配项目":"训练收藏还是空的"}</b>${state.tasks.length?"试试其他关键词。":"可以先在训练收藏页面新建训练项目。"}</div>`;return}
 list.innerHTML=matches.map(t=>{const c=cat(t.category),already=entriesFor(selectedDate).some(e=>e.taskId===t.id);return `<article class="task-card"><div class="task-icon">${c[0]}</div><div class="task-main"><div class="task-name">${esc(t.name)}</div><div class="task-meta">${esc(c[1])}${t.note?" · "+esc(t.note):""}</div></div><div class="task-actions"><button class="primary-button compact" data-pick-task="${esc(t.id)}" ${already?"disabled":""}>${already?"已添加":"＋ 添加"}</button></div></article>`}).join("");
 list.querySelectorAll("[data-pick-task]").forEach(b=>b.onclick=()=>{const t=taskById(b.dataset.pickTask);if(!t)return;state.entries.push({id:uid(),taskId:t.id,date:selectedDate,note:"",done:false});save();renderCalendar();renderDay();renderDayPicker();toast(`已将「${t.name}」添加到 ${selectedDate}`)});
}
$("addForDay").onclick=()=>{$("dayPickerSearch").value="";renderDayPicker();showModal("dayPickerModal")};
$("dayPickerSearch").addEventListener("input",renderDayPicker);
$("newTaskBtn").onclick=()=>openTaskForm();
$("searchInput").addEventListener("input",renderLibrary);
function switchPage(id){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.page===id));window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>switchPage(t.dataset.page));
$("settingsBtn").onclick=()=>showModal("settingsModal");
function applyLogo(){
 const html=state.logo?`<img src="${state.logo}" alt="Logo">`:"F";
 $("brandMark").innerHTML=html;$("logoPreview").innerHTML=html;
}
$("logoUpload").addEventListener("change",e=>{
 const file=e.target.files?.[0];if(!file)return;if(file.size>2*1024*1024){toast("图片请控制在 2MB 以内");return}
 const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement("canvas"),s=512;c.width=s;c.height=s;const ctx=c.getContext("2d");const scale=Math.max(s/img.width,s/img.height),w=img.width*scale,h=img.height*scale;ctx.drawImage(img,(s-w)/2,(s-h)/2,w,h);state.logo=c.toDataURL("image/png");save();applyLogo();toast("应用内 Logo 已更新")};img.src=reader.result};reader.readAsDataURL(file)
});
$("resetLogo").onclick=()=>{state.logo=null;save();applyLogo();toast("已恢复默认 Logo")};

// Export a selected date range of the workout calendar through the browser's
// print dialog. Users can choose "Save as PDF" in the print destination.
function formatPdfDate(dateStr){
 const d=parseDate(dateStr);
 return `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`;
}
function exportCalendarPdf(){
 const start=$("pdfStartDate").value,end=$("pdfEndDate").value;
 if(!start||!end){toast("请先选择开始日期和结束日期");return}
 if(start>end){toast("结束日期不能早于开始日期");return}
 const printWindow=window.open("","_blank");
 if(!printWindow){toast("浏览器拦截了打印窗口，请允许此网站打开弹窗后重试");return}
 const startDate=parseDate(start),endDate=parseDate(end);
 let count=0,doneCount=0,periodCount=0;
 const monthBlocks=[];
 let monthCursor=new Date(startDate.getFullYear(),startDate.getMonth(),1);
 const lastMonth=new Date(endDate.getFullYear(),endDate.getMonth(),1);
 while(monthCursor<=lastMonth){
  const year=monthCursor.getFullYear(),month=monthCursor.getMonth();
  const firstWeekday=new Date(year,month,1).getDay();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const totalCells=Math.ceil((firstWeekday+daysInMonth)/7)*7;
  const cells=[];
  for(let i=0;i<totalCells;i++){
   const dayNum=i-firstWeekday+1;
   if(dayNum<1||dayNum>daysInMonth){cells.push('<td class="empty-cell"></td>');continue}
   const key=dateKey(new Date(year,month,dayNum));
   const inRange=key>=start&&key<=end;
   if(!inRange){cells.push(`<td class="out-range"><div class="date-number">${dayNum}</div></td>`);continue}
   const items=entriesFor(key);
   const isPeriod=Array.isArray(state.periods)&&state.periods.includes(key);
   const taskHtml=items.map(e=>{
    const t=taskById(e.taskId),category=t?.category||e.category||"other",c=cat(category);
    count++;if(e.done)doneCount++;
    return `<div class="calendar-task ${e.done?"completed":"pending"}"><span class="task-icon">${c[0]}</span><span class="task-name">${esc(t?.name||e.name||"训练项目已删除")}</span><span class="task-state">${e.done?"✓":"○"}</span></div>`;
   }).join("");
   if(isPeriod)periodCount++;
   cells.push(`<td class="${items.length||isPeriod?"has-content":""}"><div class="date-number">${dayNum}</div>${taskHtml?`<div class="tasks">${taskHtml}</div>`:""}${isPeriod?'<div class="period-label">● 生理期</div>':""}</td>`);
  }
  const weekRows=[];
  for(let i=0;i<cells.length;i+=7)weekRows.push(`<tr>${cells.slice(i,i+7).join("")}</tr>`);
  monthBlocks.push(`<section class="month-block"><h2>${year}年${month+1}月</h2><table class="month-grid"><thead><tr>${["日","一","二","三","四","五","六"].map(d=>`<th>${d}</th>`).join("")}</tr></thead><tbody>${weekRows.join("")}</tbody></table></section>`);
  monthCursor=new Date(year,month+1,1);
 }
 const rangeLabel=`${formatPdfDate(start)} — ${formatPdfDate(end)}`;
 const doc=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FORM 训练日历 · ${rangeLabel}</title><style>
 @page{size:A4 landscape;margin:10mm 11mm}*{box-sizing:border-box}body{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;color:#20251f;margin:0;font-size:10px;line-height:1.4}
 .header{border-bottom:2px solid #9bc65a;padding-bottom:9px;margin-bottom:10px;display:flex;align-items:end;justify-content:space-between}.brand{font-size:9px;letter-spacing:2.5px;color:#657b4b;font-weight:800}.title{font-size:20px;font-weight:800;margin-top:3px}.range{font-size:10px;color:#66705f}.stats{display:flex;gap:10px;margin:9px 0 12px}.stat{padding:5px 10px;background:#f1f5eb;border-radius:7px;min-width:82px}.stat b{display:block;font-size:15px;color:#40572b}.stat span{font-size:8px;color:#68715f}
 .month-block{break-inside:avoid;page-break-inside:avoid;margin-bottom:12px}.month-block+ .month-block{break-before:page;page-break-before:always}.month-block h2{font-size:14px;margin:0 0 6px;color:#35432c}.month-grid{width:100%;border-collapse:collapse;table-layout:fixed}.month-grid th{height:21px;text-align:center;font-size:9px;color:#65705d;background:#eef3e8;border:1px solid #d9dfd2;padding:3px}.month-grid td{height:82px;vertical-align:top;border:1px solid #dce3d6;padding:4px 5px;background:#fff}.month-grid td.out-range{background:#f7f8f5;color:#c5cbbf}.month-grid td.empty-cell{background:#f8f9f6}.date-number{font-size:10px;font-weight:800;color:#59634f;margin-bottom:3px}.out-range .date-number{color:#c5cbbf}.tasks{display:flex;flex-direction:column;gap:3px}.calendar-task{display:flex;align-items:center;gap:3px;padding:3px 4px;border-radius:4px;min-width:0;font-size:8px;line-height:1.25}.calendar-task.pending{background:#f1f6e9;color:#43552f}.calendar-task.completed{background:#e7efe0;color:#687d55}.task-icon{font-size:10px;flex:none}.task-name{overflow-wrap:anywhere;flex:1;font-weight:600}.task-state{font-size:8px;font-weight:800;flex:none}.period-label{display:inline-block;margin-top:4px;color:#a75d70;background:#faedf0;padding:2px 5px;border-radius:8px;font-size:8px}
 .footer{margin-top:8px;padding-top:6px;border-top:1px solid #e2e7dc;color:#8b9385;font-size:8px;display:flex;justify-content:space-between}
 @media screen{body{max-width:1100px;margin:20px auto;padding:22px;background:#fff;box-shadow:0 4px 30px #0001}.print-tip{padding:9px 11px;margin-bottom:13px;background:#f1f5eb;border-radius:8px;color:#536443;font-size:10px}}
 @media print{.print-tip{display:none}.month-block{break-inside:avoid;page-break-inside:avoid}.month-block+ .month-block{break-before:page;page-break-before:always}}
 </style></head><body><div class="print-tip">这是月历表格版导出。请在打印窗口中选择“横向”及“另存为 PDF”，即可保存。</div>
 <header class="header"><div><div class="brand">FORM · FITNESS JOURNAL</div><div class="title">训练日历</div></div><div class="range">${rangeLabel}</div></header>
 <div class="stats"><div class="stat"><b>${count}</b><span>训练项目</span></div><div class="stat"><b>${doneCount}</b><span>已完成</span></div><div class="stat"><b>${count-doneCount}</b><span>待完成</span></div><div class="stat"><b>${periodCount}</b><span>生理期标记日</span></div></div>
 ${monthBlocks.join("")}
 <div class="footer"><span>由 FORM Fitness Journal 导出</span><span>导出日期：${formatPdfDate(dateKey(new Date()))}</span></div>
 <script>window.addEventListener('load',()=>setTimeout(()=>window.print(),250));</script></body></html>`;
 printWindow.document.open();printWindow.document.write(doc);printWindow.document.close();
}

$("exportCalendarPdf").onclick=exportCalendarPdf;
const todayForPdf=dateKey(new Date());
$("pdfEndDate").value=todayForPdf;
$("pdfStartDate").value=`${todayForPdf.slice(0,7)}-01`;

$("exportData").onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`form-fitness-backup-${dateKey(new Date())}.json`;a.click();URL.revokeObjectURL(url);toast("备份文件已导出")};
$("importData").onchange=e=>{const f=e.target.files?.[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!Array.isArray(d.tasks)||!Array.isArray(d.entries))throw Error();if(!confirm("导入将覆盖当前设备数据，是否继续？"))return;state={...defaultState,...d};save();renderAll();toast("数据导入成功")}catch(err){toast("备份文件无效或格式不兼容")}};r.readAsText(f)};
$("clearAll").onclick=()=>{if(confirm("确定清空所有训练项目、日历安排和 Logo？此操作不可撤销。")){state={...defaultState};save();renderAll();closeModal("settingsModal");toast("本地数据已清空")}};

// Menstrual-cycle day markers are optional manual annotations, not predictions.
$("periodToggle").onclick=()=>{if(state.periods.includes(selectedDate))state.periods=state.periods.filter(x=>x!==selectedDate);else state.periods.push(selectedDate);save();renderCalendar();renderDay();toast(state.periods.includes(selectedDate)?"已标记这一天为生理期":"已取消生理期标记")};

// Photos are stored as Blobs in IndexedDB so large images do not fill localStorage.
function openPhotoDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open("form-fitness-photos",1);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains("photos")){const st=db.createObjectStore("photos",{keyPath:"id"});st.createIndex("date","date")}};req.onsuccess=()=>{photoDB=req.result;resolve(photoDB)};req.onerror=()=>reject(req.error)})}
function photoTx(mode,fn){return openPhotoDB().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction("photos",mode),store=tx.objectStore("photos");fn(store,resolve);tx.onerror=()=>reject(tx.error)}))}
function getPhotos(date){return photoTx("readonly",(st,res)=>{const req=st.index("date").getAll(date);req.onsuccess=()=>res(req.result||[])})}
function allPhotos(){return photoTx("readonly",(st,res)=>{const req=st.getAll();req.onsuccess=()=>res(req.result||[])})}
function addPhotoRecord(record){return photoTx("readwrite",(st,res)=>{st.put(record);st.transaction.oncomplete=()=>res(true)})}
function removePhoto(id){return photoTx("readwrite",(st,res)=>{st.delete(id);st.transaction.oncomplete=()=>res(true)})}
function blobURL(blob){return URL.createObjectURL(blob)}
$("addPhotoBtn").onclick=()=>showModal("photoModal");
$("photoUpload").addEventListener("change",async e=>{const files=[...(e.target.files||[])];if(!files.length)return;let count=0;for(const file of files){if(!file.type.startsWith("image/"))continue;if(file.size>15*1024*1024){toast("单张照片不能超过 15MB");continue}try{await addPhotoRecord({id:uid(),date:selectedDate,name:file.name,blob:file,created:Date.now()});count++}catch(err){toast("照片保存失败，请检查设备存储空间")}}closeModal("photoModal");e.target.value="";renderPhotoDiary();renderCompareOptions();toast(`已保存 ${count} 张照片`)});
$("togglePhotos").onclick=()=>{photoVisibility=!photoVisibility;$("photoDiary").classList.toggle("hidden",!photoVisibility);$("togglePhotos").textContent=photoVisibility?"隐藏照片":"显示照片"};
async function renderPhotoDiary(){const grid=$("photoGrid"),empty=$("photoEmpty"),toggle=$("togglePhotos"),panel=$("photoDiary");if(!grid)return;grid.innerHTML="";try{const photos=await getPhotos(selectedDate);toggle.classList.toggle("hidden",photos.length===0);if(!photos.length){photoVisibility=false;panel.classList.add("hidden");toggle.textContent="显示照片"}else{toggle.textContent=photoVisibility?"隐藏照片":"显示照片";panel.classList.toggle("hidden",!photoVisibility)}empty.style.display="none";for(const ph of photos){const url=blobURL(ph.blob),el=document.createElement("div");el.className="photo-thumb";el.innerHTML=`<img src="${url}" alt="训练照片"><button aria-label="删除照片">×</button>`;el.querySelector("img").onclick=()=>window.open(url,"_blank");el.querySelector("button").onclick=async()=>{if(confirm("删除这张照片？")){await removePhoto(ph.id);renderPhotoDiary();renderCompareOptions();toast("照片已删除")}};grid.append(el)}}catch(err){toggle.classList.add("hidden");panel.classList.add("hidden");empty.textContent="当前浏览器不支持照片本地存储。"}}
async function renderCompareOptions(){const photos=await allPhotos().catch(()=>[]);const opts=photos.sort((a,b)=>a.date.localeCompare(b.date)).map(p=>({id:p.id,date:p.date,name:p.name}));for(const id of ["compareA","compareB"]){const sel=$(id),old=sel.value;sel.innerHTML=opts.map(o=>`<option value="${esc(o.id)}">${esc(o.date)} · ${esc(o.name)}</option>`).join("");if(opts.some(o=>o.id===old))sel.value=old}if(opts.length>=2){if($("compareA").value===$("compareB").value)$("compareB").selectedIndex=1;renderComparison()}else{$("compareStage").innerHTML=`<div class="empty-state"><b>还需要更多照片</b>目前有 ${opts.length} 张照片，至少添加两张即可开始对比。</div>`}}
async function photoById(id){const all=await allPhotos();return all.find(p=>p.id===id)}
async function renderComparison(){const a=await photoById($("compareA").value),b=await photoById($("compareB").value);if(!a||!b||a.id===b.id){$("compareStage").innerHTML=`<div class="empty-state"><b>请选择两张不同的照片</b>可以选择不同日期的记录进行对照。</div>`;return}const ua=blobURL(a.blob),ub=blobURL(b.blob),days=Math.abs((parseDate(b.date)-parseDate(a.date))/86400000);$("compareStage").innerHTML=`<div class="compare-pair"><div class="compare-image"><img src="${ua}" alt="照片 A"><strong>记录 A</strong><span>${esc(a.date)}</span></div><div class="compare-image"><img src="${ub}" alt="照片 B"><strong>记录 B</strong><span>${esc(b.date)}</span></div></div><div class="compare-gap">两次记录相隔 <strong>${days}</strong> 天</div>`}
$("compareA").onchange=renderComparison;$("compareB").onchange=renderComparison;

let lastResumeRender=0;
function resumeAppView(){
 const now=Date.now();if(now-lastResumeRender<500)return;lastResumeRender=now;
 try{state=loadState();renderAll()}catch(err){console.error("Resume render failed",err)}
}
window.addEventListener("pageshow",resumeAppView);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")resumeAppView()});
window.addEventListener("focus",resumeAppView);
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
renderAll();
