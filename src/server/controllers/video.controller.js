
// video.controller.js
import {videoService } from "../services/video.service";

const videoController = async (req,res) => {
    const result = await videoService (req);
    return result;
};

export default videoController;