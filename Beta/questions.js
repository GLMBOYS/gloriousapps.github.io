import {programs} from './programs.js'
export const communities = [
  {name:'GLMBOYS', type:'Duyuru kanalı', url:'https://t.me/GLMBOYS'},
  {name:'GLMBOYS Discussing', type:'Tartışma grubu', url:'https://t.me/GLMBOYSdiscussing'}
]

export const questions = [
  ['email','Google Play e-posta adresin','email','MTZ Suite’i indireceğin Play Store hesabını kullan. Beta erişimi bu hesaba tanımlanacak.'],
  ['device','Cihaz markası ve modeli','text','Örneğin POCO X6 Pro'],
  ['os','HyperOS veya MIUI sürümü','text','Ayarlar → Telefon hakkında bölümündeki tam sürüm numarasını yaz.'],
  ['access','Hangi yetkilendirme yöntemini kullanıyorsun?', ['Shizuku','Shevery','Doğrudan root erişimi','Henüz kullanmıyorum','Emin değilim']],
  ['experience','MTZ temalarıyla deneyimin nasıl?', ['İlk kez deneyeceğim','Hazır temaları kullanıyorum','MTZ dosyalarını içe aktarıp uyguluyorum','Tema düzenliyor veya oluşturuyorum']],
  ['features','Hangi özellikleri denemek istersin?', ['MTZ içe aktarma ve kitaplık yönetimi','Temaları cihaza uygulama','Tema bileşenlerini birleştirme','Metin ve görsel çevirisi','BAK dosyalarını MTZ’ye dönüştürme','Yedekleme ve geri yükleme'],'Birden fazla seçim yapabilirsin.'],
  ['frequency','Ne sıklıkla geri bildirim verebilirsin?', ['Her gün','Haftada birkaç kez','Haftada bir','Fırsat buldukça']],
  ['notes','Denemek istediğin bir işlem veya yaşadığın bir sorun var mı?', 'textarea','İsteğe bağlı']
]

export function fields(id){
  if(id==='mtz')return questions
  const p=programs[id]
  return [
    ['email','Google Play e-posta adresin','email',p.name+' uygulamasını indireceğin Google Play hesabını kullan.'],
    questions[1],['os','Android sürümü','text','Örneğin Android 15'],
    ['features','Hangi özellikleri denemek istersin?',p.features,'Birden fazla seçim yapabilirsin.'],
    questions[6],questions[7]
  ]
}
export function validate(data,id='mtz') {
  if(!Object.hasOwn(programs,id))return
  const clean = {}
  for (const [key,,type] of fields(id)) {
    let value = data?.[key]
    if (key==='features') {
      if (!Array.isArray(value) || !value.length || value.some(v=>!type.includes(v))) return
      clean[key]=[...new Set(value)]
      continue
    }
    if (key==='notes') value ??= ''
    if (typeof value!=='string') return
    value=value.trim()
    if ((!value && key!=='notes') || value.length>(key==='notes'?1000:254)) return
    if (Array.isArray(type) && !type.includes(value)) return
    if (key==='email') {
      if (!/^[a-z0-9][a-z0-9._%+\-]*@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value)) return
      value=value.toLowerCase()
    }
    clean[key]=value
  }
  return clean
}
