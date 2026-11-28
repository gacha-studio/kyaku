const PAGE_SIZE = 5;
const STORAGE_KEY = 'kokyakukanri-review-customers-v1';
const TYPE_FIELDS = [
  ['kind_childcare','保育所'],['kind_kindergarten','幼稚園'],['kind_elementary','小学校'],['kind_junior_high','中学校'],['kind_high_school','高校'],['kind_university','大学'],['kind_vocational','専門'],['kind_hospital','病院'],['kind_library','図書館'],['kind_municipality','自治体'],['kind_public_org','公的機関企業'],['kind_individual','個人'],['kind_listed','上場企業'],['kind_other','その他']
];
const GROUPS = [
  ['基本情報', [['purchase_version','購入バージョン','text'],['delivery_date','納入年月日（商品発送日）','date'],['delivery_count','納入数','number'],['ticket_number','チケット番号','text']]],
  ['取引情報', [['partner_code','取引先コード','text'],['sales_method','販売方法','select'],['orderer','注文主','text'],['municipality','市町村','text'],['barcode_sticker_count','バーコードシール数','number']]],
  ['顧客情報', [['end_user','エンドユーザー名','text'],['contact_person','担当','text'],['postal_code','〒','text'],['phone','連絡先','tel'],['email','メール','email']]],
  ['サポート・保守情報', [['support_pack_attached','サポートパック','radio'],['midterm_join_month','中途加入年月','month'],['maintenance_expiry','保守満了日','date'],['maintenance_history','保守対応外履歴','textarea']]],
  ['ライセンス情報', [['license_code','ライセンスコード','text']]],
  ['顧客種別', TYPE_FIELDS.map(([key,label]) => [key,label,'checkbox'])],
  ['備考', [['notes','備考','textarea']]]
];
const FIELDS = GROUPS.flatMap(([,fields]) => fields);
const METHODS = ['直販','代理店','オンライン','その他'];
const EMPTY = Object.fromEntries(FIELDS.map(([key]) => [key, '']));
const seed = [
  {number:'1001',end_user:'架空施設01',orderer:'サンプル注文01',contact_person:'テスト担当A',sales_method:'直販',delivery_date:'2026-11-05',maintenance_expiry:'2027-01-20',support_pack_attached:'はい',kind_childcare:'はい',purchase_version:'v3.2',ticket_number:'T-TEST-001',partner_code:'TEST-A001',municipality:'テスト市A',delivery_count:'1',barcode_sticker_count:'2',email:'review01@example.invalid',phone:'000-0000-0001',postal_code:'000-0001',license_code:'LIC-DEMO-001',maintenance_history:'',notes:'架空のレビュー用データです。'},
  {number:'1002',end_user:'架空施設02',orderer:'サンプル注文02',contact_person:'テスト担当B',sales_method:'代理店',delivery_date:'2026-11-18',maintenance_expiry:'2027-02-10',support_pack_attached:'',kind_kindergarten:'はい',purchase_version:'v3.2',ticket_number:'T-TEST-002',partner_code:'TEST-A002',municipality:'テスト市B',delivery_count:'1',barcode_sticker_count:'1',email:'review02@example.invalid',phone:'000-0000-0002',postal_code:'000-0002',license_code:'LIC-DEMO-002',notes:'架空のレビュー用データです。'},
  {number:'1003',end_user:'架空施設03',orderer:'サンプル注文03',contact_person:'テスト担当C',sales_method:'オンライン',delivery_date:'2026-10-12',maintenance_expiry:'2026-11-20',support_pack_attached:'はい',kind_elementary:'はい',kind_library:'はい',purchase_version:'v3.1',ticket_number:'T-TEST-003',partner_code:'TEST-B003',municipality:'テスト市C',delivery_count:'2',barcode_sticker_count:'3',email:'review03@example.invalid',phone:'000-0000-0003',postal_code:'000-0003',license_code:'LIC-DEMO-003',maintenance_history:'架空の保守対応外履歴です。',notes:'架空のレビュー用データです。'},
  {number:'1004',end_user:'架空施設04',orderer:'サンプル注文04',contact_person:'テスト担当D',sales_method:'直販',delivery_date:'2026-09-08',maintenance_expiry:'2027-04-28',support_pack_attached:'はい',kind_hospital:'はい',purchase_version:'v3.2',ticket_number:'T-TEST-004',partner_code:'TEST-C004',municipality:'テスト市D',delivery_count:'1',barcode_sticker_count:'2',email:'review04@example.invalid',phone:'000-0000-0004',postal_code:'000-0004',license_code:'LIC-DEMO-004',notes:'架空のレビュー用データです。'},
  {number:'1005',end_user:'架空施設05',orderer:'サンプル注文05',contact_person:'テスト担当E',sales_method:'代理店',delivery_date:'2026-08-21',maintenance_expiry:'',support_pack_attached:'',kind_university:'はい',purchase_version:'v3.2',ticket_number:'T-TEST-005',partner_code:'TEST-D005',municipality:'テスト市E',delivery_count:'1',barcode_sticker_count:'1',email:'review05@example.invalid',phone:'000-0000-0005',postal_code:'000-0005',license_code:'LIC-DEMO-005',notes:'架空のレビュー用データです。'},
  {number:'1006',end_user:'架空施設06',orderer:'サンプル注文06',contact_person:'テスト担当F',sales_method:'オンライン',delivery_date:'2026-07-14',maintenance_expiry:'2027-05-28',support_pack_attached:'はい',kind_vocational:'はい',kind_other:'はい',purchase_version:'v3.1',ticket_number:'T-TEST-006',partner_code:'TEST-E006',municipality:'テスト市F',delivery_count:'3',barcode_sticker_count:'2',email:'review06@example.invalid',phone:'000-0000-0006',postal_code:'000-0006',license_code:'LIC-DEMO-006',notes:'架空のレビュー用データです。'},
  {number:'1007',end_user:'架空施設07',orderer:'サンプル注文07',contact_person:'テスト担当G',sales_method:'直販',delivery_date:'2026-06-10',maintenance_expiry:'2027-06-28',support_pack_attached:'',kind_municipality:'はい',purchase_version:'v3.2',ticket_number:'T-TEST-007',partner_code:'TEST-F007',municipality:'テスト市G',delivery_count:'1',barcode_sticker_count:'1',email:'review07@example.invalid',phone:'000-0000-0007',postal_code:'000-0007',license_code:'LIC-DEMO-007',notes:'架空のレビュー用データです。'},
  {number:'1008',end_user:'架空施設08',orderer:'サンプル注文08',contact_person:'テスト担当H',sales_method:'代理店',delivery_date:'2026-05-16',maintenance_expiry:'2027-07-28',support_pack_attached:'はい',kind_junior_high:'はい',kind_high_school:'はい',purchase_version:'v3.2',ticket_number:'T-TEST-008',partner_code:'TEST-G008',municipality:'テスト市H',delivery_count:'2',barcode_sticker_count:'1',email:'review08@example.invalid',phone:'000-0000-0008',postal_code:'000-0008',license_code:'LIC-DEMO-008',notes:'架空のレビュー用データです。'},
  {number:'1009',end_user:'架空施設09',orderer:'サンプル注文09',contact_person:'テスト担当I',sales_method:'オンライン',delivery_date:'2026-04-09',maintenance_expiry:'2027-08-28',support_pack_attached:'',kind_individual:'はい',purchase_version:'v3.1',ticket_number:'T-TEST-009',partner_code:'TEST-H009',municipality:'テスト市I',delivery_count:'1',barcode_sticker_count:'1',email:'review09@example.invalid',phone:'000-0000-0009',postal_code:'000-0009',license_code:'LIC-DEMO-009',notes:'架空のレビュー用データです。'},
  {number:'1010',end_user:'架空施設10',orderer:'サンプル注文10',contact_person:'テスト担当J',sales_method:'直販',delivery_date:'2026-03-22',maintenance_expiry:'2027-09-28',support_pack_attached:'はい',kind_public_org:'はい',purchase_version:'v3.2',ticket_number:'T-TEST-010',partner_code:'TEST-J010',municipality:'テスト市J',delivery_count:'1',barcode_sticker_count:'2',email:'review10@example.invalid',phone:'000-0000-0010',postal_code:'000-0010',license_code:'LIC-DEMO-010',notes:'架空のレビュー用データです。'}
].map(row => ({...EMPTY, ...row}));
let customers = loadCustomers();
let currentPage = 1;
let activeDetailNumber = null;
let activePicker = null;
let pickerMonth = new Date();

function loadCustomers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (error) { /* file://環境で保存できない場合も、画面操作は続けます。 */ }
  return seed.map(row => ({...row}));
}
function saveCustomers() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(customers)); }
  catch (error) { /* ブラウザーの保存制限時は、開いている間だけメモリ上で保持します。 */ }
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function dateValue(value) { return value ? escapeHtml(value) : '—'; }
function selectedTypes(row) { return TYPE_FIELDS.filter(([key]) => row[key] === 'はい').map(([,label]) => label); }
function todayIso() { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`; }
function visibleCustomers() {
  const keyword = document.querySelector('#search-keyword').value.trim().toLocaleLowerCase('ja-JP');
  const method = document.querySelector('#filter-sales').value;
  const support = document.querySelector('#filter-support').value;
  const expiry = document.querySelector('#filter-expiry').value;
  const type = document.querySelector('#filter-type').value;
  const today = todayIso();
  const limit = new Date(); limit.setDate(limit.getDate()+90);
  const limitIso = `${limit.getFullYear()}-${String(limit.getMonth()+1).padStart(2,'0')}-${String(limit.getDate()).padStart(2,'0')}`;
  return customers.filter(row => {
    if (keyword && !Object.values(row).some(value => String(value).toLocaleLowerCase('ja-JP').includes(keyword))) return false;
    if (method && row.sales_method !== method) return false;
    if (support === 'yes' && row.support_pack_attached !== 'はい') return false;
    if (support === 'no' && row.support_pack_attached === 'はい') return false;
    if (expiry === 'soon' && !(row.maintenance_expiry && row.maintenance_expiry >= today && row.maintenance_expiry <= limitIso)) return false;
    if (expiry === 'expired' && !(row.maintenance_expiry && row.maintenance_expiry < today)) return false;
    if (expiry === 'none' && row.maintenance_expiry) return false;
    if (type && row[type] !== 'はい') return false;
    return true;
  });
}
function renderStats() {
  const month = todayIso().slice(0,7);
  const now = new Date(); const limit = new Date(); limit.setDate(limit.getDate()+90);
  const limitIso = `${limit.getFullYear()}-${String(limit.getMonth()+1).padStart(2,'0')}-${String(limit.getDate()).padStart(2,'0')}`;
  document.querySelector('#stat-total').innerHTML = `${customers.length}<small> 件</small>`;
  document.querySelector('#stat-month').innerHTML = `${customers.filter(row => row.delivery_date?.startsWith(month)).length}<small> 件</small>`;
  document.querySelector('#stat-expiry').innerHTML = `${customers.filter(row => row.maintenance_expiry && row.maintenance_expiry >= todayIso() && row.maintenance_expiry <= limitIso).length}<small> 件</small>`;
  document.querySelector('#stat-support').innerHTML = `${customers.filter(row => row.support_pack_attached==='はい').length}<small> 件</small>`;
}
function renderList() {
  renderStats();
  const list = visibleCustomers();
  const pages = Math.max(1,Math.ceil(list.length/PAGE_SIZE)); currentPage = Math.min(currentPage,pages);
  const start = (currentPage-1)*PAGE_SIZE; const rows = list.slice(start,start+PAGE_SIZE);
  const body = document.querySelector('#customer-rows');
  if (!rows.length) body.innerHTML = `<tr><td colspan="9" class="empty-state"><span>🪴</span><strong>条件に合う顧客が見つかりません</strong><p>検索条件を変えるか、新しく登録してください。</p></td></tr>`;
  else body.innerHTML = rows.map(row => `<tr><td class="number-cell">${escapeHtml(row.number)}</td><td>${dateValue(row.delivery_date)}</td><td><a class="customer-name-link" href="#" data-action="detail" data-number="${escapeHtml(row.number)}"><strong>${escapeHtml(row.end_user || '名称未設定')}</strong></a><small class="subcell">${escapeHtml(row.orderer)}</small></td><td><span class="method-pill">${escapeHtml(row.sales_method || '—')}</span></td><td><div class="type-list">${selectedTypes(row).map(label=>`<span>${escapeHtml(label)}</span>`).join('')}</div></td><td>${row.support_pack_attached==='はい'?'<span class="yes-pill">✓ 有り</span>':'<span class="muted">無し</span>'}</td><td>${dateValue(row.maintenance_expiry)}</td><td>${escapeHtml(row.contact_person || '—')}</td><td><div class="row-actions"><button class="row-action-button detail-action" data-action="detail" data-number="${escapeHtml(row.number)}">⌕ 詳細</button><button class="row-action-button edit-action" data-action="edit" data-number="${escapeHtml(row.number)}">✎ 編集</button><button class="row-action-button delete-action" data-action="delete" data-number="${escapeHtml(row.number)}">🗑 削除</button></div></td></tr>`).join('');
  document.querySelector('#record-count').textContent = `${customers.length}件を登録中`;
  document.querySelector('#range-label').textContent = `${list.length}件中 ${list.length?start+1:0}〜${start+rows.length}件を表示`;
  const pagination = document.querySelector('#pagination');
  pagination.innerHTML = `<button ${currentPage===1?'disabled':''} data-page="${currentPage-1}" aria-label="前のページ">‹</button><span>${currentPage} / ${pages}</span><button ${currentPage===pages?'disabled':''} data-page="${currentPage+1}" aria-label="次のページ">›</button>`;
}
function fieldControl(key,label,kind,row) {
  const value = row?.[key] ?? '';
  if (kind==='radio') return `<div class="form-field support-pack-field"><span>${label}</span><div class="support-pack-choices"><label class="support-pack-choice"><input type="radio" name="${key}" value="" ${value!=='はい'?'checked':''}><i></i>無し</label><label class="support-pack-choice"><input type="radio" name="${key}" value="はい" ${value==='はい'?'checked':''}><i></i>有り</label></div></div>`;
  if (kind==='checkbox') return `<label class="type-option"><input type="checkbox" name="${key}" ${value==='はい'?'checked':''}><span>${label}</span></label>`;
  if (kind==='textarea') return `<label class="form-field wide"><span>${label}</span><textarea name="${key}" rows="3">${escapeHtml(value)}</textarea></label>`;
  if (kind==='select') return `<label class="form-field"><span>${label}</span><select name="${key}"><option value="">選択してください</option>${METHODS.map(option=>`<option ${value===option?'selected':''}>${option}</option>`).join('')}</select></label>`;
  if (kind==='date' || kind==='month') return `<div class="form-field"><span>${label}</span><div class="date-field"><input aria-label="${label}" class="${kind==='date'?'date-picker':'month-picker'}" type="text" name="${key}" value="${escapeHtml(value)}" placeholder="${kind==='date'?'日付を選択':'年月を選択'}" readonly><button type="button" class="date-picker-toggle" data-open-picker="${kind}" aria-label="${label}を選択">📅</button></div></div>`;
  const numeric = kind==='number'?' min="0"':'';
  return `<label class="form-field"><span>${label}</span><input type="${kind}" name="${key}" value="${escapeHtml(value)}"${numeric}></label>`;
}
function openEditor(number=null) {
  const row = number ? customers.find(customer=>customer.number===number) : null;
  document.querySelector('#form-title').textContent = row?'顧客情報の編集':'新規登録';
  document.querySelector('#form-groups').innerHTML = GROUPS.map(([title,fields])=>`<section class="form-section"><h3>${title}</h3><div class="form-grid ${title==='顧客種別'?'types-grid':''}">${fields.map(([key,label,kind])=>fieldControl(key,label,kind,row)).join('')}</div></section>`).join('');
  const form = document.querySelector('#customer-form'); form.dataset.number = row?.number || '';
  document.querySelector('#customer-dialog').showModal();
}
function openDetail(number) {
  const row = customers.find(customer=>customer.number===number); if (!row) return;
  activeDetailNumber = number;
  document.querySelector('#detail-number').textContent = `CUSTOMER PROFILE · NO. ${row.number}`;
  document.querySelector('#detail-name').textContent = row.end_user || '（名称未設定）';
  document.querySelector('#detail-orderer').textContent = `${row.orderer || '注文主未設定'} · 顧客情報`;
  document.querySelector('#detail-groups').innerHTML = GROUPS.map(([title,fields])=>`<section class="detail-group"><h3>${title}</h3><dl>${fields.map(([key,label,kind])=>{let value=row[key]; if(kind==='checkbox') value=value==='はい'?label:'—'; if(kind==='radio') value=value==='はい'?'有り':'無し'; if(title==='顧客種別'&&kind==='checkbox'&&value===label) value=`✓ ${label}`; return `<div class="detail-item"><dt>${label}</dt><dd>${escapeHtml(value||'—')}</dd></div>`;}).join('')}</dl></section>`).join('');
  document.querySelector('#detail-dialog').showModal();
}
function exportCsv() {
  const headers = [['number','番号'],...FIELDS.map(([key,label])=>[key,label])];
  const rows = [headers.map(([,label])=>label),...customers.map(row=>headers.map(([key])=>key==='support_pack_attached'?(row[key]==='はい'?'有り':'無し'):(row[key]||'')))];
  const csv='\ufeff'+rows.map(row=>row.map(value=>`"${String(value).replaceAll('"','""')}"`).join(',')).join('\r\n');
  const link=document.createElement('a'); link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})); link.download='review_customers.csv'; link.click(); URL.revokeObjectURL(link.href);
}
function formatDate(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
function renderPicker() {
  const year=pickerMonth.getFullYear(), month=pickerMonth.getMonth();
  const mode=activePicker.dataset.openPicker;
  document.querySelector('#picker-title').textContent=mode==='month'?`${year}年`:new Intl.DateTimeFormat('ja-JP',{year:'numeric',month:'long'}).format(pickerMonth);
  document.querySelector('#picker-weekdays').hidden=mode==='month'; document.querySelector('#picker-days').hidden=mode==='month'; document.querySelector('#picker-months').hidden=mode!=='month';
  if(mode==='month') { document.querySelector('#picker-months').innerHTML=Array.from({length:12},(_,i)=>`<button type="button" data-month="${i}">${i+1}月</button>`).join(''); return; }
  const first=new Date(year,month,1); const start=new Date(year,month,1-first.getDay());
  document.querySelector('#picker-days').innerHTML=Array.from({length:42},(_,i)=>{const d=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i);const value=formatDate(d);return `<button type="button" data-date="${value}" class="${d.getMonth()!==month?'outside':''} ${value===activePicker.value?'selected':''}">${d.getDate()}</button>`;}).join('');
}
function showPicker(input,mode) { activePicker=input; const value=input.value; pickerMonth=value?new Date(`${value}${mode==='month'?'-01':''}T12:00:00`):new Date(); pickerMonth=new Date(pickerMonth.getFullYear(),pickerMonth.getMonth(),1); const cover=document.querySelector('#picker-backdrop'); const owner=input.closest('dialog'); if(owner && cover.parentElement!==owner) owner.append(cover); cover.hidden=false; renderPicker(); document.querySelector('#picker-close').focus(); }
function closePicker() { const cover=document.querySelector('#picker-backdrop'); cover.hidden=true; document.body.append(cover); if(activePicker) activePicker.focus(); activePicker=null; }
function setPickerValue(value) { if(!activePicker)return; activePicker.value=value; closePicker(); }
function wireEvents() {
  document.querySelectorAll('#filter-form select').forEach(control=>control.addEventListener('change',()=>{currentPage=1;renderList();}));
  document.querySelector('#search-keyword').addEventListener('input',()=>{currentPage=1;renderList();});
  document.querySelector('#filter-form').addEventListener('submit',event=>{event.preventDefault();currentPage=1;renderList();});
  document.querySelector('#clear-filters').addEventListener('click',()=>{document.querySelector('#filter-form').reset();document.querySelector('#search-keyword').value='';currentPage=1;renderList();});
  document.querySelector('#pagination').addEventListener('click',event=>{const button=event.target.closest('[data-page]');if(button&&!button.disabled){currentPage=Number(button.dataset.page);renderList();}});
  document.querySelector('#customer-rows').addEventListener('click',event=>{const action=event.target.closest('[data-action]');if(!action)return;const number=action.dataset.number;if(action.dataset.action==='detail')openDetail(number);if(action.dataset.action==='edit')openEditor(number);if(action.dataset.action==='delete'&&confirm(`${number} を削除しますか？`)){customers=customers.filter(row=>row.number!==number);saveCustomers();renderList();}});
  ['#new-customer','#new-customer-table'].forEach(selector=>document.querySelector(selector).addEventListener('click',()=>openEditor()));
  ['#export-csv','#export-csv-table'].forEach(selector=>document.querySelector(selector).addEventListener('click',exportCsv));
  document.querySelectorAll('[data-close-dialog]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
  document.querySelector('#customer-form').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;const fd=new FormData(form);const data={...EMPTY};for(const [key,,kind] of FIELDS){if(kind==='checkbox')data[key]=fd.get(key)?'はい':'';else data[key]=String(fd.get(key)||'').trim();}const oldNumber=form.dataset.number;let record;if(oldNumber){record={...customers.find(row=>row.number===oldNumber),...data};customers=customers.map(row=>row.number===oldNumber?record:row);}else{const max=Math.max(1000,...customers.map(row=>Number(row.number)||0));record={...data,number:String(max+1)};customers.push(record);}saveCustomers();form.closest('dialog').close();renderList();openDetail(record.number);});
  document.querySelector('#detail-edit').addEventListener('click',()=>{document.querySelector('#detail-dialog').close();openEditor(activeDetailNumber);});
  document.querySelector('#picker-backdrop').addEventListener('click',event=>{if(event.target===event.currentTarget){closePicker();return;}const step=event.target.closest('[data-step]');if(step){const direction=Number(step.dataset.step);pickerMonth.setMonth(pickerMonth.getMonth()+direction*(activePicker.dataset.openPicker==='month'?12:1));renderPicker();return;}const day=event.target.closest('[data-date]');if(day){setPickerValue(day.dataset.date);return;}const month=event.target.closest('[data-month]');if(month){setPickerValue(`${pickerMonth.getFullYear()}-${String(Number(month.dataset.month)+1).padStart(2,'0')}`);return;}if(event.target.id==='picker-clear')setPickerValue('');if(event.target.id==='picker-close')closePicker();if(event.target.id==='picker-today'){const now=new Date();setPickerValue(activePicker.dataset.openPicker==='month'?formatDate(now).slice(0,7):formatDate(now));}});
  document.addEventListener('click',event=>{const button=event.target.closest('[data-open-picker]');const inputField=event.target.closest('input.date-picker,input.month-picker');if(button||inputField){const input=button?button.parentElement.querySelector('input'):inputField;showPicker(input,button?button.dataset.openPicker:(input.classList.contains('month-picker')?'month':'date'));}});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!document.querySelector('#picker-backdrop').hidden){event.preventDefault();event.stopPropagation();closePicker();}if(event.key==='Enter'&&event.target.closest('#customer-form')&&event.target.tagName!=='TEXTAREA'&&event.target.tagName!=='BUTTON'&&!event.isComposing){event.preventDefault();}});
  document.querySelector('#reset-samples').addEventListener('click',()=>{if(confirm('サンプル10件に戻しますか？このブラウザーに保存した変更は消えます。')){customers=seed.map(row=>({...row}));saveCustomers();renderList();}});
}
function init() {
  const typeSelect=document.querySelector('#filter-type');
  TYPE_FIELDS.forEach(([key,label])=>typeSelect.insertAdjacentHTML('beforeend',`<option value="${key}">${label}</option>`));
  wireEvents(); renderList();
}
document.addEventListener('DOMContentLoaded',init);
