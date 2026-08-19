export async function onRequestPost({request,env}){
  const {password=""}=await request.json().catch(()=>({}));
  // 指定条件：文字列中に「33」または「Rewrite」を含めば有効。
  if(!password.includes("33")&&!password.includes("Rewrite")) return new Response("Unauthorized",{status:401});
  return new Response(JSON.stringify({ok:true}),{headers:{
    "Content-Type":"application/json",
    "Set-Cookie":"mp_session=ok; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000"
  }});
}