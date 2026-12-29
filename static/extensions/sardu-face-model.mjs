// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
// Original SARDU-Block facial measurements and expression classifier.

const eyeLeft = [263, 362];
const eyeRight = [33, 133];
const mouthEdges = [61, 291];
const faceContour = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323,
    361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149,
    150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109];

const average = (a, b) => ({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2});
const extent = points => {
    const xs = points.map(point => point.x);
    const ys = points.map(point => point.y);
    return {left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys)};
};

// Coordinates in the camera image are normalized; Scratch uses a centered,
// mirrored stage with its positive y-axis pointing upwards.
export const measureFace = (landmarks, stageWidth, stageHeight) => {
    if (!landmarks || landmarks.length < 478) return null;
    const center = indices => average(landmarks[indices[0]], landmarks[indices[1]]);
    const leftEye = center(eyeLeft);
    const rightEye = center(eyeRight);
    const toStage = point => [(0.5 - point.x) * stageWidth, (0.5 - point.y) * stageHeight];
    const bounds = extent(faceContour.map(index => landmarks[index]));
    const [leftX, leftY] = toStage(leftEye);
    const [rightX, rightY] = toStage(rightEye);
    const direction = Math.atan2(rightY - leftY, rightX - leftX) * 180 / Math.PI;
    return {
        parts: {
            nose: toStage(landmarks[1]),
            mouth: toStage(center(mouthEdges)),
            leftEye: [leftX, leftY],
            rightEye: [rightX, rightY],
            betweenEyes: toStage(average(leftEye, rightEye)),
            topOfHead: toStage(landmarks[10]),
            leftEar: toStage(landmarks[454]),
            rightEar: toStage(landmarks[234])
        },
        center: toStage({x: (bounds.left + bounds.right) / 2, y: (bounds.top + bounds.bottom) / 2}),
        width: (bounds.right - bounds.left) * stageWidth,
        height: (bounds.bottom - bounds.top) * stageHeight,
        tilt: 90 - direction
    };
};

// Signals measured during the SARDU-Block reference-photo experiment.
// The profiles are initial calibration values for the educational expression
// controls. They are intentionally independent of the person's identity.
const referenceProfiles = [
    ["neutral", [0.01, 0.09, 0, 0.01, 0, 0.05, 0, 0.43, 0.04]],
    ["happy", [0.01, 0.03, 0.94, 0.06, 0.7, 0, 0.02, 0.27, 0.14]],
    ["sad", [0, 0.01, 0.01, 0.41, 0.01, 0.67, 0.01, 0.35, 0]],
    ["fearful", [0.02, 0.03, 0.53, 0.16, 0.51, 0.01, 0.08, 0.44, 0.18]],
    ["angry", [0.01, 0, 0, 0.79, 0, 0.67, 0, 0.31, 0.01]],
    ["surprised", [0.54, 0.5, 0, 0, 0, 0, 0, 0.46, 0.42]],
    ["disgusted", [0, 0.01, 0, 0.12, 0, 0.72, 0, 0.33, 0.01]],
    ["happily surprised", [0.43, 0.39, 0.92, 0, 0.66, 0, 0.01, 0.38, 0.41]],
    ["happily disgusted", [0.02, 0.01, 0.93, 0.21, 0.73, 0, 0.01, 0.24, 0.15]],
    ["sadly fearful", [0.01, 0.03, 0.15, 0.22, 0.63, 0.02, 0.38, 0.44, 0.18]],
    ["sadly angry", [0.01, 0, 0, 0.64, 0.01, 0.88, 0, 0.35, 0.01]],
    ["sadly surprised", [0.48, 0.09, 0.01, 0.03, 0.03, 0, 0, 0.39, 0.43]],
    ["sadly disgusted", [0.01, 0, 0.15, 0.5, 0.72, 0.01, 0.01, 0.37, 0.23]],
    ["fearfully angry", [0.02, 0, 0.3, 0.71, 0.63, 0.01, 0.22, 0.42, 0.2]],
    ["fearfully surprised", [0.06, 0.5, 0.01, 0, 0.65, 0.01, 0.04, 0.48, 0.3]],
    ["fearfully disgusted", [0.04, 0.02, 0.89, 0.12, 0.83, 0, 0.01, 0.38, 0.23]],
    ["angrily surprised", [0.71, 0, 0.01, 0.57, 0.04, 0, 0, 0.39, 0.62]],
    ["angrily disgusted", [0.01, 0, 0, 0.77, 0, 0.9, 0, 0.3, 0.01]],
    ["disgustedly surprised", [0, 0.41, 0, 0, 0, 0.69, 0, 0.42, 0.01]],
    ["appalled", [0.01, 0, 0, 0.69, 0, 0.79, 0, 0.33, 0]],
    ["hatred", [0, 0, 0.18, 0.77, 0.02, 0.54, 0.01, 0.32, 0.01]],
    ["awed", [0.05, 0.58, 0, 0, 0.31, 0.01, 0.01, 0.47, 0.19]],
];

export const expressions = referenceProfiles.map(([name]) => name);

export const readExpressionSignals = (categories, landmarks, frameWidth, frameHeight) => {
    if (!categories?.length || !landmarks || landmarks.length < 478 || !frameWidth || !frameHeight) return null;
    const scores = new Map(categories.map(item => [item.categoryName, item.score]));
    const value = key => scores.get(key) || 0;
    const sides = key => (value(`${key}Left`) + value(`${key}Right`)) / 2;
    const distance = (first, second) => Math.hypot(
        (landmarks[first].x - landmarks[second].x) * frameWidth,
        (landmarks[first].y - landmarks[second].y) * frameHeight);
    const ratio = (a, b, c, d) => distance(a, b) / Math.max(1, distance(c, d));
    const jawOpening = value('jawOpen');
    const browRaising = (value('browInnerUp') + sides('browOuterUp')) / 2;
    const smile = sides('mouthSmile');
    const features = [
        jawOpening, browRaising, smile, sides('browDown'), sides('mouthUpperUp'),
        value('mouthShrugLower'), sides('mouthStretch'),
        (ratio(159, 145, 33, 133) + ratio(386, 374, 362, 263)) / 2,
        ratio(13, 14, 61, 291)
    ];
    return {
        features,
        smile,
        mouthOpening: jawOpening * (1 - 0.5 * value('mouthClose')),
        blink: Math.min(value('eyeBlinkLeft'), value('eyeBlinkRight')),
        browRaising
    };
};

export const matchExpression = signals => {
    if (!signals) return '';
    const {features} = signals;
    const [jaw, brows, smile, loweredBrows, upperLip, chin, stretch] = features;
    // The live camera test and the reference surprise image both produced a
    // weak eye-wide score despite pronounced jaw and eyebrow movement.
    if (jaw >= 0.36 && brows >= 0.3 && stretch < 0.4) {
        if (smile >= 0.6) return 'happily surprised';
        if (smile < 0.25 && loweredBrows < 0.3) return 'surprised';
    }
    const ranked = referenceProfiles.map(([name, reference]) => ({
        name,
        error: Math.sqrt(reference.reduce((sum, expected, index) => {
            const difference = features[index] - expected;
            return sum + difference * difference;
        }, 0) / reference.length)
    })).sort((a, b) => a.error - b.error);
    const [first, second] = ranked;
    if (first.error <= 0.18 && second.error - first.error >= 0.022) return first.name;
    if (Math.max(jaw, brows, smile, loweredBrows, upperLip, chin, stretch) < 0.25) return 'neutral';
    return '';
};
