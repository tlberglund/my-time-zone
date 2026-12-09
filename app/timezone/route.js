import { DateTime } from "luxon";

// Vercel adds x-vercel-ip-timezone (an IANA zone like "America/Denver")
// to every request based on the client's IP. It is absent in local dev.
export function GET(request) {
   const timezone = request.headers.get("x-vercel-ip-timezone");
   if(!timezone) {
      return new Response("time zone unavailable\n", { status: 503 });
   }

   const now = DateTime.now().setZone(timezone);
   if(!now.isValid) {
      console.error(`Unrecognized time zone header: ${timezone}`);
      return new Response("unrecognized time zone\n", { status: 500 });
   }

   const result = `${timezone}\n${now.offset}\n${now.isInDST}\n`;

   return new Response(result, {
      headers: {
         "Content-Type": "text/plain",
         "Cache-Control": "private, no-store",
      },
   });
}
