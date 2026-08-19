export async function onRequestGet({params,env}){
  const id=params.id;
  const obj=await env.AUDIO.get(`audio/${id}.mp3`);
  if(!obj)return new Response("Not found",{status:404});
  const h=new Headers();h.set("Content-Type","audio/mpeg");h.set("Accept-Ranges","bytes");return new Response(obj.body,{headers:h});
}