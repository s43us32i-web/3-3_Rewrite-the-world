export async function onRequestGet({env}){
  const {results}=await env.DB.prepare("SELECT id,scene,name FROM tracks ORDER BY sort_order,id").all();
  return Response.json(results);
}
export async function onRequestPost({request,env}){
  const fd=await request.formData(), file=fd.get("file"), scene=fd.get("scene")||"";
  if(!(file instanceof File)||!file.name.toLowerCase().endsWith(".mp3")) return new Response("MP3 only",{status:400});
  const id=crypto.randomUUID();
  await env.AUDIO.put(`audio/${id}.mp3`,file.stream(),{httpMetadata:{contentType:"audio/mpeg"}});
  await env.DB.prepare("INSERT INTO tracks(id,scene,name,sort_order) VALUES(?,?,?,COALESCE((SELECT MAX(sort_order)+1 FROM tracks),0))").bind(id,scene,file.name).run();
  return Response.json({id});
}