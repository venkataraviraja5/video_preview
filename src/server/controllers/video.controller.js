
// video.controller.js
import {video} from "../services/video.service";

const videoController = async () => {
    const result = await video();
    return result;
};

export default videoController;