import videoController from "@/server/controllers/video.controller";

export const GET = async (req) => {
    const data = await videoController();
    return new Response(JSON.stringify({ message: data }), { status: 200 });
};