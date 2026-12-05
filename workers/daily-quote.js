// Optional daily-quote Worker. One cached quote per India-local calendar day.
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, OPTIONS","Access-Control-Allow-Headers":"Accept, Content-Type","Vary":"Origin"};
function json(payload,status=200){return new Response(JSON.stringify(payload),{status,headers:{...cors,"Content-Type":"application/json; charset=utf-8","Cache-Control":"public, max-age=300"}});}
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname!=="/api/daily-quote")return new Response("Not found",{status:404,headers:cors});
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
 if(request.method!=="GET")return new Response("Method not allowed",{status:405,headers:{...cors,"Allow":"GET, OPTIONS"}});
 const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 const fallback={date:today,quote:"Build your understanding one idea at a time; a strong foundation makes every future challenge easier to face.",author:"AxiomV"};
 try{
  if(env.QUOTES){const cached=await env.QUOTES.get("quote:"+today,"json");if(cached&&typeof cached.quote==="string")return json(cached);}
  if(!env.AI||typeof env.AI.run!=="function")return json(fallback);
  const result=await env.AI.run("@cf/meta/llama-3.1-8b-instruct",{messages:[
   {role:"system",content:"Write one original, concise, encouraging study quote for Class 11 learners. No famous quotations or attribution to real people. Return only the quote, under 24 words."},
   {role:"user",content:"Create today's fresh learning quote. Avoid common motivational slogans."}
  ]});
  const quote=String(result.response||"").replace(/^[\"“]|[\"”]$/g,"").trim();
  if(quote.length<12||quote.length>220)throw new Error("Invalid quote length");
  const payload={date:today,quote,author:"AxiomV"};
  if(env.QUOTES)await env.QUOTES.put("quote:"+today,JSON.stringify(payload),{expirationTtl:172800});
  return json(payload);
 }catch(e){return json(fallback);}
}};
