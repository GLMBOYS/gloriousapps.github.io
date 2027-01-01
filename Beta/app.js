import {fields,communities,validate} from './questions.js?v=2'
const program=document.body.dataset.program||'mtz'
const $=id=>document.getElementById(id)
const tg=window.Telegram?.WebApp
tg?.ready()
tg?.expand()
function add(root,tag,text,attrs={}){
  const node=document.createElement(tag)
  node.textContent=text
  Object.assign(node,attrs)
  root.append(node)
  return node
}
communities.forEach(c=>{
  const a=add($('links'),'a',c.name,{href:c.url,target:'_blank',rel:'noopener'})
  if(tg?.initData) a.onclick=e=>{e.preventDefault();tg.openTelegramLink(c.url)}
  return add(a,'span','Katıl ↗')
})
const form=$('form')
for(const [name,title,type,hint] of fields(program)){
  const multi=name==='features'
  const wrap=add(form,multi?'fieldset':'label','')
  add(wrap,multi?'legend':'b',title)
  if(hint)add(wrap,'span',hint)
  if(multi){
    for(const value of type){
      const label=add(wrap,'label','')
      add(label,'input','',{type:'checkbox',value,name})
      label.append(value)
    }
  }else if(Array.isArray(type)){
    const select=add(wrap,'select','',{name,required:true})
    add(select,'option','Seç',{value:''})
    for(const item of type)add(select,'option',item)
  }else if(type==='textarea')add(wrap,type,'',{name,maxLength:1000})
  else add(wrap,'input','',{type,name,required:true,maxLength:254})
}
add(form,'p','Telegram kimliğin ve yanıtların başvurunu değerlendirmek ve davet göndermek için kaydedilir. Başvuru katılım garantisi vermez.')
const local=['localhost','127.0.0.1'].includes(location.hostname)
const keyboard=new URLSearchParams(location.search).get('via')==='keyboard' && tg?.platform && tg.platform!=='unknown'
$('gate').hidden=!!keyboard || local
$('apply').hidden=!$('gate').hidden
const submit=add(form,'button',local?'Önizlemeyi tamamla':'Başvuruyu Telegram’a gönder')
form.onsubmit=e=>{
  e.preventDefault()
  const fd=new FormData(form)
  const data=validate({...Object.fromEntries(fd),features:fd.getAll('features')},program)
  const say=text=>{ $('message').textContent=text; $('message').scrollIntoView({block:'center'}) }
  if(!data)return say('E-posta adresini ve diğer alanları kontrol et. En az bir özellik seç.')
  const payload=JSON.stringify({...data,program})
  if(new TextEncoder().encode(payload).length>4096)return say('Yanıtlarını biraz kısaltıp tekrar dene.')
  if(local)return say('Önizleme tamamlandı. Başvuru kaydedilmedi.')
  if(!keyboard)return say('Formu botun sohbetindeki düğmeden aç.')
  try {
    tg.sendData(payload)
    say('Başvuru sonucunu bot sohbetinden kontrol et.')
  } catch {say('Gönderilemedi. Telegram’da botun klavyesindeki düğmeden tekrar aç.')}
}
