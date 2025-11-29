import express from 'express';
import { z } from 'zod';

const router = express.Router();

const pointSchema = z.object({
    x: z.number(),
    y: z.number(),
    z: z.number().optional()
});

const avatarSchema = z.object({
    landmarks: z.array(pointSchema).nonempty(),
    expressions: z.object({
        stress: z.number().optional(),
        fatigue: z.number().optional(),
        sleep: z.number().optional(),
        mood: z.string().optional()
    }).optional()
});

const normalizeLandmarks = (landmarks) => {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    landmarks.forEach(pt => {
        minX = Math.min(minX, pt.x);
        minY = Math.min(minY, pt.y);
        maxX = Math.max(maxX, pt.x);
        maxY = Math.max(maxY, pt.y);
    });
    const width = Math.max(maxX - minX, 1e-6);
    const height = Math.max(maxY - minY, 1e-6);

    const norm = landmarks.map(pt => ({
        x: (pt.x - minX) / width,
        y: (pt.y - minY) / height
    }));

    return { points: norm, bounds: { minX, minY, maxX, maxY, width, height } };
};

const estimatePose = (landmarks) => {
    // crude pose estimates using a few key points: eyes (33, 263), nose tip (1), mouth corners (61, 291)
    const get = (idx) => landmarks[idx] || { x: 0, y: 0, z: 0 };
    const leftEye = get(33);
    const rightEye = get(263);
    const nose = get(1);
    const mouthL = get(61);
    const mouthR = get(291);

    const dx = rightEye.x - leftEye.x;
    const dy = rightEye.y - leftEye.y;
    const roll = Math.atan2(dy, dx); // head tilt

    const eyeMidY = (leftEye.y + rightEye.y) / 2;
    const pitch = Math.atan2(nose.y - eyeMidY, Math.abs(dx)); // nod

    const yaw = Math.atan2(nose.x - (leftEye.x + rightEye.x) / 2, Math.abs(dx)); // turn

    const mouthSpread = Math.abs(mouthR.x - mouthL.x);

    return {
        roll,
        pitch,
        yaw,
        mouthSpread
    };
};

const expressionFromProb = (expressions) => {
    if (!expressions) return 'neutral';
    const entries = Object.entries(expressions).filter(([_, v]) => typeof v === 'number');
    if (!entries.length) return 'neutral';
    return entries.reduce((a, b) => (a[1] > b[1] ? a : b))[0];
};

router.post('/state', (req, res) => {
    try {
        const payload = avatarSchema.parse(req.body);
        const { points, bounds } = normalizeLandmarks(payload.landmarks);
        const pose = estimatePose(payload.landmarks);
        const expression = expressionFromProb(payload.expressions);

        res.json({
            points,
            bounds,
            pose,
            expression
        });
    } catch (err) {
        console.error('Avatar state error:', err);
        if (err instanceof z.ZodError) {
            return res.status(400).json({ error: 'Invalid avatar payload', details: err.errors });
        }
        res.status(500).json({ error: 'Avatar processing failed' });
    }
});

export default router;
