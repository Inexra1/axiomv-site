// Optional daily-quote Worker. Deploy separately after creating a KV namespace and enabling Workers AI.
export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  if (url.pathname !== "/api/daily-quote") return new Response("Not found", {status:404});
  if (request.method !== "GET") return new Response("Method not allowed", {status:405});
  const today = new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  const cached = await env.QUOTES.get("quote:"+today, "json");
  if (cached) return Response.json(cached, {headers:{"Cache-Control":"public, max-age=300"}});
  const fallback = {date:today, quote:"Build your understanding one idea at a time; a strong foundation makes every future challenge easier to face.", author:"AxiomV"};
  try {
   const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {messages:[
    {role:"system",content:"Write one original, concise, encouraging study quote for Class 11 learners. No famous quotations, no attribution to real people, no clichés. Return only the quote, under 24 words."},
    {role:"user",content:"Create today's fresh learning quote. Avoid repeating common motivational slogans."}
   ]});
   const quote = String(result.response || "").replace(/^["“]|["”]$/g,"").trim();
   if (quote.length < 12 || quote.length > 220) throw new Error("Invalid quote length");
   const payload = {date:today,quote,author:"AxiomV"};
   await env.QUOTES.put("quote:"+today, JSON.stringify(payload), {expirationTtl:172800});
   return Response.json(payload, {headers:{"Cache-Control":"public, max-age=300"}});
  } catch (e) {
   return Response.json(fallback, {headers:{"Cache-Control":"public, max-age=300"}});
  }
 }
};
