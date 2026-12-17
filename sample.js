'use strict';
let unlocked=0;
const screens=[...document.querySelectorAll('.screen')];
const stepButtons=[...document.querySelectorAll('[data-step]')];
function showStep(index){
  if(index>unlocked)return;
  screens.forEach((s,i)=>{s.hidden=i!==index;});
  stepButtons.forEach((b,i)=>{b.disabled=i>unlocked;b.toggleAttribute('aria-current',i===index);if(i===index)b.setAttribute('aria-current','step');});
  if(index===2&&!document.querySelector('#draft-frame').getAttribute('src'))document.querySelector('#draft-frame').src='assets/draft.html';
  document.querySelector('#heading-'+index).focus({preventScroll:true});
  document.querySelector('.steps').scrollIntoView({block:'start',behavior:'instant'});
}
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>{unlocked=Math.max(unlocked,Number(b.dataset.next));showStep(Number(b.dataset.next));}));
document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>showStep(Number(b.dataset.back))));
stepButtons.forEach(b=>b.addEventListener('click',()=>showStep(Number(b.dataset.step))));
document.querySelector('#restart').addEventListener('click',()=>{unlocked=0;showStep(0);document.querySelector('#download-status').textContent='개인정보 입력 없이 파일을 받을 수 있습니다.';});
const tabs=[...document.querySelectorAll('[role=tab]')];
function selectTab(tab){tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!selected;});}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>selectTab(t));t.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?tabs[0]:e.key==='End'?tabs.at(-1):tabs[(i+1)%tabs.length];selectTab(next);next.focus();}});});
document.querySelector('#download').addEventListener('click',()=>{document.querySelector('#download-status').textContent='다운로드를 요청했습니다. 브라우저의 다운로드 목록에서 저장 여부를 확인해 주세요. 제출 준비 상태는 미완료입니다.';});
fetch('assets/sample.json',{credentials:'omit'}).then(r=>{if(!r.ok)throw Error('sample');return r.json();}).then(data=>{
  if(data.synthetic!==true||data.ready!==false||data.documents.length!==6)throw Error('contract');
  const explanation={application:'채운 신청서는 있지만 실제 한컴 화면과 원형 보존은 아직 확인하지 않았습니다.',registration:'가상 알파의 예시 등록 증빙이 있습니다.',tax:'예시 기준일보다 앞선 2026년 12월 1일에 만료되었습니다.',qualification:'가상 알파의 자격 증빙이 없습니다. 다른 회사 자료로 대신하지 않습니다.',consent:'대표자 서명과 동의 여부를 직접 확인해야 합니다.',brochure:'선택 자료입니다. 이번 묶음에는 포함하지 않았습니다.'};
  for(const d of data.documents){const box=document.createElement('article');box.className='document';const top=document.createElement('div');top.className='document-top';const h=document.createElement('h3');h.textContent=d.name;const req=document.createElement('span');req.className='requirement';req.textContent=d.required?'필수 자료':'선택 자료';h.append(req);const tag=document.createElement('span');tag.className='status '+d.status;tag.textContent=d.statusLabel;top.append(h,tag);const p=document.createElement('p');p.textContent=explanation[d.id];box.append(top,p);document.querySelector('#document-list').append(box);}
  document.querySelector('[data-next="1"]').disabled=false;
}).catch(()=>{document.querySelector('#error').hidden=false;document.querySelector('[data-next="1"]').disabled=true;});
