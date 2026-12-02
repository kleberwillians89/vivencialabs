import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createLeadHandler} from '../server/leads.mjs';
const env={GOOGLE_APPS_SCRIPT_URL:'https://script.google.com/macros/s/test/exec',LEADS_SECRET:'test',SUPABASE_URL:'https://example.supabase.co',SUPABASE_SECRET_KEY:'secret',MATERIALS_BUCKET:'vivencia-materials',STUDY_OBJECT_PATH:'estudo/juventude-brasileira-e-o-hibridismo-neotropical.pdf',STUDY_DOWNLOAD_ENABLED:'true'};
const lead={name:'Pessoa TESTE',email:'teste@example.com',company:'TESTE',role:'TESTE',support:'',material:'estudo',consent:true,newsletter:false,requestId:'bb446b93-bb21-4173-b3a6-f31aa6413153'};
const request=body=>new Request('https://site.example/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
test('save precedes signing; signed URL lasts five minutes and downloads the official file',async()=>{
const calls=[];
const handle=createLeadHandler({env,logger:()=>{},fetchImpl:async(url,options)=>{
 calls.push(String(url));
 if(calls.length===1)return Response.json({ok:true,sheet:'Leads',columns:9,row:2,requestId:lead.requestId});
 assert.equal(JSON.parse(options.body).expiresIn,300);assert.equal(options.headers.apikey,'secret');
 assert.match(String(url),/vivencia-materials\/estudo\/juventude-brasileira-e-o-hibridismo-neotropical.pdf$/);
 return Response.json({signedURL:'/object/sign/vivencia-materials/estudo/juventude-brasileira-e-o-hibridismo-neotropical.pdf?token=test'});
}});
const result=await(await handle(request(lead))).json();assert.equal(result.leadSaved,true);assert.equal(result.expiresIn,300);assert.match(result.downloadUrl,/https:\/\/example.supabase.co\/storage\/v1\/object\/sign\//);assert.match(result.downloadUrl,/download=juventude/);assert.equal(calls.length,2);
});
test('sign failure retains verified receipt; retry signs without another Sheets call and rejects tampering',async()=>{
 let writes=0,signs=0;
 const handle=createLeadHandler({env,logger:()=>{},fetchImpl:async(url)=>{
 if(String(url).includes('script.google.com')){writes++;return Response.json({ok:true,sheet:'Leads',columns:9,row:2,requestId:lead.requestId});}
 signs++;if(signs===1)throw new Error('sign failure');return Response.json({signedURL:'/object/sign/vivencia-materials/estudo/file.pdf?token=test'});
 }});
 const first=await(await handle(request(lead))).json();assert.equal(first.code,'SIGNING_FAILED');assert.equal(first.leadSaved,true);assert(first.downloadReceipt);
 const second=await(await handle(request({...lead,downloadReceipt:first.downloadReceipt}))).json();assert(second.downloadUrl);assert.equal(writes,1);assert.equal(signs,2);
 assert.equal((await handle(request({...lead,email:'other@example.com',downloadReceipt:first.downloadReceipt}))).status,403);assert.equal(writes,1);assert.equal(signs,2);
});
test('unconfirmed write never signs or returns a receipt',async()=>{
let calls=0;const handle=createLeadHandler({env,logger:()=>{},fetchImpl:async()=>{calls++;return Response.json({ok:true});}});
const response=await handle(request(lead));assert.equal(response.status,502);assert.equal(calls,1);assert.equal((await response.json()).downloadReceipt,undefined);
});
