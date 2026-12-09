import {createClient} from '@supabase/supabase-js';
export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({error:'Nur POST erlaubt'});
 try{
 const token=req.headers.authorization?.replace(/^Bearer /,'');
 if(!token) return res.status(401).json({error:'Bitte anmelden'});
 const sb=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_ANON_KEY,{global:{headers:{Authorization:`Bearer ${token}`}},auth:{persistSession:false}});
 const {data:{user},error}=await sb.auth.getUser(token); if(error||!user) return res.status(401).json({error:'Sitzung ungültig'});
 const {messages,mode}=req.body||{};
 if(!Array.isArray(messages)||!messages.length||messages.length>24||messages.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||m.content.length>6000)||messages.reduce((n,m)=>n+m.content.length,0)>24000||messages.at(-1).role!=='user') return res.status(400).json({error:'Nachricht zu lang oder ungültig'});
 const {data:allowed,error:q}=await sb.rpc('consume_chat_quota'); if(q||!allowed) return res.status(429).json({error:'Tageslimit erreicht oder Kontingent nicht verfügbar'});
 const modes={easy:'Nutze kurze Sätze und leicht verständliches Deutsch.',school:'Erkläre Lernstoff schrittweise.',code:'Erkläre Code mit Beispielen.',translate:'Hilf beim Übersetzen.',general:'Antworte klar und hilfreich.'};
 const r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{Authorization:`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4.1-mini',messages:[{role:'system',content:'Du bist Deaf ChatBot. Kommuniziere barrierefrei und respektvoll. Zielgruppe umfasst Jugendliche. Keine gefährlichen Anleitungen, sexuellen Inhalte für Minderjährige oder Selbstverletzungsdetails. Erfinde keine DGS-Übersetzungen. '+(Object.hasOwn(modes,mode)?modes[mode]:modes.general)},...messages.map(({role,content})=>({role,content}))],max_completion_tokens:1200}),signal:AbortSignal.timeout(25000)});
 if(!r.ok)return res.status(502).json({error:'KI-Anbieter nicht verfügbar. API-Konfiguration prüfen.'}); const d=await r.json(); return res.json({answer:d.choices?.[0]?.message?.content||'Keine Antwort erhalten.'});
 }catch{return res.status(500).json({error:'Serverfehler. Konfiguration prüfen.'});}
}
