export const runtime = "nodejs";

import videoController from "@/server/controllers/video.controller";

export const POST = async (req) => {
    const data = await videoController(req);
    return new Response(JSON.stringify({ message: data }), { status: 200 });
};