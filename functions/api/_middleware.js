export async function onRequest(context) {
  const url=new URL(context.request.url);
  if(url.pathname==="/api/login" || url.pathname==="/api/me") return context.next();
  const cookie=context.request.headers.get("Cookie")||"";
  if(cookie.includes("mp_session=ok")) return context.next();
  if(url.pathname.startsWith("/api/")) return new Response("Unauthorized",{status:401});
  return context.next();
}