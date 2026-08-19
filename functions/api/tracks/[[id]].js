export async function onRequestPatch({params,request,env}){
  const {scene}=await request.json();await env.DB.prepare("UPDATE tracks SET scene=? WHERE id=?").bind(scene,params.id).run();return Response.json({ok:true});
}
export async function onRequestDelete({params,env}){
  await env.AUDIO.delete(`audio/${params.id}.mp3`);await env.DB.prepare("DELETE FROM tracks WHERE id=?").bind(params.id).run();return Response.json({ok:true});
}