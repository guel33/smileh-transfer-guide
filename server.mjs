import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {SUMMARY_PROMPT, modelMaterial, validateInput, validateOutput, assertRequiredForAI} from './framework.mjs';

const GWDG_URL = 'https://chat-ai.academiccloud.de/v1/chat/completions';

function sendJson(res, status, data) {
  res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  res.end(JSON.stringify(data));
}

async function readJson(req) {
  const chunks = []; let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 100000) throw Object.assign(new Error('Die Eingaben sind zu umfangreich.'), {status:413});
    chunks.push(chunk);
  }
  try {return JSON.parse(Buffer.concat(chunks).toString('utf8'));}
  catch {throw Object.assign(new Error('Ungültige JSON-Daten.'), {status:400});}
}

export function createApp({apiKey, model, fetchImpl = fetch, port = 3000, publicUrl = process.env.RENDER_EXTERNAL_URL} = {}) {
  // Accept our configured Render origin, never an arbitrary request Host/Origin.
  const allowedOrigins = new Set([
    `http://localhost:${port}`,
    `http://127.0.0.1:${port}`
  ]);
  if (publicUrl) allowedOrigins.add(new URL(publicUrl).origin);
  async function ask(messages, maxTokens) {
    if (!apiKey || !model) throw new Error('Bitte GWDG_API_KEY und GWDG_MODEL in .env eintragen und den Server neu starten.');
    let response;
    try {
      response = await fetchImpl(GWDG_URL, {
        method:'POST', headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json'},
        body:JSON.stringify({model, messages, max_tokens:maxTokens}), signal:AbortSignal.timeout(60000)
      });
    } catch {throw new Error('Die KI-Verbindung ist nicht erreichbar oder das Zeitlimit wurde überschritten.');}
    if (!response.ok) throw Object.assign(new Error('Die KI-Anfrage ist fehlgeschlagen.'), {gwdgStatus:response.status});
    let data;
    try {data = await response.json();} catch {throw new Error('Die KI hat keine lesbare Antwort zurückgegeben.');}
    const choice = data.choices?.[0]; const text = choice?.message?.content;
    if (choice?.finish_reason === 'length') throw new Error('Die KI-Antwort ist unvollständig. Bitte erneut versuchen.');
    if (typeof text !== 'string' || !text.trim()) throw new Error('Die KI hat keine Textantwort zurückgegeben.');
    return text.trim();
  }

  return http.createServer(async (req,res) => {
    try {
      const path = new URL(req.url,'http://localhost').pathname;
      // Nur diese öffentlichen Dateien ausliefern, niemals .env oder server.mjs.
      const files = {
        '/':['index.html','text/html; charset=utf-8'],
        '/index.html':['index.html','text/html; charset=utf-8'],
        '/framework.mjs':['framework.mjs','text/javascript; charset=utf-8'],
        '/smileh-logo.png':['smileh-logo.png','image/png']
      };
      if (req.method === 'GET' && Object.hasOwn(files,path)) {
        const [file,type] = files[path];
        try {
          const bytes = await readFile(new URL('./'+file,import.meta.url));
          res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
          res.end(bytes);
        } catch {sendJson(res,404,{error:'Die angeforderte Datei wurde nicht gefunden.'});}
        return;
      }
      if (req.method === 'POST') {
        if (req.headers.origin && !allowedOrigins.has(req.headers.origin)) {
          sendJson(res,403,{error:'Diese Anfrage ist nicht erlaubt.'}); return;
        }
      }
      if (req.method === 'POST' && path === '/api/test') {
        const text = await ask([{role:'user',content:'Antworte auf Deutsch mit einem kurzen Begrüßungssatz.'}],200);
        sendJson(res,200,{text}); return;
      }
      if (req.method === 'POST' && path === '/api/transfer-summary') {
        if (!(req.headers['content-type']||'').toLowerCase().includes('application/json')) {
          sendJson(res,415,{error:'Die Anfrage muss JSON-Daten enthalten.'}); return;
        }
        let input;
        try {input = assertRequiredForAI(await readJson(req));}
        catch(error) {sendJson(res,error.status||400,{error:error.message}); return;}
        if (!Object.values(input.context).some(v => typeof v === 'string' && v.trim())) {
          sendJson(res,400,{error:'Bitte zuerst fachliche Angaben zum Modul ergänzen.'}); return;
        }
        const text = await ask([
          {role:'system',content:SUMMARY_PROMPT},
          {role:'user',content:JSON.stringify(modelMaterial(input))}
        ],1800);
        let result;
        try {
          const json = text.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');
          result = validateOutput(JSON.parse(json),input);
        } catch {
          throw new Error('Die KI-Antwort ist nicht vollständig im erwarteten Kurzformat. Bitte erneut versuchen.');
        }
        sendJson(res,200,result); return;
      }
      sendJson(res,404,{error:'Diese Adresse gibt es nicht.'});
    } catch(error) {
      sendJson(res,error.status||502,{error:error.message||'Die Anfrage ist fehlgeschlagen.', ...(error.gwdgStatus?{gwdgStatus:error.gwdgStatus}:{})});
    }
  });
}

// Importierbar für Tests; lokal an localhost, auf Render an alle Interfaces binden.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 3000);
  const server = createApp({apiKey:process.env.GWDG_API_KEY,model:process.env.GWDG_MODEL,port});
  const host = process.env.RENDER === 'true' ? '0.0.0.0' : '127.0.0.1';
  server.listen(port,host,() => console.log(`SMiLeH Modul-Check läuft auf ${process.env.RENDER_EXTERNAL_URL || 'http://localhost:'+port}`));
  server.on('error',error => {
    console.error(error.code==='EADDRINUSE' ? `Port ${port} ist bereits belegt. Den bisherigen Server mit Strg + C stoppen.` : 'Der Server konnte nicht gestartet werden.');
    process.exit(1);
  });
}
