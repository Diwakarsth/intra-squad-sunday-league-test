import {AccessToken, EgressClient, StreamOutput, StreamProtocol} from 'livekit-server-sdk';
const origin='https://diwakarsth.github.io';
export default async (req)=>{
 const headers={'Content-Type':'application/json','Cache-Control':'no-store','Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Allow-Methods':'POST, OPTIONS'};
 const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return reply({error:'POST required'},405);
 try{
 const {action,room,streamKey,egressId}=await req.json();
 if(!/^[A-Za-z0-9_-]{1,100}$/.test(room||''))return reply({error:'Invalid room'},400);
 const url=process.env.LIVEKIT_URL,key=process.env.LIVEKIT_API_KEY,secret=process.env.LIVEKIT_API_SECRET;
 if(!url||!key||!secret)return reply({error:'LiveKit configuration missing'},503);
 const publish=action==='publish';
 if(!['publish','watch','youtube','stop'].includes(action))return reply({error:'Invalid action'},400);
 if(action!=='watch'){
 const token=req.headers.get('authorization')?.replace(/^Bearer /,'');
 if(!token)return reply({error:'Admin login required'},401);
 const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=AIzaSyAh6B75N8AK1TmIXUz1thxzoKxToeztf08',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:token})});
 const u=(await r.json()).users?.[0];
 if(!r.ok||u?.email!=='admin@intrasquadleague.com')return reply({error:'Admin access required'},403);
 }
 if(action==='youtube'||action==='stop'){
 const client=new EgressClient(url.replace(/^wss:/,'https:'),key,secret);
 if(action==='stop'){const list=await client.listEgress({roomName:room});if(!list.some(e=>e.egressId===egressId))return reply({error:'Unknown broadcast'},404);await client.stopEgress(egressId);return reply({ok:true});}
 if(!/^[A-Za-z0-9_-]{8,100}$/.test(streamKey||''))return reply({error:'Invalid YouTube stream key'},400);
 const output=new StreamOutput({protocol:StreamProtocol.RTMP,urls:['rtmps://a.rtmps.youtube.com/live2/'+streamKey]});
 const info=await client.startRoomCompositeEgress(room,{stream:output},{layout:'speaker'});return reply({egressId:info.egressId});
 }
 const t=new AccessToken(key,secret,{identity:publish?'league-broadcaster':crypto.randomUUID(),ttl:'10m'});
 t.addGrant({roomJoin:true,room,canPublish:publish,canSubscribe:!publish,canPublishData:false});
 return reply({url,token:await t.toJwt()});
 }catch(e){return reply({error:'Streaming request failed; check server configuration and LiveKit usage'},500);}
};
