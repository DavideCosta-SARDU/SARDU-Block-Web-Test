// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
const {id, definition, assets, reportError, publishFingerLabels, publishHandDrawing, publishHandGrip, publishHandSkeleton,
    publishHandPose} =
    Scratch.mediaPipe;
const {BlockType, ArgumentType, Cast, mediaDevices, vm} = Scratch;
const gestureNames = {
    Thumb_Up: ['thumbs up', 'pollice in su'],
    Thumb_Down: ['thumbs down', 'pollice in giù'],
    Open_Palm: ['open palm', 'mano aperta'],
    Closed_Fist: ['closed fist', 'pugno chiuso'],
    Pointing_Up: ['index finger up', 'indice in alto'],
    Victory: ['victory sign', 'segno di vittoria'],
    ILoveYou: ['I love you sign', 'segno ti amo'],
    Pinch: ['pinch', 'pinza'],
    Okay: ['OK sign', 'segno OK'],
    LShape: ['L shape', 'mano a L'],
    Horns: ['horns sign', 'corna'],
    ThreeFingers: ['three fingers up', 'tre dita alzate'],
    TwoHandHeart: ['two-hand heart', 'cuore con due mani'],
    PrayerHands: ['palms together', 'mani giunte']
};
const middleFingerCaption = 'MiddleFingerCaption';
const fingerJoints = [
    {name: ['thumb', 'pollice'], joints: [1, 2, 3, 4], firstBend: 122},
    {name: ['index finger', 'indice'], joints: [5, 6, 7, 8], firstBend: 152},
    {name: ['middle finger', 'medio'], joints: [9, 10, 11, 12], firstBend: 152},
    {name: ['ring finger', 'anulare'], joints: [13, 14, 15, 16], firstBend: 152},
    {name: ['little finger', 'mignolo'], joints: [17, 18, 19, 20], firstBend: 152}
];
const fingerModes = {all: ['all detected fingertips', 'tutte le punte rilevate'],
    extended: ['extended fingers only', 'solo dita distese']};
const fingerCountModes = {all: ['detected', 'rilevate'], extended: ['extended', 'distese']};
const directionFingers = {index: ['index finger', 'indice'], thumb: ['thumb', 'pollice']};
const airDrawingStates = {on: ['enable', 'attiva'], off: ['disable', 'disattiva']};
const skeletonStates = {on: ['show', 'mostra'], off: ['hide', 'nascondi']};
const handThicknesses = {'1': ['1', '1'], '2': ['2', '2'], '3': ['3', '3'], '4': ['4', '4']};
const handRefreshRates = {'5': ['5', '5'], '10': ['10', '10'], '15': ['15', '15'], '20': ['20', '20'], '30': ['30', '30']};
const defaultHandAppearance = {thickness: 2, jointSize: 2, rightColor: '#003366', leftColor: '#00756e',
    outlineColor: '#ffffff', transparency: 0};
const handAppearanceBlocks = {thickness: 'setHandThickness', jointSize: 'setHandJointSize',
    rightColor: 'setHandColor', leftColor: 'setHandColor', outlineColor: 'setHandOutlineColor',
    transparency: 'setHandTransparency'};
const airShapes = {rectangle: ['rectangle', 'rettangolo'], square: ['square', 'quadrato'],
    ellipse: ['ellipse', 'ellisse'], circle: ['circle', 'cerchio'], triangle: ['triangle', 'triangolo']};
const handSides = {any: ['detected hand', 'mano rilevata'],
    left: ['left hand', 'mano sinistra'], right: ['right hand', 'mano destra']};
const movementHands = {left: handSides.left, right: handSides.right};
const fingerCountHands = {left: handSides.left, right: handSides.right, both: ['both hands', 'entrambe le mani']};
const gestureCaption = (gesture, side) => {
    if (gesture === middleFingerCaption) return t('Rude gesture', 'Parolaccia');
    const name = gestureNames[gesture];
    if (!name) return '';
    if (side !== 'left' && side !== 'right') return t(...name);
    const [en, it] = handSides[side];
    if (gesture === 'Open_Palm') return t(`open ${en}`, `${it} aperta`);
    if (gesture === 'Closed_Fist') return t(`${en} closed fist`,
        side === 'left' ? 'pugno sinistro chiuso' : 'pugno destro chiuso');
    return t(`${name[0]} · ${en}`, `${name[1]} · ${it}`);
};
const animalNames = {
    bird: 'uccello', cat: 'gatto', dog: 'cane', horse: 'cavallo', sheep: 'pecora',
    cow: 'mucca', elephant: 'elefante', bear: 'orso', zebra: 'zebra', giraffe: 'giraffa'
};
const objectNames = {
    person: 'persona', bicycle: 'bicicletta', car: 'auto', motorcycle: 'moto', airplane: 'aereo',
    bus: 'autobus', train: 'treno', truck: 'camion', boat: 'barca', 'traffic light': 'semaforo',
    'fire hydrant': 'idrante', 'stop sign': 'segnale di stop', 'parking meter': 'parchimetro',
    bench: 'panchina', ...animalNames, backpack: 'zaino', umbrella: 'ombrello', handbag: 'borsa',
    tie: 'cravatta', suitcase: 'valigia', frisbee: 'frisbee', skis: 'sci', snowboard: 'snowboard',
    'sports ball': 'palla', kite: 'aquilone', 'baseball bat': 'mazza da baseball',
    'baseball glove': 'guantone da baseball', skateboard: 'skateboard', surfboard: 'tavola da surf',
    'tennis racket': 'racchetta da tennis', bottle: 'bottiglia', 'wine glass': 'calice', cup: 'tazza',
    fork: 'forchetta', knife: 'coltello', spoon: 'cucchiaio', bowl: 'ciotola', banana: 'banana',
    apple: 'mela', sandwich: 'panino', orange: 'arancia', broccoli: 'broccoli', carrot: 'carota',
    'hot dog': 'hot dog', pizza: 'pizza', donut: 'ciambella', cake: 'torta', chair: 'sedia',
    couch: 'divano', 'potted plant': 'pianta in vaso', bed: 'letto', 'dining table': 'tavolo',
    toilet: 'WC', tv: 'televisore', laptop: 'portatile', mouse: 'mouse', remote: 'telecomando',
    keyboard: 'tastiera', 'cell phone': 'cellulare', microwave: 'microonde', oven: 'forno',
    toaster: 'tostapane', sink: 'lavandino', refrigerator: 'frigorifero', book: 'libro',
    clock: 'orologio', vase: 'vaso', scissors: 'forbici', 'teddy bear': 'orsacchiotto',
    'hair drier': 'asciugacapelli', toothbrush: 'spazzolino'
};
const bodyPoints = {
    0: ['nose', 'naso'], 11: ['left shoulder', 'spalla sinistra'], 12: ['right shoulder', 'spalla destra'],
    15: ['left wrist', 'polso sinistro'], 16: ['right wrist', 'polso destro'],
    23: ['left hip', 'anca sinistra'], 24: ['right hip', 'anca destra'],
    25: ['left knee', 'ginocchio sinistro'], 26: ['right knee', 'ginocchio destro'],
    27: ['left ankle', 'caviglia sinistra'], 28: ['right ankle', 'caviglia destra']
};
const {task: taskName, mediaPipeModel: model, names} = definition;
const italian = () => /^it(?:-|$)/i.test(Scratch.translate.language);
const t = (en, it) => italian() ? it : en;
const string = (defaultValue, menu) => ({type: ArgumentType.STRING, defaultValue, menu});
const appearanceColor = value => `#${Cast.toRgbColorList(value).map(channel =>
    channel.toString(16).padStart(2, '0')).join('')}`;
const index = {type: ArgumentType.NUMBER, defaultValue: 1};
const menu = values => ({
    acceptReporters: true,
    items: Object.entries(values).map(([value, labels]) => ({value, text: t(...labels)}))
});
const block = (opcode, blockType, en, it, help, aiuto, args) => ({
    opcode, blockType, text: t(en, it), tooltip: t(help, aiuto), arguments: args
});
const frameInterval = 100;
const movementWindow = 3 * frameInterval;
const directionOnStage = (from, to, width, height, minimumDistance) => {
    const x = (from.x - to.x) * width;
    const y = (from.y - to.y) * height;
    return Math.hypot(x, y) >= minimumDistance ? Math.round(Math.atan2(x, y) * 180 / Math.PI) : '';
};
const trackPalm = (points, previous, time) => {
    const palm = points[9];
    if (!palm || palm.x < 0 || palm.x > 1 || palm.y < 0 || palm.y > 1) return [];
    return [...(previous?.palmSamples || []).filter(sample => time - sample.time <= movementWindow + frameInterval / 2),
        {time, palm}];
};
const isGesture = category => category && gestureNames[category.categoryName] && category.score >= 0.6;
const jointAngle = (start, joint, end) => {
    if (!start || !joint || !end) return 0;
    const vector = point => [point.x - joint.x, point.y - joint.y, (point.z || 0) - (joint.z || 0)];
    const first = vector(start);
    const second = vector(end);
    const length = Math.hypot(...first) * Math.hypot(...second);
    if (!length) return 0;
    const cosine = first.reduce((sum, component, axis) => sum + component * second[axis], 0) / length;
    return Math.acos(Math.max(-1, Math.min(1, cosine))) * 180 / Math.PI;
};
const readFingertips = (imagePoints, jointPoints) => fingerJoints.flatMap(({name, joints, firstBend}) => {
    const tip = imagePoints[joints[3]];
    if (!tip || !(tip.x >= 0 && tip.x <= 1 && tip.y >= 0 && tip.y <= 1)) return [];
    const [base, first, second, end] = joints.map(index => jointPoints[index]);
    return [{name: t(...name), joint: joints[3], x: tip.x, y: tip.y,
        extended: jointAngle(base, first, second) >= firstBend && jointAngle(first, second, end) >= 142}];
});
const fingerFlexion = points => {
    const fingers = fingerJoints.map(({joints, firstBend}) => {
        const [base, first, second, tip] = joints.map(index => points[index]);
        if (![landmarkDistance(base, first), landmarkDistance(first, second), landmarkDistance(second, tip)]
            .every(length => length > 0)) return null;
        const proximal = Math.max(0, firstBend - jointAngle(base, first, second));
        const distal = Math.max(0, 142 - jointAngle(first, second, tip));
        return Math.min(1, (proximal + distal) / (firstBend + 142 - 180));
    });
    return fingers.every(value => value !== null) ? fingers : null;
};
const landmarkDistance = (first, second) => Math.hypot(
    first.x - second.x, first.y - second.y, (first.z || 0) - (second.z || 0)
);
const handFingerReach = points => {
    const palmWidth = landmarkDistance(points[5], points[17]);
    if (!palmWidth) return null;
    return [landmarkDistance(points[4], points[9]) / palmWidth, ...fingerJoints.slice(1).map(({joints}) => {
        const [base, first, second, tip] = joints.map(joint => points[joint]);
        const length = landmarkDistance(points[0], base) + landmarkDistance(base, first) +
            landmarkDistance(first, second) + landmarkDistance(second, tip);
        return length ? landmarkDistance(points[0], tip) / length : NaN;
    })];
};
const handWristRoll = (points, side) => {
    const vector = (start, end) => [end.x - start.x, end.y - start.y, end.z - start.z];
    const dot = (a, b) => a.reduce((sum, value, index) => sum + value * b[index], 0);
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const unit = a => {
        const length = Math.hypot(...a);
        return length > 0.000001 ? a.map(value => value / length) : null;
    };
    const axis = unit(vector(points[0], points[9]));
    if (!axis || (side !== 'left' && side !== 'right')) return null;
    const reference = unit(cross([0, 0, side === 'right' ? 1 : -1], axis));
    const across = vector(points[17], points[5]);
    const along = dot(across, axis);
    const transverse = unit(across.map((value, index) => value - along * axis[index]));
    if (!reference || !transverse) return null;
    const angle = Math.atan2(dot(cross(reference, transverse), axis), dot(reference, transverse));
    return Math.max(-1, Math.min(1, angle / (Math.PI / 2)));
};
const thumbContactsIndex = (points, width, maxGap) => {
    const toIndex = landmarkDistance(points[4], points[8]);
    return toIndex < width * maxGap && toIndex + width * 0.06 < landmarkDistance(points[4], points[12]);
};
const distalFingerDistance = (points, firstJoint) => {
    const thumb = points[4];
    const distanceToSegment = (a, b) => {
        const axis = [b.x - a.x, b.y - a.y, (b.z || 0) - (a.z || 0)];
        const offset = [thumb.x - a.x, thumb.y - a.y, (thumb.z || 0) - (a.z || 0)];
        const squared = axis.reduce((sum, component) => sum + component * component, 0);
        const position = squared ? Math.min(1, Math.max(0,
            axis.reduce((sum, component, index) => sum + component * offset[index], 0) / squared)) : 0;
        return Math.hypot(...offset.map((component, index) => component - axis[index] * position));
    };
    return Math.min(distanceToSegment(points[firstJoint], points[firstJoint + 1]),
        distanceToSegment(points[firstJoint + 1], points[firstJoint + 2]));
};
const drawingContact = (points, gap) => {
    const width = landmarkDistance(points[5], points[17]);
    const index = distalFingerDistance(points, 6);
    const middle = distalFingerDistance(points, 10);
    return {
        index: index < width * gap && index + width * 0.045 < middle,
        middle: middle < width * gap && middle + width * 0.045 < index
    };
};
const drawingFist = points => {
    const width = landmarkDistance(points[5], points[17]);
    return width > 0 && [5, 9, 13, 17].every(base => {
        const [start, joint, next, tip] = points.slice(base, base + 4);
        return landmarkDistance(start, tip) < width * 0.85 && jointAngle(start, joint, next) < 140;
    });
};
const fingerStraightInImage = (points, base, minimum = 0.88) => {
    const [start, joint, next, tip] = points.slice(base, base + 4);
    const length = landmarkDistance(start, joint) + landmarkDistance(joint, next) + landmarkDistance(next, tip);
    return length > 0 && landmarkDistance(start, tip) >= length * minimum;
};
const indexTipTouchesThumb = points => {
    const palmWidth = landmarkDistance(points[5], points[17]);
    const indexGap = landmarkDistance(points[4], points[8]);
    const middleGap = landmarkDistance(points[4], points[12]);
    return palmWidth > 0 && indexGap <= palmWidth * 0.27 && indexGap + palmWidth * 0.07 < middleGap;
};
const fingersFormL = points => {
    const [thumbBase, thumbTip, indexBase, indexTip] = [2, 4, 6, 8].map(joint => points[joint]);
    const thumbAtIndexBase = {x: indexBase.x + thumbTip.x - thumbBase.x,
        y: indexBase.y + thumbTip.y - thumbBase.y,
        z: (indexBase.z || 0) + (thumbTip.z || 0) - (thumbBase.z || 0)};
    const angle = jointAngle(thumbAtIndexBase, indexBase, indexTip);
    return angle >= 55 && angle <= 125;
};
const airShapeBounds = (shape, first, last, canvas) => {
    const x = first.x * canvas.width;
    const y = first.y * canvas.height;
    let dx = (last.x - first.x) * canvas.width;
    let dy = (last.y - first.y) * canvas.height;
    if (shape.kind === 'square' || shape.kind === 'circle') {
        if (Math.abs(dx) >= 12) shape.xSign = Math.sign(dx);
        if (Math.abs(dy) >= 12) shape.ySign = Math.sign(dy);
        const side = Math.min(Math.max(Math.abs(dx), Math.abs(dy)),
            shape.xSign < 0 ? x : canvas.width - x, shape.ySign < 0 ? y : canvas.height - y);
        dx = side * shape.xSign;
        dy = side * shape.ySign;
    }
    return {x: x + Math.min(0, dx), y: y + Math.min(0, dy), width: Math.abs(dx), height: Math.abs(dy)};
};
const traceAirShape = (context, kind, bounds) => {
    const {x, y, width, height} = bounds;
    context.beginPath();
    if (kind === 'ellipse' || kind === 'circle') {
        context.ellipse(x + width / 2, y + height / 2, width / 2, height / 2, 0, 0, 2 * Math.PI);
    } else if (kind === 'triangle') {
        context.moveTo(x + width / 2, y);
        context.lineTo(x + width, y + height);
        context.lineTo(x, y + height);
        context.closePath();
    } else {
        context.rect(x, y, width, height);
    }
};
const customHandGesture = (fingers, points, showGestureLabels) => {
    if (fingers.length !== fingerJoints.length || !points[17]) return null;
    const [thumb, index, middle, ring, little] = fingers.map(finger => finger.extended);
    const palmWidth = landmarkDistance(points[5], points[17]);
    if (!palmWidth) return null;
    const tipsTouch = thumbContactsIndex(points, palmWidth, 0.3);
    if (tipsTouch) {
        if (middle && ring && little) return 'Okay';
        if (!middle && !ring && !little) return 'Pinch';
        return null;
    }
    if (thumb && index && !middle && !ring && !little && fingersFormL(points)) return 'LShape';
    if (thumb) return null;
    if (index && !middle && !ring && little) return 'Horns';
    if (index && middle && ring && !little) return 'ThreeFingers';
    if (showGestureLabels && !index && middle && !ring && !little) return middleFingerCaption;
    return null;
};
const combinedHandGesture = hands => {
    if (hands.length !== 2 || hands.some(hand => hand.fingers.length !== fingerJoints.length)) return null;
    const [a, b] = hands.map(hand => hand.points);
    const distance = (first, second) => Math.hypot((first.x - second.x) * (4 / 3), first.y - second.y);
    const scale = (distance(a[0], a[9]) + distance(b[0], b[9])) / 2;
    if (!scale) return null;
    const close = (index, fraction) => distance(a[index], b[index]) < scale * fraction;
    const joinedTips = close(8, 0.44);
    if (joinedTips && close(4, 0.48) && [a, b].every(hand => hand[4].y - hand[8].y > scale * 0.38) &&
        distance(a[5], b[5]) > scale * 0.9) return 'TwoHandHeart';
    const upright = [a, b].every(hand => hand[0].y - hand[12].y > scale &&
        Math.abs(hand[0].x - hand[12].x) < scale * 0.65);
    if (upright && joinedTips && close(12, 0.44) && close(0, 0.75) && hands.every(hand =>
        hand.fingers.filter(finger => finger.joint !== 4 && finger.extended).length >= 3)) {
        return 'PrayerHands';
    }
    return null;
};

class MediaPipeExtension {
    constructor () {
        this.detections = [];
        this.gestures = [];
        this.hands = [];
        this.combinedCandidate = null;
        this.combinedGesture = null;
        this.drawing = null;
        this.drawingHand = null;
        this.drawingRequest = null;
        this.skeletonVisible = false;
        this.skeletonRevision = 0;
        this.skeletonPositions = {};
        this.handScale = 1;
        this.handAppearance = {...defaultHandAppearance};
        this.handRefreshInterval = frameInterval;
        this.spriteControls = [];
        this.gripFeedbackVisible = false;
        this.spriteControlRevision = 0;
        this.drawingRevision = 0;
        this.fingerLabelMode = null;
        this.showGestureLabels = false;
        this.gestureLabelRevision = 0;
        this.fingerLabelHand = 'any';
        this.fingerLabelRevision = 0;
        this.lastHandAt = -Infinity;
        this.pose = [];
        this.frame = null;
        this.lastFrame = -Infinity;
        this.failed = false;
        this.cutout = false;
        this.mask = null;
        this.hasSample = false;
        this.revision = 0;
        mediaDevices.subscribeVideo(() => {
            if (mediaDevices.isVideoActive()) {
                this.failed = false;
                this.schedule();
            } else {
                this.reset();
            }
        });
        vm.runtime.on('PROJECT_STOP_ALL', () => {
            mediaDevices.cancelVideoStart();
            this.showBackground();
            this.clearFingerNames();
            this.hideHandSkeleton();
            this.stopSpriteControl();
            this.stopAirDrawing();
        });
        vm.on('PROJECT_LOADED', () => {
            this.skeletonPositions = {};
            mediaDevices.cancelVideoStart();
            this.showBackground();
            this.clearFingerNames();
            this.hideHandSkeleton();
            this.stopSpriteControl();
            this.handScale = 1;
            this.handAppearance = {...defaultHandAppearance};
            this.handRefreshInterval = frameInterval;
            this.stopAirDrawing();
            this.clearAirDrawing();
        });
        if (id === 'sarduHandGestures') vm.on('PROJECT_CHANGED', () => {
            let changed = false;
            if (this.handRefreshInterval !== frameInterval && !Scratch.hasProjectBlock('sarduHandGestures_setHandRefreshRate')) {
                this.handRefreshInterval = frameInterval;
            }
            if (this.handScale !== 1 && !Scratch.hasProjectBlock('sarduHandGestures_setHandScale')) {
                this.handScale = 1;
                changed = true;
            }
            for (const [property, opcode] of Object.entries(handAppearanceBlocks)) {
                if (this.handAppearance[property] !== defaultHandAppearance[property] &&
                    !Scratch.hasProjectBlock(`sarduHandGestures_${opcode}`)) {
                    this.handAppearance[property] = defaultHandAppearance[property];
                    changed = true;
                }
            }
            if (Object.keys(this.skeletonPositions).length && !Scratch.hasProjectBlock('sarduHandGestures_setHandSkeletonZone',
                'sarduHandGestures_setHandSkeletonArea', 'sarduHandGestures_setHandSkeletonPosition')) {
                this.skeletonPositions = {};
                changed = true;
            }
            if (changed && this.skeletonVisible) this.publishSkeleton();
        });
        if (id === 'sarduHandGestures') vm.runtime.on('SARDU_BLOCK_UNDO_HAND_DRAWING', result => {
            result.handled = this.undoAirDrawing();
        });
    }

    getInfo () {
        const [name, nome] = names;
        let blocks;
        let menus;
        if (id === 'sarduHandGestures') {
            const args = {GESTURE: string('Thumb_Up', 'gestures')};
            menus = {gestures: menu(gestureNames), fingerModes: menu(fingerModes), movementHands: menu(movementHands),
                airDrawingStates: menu(airDrawingStates), airShapes: menu(airShapes),
                skeletonStates: menu(skeletonStates), handThicknesses: menu(handThicknesses),
                handRefreshRates: menu(handRefreshRates),
                skeletonZone: Scratch.stageLandmarkGrid.menu(),
                skeletonPlacement: Scratch.stageLandmarkGrid.menu(true),
                fingerCountModes: menu(fingerCountModes), fingerCountHands: menu(fingerCountHands),
                directionFingers: menu(directionFingers), handSides: menu(handSides)};
            blocks = [
                {...block('whenGesture', BlockType.HAT, 'when I show [GESTURE]', 'quando mostro [GESTURE]',
                    'Starts the script when the selected gesture appears.',
                    'Avvia lo script quando compare il gesto scelto.', args), isEdgeActivated: true},
                block('isGesture', BlockType.BOOLEAN, 'am I showing [GESTURE]?', 'sto mostrando [GESTURE]?',
                    'Checks either hand for this gesture.', 'Cerca il gesto scelto in entrambe le mani.', args),
                block('currentGesture', BlockType.REPORTER, 'current gesture', 'gesto attuale',
                    'Reports the detected gesture with the highest confidence.',
                    'Restituisce il gesto rilevato con la confidenza più alta.'),
                '---',
                block('handCount', BlockType.REPORTER, 'number of hands', 'numero di mani',
                    'Counts the hands detected by the webcam.', 'Conta le mani rilevate dalla webcam, fino a due.'),
                block('fingerCount', BlockType.REPORTER, 'number of [FINGERS] fingers on [HAND]',
                    'numero di dita [FINGERS] su [HAND]',
                    'Counts detected or extended fingers. “Both hands” adds the counts of the visible hands.',
                    'Conta le dita rilevate o distese. Con «entrambe le mani» somma le dita delle mani inquadrate.',
                    {FINGERS: string('extended', 'fingerCountModes'), HAND: string('both', 'fingerCountHands')}),
                block('showFingerNames', BlockType.COMMAND, 'show finger names [FINGERS] of [HAND]',
                    'Mostra nome dito [FINGERS] della [HAND]',
                    'Labels the fingertips of the selected hand on the Stage.',
                    'Collega i nomi alle punte della mano scelta. Puoi mostrare solo le dita stimate come distese.',
                    {FINGERS: string('extended', 'fingerModes'), HAND: string('any', 'handSides')}),
                block('showGestureNames', BlockType.COMMAND, 'show gesture names', 'Mostra nome del gesto',
                    'Labels the gesture and side of each detected hand on the Stage.',
                    'Mostra gesto e lato per ogni mano rilevata sullo Stage.'),
                block('indexDirection', BlockType.REPORTER, '[FINGER] direction of [HAND]',
                    'direzione [FINGER] della [HAND]',
                    'Reports the direction of the selected extended finger in Scratch degrees. ' +
                        'Returns an empty value if the direction cannot be measured.',
                    'Restituisce la direzione del dito disteso scelto in gradi Scratch. ' +
                        'Restituisce un valore vuoto quando la direzione non è misurabile.',
                    {FINGER: string('index', 'directionFingers'), HAND: string('any', 'handSides')}),
                block('handMovementDirection', BlockType.REPORTER, 'movement direction of [HAND]',
                    'direzione dello spostamento della [HAND]',
                    'Reports the palm’s movement in Scratch degrees. A still or missing hand gives an empty value.',
                    'Indica in gradi Scratch dove si sposta il palmo. Se la mano è ferma o fuori inquadratura, il valore è vuoto.',
                    {HAND: string('right', 'movementHands')}),
                block('showHandSkeleton', BlockType.COMMAND, '[STATE] drawn hand', '[STATE] mano disegnata',
                    'Shows the tracked hands instead of the webcam image. The right hand is blue and the left is teal. ' +
                        'Hide restores the webcam preview.',
                    'Mostra le mani rilevate al posto del video. La destra è blu SARDU e la sinistra è verde petrolio. ' +
                        'Nascondi ripristina l’anteprima della webcam.',
                    {STATE: string('on', 'skeletonStates')}),
                block('setHandScale', BlockType.COMMAND, 'set hand size to [SIZE] %', 'imposta dimensione della mano a [SIZE] %',
                    'Changes the drawn hand and its grip area.\nFrom 10% to 200%.',
                    'Ridimensiona la mano disegnata e la zona di presa.\nDal 10% al 200%.',
                    {SIZE: {type: ArgumentType.NUMBER, defaultValue: 100}}),
                block('setHandThickness', BlockType.COMMAND, 'set finger thickness to [THICKNESS]',
                    'imposta spessore dita a [THICKNESS]',
                    'Changes the thickness of the drawn fingers.\nFrom 1 to 4.',
                    'Imposta lo spessore delle dita disegnate.\nDa 1 a 4.',
                    {THICKNESS: string('2', 'handThicknesses')}),
                block('setHandJointSize', BlockType.COMMAND, 'set joint size to [SIZE]',
                    'imposta dimensione articolazioni a [SIZE]',
                    'Changes the size of the drawn joints.\nFrom 1 to 4.',
                    'Imposta la dimensione delle articolazioni.\nDa 1 a 4.',
                    {SIZE: string('2', 'handThicknesses')}),
                block('setHandColor', BlockType.COMMAND, 'set [HAND] color to [COLOR]',
                    'imposta colore [HAND] a [COLOR]',
                    'Sets the color of the selected drawn hand.',
                    'Imposta il colore della mano disegnata selezionata.',
                    {HAND: string('right', 'movementHands'),
                        COLOR: {type: ArgumentType.COLOR, defaultValue: defaultHandAppearance.rightColor}}),
                block('setHandOutlineColor', BlockType.COMMAND, 'set hand outline color to [COLOR]',
                    'imposta colore contorno a [COLOR]',
                    'Sets the outline color of the drawn hands.',
                    'Imposta il colore del contorno delle mani disegnate.',
                    {COLOR: {type: ArgumentType.COLOR, defaultValue: defaultHandAppearance.outlineColor}}),
                block('setHandTransparency', BlockType.COMMAND, 'set hand transparency to [TRANSPARENCY] %',
                    'imposta trasparenza mano a [TRANSPARENCY] %',
                    'Sets the transparency of the drawn hands.\nFrom 0% to 100%.',
                    'Imposta la trasparenza delle mani disegnate.\nDa 0% a 100%.',
                    {TRANSPARENCY: {type: ArgumentType.NUMBER, defaultValue: 0}}),
                block('setHandRefreshRate', BlockType.COMMAND, 'set hand refresh rate to [FPS] FPS',
                    'imposta frequenza aggiornamento a [FPS] FPS',
                    'Sets the maximum hand tracking rate.\nActual updates depend on the camera and computer.',
                    'Imposta il massimo numero di rilevamenti al secondo.\nDipende anche dalla webcam e dal computer.',
                    {FPS: string('10', 'handRefreshRates')}),
                block('setHandSkeletonZone', BlockType.COMMAND, 'place the drawing of [HAND] [ZONE]',
                    'posiziona [HAND] [ZONE]',
                    'Places the selected hand drawing in one of nine positions or scales it to fill the whole Stage.',
                    'Posiziona le mani selezionate in una delle nove zone. Con Stage intero, adatta automaticamente ' +
                        'la dimensione del disegno mantenendo le proporzioni.',
                    {HAND: string('both', 'fingerCountHands'), ZONE: string('4', 'skeletonPlacement')}),
                block('setHandSkeletonArea', BlockType.COMMAND, 'fit the drawing of [HAND] from [FIRST] to [LAST]',
                    'adatta [HAND] all’area da [FIRST] a [LAST]',
                    'Centers the selected hand drawing in the rectangle between the two cells and shrinks it if needed.',
                    'Centra il disegno delle mani selezionate nel rettangolo tra le due celle e lo riduce se serve.',
                    {HAND: string('both', 'fingerCountHands'), FIRST: string('1', 'skeletonZone'),
                        LAST: string('5', 'skeletonZone')}),
                block('setHandSkeletonPosition', BlockType.COMMAND, 'place the drawing of [HAND] at x: [X] y: [Y]',
                    'posiziona [HAND] a x: [X] y: [Y]',
                    'Places the center of the selected hand drawing at the specified Stage coordinates.',
                    'Posiziona il centro del disegno delle mani selezionate alle coordinate indicate sullo Stage.',
                    {HAND: string('both', 'fingerCountHands'), X: {type: ArgumentType.NUMBER, defaultValue: 0},
                        Y: {type: ArgumentType.NUMBER, defaultValue: 0}}),
                block('followHandSkeleton', BlockType.COMMAND, 'let the drawings follow [HAND]',
                    'segui [HAND]',
                    'Moves the selected hand drawings back to the positions detected by the webcam.',
                    'Riporta il disegno delle mani selezionate nelle posizioni rilevate dalla webcam.',
                    {HAND: string('both', 'fingerCountHands')}),
                block('controlSpriteWithHand', BlockType.COMMAND, '[STATE] sprite control with [HAND]',
                    '[STATE] controllo sprite con [HAND]',
                    'Pinch over a sprite to move it. Open your hand fully or make an L to release it.\n' +
                        'Close your open palm over the sprite to hide it. Open your hand to reveal it at your palm, ' +
                        'or move your hand out of the picture to reveal it at that edge.',
                    'Fai la pinza sopra uno sprite per spostarlo. Spalanca la mano o fai una L per lasciarlo.\n' +
                        'Chiudi il palmo aperto sullo sprite per nasconderlo. Riapri la mano per farlo riapparire sul palmo, ' +
                        'oppure esci dall’inquadratura per farlo riapparire al bordo.',
                    {STATE: string('on', 'airDrawingStates'), HAND: string('right', 'fingerCountHands')}),
                '---',
                block('drawInAir', BlockType.COMMAND, '[STATE] air drawing with [HAND]',
                    '[STATE] disegno in aria con [HAND]',
                    'Pinch with your thumb and index finger to draw. Release to lift the pen. ' +
                        'Move a closed fist from right to left on the Stage to erase. ' +
                        'Disabling keeps the existing drawing.',
                    'Unisci pollice e indice per disegnare. Separali per alzare la penna. ' +
                        'Sposta il pugno chiuso da destra verso sinistra sullo Stage per cancellare. ' +
                        'Se disattivi, i tratti già disegnati restano.',
                    {STATE: string('on', 'airDrawingStates'), HAND: string('right', 'movementHands')}),
                block('drawShapeInAir', BlockType.COMMAND, '[STATE] geometric shape [SHAPE] with [HAND]',
                    '[STATE] figura geometrica [SHAPE] con [HAND]',
                    'Pinch once for the first corner. Release, move, then pinch again to confirm. ' +
                        'Squares and circles keep both dimensions equal. Disabling cancels the outline.',
                    'Fai una pinza per fissare il primo angolo. Apri le dita, sposta la mano e fai una seconda pinza ' +
                        'per confermare. Quadrato e cerchio mantengono le dimensioni uguali. Disattiva annulla il contorno.',
                    {STATE: string('on', 'airDrawingStates'), SHAPE: string('rectangle', 'airShapes'),
                        HAND: string('right', 'movementHands')}),
                block('clearAirDrawing', BlockType.COMMAND, 'clear the drawing', 'cancella il disegno',
                    'Erases all strokes from the air drawing.', 'Cancella tutti i tratti del disegno in aria.')
            ];
        } else if (id === 'sarduBodyPose') {
            menus = {points: menu(bodyPoints), axes: menu({x: ['x', 'x'], y: ['y', 'y']})};
            blocks = [
                block('hasBody', BlockType.BOOLEAN, 'is a body visible?', 'corpo visibile?',
                    'Checks whether the camera detects a body.', 'Verifica se la webcam rileva un corpo.'),
                block('hasPoint', BlockType.BOOLEAN, 'is [POINT] visible?', '[POINT] visibile?',
                    'Checks whether the body point is visible and within the frame.',
                    'Verifica che il punto del corpo sia visibile e dentro l’inquadratura.',
                    {POINT: string('15', 'points')}),
                block('position', BlockType.REPORTER, '[AXIS] position of [POINT]', 'posizione [AXIS] di [POINT]',
                    'Reports a visible point in Stage coordinates.',
                    'Restituisce le coordinate di un punto visibile sullo Stage.',
                    {AXIS: string('x', 'axes'), POINT: string('15', 'points')})
            ];
        } else if (id === 'sarduPersonBackground') {
            blocks = [
                block('hideBackground', BlockType.COMMAND, 'hide webcam background', 'nascondi lo sfondo della webcam',
                    'Makes the area around the person transparent in the webcam preview.',
                    'Rende trasparente l’area attorno alla persona nella ripresa della webcam.'),
                block('showBackground', BlockType.COMMAND, 'show webcam background', 'mostra lo sfondo della webcam',
                    'Restores the complete webcam preview.', 'Ripristina tutta l’inquadratura della webcam.')
            ];
        } else {
            const animals = id === 'sarduAnimalDetection';
            const kind = animals ? 'animal' : 'object';
            const nomeTipo = animals ? 'animale' : 'oggetto';
            const classes = animals ? animalNames : objectNames;
            menus = {
                classes: menu(Object.fromEntries(Object.entries(classes).map(([key, value]) => [key, [key, value]]))),
                axes: menu({x: ['x', 'x'], y: ['y', 'y']})
            };
            blocks = [
                block('hasClass', BlockType.BOOLEAN, 'is [NAME] visible?', '[NAME] visibile?',
                    'Checks all visible detections for the chosen category.',
                    'Cerca la categoria selezionata tra tutti i rilevamenti.',
                    {NAME: string(animals ? 'dog' : 'bottle', 'classes')}),
                block('detectionCount', BlockType.REPORTER, `number of detected ${kind}s`,
                    animals ? 'numero di animali rilevati' : 'numero di oggetti rilevati',
                    'Counts detections in the current webcam frame.', 'Conta i rilevamenti nella ripresa attuale.'),
                block('detectionName', BlockType.REPORTER, `name of ${kind} [INDEX]`, `nome dell’${nomeTipo} [INDEX]`,
                    'Reports a detection name. Index 1 is the most confident result.',
                    'Restituisce il nome. L’indice 1 corrisponde al rilevamento con la confidenza più alta.', {INDEX: index}),
                block('confidence', BlockType.REPORTER, `confidence of ${kind} [INDEX] (%)`,
                    `confidenza dell’${nomeTipo} [INDEX] (%)`,
                    'Reports detection confidence from 0 to 100.', 'Restituisce la confidenza da 0 a 100.', {INDEX: index}),
                block('detectionPosition', BlockType.REPORTER, `[AXIS] position of ${kind} [INDEX]`,
                    `posizione [AXIS] dell’${nomeTipo} [INDEX]`,
                    'Reports the center of the detection in Stage coordinates.',
                    'Restituisce il centro del rilevamento nelle coordinate dello Stage.',
                    {AXIS: string('x', 'axes'), INDEX: index})
            ];
        }
        return {id, name: t(name, nome), blocks, menus};
    }

    requestVideo () {
        if (!mediaDevices.isVideoActive()) return false;
        this.schedule();
        return true;
    }

    async read (readValue, fallback) {
        if (!await this.requestVideo()) return fallback;
        if (!this.hasSample && !this.failed) {
            if (!this.firstSample) {
                this.firstSample = new Promise(resolve => {
                    this.sampleReady = resolve;
                    this.sampleTimeout = setTimeout(() => this.finishSample(), 10000);
                });
            }
            await this.firstSample;
        }
        return this.hasSample && mediaDevices.isVideoActive() ? readValue() : fallback;
    }

    finishSample () {
        clearTimeout(this.sampleTimeout);
        this.sampleReady?.();
        this.sampleReady = null;
        this.firstSample = null;
    }

    async prepare () {
        const {default: asset} = await import(new URL('asset-map.mjs', assets).href);
        const vision = await import(asset('vision_bundle.mjs'));
        const files = await vision.FilesetResolver.forVisionTasks(assets.replace(/\/$/, ''));
        files.wasmLoaderPath = asset(files.wasmLoaderPath.split('/').pop());
        files.wasmBinaryPath = asset(files.wasmBinaryPath.split('/').pop());
        const options = {baseOptions: {modelAssetPath: asset(model)}, runningMode: 'VIDEO'};
        if (taskName === 'GestureRecognizer') options.numHands = 2;
        if (taskName === 'ObjectDetector') {
            options.scoreThreshold = 0.5;
            options.maxResults = 20;
            if (id === 'sarduAnimalDetection') options.categoryAllowlist = Object.keys(animalNames);
        }
        if (taskName === 'ImageSegmenter') {
            options.outputConfidenceMasks = true;
        }
        return vision[taskName].createFromOptions(files, options);
    }

    reportFailure (error) {
        this.failed = true;
        console.error('SARDU-Block MediaPipe', id, error);
        reportError(t('Could not start webcam recognition.', 'Impossibile avviare il riconoscimento dalla webcam.'));
    }

    schedule () {
        if (this.frame !== null || this.failed || !mediaDevices.isVideoActive() ||
            taskName === 'ImageSegmenter' && !this.cutout) return;
        this.frame = requestAnimationFrame(now => { void this.process(now); });
    }

    async process (now) {
        const revision = this.revision;
        try {
            if (!mediaDevices.isVideoActive() || now - this.lastFrame < this.handRefreshInterval) return;
            this.detector ||= this.prepare();
            const detector = await this.detector;
            if (revision !== this.revision || !mediaDevices.isVideoActive() ||
                taskName === 'ImageSegmenter' && !this.cutout) return;
            const image = vm.runtime.ioDevices.video.getFrame(taskName === 'GestureRecognizer' ?
                {format: 'canvas', mirror: false} : {format: 'canvas'});
            if (!image) return;
            this.lastFrame = performance.now();
            if (taskName === 'GestureRecognizer') {
                const {gestures, landmarks, worldLandmarks, handedness, handednesses} =
                    detector.recognizeForVideo(image, this.lastFrame);
                const sides = handedness || handednesses;
                const previousHands = this.hands;
                this.gestures = [];
                this.hands = landmarks.map((hand, index) => {
                    const side = sides?.[index]?.[0]?.categoryName?.toLowerCase();
                    const joints = worldLandmarks?.[index] || hand;
                    const fingers = readFingertips(hand, joints);
                    const candidate = customHandGesture(fingers, joints, this.showGestureLabels);
                    const previous = side ? previousHands.find(entry => entry.side === side) : previousHands[index];
                    const confirmed = candidate && previous?.candidate === candidate ? candidate : null;
                    const builtin = gestures[index]?.[0];
                    const gesture = confirmed || (isGesture(builtin) ? builtin.categoryName : null);
                    if (gesture && gesture !== middleFingerCaption) {
                        this.gestures.push(confirmed ? {categoryName: confirmed, score: 0.6} : builtin);
                    }
                    const palmSamples = trackPalm(hand, previous, this.lastFrame);
                    return {points: hand, joints, gesture, builtinGesture: isGesture(builtin) ? builtin.categoryName : null,
                        side, fingers, candidate, palmSamples};
                });
                publishHandPose?.(this.hands.filter((hand, index) => sides?.[index]?.[0]?.score >= 0.6 &&
                    hand.fingers.length === 5 && hand.joints.length === 21 &&
                    hand.joints.every(point => Number.isFinite(point.x) && Number.isFinite(point.y) && Number.isFinite(point.z)))
                    .map(hand => ({side: hand.side, fingers: fingerFlexion(hand.joints), gesture: hand.builtinGesture,
                        reach: handFingerReach(hand.joints), wristRoll: handWristRoll(hand.joints, hand.side)}))
                    .filter(hand => hand.fingers));
                const candidate = combinedHandGesture(this.hands);
                this.combinedGesture = candidate && candidate === this.combinedCandidate ? candidate : null;
                this.combinedCandidate = candidate;
                if (this.combinedGesture) this.gestures = [{categoryName: this.combinedGesture, score: 0.6}];
                this.gestures.sort((a, b) => b.score - a.score);
                if (this.skeletonVisible) this.publishSkeleton();
                for (const control of this.spriteControls) {
                    this.updateSpriteControl(this.selectHand(control.hand), this.lastFrame, control);
                }
                this.publishSpriteGrips();
                if (this.drawingHand) this.updateAirDrawing(this.selectHand(this.drawingHand), this.lastFrame);
                const hand = this.selectHand(this.fingerLabelHand);
                if (hand) this.lastHandAt = this.lastFrame;
                if (this.showGestureLabels || this.fingerLabelMode && (hand || this.lastFrame - this.lastHandAt >= 240)) {
                    this.updateFingerNames();
                }
            } else if (taskName === 'PoseLandmarker') {
                detector.detectForVideo(image, this.lastFrame, result => {
                    this.pose = result.landmarks[0] || [];
                });
            } else if (taskName === 'ImageSegmenter') {
                detector.segmentForVideo(image, this.lastFrame, ({confidenceMasks}) => {
                    // This Selfie Segmenter model returns a single foreground probability mask.
                    const person = confidenceMasks?.[0];
                    if (person) this.mask = {
                        data: new Float32Array(person.getAsFloat32Array()),
                        width: person.width, height: person.height
                    };
                });
            } else {
                this.detections = detector.detectForVideo(image, this.lastFrame).detections
                    .flatMap(({categories, boundingBox}) => categories[0] ? [{
                        ...categories[0],
                        x: (boundingBox.originX + boundingBox.width / 2) / image.width,
                        y: (boundingBox.originY + boundingBox.height / 2) / image.height
                    }] : []).sort((a, b) => b.score - a.score);
            }
            this.hasSample = true;
            this.finishSample();
        } catch (error) {
            this.detector = null;
            this.reset();
            this.reportFailure(error);
        } finally {
            this.frame = null;
            this.schedule();
        }
    }

    reset () {
        this.revision++;
        this.hasSample = false;
        this.finishSample();
        this.gestures = [];
        this.hands = [];
        publishHandPose?.([]);
        this.combinedCandidate = null;
        this.combinedGesture = null;
        this.lastHandAt = -Infinity;
        this.clearFingerNames();
        this.hideHandSkeleton();
        this.stopSpriteControl();
        this.stopAirDrawing();
        this.detections = [];
        this.pose = [];
        this.showBackground();
    }

    whenGesture ({GESTURE}) {
        return mediaDevices.isVideoActive() && this.gestures.some(category => category.categoryName === GESTURE);
    }
    isGesture (args) {
        return this.read(() => this.whenGesture(args), false);
    }
    currentGesture () {
        return this.read(() => {
            const label = gestureNames[this.gestures[0]?.categoryName];
            return label ? t(...label) : '';
        }, '');
    }
    async showFingerNames ({FINGERS, HAND}) {
        const revision = ++this.fingerLabelRevision;
        if (!await this.requestVideo() || revision !== this.fingerLabelRevision) return;
        this.fingerLabelMode = FINGERS === 'all' ? 'all' : 'extended';
        this.fingerLabelHand = HAND || 'any';
        this.lastHandAt = -Infinity;
        this.updateFingerNames();
    }
    updateFingerNames () {
        const labels = this.fingerLabelMode ? [...this.selectFingers(this.fingerLabelMode, this.fingerLabelHand)] : [];
        if (this.showGestureLabels && this.combinedGesture) {
            const [a, b] = this.hands.map(hand => hand.points[9]);
            labels.push({name: gestureCaption(this.combinedGesture), x: (a.x + b.x) / 2,
                y: (a.y + b.y) / 2, gesture: true, top: Math.min(...this.hands.flatMap(hand =>
                    hand.points.map(point => point.y)))});
        } else if (this.showGestureLabels) {
            for (const hand of this.hands) {
                const name = gestureCaption(hand.gesture, hand.side);
                const palm = hand.points[9];
                if (name && palm) labels.push({name, x: palm.x, y: palm.y, gesture: true,
                    presentationOnly: hand.gesture === middleFingerCaption,
                    linked: this.hands.length > 1, top: Math.min(...hand.points.map(point => point.y))});
            }
        }
        publishFingerLabels(labels.length ? labels : null);
    }
    clearFingerNames () {
        this.fingerLabelRevision++;
        this.gestureLabelRevision++;
        if (!this.fingerLabelMode && !this.showGestureLabels) return;
        this.fingerLabelMode = null;
        this.showGestureLabels = false;
        publishFingerLabels(null);
    }
    async showGestureNames () {
        const revision = this.gestureLabelRevision;
        if (!await this.requestVideo() || revision !== this.gestureLabelRevision) return;
        this.showGestureLabels = true;
        this.updateFingerNames();
    }
    indexDirection ({FINGER, HAND}) {
        return this.read(() => {
            const hand = this.selectHand(HAND);
            const [, jointIndex, , tipIndex] = fingerJoints[FINGER === 'thumb' ? 0 : 1].joints;
            if (!hand?.fingers.some(finger => finger.joint === tipIndex && finger.extended)) return '';
            const [width, height] = vm.runtime.renderer.getNativeSize();
            return directionOnStage(hand.points[jointIndex], hand.points[tipIndex], width, height, 4);
        }, '');
    }
    handMovementDirection ({HAND}) {
        return this.read(() => {
            const samples = this.selectHand(HAND)?.palmSamples;
            if (!samples || samples.length < 2) return '';
            const first = samples[0];
            const last = samples[samples.length - 1];
            if (performance.now() - last.time > movementWindow) return '';
            const [width, height] = vm.runtime.renderer.getNativeSize();
            const minimumDistance = Math.max(5, (last.time - first.time) * 0.035);
            return directionOnStage(first.palm, last.palm, width, height, minimumDistance);
        }, '');
    }
    async showHandSkeleton ({STATE}) {
        if (STATE === 'off') {
            this.hideHandSkeleton();
            return;
        }
        const revision = ++this.skeletonRevision;
        if (!await this.requestVideo() || revision !== this.skeletonRevision) return;
        this.skeletonVisible = true;
        this.publishSkeleton();
    }
    publishSkeleton () {
        const hands = this.hands.filter(hand => hand.points.length === 21)
            .map(({side, points}) => ({side, points: this.scaleHandPoints(points), appearance: this.handAppearance}));
        for (const [side, position] of Object.entries(this.skeletonPositions)) {
            if (!position) continue;
            const group = hands.filter(hand => side === 'both' ?
                !Object.prototype.hasOwnProperty.call(this.skeletonPositions, hand.side) : hand.side === side);
            this.placeHandDrawings(group, position);
        }
        publishHandSkeleton(true, hands);
    }
    placeHandDrawings (hands, position) {
        if (!hands.length) return;
        const [width, height] = vm.runtime.renderer.getNativeSize();
        const points = hands.flatMap(hand => hand.points);
        const xs = points.map(point => point.x);
        const ys = points.map(point => point.y);
        const left = Math.min(...xs);
        const right = Math.max(...xs);
        const top = Math.min(...ys);
        const bottom = Math.max(...ys);
        const centerX = (left + right) / 2;
        const centerY = (top + bottom) / 2;
        const fit = position.width && position.height ?
            Math.min(position.fill ? Infinity : 1, (position.width - 16) / Math.max(1, (right - left) * width),
                (position.height - 16) / Math.max(1, (bottom - top) * height)) : 1;
        for (const point of points) {
            point.x = 0.5 - position.x / width + (point.x - centerX) * fit;
            point.y = 0.5 - position.y / height + (point.y - centerY) * fit;
        }
    }
    hideHandSkeleton () {
        this.skeletonRevision++;
        if (!this.skeletonVisible) return;
        this.skeletonVisible = false;
        publishHandSkeleton(false, []);
    }
    scaleHandPoints (points) {
        const palm = points[9];
        return points.map(({x, y}) => ({
            x: palm.x + (x - palm.x) * this.handScale,
            y: palm.y + (y - palm.y) * this.handScale
        }));
    }
    setHandScale ({SIZE}) {
        this.handScale = Math.max(10, Math.min(200, Cast.toNumber(SIZE))) / 100;
        if (this.skeletonVisible) this.publishSkeleton();
    }
    setHandThickness ({THICKNESS}) {
        const thickness = Object.prototype.hasOwnProperty.call(handThicknesses, THICKNESS) ? Number(THICKNESS) : 2;
        this.setHandAppearance('thickness', thickness);
    }
    setHandJointSize ({SIZE}) {
        const size = Object.prototype.hasOwnProperty.call(handThicknesses, SIZE) ? Number(SIZE) : 2;
        this.setHandAppearance('jointSize', size);
    }
    setHandColor ({HAND, COLOR}) {
        this.setHandAppearance(HAND === 'left' ? 'leftColor' : 'rightColor', appearanceColor(COLOR));
    }
    setHandOutlineColor ({COLOR}) {
        this.setHandAppearance('outlineColor', appearanceColor(COLOR));
    }
    setHandTransparency ({TRANSPARENCY}) {
        this.setHandAppearance('transparency', Math.max(0, Math.min(100, Cast.toNumber(TRANSPARENCY))));
    }
    setHandRefreshRate ({FPS}) {
        this.handRefreshInterval = Object.prototype.hasOwnProperty.call(handRefreshRates, FPS) ? 1000 / Number(FPS) : frameInterval;
    }
    setHandAppearance (property, value) {
        if (this.handAppearance[property] === value) return;
        this.handAppearance = {...this.handAppearance, [property]: value};
        if (this.skeletonVisible) this.publishSkeleton();
    }
    setHandSkeletonZone ({HAND, ZONE}) {
        this.setSkeletonPlacement(HAND, Scratch.stageLandmarkGrid.position(ZONE));
    }
    setHandSkeletonArea ({HAND, FIRST, LAST}) {
        this.setSkeletonPlacement(HAND, Scratch.stageLandmarkGrid.area(FIRST, LAST));
    }
    setHandSkeletonPosition ({HAND, X, Y}) {
        this.setSkeletonPlacement(HAND, {x: Cast.toNumber(X), y: Cast.toNumber(Y)});
    }
    followHandSkeleton ({HAND}) {
        this.setSkeletonPlacement(HAND, null);
    }
    setSkeletonPlacement (hand, position) {
        if (hand === 'left' || hand === 'right') this.skeletonPositions[hand] = position;
        else this.skeletonPositions = position ? {both: position} : {};
        if (this.skeletonVisible) this.publishSkeleton();
    }
    async controlSpriteWithHand ({STATE, HAND}) {
        if (STATE === 'off') {
            this.stopSpriteControl();
            return;
        }
        const revision = ++this.spriteControlRevision;
        if (!await this.requestVideo() || revision !== this.spriteControlRevision) return;
        this.stopSpriteControl();
        const hands = HAND === 'both' ? ['right', 'left'] : [HAND === 'left' ? 'left' : 'right'];
        this.spriteControls = hands.map(hand => ({hand}));
    }
    releaseSpriteGrip (control) {
        control.grip = null;
        control.feedback = null;
        control.candidate = null;
        control.candidateSince = null;
        control.missingSince = null;
        control.aperture = null;
        control.widePinchUntil = 0;
    }
    stopSpriteControl () {
        this.spriteControlRevision++;
        for (const {hidden} of this.spriteControls) {
            if (hidden && vm.runtime.targets.includes(hidden)) hidden.setVisible(true);
        }
        this.spriteControls = [];
        this.publishSpriteGrips();
    }
    publishSpriteGrips () {
        const grips = this.spriteControls.map(control => control.feedback).filter(Boolean);
        if (grips.length || this.gripFeedbackVisible) publishHandGrip(grips.length ? grips : null);
        this.gripFeedbackVisible = grips.length > 0;
    }
    spriteAvailableToHand (target, control) {
        return target && !this.spriteControls.some(other => other !== control &&
            (other.grip?.target === target || other.hidden === target));
    }
    pickHandSprite (point, area = 8 * this.handScale) {
        const {renderer} = vm.runtime;
        const stage = document.querySelector('[data-sardu-block-stage-surface]');
        if (!stage || point.x < 0 || point.x > 1 || point.y < 0 || point.y > 1) return null;
        const {width, height} = stage.getBoundingClientRect();
        const x = (1 - point.x) * (renderer.canvas?.clientWidth || width);
        const y = point.y * (renderer.canvas?.clientHeight || height);
        const pick = radius => {
            const drawable = renderer.pick(x, y, radius, radius);
            return vm.runtime.targets.find(item => item.drawableID === drawable && !item.isStage && item.visible);
        };
        return pick(1) || (area > 1 ? pick(area) : null);
    }
    rememberSpriteExit (control, points, x, y) {
        const xs = points.map(point => point.x);
        const ys = points.map(point => point.y);
        const edges = [
            {side: 'left', distance: 1 - Math.max(...xs)},
            {side: 'right', distance: Math.min(...xs)},
            {side: 'top', distance: Math.min(...ys)},
            {side: 'bottom', distance: 1 - Math.max(...ys)}
        ];
        const nearest = edges.reduce((first, second) => first.distance <= second.distance ? first : second);
        control.exit = nearest.distance < 0.06 ? {side: nearest.side, x, y} : null;
    }
    revealControlledSprite (control, x, y, edge) {
        const target = control.hidden;
        if (target && vm.runtime.targets.includes(target)) {
            if (edge) {
                const {renderer} = vm.runtime;
                const [width, height] = renderer.getNativeSize();
                const bounds = renderer.getBounds(target.drawableID);
                const left = -width / 2 + target.x - bounds.left;
                const right = width / 2 + target.x - bounds.right;
                const bottom = -height / 2 + target.y - bounds.bottom;
                const top = height / 2 + target.y - bounds.top;
                const clamp = (value, min, max) => min <= max ? Math.max(min, Math.min(value, max)) : (min + max) / 2;
                x = clamp(edge === 'left' ? left : edge === 'right' ? right : x, left, right);
                y = clamp(edge === 'bottom' ? bottom : edge === 'top' ? top : y, bottom, top);
            }
            target.setXY(x, y);
            target.setVisible(true);
        }
        control.hidden = null;
        control.exit = null;
        control.revealFrames = 0;
    }
    updateSpriteControl (hand, time, control) {
        control.feedback = null;
        if (!hand) {
            control.cover = null;
            control.candidate = null;
            control.candidateSince = null;
            control.pinchFrames = 0;
            control.revealFrames = 0;
            control.releaseOpenFrames = 0;
            control.aperture = null;
            control.widePinchUntil = 0;
            control.missingSince ??= time;
            if (control.hidden && control.exit && time - control.missingSince >= 650) {
                const {x, y, side} = control.exit;
                this.revealControlledSprite(control, x, y, side);
            }
            return;
        }
        control.missingSince = null;
        const {renderer} = vm.runtime;
        const [width, height] = renderer.getNativeSize();
        const palm = hand.points[9];
        const x = (0.5 - palm.x) * width;
        const y = (0.5 - palm.y) * height;
        const closed = hand.gesture === 'Closed_Fist' || drawingFist(hand.joints);
        const reportedUp = joint => hand.fingers.some(finger => finger.joint === joint && finger.extended);
        const raisedFingers = [8, 12, 16, 20].filter(joint =>
            fingerStraightInImage(hand.points, joint - 3) || reportedUp(joint));
        const tipsApart = landmarkDistance(hand.points[4], hand.points[8]) >=
            landmarkDistance(hand.points[5], hand.points[17]) * 0.55;
        const open = !closed && (raisedFingers.length === 4 ||
            (hand.gesture === 'Open_Palm' && raisedFingers.length >= 3)) && tipsApart;
        if (control.hidden) {
            this.rememberSpriteExit(control, hand.points, x, y);
            const openFingers = raisedFingers.length + Number(hand.fingers.some(finger =>
                finger.joint === 4 && finger.extended));
            const croppedFinger = openFingers === 2 && [4, 8, 12, 16, 20].some(joint => {
                const tip = hand.points[joint];
                return tip.x < 0.025 || tip.x > 0.975 || tip.y < 0.025 || tip.y > 0.975;
            });
            const reopened = !closed && (open || openFingers >= 3 || croppedFinger);
            if (!reopened) {
                control.revealFrames = 0;
            } else if (++control.revealFrames >= 2) {
                this.revealControlledSprite(control, x, y);
            }
            return;
        }
        const points = this.scaleHandPoints(hand.points);
        const thumb = points[4];
        const index = points[8];
        const midpoint = {x: (thumb.x + index.x) / 2, y: (thumb.y + index.y) / 2};
        const pinchX = (0.5 - midpoint.x) * width;
        const pinchY = (0.5 - midpoint.y) * height;
        const aperture = landmarkDistance(hand.joints[4], hand.joints[8]) /
            (landmarkDistance(hand.joints[5], hand.joints[17]) || 1);
        const fingers = drawingContact(hand.joints, control.grip ? 0.47 : 0.32);
        const image = drawingContact(hand.points, control.grip ? 0.47 : 0.32);
        const tightPinch = !closed && (hand.gesture === 'Pinch' ||
            indexTipTouchesThumb(hand.joints) || indexTipTouchesThumb(hand.points));
        const pinching = tightPinch || (!closed &&
            (!fingers.middle && !image.middle && (fingers.index || image.index)));
        const outerFingersUp = [12, 16, 20].every(joint =>
            reportedUp(joint) || fingerStraightInImage(hand.points, joint - 3, 0.94));
        const thumbRaised = fingerStraightInImage(hand.points, 1) || reportedUp(4);
        const fullySpread = open && thumbRaised && landmarkDistance(hand.points[4], hand.points[8]) >=
            landmarkDistance(hand.points[5], hand.points[17]) * 0.9;
        const lShape = hand.gesture === 'LShape';
        if (control.grip && lShape) {
            this.releaseSpriteGrip(control);
            return;
        }
        const openingToL = control.grip && !closed && thumbRaised && raisedFingers.includes(8) &&
            raisedFingers.length <= 2 && aperture >= Math.max(0.9, control.grip.aperture + 0.12) &&
            (fingersFormL(hand.points) || fingersFormL(hand.joints));
        if (control.grip && (fullySpread || openingToL)) {
            if (++control.releaseOpenFrames >= 2) this.releaseSpriteGrip(control);
            return;
        }
        control.releaseOpenFrames = 0;
        if (!control.grip) {
            if (open) {
                const target = this.pickHandSprite(palm, 1);
                control.cover = this.spriteAvailableToHand(target, control) ? target : null;
            } else if (control.cover) {
                const target = control.cover;
                const bounds = target.visible && vm.runtime.targets.includes(target) &&
                    this.spriteAvailableToHand(target, control) &&
                    renderer.getBounds(target.drawableID);
                if (!bounds || x < bounds.left || x > bounds.right || y < bounds.bottom || y > bounds.top) {
                    control.cover = null;
                }
            }
            if (closed && control.cover) {
                control.hidden = control.cover;
                control.cover = null;
                control.pinchFrames = 0;
                control.revealFrames = 0;
                control.hidden.setVisible(false);
                this.rememberSpriteExit(control, hand.points, x, y);
                return;
            }
            if (!control.aperture || time - control.aperture.time > 400 ||
                aperture > control.aperture.value) {
                control.aperture = {value: aperture, time};
            }
            if (control.aperture.value - aperture >= Math.max(0.10, control.aperture.value * 0.08)) {
                control.widePinchUntil = time + 180;
                control.aperture = {value: aperture, time};
            }
            const widePinch = !closed && !fingers.middle && !image.middle && time < control.widePinchUntil;
            let target = null;
            if (!open && !lShape && !outerFingersUp && (pinching || widePinch)) {
                target = this.pickHandSprite(midpoint, 1) || this.pickHandSprite(index) ||
                    this.pickHandSprite(thumb);
                if (!target && widePinch) {
                    for (const fraction of [0.33, 0.67, 0.17, 0.83]) {
                        target = this.pickHandSprite({
                            x: thumb.x + (index.x - thumb.x) * fraction,
                            y: thumb.y + (index.y - thumb.y) * fraction
                        }, 1);
                        if (target) break;
                    }
                }
            }
            if (!this.spriteAvailableToHand(target, control)) target = null;
            if (!target || target !== control.candidate) {
                control.candidate = target;
                control.candidateSince = target ? time : null;
                control.pinchFrames = target ? 1 : 0;
                if (!target || !tightPinch) return;
            }
            if (control.cover && time - control.candidateSince < 160) return;
            if (!tightPinch && ++control.pinchFrames < 2) return;
            control.cover = null;
            control.grip = {target, offsetX: target.x - pinchX, offsetY: target.y - pinchY, aperture};
        }
        const {target, offsetX, offsetY} = control.grip;
        if (!vm.runtime.targets.includes(target) || !target.visible) {
            this.releaseSpriteGrip(control);
            return;
        }
        const dx = pinchX + offsetX - target.x;
        const dy = pinchY + offsetY - target.y;
        if (Math.hypot(dx, dy) >= 1) target.setXY(target.x + dx * 0.85, target.y + dy * 0.85);
        control.feedback = {points: this.skeletonVisible ? points : null,
            bounds: renderer.getBounds(target.drawableID)};
    }
    async drawInAir ({STATE, HAND}) {
        if (STATE === 'off') {
            this.stopAirDrawing();
            return;
        }
        await this.startAirDrawing(HAND);
    }
    async drawShapeInAir ({STATE, SHAPE, HAND}) {
        if (STATE === 'off') {
            if (this.drawing?.shape || this.drawingRequest?.kind) this.stopAirDrawing();
            return;
        }
        await this.startAirDrawing(HAND, Object.prototype.hasOwnProperty.call(airShapes, SHAPE) ? SHAPE : 'rectangle');
    }
    async startAirDrawing (hand, kind) {
        const revision = ++this.drawingRevision;
        this.drawingRequest = {kind};
        const allowed = await this.requestVideo();
        if (revision !== this.drawingRevision) return;
        this.drawingRequest = null;
        if (!allowed) return;
        if (!this.drawing) {
            const canvas = document.createElement('canvas');
            canvas.width = 960;
            canvas.height = 720;
            const context = canvas.getContext('2d');
            context.lineCap = 'round';
            context.lineJoin = 'round';
            this.drawing = {canvas, context, cursor: null, contactFrames: 0, missedContact: 0, fist: null,
                erased: false, undo: [], strokeStarted: false};
        }
        this.finishDrawingStroke();
        this.drawing.shape = kind ? {kind, xSign: 1, ySign: 1, pressed: true, downFrames: 0, upFrames: 0} : null;
        this.drawingHand = hand === 'left' ? 'left' : 'right';
        this.publishDrawing();
    }
    finishDrawingStroke () {
        const drawing = this.drawing;
        if (!drawing) return;
        drawing.contactFrames = 0;
        drawing.missedContact = 0;
        drawing.strokeStarted = false;
        drawing.point = null;
        if (drawing.cursor) {
            drawing.cursor = null;
            this.publishDrawing();
        }
    }
    stopAirDrawing () {
        this.drawingRevision++;
        this.drawingRequest = null;
        this.drawingHand = null;
        this.finishDrawingStroke();
        if (this.drawing) {
            this.drawing.fist = null;
            this.drawing.erased = false;
            this.drawing.shape = null;
            this.publishDrawing();
        }
    }
    clearAirDrawing () {
        if (!this.drawing) return;
        const {context, canvas} = this.drawing;
        this.finishDrawingStroke();
        context.clearRect(0, 0, canvas.width, canvas.height);
        this.drawing.undo.length = 0;
        if (this.drawing.shape) {
            this.drawing.shape.anchor = null;
            this.drawing.shape.preview = null;
        }
        this.publishDrawing();
    }
    undoAirDrawing () {
        const snapshot = this.drawing?.undo.pop();
        if (!snapshot) return false;
        this.finishDrawingStroke();
        this.drawing.context.putImageData(snapshot, 0, 0);
        this.publishDrawing();
        return true;
    }
    publishDrawing () {
        const {canvas, cursor, shape} = this.drawing;
        publishHandDrawing({canvas, cursor, preview: shape?.preview, active: Boolean(this.drawingHand)});
    }
    updateAirShape (point, pinching) {
        const {canvas, context, shape, undo} = this.drawing;
        if (pinching) {
            shape.upFrames = 0;
            shape.downFrames++;
        } else {
            shape.downFrames = 0;
            if (++shape.upFrames >= 3) shape.pressed = false;
        }
        if (shape.anchor) shape.preview = airShapeBounds(shape, shape.anchor, point, canvas);
        if (shape.downFrames >= 2 && !shape.pressed) {
            shape.pressed = true;
            if (!shape.anchor) {
                shape.anchor = point;
            } else if (shape.preview.width >= 24 && shape.preview.height >= 24) {
                if (undo.length === 8) undo.shift();
                undo.push(context.getImageData(0, 0, canvas.width, canvas.height));
                traceAirShape(context, shape.kind, shape.preview);
                context.lineWidth = 9;
                context.strokeStyle = '#ffffff';
                context.stroke();
                context.lineWidth = 5;
                context.strokeStyle = '#003366';
                context.stroke();
                shape.anchor = null;
                shape.preview = null;
            }
        }
        if (shape.preview) shape.preview.kind = shape.kind;
        this.drawing.cursor = pinching && shape.downFrames >= 2 ? point : null;
        this.publishDrawing();
    }
    updateAirDrawing (hand, time) {
        const drawing = this.drawing;
        if (!hand) {
            drawing.fist = null;
            this.finishDrawingStroke();
            return;
        }
        const points = hand.points;
        const tip = points[8];
        const palm = points[9];
        if (hand.gesture === 'Closed_Fist' || drawingFist(hand.joints)) {
            this.finishDrawingStroke();
            const x = 1 - palm.x;
            if (!drawing.fist || time - drawing.fist.time > 900 || x > drawing.fist.x) {
                drawing.fist = {x, y: palm.y, time};
            }
            if (!drawing.erased && drawing.fist.x - x >= 0.23 &&
                Math.abs(drawing.fist.y - palm.y) <= 0.14) {
                this.clearAirDrawing();
                drawing.erased = true;
            }
            return;
        }
        drawing.fist = null;
        drawing.erased = false;
        const palmWidth = landmarkDistance(points[5], points[17]);
        const active = Boolean(drawing.cursor);
        const gap = active ? 0.50 : 0.36;
        const spatialContact = drawingContact(hand.joints, gap);
        const imageContact = drawingContact(points, gap);
        const indexVisible = hand.fingers.some(finger => finger.joint === 8);
        if (spatialContact.middle || imageContact.middle) {
            if (drawing.shape && indexVisible) this.updateAirShape({x: 1 - tip.x, y: tip.y}, false);
            else this.finishDrawingStroke();
            return;
        }
        const indexContact = spatialContact.index || imageContact.index;
        const pinching = indexContact && landmarkDistance(tip, points[5]) >= palmWidth * 0.25 &&
            landmarkDistance(tip, palm) >= palmWidth * 0.35;
        if (drawing.shape && indexVisible) {
            this.updateAirShape({x: 1 - tip.x, y: tip.y}, pinching);
            return;
        }
        if (!pinching || !indexVisible) {
            if (!active || ++drawing.missedContact >= 3) this.finishDrawingStroke();
            return;
        }
        drawing.missedContact = 0;
        if (++drawing.contactFrames < 2) return;
        const raw = {x: 1 - tip.x, y: tip.y};
        const previous = drawing.point;
        const change = previous ? landmarkDistance(raw, previous) : Infinity;
        if (change <= 0.006) return;
        const {canvas, context} = drawing;
        if (change < 0.18) {
            if (!drawing.strokeStarted) {
                if (drawing.undo.length === 8) drawing.undo.shift();
                drawing.undo.push(context.getImageData(0, 0, canvas.width, canvas.height));
                drawing.strokeStarted = true;
            }
            const weight = Math.min(0.82, 0.32 + change * 4);
            drawing.point = {x: previous.x + (raw.x - previous.x) * weight,
                y: previous.y + (raw.y - previous.y) * weight};
            context.beginPath();
            context.moveTo(previous.x * canvas.width, previous.y * canvas.height);
            context.lineTo(drawing.point.x * canvas.width, drawing.point.y * canvas.height);
            context.lineWidth = 9;
            context.strokeStyle = '#ffffff';
            context.stroke();
            context.lineWidth = 5;
            context.strokeStyle = '#003366';
            context.stroke();
        } else {
            drawing.point = raw;
        }
        drawing.cursor = drawing.point;
        this.publishDrawing();
    }
    selectHand (side) {
        return side === 'left' || side === 'right' ? this.hands.find(hand => hand.side === side) : this.hands[0];
    }
    selectFingers (mode, side) {
        const fingers = this.selectHand(side)?.fingers || [];
        return mode === 'all' ? fingers : fingers.filter(finger => finger.extended);
    }
    handCount () {
        return this.read(() => this.hands.length, 0);
    }
    fingerCount ({FINGERS, HAND}) {
        return this.read(() => {
            if (HAND === 'left' || HAND === 'right') return this.selectFingers(FINGERS, HAND).length;
            return this.hands.reduce((total, {fingers}) =>
                total + (FINGERS === 'all' ? fingers.length : fingers.filter(finger => finger.extended).length), 0);
        }, 0);
    }
    hasBody () {
        return this.read(() => this.pose.length > 0, false);
    }
    visiblePoint (key) {
        const point = this.pose[key];
        return point && point.visibility >= 0.5 && point.x >= 0 && point.x <= 1 && point.y >= 0 && point.y <= 1 ?
            point : null;
    }
    hasPoint ({POINT}) {
        return this.read(() => Boolean(this.visiblePoint(POINT)), false);
    }
    position ({AXIS, POINT}) {
        return this.read(() => {
            const point = this.visiblePoint(POINT);
            if (!point) return '';
            const [width, height] = vm.runtime.renderer.getNativeSize();
            return Math.round(AXIS === 'y' ? (0.5 - point.y) * height : (point.x - 0.5) * width);
        }, '');
    }
    async hideBackground () {
        if (!await this.requestVideo()) return;
        this.cutout = true;
        mediaDevices.setVideoPreviewFilter(image => this.applyMask(image));
        this.schedule();
    }
    showBackground () {
        if (!this.cutout) return;
        this.cutout = false;
        this.mask = null;
        this.lastImage = null;
        this.lastMask = null;
        this.filteredImage = null;
        mediaDevices.setVideoPreviewFilter(null);
    }
    applyMask (image) {
        if (!image || !this.mask) return image;
        if (image === this.lastImage && this.mask === this.lastMask) return this.filteredImage;
        const {data, width, height} = this.mask;
        const filtered = new ImageData(new Uint8ClampedArray(image.data), image.width, image.height);
        for (let y = 0; y < image.height; y++) {
            const row = Math.floor(y * height / image.height) * width;
            for (let x = 0; x < image.width; x++) {
                if (data[row + Math.floor(x * width / image.width)] < 0.5) {
                    filtered.data[(y * image.width + x) * 4 + 3] = 0;
                }
            }
        }
        this.lastImage = image;
        this.lastMask = this.mask;
        this.filteredImage = filtered;
        return filtered;
    }
    hasClass ({NAME}) {
        return this.read(() => this.detections.some(({categoryName}) => categoryName === NAME ||
            (objectNames[categoryName] || '').toLowerCase() === String(NAME).toLowerCase()), false);
    }
    detectionCount () {
        return this.read(() => this.detections.length, 0);
    }
    detectionName ({INDEX}) {
        return this.read(() => {
            const key = this.detections[Math.floor(Number(INDEX)) - 1]?.categoryName;
            return italian() ? objectNames[key] || key || '' : key || '';
        }, '');
    }
    confidence ({INDEX}) {
        return this.read(() => Math.round((this.detections[Math.floor(Number(INDEX)) - 1]?.score || 0) * 100), 0);
    }
    detectionPosition ({AXIS, INDEX}) {
        return this.read(() => {
            const point = this.detections[Math.floor(Number(INDEX)) - 1];
            if (!point) return '';
            const [width, height] = vm.runtime.renderer.getNativeSize();
            return Math.round(AXIS === 'y' ? (0.5 - point.y) * height : (point.x - 0.5) * width);
        }, '');
    }
}

Scratch.extensions.register(new MediaPipeExtension());
