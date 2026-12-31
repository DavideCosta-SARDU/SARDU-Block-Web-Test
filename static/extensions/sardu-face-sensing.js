// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
// Original SARDU-Block extension using the separately licensed MediaPipe APIs.
(async function () {
    'use strict';
    const root = new URL('static/extensions/', document.baseURI);
    const geometry = await import(new URL('sardu-face-model.mjs', root).href);
    const {BlockType, ArgumentType, TargetType, Cast, vm, mediaDevices} = Scratch;
    const runtime = vm.runtime;
    const stage = () => runtime.renderer.getNativeSize();
    const italian = () => /^it(?:-|$)/i.test(Scratch.translate.language);
    const t = (en, it) => italian() ? it : en;
    const option = (value, en, it) => ({value, text: t(en, it)});
    const menu = items => ({acceptReporters: false, items});
    const choice = (defaultValue, name) => ({type: ArgumentType.STRING, defaultValue, menu: name});
    const number = defaultValue => ({type: ArgumentType.NUMBER, defaultValue});
    const input = defaultValue => ({type: ArgumentType.STRING, defaultValue});
    const block = (opcode, blockType, en, it, help, aiuto, args = {}) => ({
        opcode, blockType, text: t(en, it), tooltip: t(help, aiuto), arguments: args
    });
    const command = (...args) => block(args[0], BlockType.COMMAND, ...args.slice(1));
    const reporter = (...args) => block(args[0], BlockType.REPORTER, ...args.slice(1));
    const boolean = (...args) => block(args[0], BlockType.BOOLEAN, ...args.slice(1));
    const event = (...args) => ({...block(args[0], BlockType.HAT, ...args.slice(1)), isEdgeActivated: true});
    const spriteCommand = (...args) => ({...command(...args), filter: [TargetType.SPRITE]});
    const names = {
        neutral: 'neutro', happy: 'felice', sad: 'triste', fearful: 'spaventato',
        angry: 'arrabbiato', surprised: 'sorpreso', disgusted: 'disgustato',
        'happily surprised': 'felice e sorpreso', 'happily disgusted': 'felice e disgustato',
        'sadly fearful': 'triste e spaventato', 'sadly angry': 'triste e arrabbiato',
        'sadly surprised': 'triste e sorpreso', 'sadly disgusted': 'triste e disgustato',
        'fearfully angry': 'spaventato e arrabbiato', 'fearfully surprised': 'spaventato e sorpreso',
        'fearfully disgusted': 'spaventato e disgustato', 'angrily surprised': 'arrabbiato e sorpreso',
        'angrily disgusted': 'arrabbiato e disgustato', 'disgustedly surprised': 'disgustato e sorpreso',
        appalled: 'sgomento', hatred: 'odio', awed: 'meraviglia'
    };
    const parts = [
        ['leftEye', 'left eye', 'occhio sinistro'], ['rightEye', 'right eye', 'occhio destro'],
        ['nose', 'nose', 'naso'], ['mouth', 'mouth', 'bocca'],
        ['leftEar', 'left ear', 'orecchio sinistro'], ['rightEar', 'right ear', 'orecchio destro'],
        ['betweenEyes', 'between eyes', 'tra gli occhi'], ['topOfHead', 'top of head', 'parte superiore della testa']
    ];
    const faceNumbers = Array.from({length: 5}, (_, i) => String(i + 1));
    const faceTitle = id => t('Face', 'Volto') + ' ' + id;
    const faceActions = [
        {id: 'smile', en: 'is smiling', it: 'sta sorridendo', signal: 'smile', threshold: 0.5},
        {id: 'mouthOpen', en: 'has an open mouth', it: 'ha la bocca aperta', signal: 'mouthOpening', threshold: 0.34},
        {id: 'eyesClosed', en: 'has both eyes closed', it: 'ha gli occhi chiusi', signal: 'blink', threshold: 0.55},
        {id: 'eyebrowsRaised', en: 'has both eyebrows raised', it: 'ha le sopracciglia alzate', signal: 'browRaising', threshold: 0.5}
    ];
    const matchesAction = (face, action) => (face?.signals?.[action.signal] || 0) >= action.threshold;
    const mediaError = error => {
        console.error('SARDU-Block face sensing', error);
        Scratch.reportFaceSensingError(t('Could not analyze the webcam image.', 'Impossibile analizzare l’immagine della webcam.'));
    };

    class SarduFaceSensing {
        constructor () {
            this.records = new Map();
            this.visible = [];
            this.meshVisible = false;
            this.labels = null;
            this.visualBlocks = new Map();
            this.showNumbers = false;
            this.selected = 'all';
            this.scale = 1;
            this.position = null;
            this.meshSettings = new Map();
            this.labelFace = null;
            this.version = 0;
            this.meshRevision = 0;
            this.labelRevision = 0;
            this.lastFrameAt = -Infinity;
            this.lastCountAt = -Infinity;
            this.count = 0;
            this.failed = false;
            this.unsubscribe = mediaDevices.subscribeVideo(() => {
                if (mediaDevices.isVideoActive()) {
                    this.failed = false;
                    this.counterFailed = false;
                    this.schedule();
                } else {
                    this.invalidate();
                }
            });
            runtime.on('PROJECT_STOP_ALL', () => this.stop());
            vm.on('PROJECT_CHANGED', () => {
                const hasBlock = opcode => runtime.targets.some(target => Object.values(target.blocks?._blocks || {})
                    .some(block => !block.shadow && (opcode ? block.opcode === opcode : block.opcode?.startsWith('faceSensing_'))));
                let removed = false;
                for (const [effect, source] of this.visualBlocks) {
                    if (runtime.targets.includes(source.target) && source.target.blocks.getBlock(source.id)?.opcode === source.opcode) continue;
                    this.visualBlocks.delete(effect);
                    if (effect === 'labels') this.hideLabels();
                    else if (effect === 'mesh') this.setFaceMeshVisible({STATE: 'hide'});
                    removed = true;
                }
                if (this.labels !== null && !hasBlock('faceSensing_showLabels')) {
                    this.hideLabels();
                    removed = true;
                }
                if (this.meshVisible && !hasBlock('faceSensing_setFaceMeshVisible') && !hasBlock('faceSensing_chooseFaceMeshes')) {
                    this.setFaceMeshVisible({STATE: 'hide'});
                    removed = true;
                }
                let changed = false;
                if ((this.scale !== 1 || [...this.meshSettings.values()].some(settings => 'scale' in settings)) &&
                    !Scratch.hasProjectBlock('faceSensing_setFaceMeshScale')) {
                    this.scale = 1;
                    for (const settings of this.meshSettings.values()) delete settings.scale;
                    changed = true;
                }
                if ((this.position || [...this.meshSettings.values()].some(settings => 'position' in settings)) &&
                    !Scratch.hasProjectBlock('faceSensing_setFaceMeshZone', 'faceSensing_setFaceMeshArea',
                        'faceSensing_setFaceMeshPosition')) {
                    this.position = null;
                    for (const settings of this.meshSettings.values()) delete settings.position;
                    changed = true;
                }
                if (changed) this.publish();
                if (removed && !hasBlock()) {
                    mediaDevices.cancelVideoStart();
                    runtime.ioDevices.video.disableVideo();
                }
            });
            vm.on('PROJECT_LOADED', () => {
                this.stop();
                this.showNumbers = false;
                this.selected = 'all';
                this.scale = 1;
                this.position = null;
            });
        }

        getInfo () {
            const findFace = choice('1', 'meshFaceNumbers');
            const hand = choice('2', 'part');
            const visibility = choice('show', 'meshVisibility');
            const position = choice('4', 'meshPlacement');
            const blocks = [
                spriteCommand('goToPart', 'go to [PART] of face [FACE]', 'vai a [PART] del volto [FACE]',
                    'Moves the sprite to the selected part of the detected face.',
                    'Sposta lo sprite sulla parte del volto selezionata.', {PART: hand, FACE: findFace}),
                spriteCommand('pointInFaceTiltDirection', 'point in the direction of face [FACE] tilt',
                    'punta in direzione inclinazione volto [FACE]', 'Turns the sprite following the inclination of the face.',
                    'Orienta lo sprite seguendo l’inclinazione del volto.', {FACE: findFace}),
                spriteCommand('setSizeToFaceSize', 'fit sprite size to face [FACE]', 'Adatta dimensione dello sprite al volto [FACE]',
                    'Changes the sprite size according to the apparent width of the face.',
                    'Ingrandisce o riduce lo sprite in base alla larghezza apparente del volto.', {FACE: findFace}),
                '---',
                event('whenTilted', 'when face [FACE] tilts [DIRECTION]', 'quando il volto [FACE] si inclina a [DIRECTION]',
                    'Starts the script when the face tilts to the chosen side.',
                    'Avvia lo script quando il volto si inclina dal lato scelto.',
                    {DIRECTION: choice('left', 'direction'), FACE: findFace}),
                event('whenSpriteTouchesPart', 'when this sprite touches [PART] of face [FACE]',
                    'quando questo sprite tocca [PART] del volto [FACE]',
                    'Starts the script when the sprite touches the chosen facial point.',
                    'Avvia lo script quando lo sprite tocca il punto del volto scelto.', {PART: hand, FACE: findFace}),
                event('whenFaceDetected', 'when a face is detected', 'quando è presente un volto',
                    'Starts the script when a face appears.', 'Avvia lo script quando compare un volto.'),
                '---',
                boolean('faceIsDetected', 'face present?', 'volto presente',
                    'Checks if a face is detected.', 'Verifica se è presente un volto.'),
                {...boolean('faceAction', 'is the face [ACTION]?', 'il volto [ACTION]?',
                    'Checks whether the detected face matches the selected action.',
                    'Verifica se il volto rilevato corrisponde alla scelta nel menu.',
                    {ACTION: choice('smile', 'faceActions')}), hideFromPalette: true},
                {...boolean('isSmiling', 'is the face smiling?', 'sta sorridendo?',
                    'Checks if the detected face is smiling.', 'Verifica se il volto rilevato sta sorridendo.'),
                hideFromPalette: true},
                {...boolean('isMouthOpen', 'is the mouth open?', 'ha la bocca aperta?',
                    'Checks whether the lips are open.', 'Verifica se la bocca è aperta.'),
                hideFromPalette: true},
                {...boolean('areEyesClosed', 'are both eyes closed?', 'ha gli occhi chiusi?',
                    'Checks whether both eyes are closed.', 'Verifica se entrambi gli occhi sono chiusi.'),
                hideFromPalette: true},
                {...boolean('areEyebrowsRaised', 'are both eyebrows raised?', 'ha le sopracciglia alzate?',
                    'Checks if both eyebrows are raised.', 'Verifica se le sopracciglia sono alzate.'),
                hideFromPalette: true},
                reporter('faceCount', 'number of faces', 'numero di volti',
                    'Counts faces in the camera image, independently of the five drawings.',
                    'Conta i volti inquadrati indipendentemente dal massimo di cinque disegni.'),
                reporter('faceExpression', 'expression of face [FACE]', 'espressione del volto [FACE]',
                    'Reports the selected face expression, or an empty value if unclear.',
                    'Indica l’espressione del volto selezionato. Restituisce un valore vuoto se incerta o assente.',
                    {FACE: findFace}),
                boolean('isFaceExpression', 'face [FACE] [EXPRESSION]?', 'il volto [FACE] [EXPRESSION]?',
                    'Checks the action or expression selected for the numbered face.',
                    'Verifica l’azione o l’espressione scelta per il volto numerato.',
                    {FACE: findFace, EXPRESSION: choice('happy', 'faceExpressions')}),
                reporter('faceTilt', 'tilt of face [FACE]', 'inclinazione volto [FACE]',
                    'Reports the angle of the face in Scratch degrees.', 'Restituisce l’inclinazione del volto in gradi Scratch.',
                    {FACE: findFace}),
                reporter('faceSize', 'size of face [FACE]', 'dimensione volto [FACE]',
                    'Reports the apparent width of the face.', 'Restituisce la larghezza apparente del volto.', {FACE: findFace}),
                command('showLabels', 'show parts of face [FACE] with font size [SIZE]',
                    'Mostra le parti del volto [FACE] con carattere [SIZE]',
                    'Displays the names of face parts. Choose Auto or enter a font size.',
                    'Mostra i nomi delle parti del volto. Usa Auto oppure inserisci la dimensione del carattere.',
                    {SIZE: input('Auto'), FACE: findFace}),
                command('hideLabels', 'hide face parts', 'Nascondi le parti del volto',
                    'Removes the part labels.', 'Nasconde le scritte delle parti del volto.'),
                '---',
                command('setFaceMeshVisible', '[STATE] drawn face', '[STATE] volto disegnato',
                    'Shows or hides the facial drawing.', 'Mostra o nasconde la maglia dei volti, alternandola al video.',
                    {STATE: visibility}),
                command('setFaceMeshNumbers', '[STATE] face numbers', '[STATE] numeri dei volti',
                    'Displays the numbers associated with the tracked faces.',
                    'Mostra o nasconde i numeri dei volti. Il numero può cambiare dopo una perdita di tracciamento.',
                    {STATE: visibility}),
                command('chooseFaceMeshes', 'draw faces [FACES]', 'disegna i volti [FACES]',
                    'Select faces to draw in the block menu while the webcam is active.',
                    'Scegli i volti da disegnare nel menu del blocco con la webcam attiva.',
                    {FACES: choice('all', 'drawFaces')}),
                {...command('selectFaceMesh', 'draw [FACE]', 'disegna [FACE]',
                    'Draws only the selected face or all faces.', 'Disegna il volto scelto oppure tutti i volti.',
                    {FACE: choice('all', 'meshFaces')}), hideFromPalette: true},
                command('nameFaceMesh', 'apply name [NAME] to face [FACE]', 'Applica il nome [NAME] al volto [FACE]',
                    'Names the selected tracked face. A blank name removes the label.',
                    'Assegna il nome al volto attualmente tracciato. Il nome si azzera quando il numero viene riassegnato.',
                    {FACE: findFace, NAME: input(t('Name', 'Nome'))}),
                command('setFaceMeshScale', 'set drawn face [FACE] size to [SIZE] %',
                    'imposta dimensione del volto disegnato [FACE] a [SIZE] %',
                    'Changes the scale of the drawings from 10% to 300%.',
                    'Ridimensiona la maglia dal 10% al 300%. Stage intero si adatta automaticamente alle dimensioni disponibili.',
                    {SIZE: number(100), FACE: findFace}),
                command('setFaceMeshZone', 'place drawn face [FACE] [ZONE]', 'posiziona il volto disegnato [FACE] [ZONE]',
                    'Places the drawing in one of nine positions, or fits the whole Stage.',
                    'Posiziona la maglia in una delle nove zone. Con Stage intero la adatta allo spazio disponibile.',
                    {ZONE: position, FACE: findFace}),
                command('setFaceMeshArea', 'fit drawn face [FACE] from [FIRST] to [LAST]',
                    'adatta il volto disegnato [FACE] all’area da [FIRST] a [LAST]',
                    'Keeps the drawing within the chosen rectangle.', 'Centra la maglia nel rettangolo scelto e la riduce se necessario.',
                    {FIRST: choice('1', 'meshZone'), LAST: choice('5', 'meshZone'), FACE: findFace}),
                command('setFaceMeshPosition', 'place drawn face [FACE] at x: [X] y: [Y]',
                    'posiziona il volto disegnato [FACE] a x: [X] y: [Y]',
                    'Places the drawing at the Stage coordinates.', 'Posiziona la maglia alle coordinate dello Stage indicate.',
                    {X: number(0), Y: number(0), FACE: findFace}),
                command('followFaceMesh', 'let the drawing follow face [FACE]', 'segui la posizione del volto [FACE]',
                    'Returns the drawing to the detected face position.', 'Riporta la maglia nella posizione rilevata dalla webcam.',
                    {FACE: findFace})
            ];
            return {
                id: 'faceSensing', name: t('Face Sensing', 'Sensore del Volto'), externalCommunication: false,
                blockIconURI: Scratch.faceSensingIcon,
                blocks,
                menus: {
                    drawFaces: menu([
                        option('all', 'all', 'tutti'),
                        ...Array.from({length: 1 << faceNumbers.length}, (_, mask) => {
                            const ids = faceNumbers.filter((id, index) => mask & (1 << index)).join(',');
                            return option(ids || 'none', ids || 'none', ids || 'nessuno');
                        })
                    ]),
                    faceActions: menu(faceActions.map(({id, en, it}) => option(id, en.replace(/^is /, ''), it))),
                    part: menu(parts.map((part, index) => option(String(index), part[1], part[2]))),
                    direction: menu([option('left', 'left', 'sinistra'), option('right', 'right', 'destra')]),
                    faceExpressions: menu([
                        ...faceActions.map(({id, en, it}) => option(id, en, it)),
                        ...geometry.expressions.map(name => option(name, `looks ${name}`, `è ${names[name]}`))
                    ]),
                    meshFaceNumbers: menu(faceNumbers),
                    meshFaces: menu([option('all', 'all faces', 'tutti i volti'),
                        ...faceNumbers.map(id => ({value: id, text: faceTitle(id)}))]),
                    meshVisibility: menu([option('show', 'show', 'mostra'), option('hide', 'hide', 'nascondi')]),
                    meshZone: Scratch.stageLandmarkGrid.menu(),
                    meshPlacement: Scratch.stageLandmarkGrid.menu(true)
                }
            };
        }

        async initialize () {
            const assets = new URL('media-pipe-assets/', root);
            const {default: asset} = await import(new URL('asset-map.mjs', assets).href);
            const vision = await import(asset('vision_bundle.mjs'));
            const files = await vision.FilesetResolver.forVisionTasks(assets.href.slice(0, -1));
            files.wasmLoaderPath = asset(files.wasmLoaderPath.split('/').pop());
            files.wasmBinaryPath = asset(files.wasmBinaryPath.split('/').pop());
            const Face = vision.FaceLandmarker;
            this.topology = {mesh: Face.FACE_LANDMARKS_TESSELATION, features: [
                ...Face.FACE_LANDMARKS_FACE_OVAL, ...Face.FACE_LANDMARKS_LEFT_EYE, ...Face.FACE_LANDMARKS_RIGHT_EYE,
                ...Face.FACE_LANDMARKS_LEFT_EYEBROW, ...Face.FACE_LANDMARKS_RIGHT_EYEBROW, ...Face.FACE_LANDMARKS_LIPS
            ]};
            return Face.createFromOptions(files, {baseOptions: {modelAssetPath: asset(Scratch.faceSensingModel)},
                runningMode: 'VIDEO', numFaces: 5, outputFaceBlendshapes: true});
        }

        schedule () {
            if (this.animation || this.failed || !mediaDevices.isVideoActive()) return;
            this.animation = requestAnimationFrame(() => {
                this.animation = null;
                void this.sample().finally(() => this.schedule());
            });
        }

        sample () {
            if (this.pending) return this.pending;
            if (this.failed || !mediaDevices.isVideoActive() || performance.now() - this.lastFrameAt < 100) {
                return Promise.resolve();
            }
            const version = this.version;
            this.pending = this.capture(version).catch(error => {
                if (version === this.version) {
                    this.failed = true;
                    this.setup = null;
                    this.visible = [];
                    this.records.clear();
                    this.publish();
                    mediaError(error);
                }
            }).finally(() => { this.pending = null; });
            return this.pending;
        }

        async capture (version) {
            this.setup ||= this.initialize();
            const model = await this.setup;
            if (this.version !== version || !mediaDevices.isVideoActive()) return;
            const frame = runtime.ioDevices.video.getFrame({format: 'canvas', mirror: false});
            const now = performance.now();
            if (!frame) {
                this.visible = [];
                this.publish();
                return;
            }
            this.lastFrameAt = now;
            const result = model.detectForVideo(frame, now);
            const [width, height] = stage();
            const measured = result.faceLandmarks.map((points, index) => ({
                points, measurement: geometry.measureFace(points, width, height),
                signals: geometry.readExpressionSignals(result.faceBlendshapes[index]?.categories,
                    points, frame.width, frame.height)
            })).filter(face => face.measurement);
            this.assign(measured, now);
            this.publish();
        }

        assign (faces, now) {
            for (const [id, record] of this.records) if (now - record.at > 650) this.records.delete(id);
            const matches = [];
            for (const face of faces) {
                const [x, y] = face.measurement.center;
                for (const record of this.records.values()) {
                    const [px, py] = record.measurement.center;
                    const distance = Math.hypot(x - px, y - py);
                    const sizeRatio = face.measurement.width / Math.max(1, record.measurement.width);
                    if (distance <= Math.max(30, record.measurement.width * 0.6) && sizeRatio >= 0.5 && sizeRatio <= 2) {
                        matches.push({face, record, distance});
                    }
                }
            }
            const occupied = new Set();
            for (const {face, record} of matches.sort((a, b) => a.distance - b.distance)) {
                if (face.id || occupied.has(record.id)) continue;
                face.id = record.id;
                face.name = record.name;
                face.previous = record.candidate;
                face.expression = record.expression;
                occupied.add(face.id);
            }
            for (const face of faces.sort((a, b) => a.measurement.center[0] - b.measurement.center[0])) {
                if (!face.id) {
                    face.id = faceNumbers.find(id => !this.records.has(id) && !occupied.has(id));
                    if (!face.id) {
                        const missing = [...this.records.values()].filter(item => !occupied.has(item.id))
                            .sort((a, b) => a.at - b.at)[0];
                        face.id = missing.id;
                    }
                    occupied.add(face.id);
                }
                face.at = now;
                face.candidate = geometry.matchExpression(face.signals);
                if (face.previous === face.candidate) face.expression = face.candidate;
                this.records.set(face.id, face);
            }
            this.visible = faces;
        }

        primary () {
            return this.visible.reduce((largest, face) =>
                !largest || face.measurement.width > largest.measurement.width ? face : largest, null);
        }

        publish () {
            const labelFace = this.faceFor(this.labelFace);
            Scratch.publishFaceLabels(this.labels !== null && labelFace ? {
                size: this.labels === 'auto' ? Math.min(16, Math.max(8, 12 + (120 - labelFace.measurement.width) / 40)) :
                    this.labels,
                parts: parts.map(([key, en, it]) => ({key, text: t(en, it), point: labelFace.measurement.parts[key]}))
            } : null);
            const selected = this.visible.filter(face => this.isMeshSelected(face.id));
            Scratch.publishFaceMesh(this.meshVisible, this.meshVisible && this.topology && selected.length ? {
                faces: selected.map(face => face.points), topology: this.topology,
                labels: this.showNumbers ? selected.map(face => face.name ? face.id + ' · ' + face.name :
                    faceTitle(face.id)) : [], scale: this.scale, position: this.position,
                settings: selected.map(face => this.meshSettings.get(face.id) || null)
            } : null, this.visible.map(face => face.id));
        }

        invalidate () {
            this.version++;
            this.meshRevision++;
            this.labelRevision++;
            if (this.animation) cancelAnimationFrame(this.animation);
            this.animation = null;
            this.visible = [];
            this.records.clear();
            this.meshSettings.clear();
            this.lastFrameAt = -Infinity;
            this.lastCountAt = -Infinity;
            this.count = 0;
            this.meshVisible = false;
            this.labels = null;
            this.visualBlocks.clear();
            this.publish();
        }

        stop () {
            mediaDevices.cancelVideoStart();
            this.invalidate();
            if (mediaDevices.isVideoActive()) this.schedule();
        }

        async read (util, read, fallback) {
            if (!mediaDevices.isVideoActive()) return fallback;
            await this.sample();
            return mediaDevices.isVideoActive() ? read() : fallback;
        }

        async initializeCounter () {
            const assets = new URL('face-sensing-assets/', root);
            const {default: asset} = await import(new URL('asset-map.mjs', assets).href);
            await import(asset('face_detection.js'));
            const detector = new window.FaceDetection({locateFile: asset});
            detector.setOptions({model: 'full', minDetectionConfidence: 0.5});
            detector.onResults(result => { this.pendingCount = result.detections?.length || 0; });
            await detector.initialize();
            return detector;
        }

        async faceCount (args, util) {
            if (!mediaDevices.isVideoActive()) return 0;
            if (this.counterFailed) return 0;
            if (performance.now() - this.lastCountAt < 200) return this.count;
            if (!this.countRequest) {
                const version = this.version;
                this.countRequest = (async () => {
                    this.counterSetup ||= this.initializeCounter();
                    const counter = await this.counterSetup;
                    if (version !== this.version || !mediaDevices.isVideoActive()) return 0;
                    const frame = runtime.ioDevices.video.getFrame({format: 'canvas'});
                    if (!frame) return 0;
                    await counter.send({image: frame});
                    if (version !== this.version || !mediaDevices.isVideoActive()) return 0;
                    this.count = this.pendingCount;
                    this.lastCountAt = performance.now();
                    return this.count;
                })().catch(error => {
                    this.counterSetup = null;
                    if (version === this.version) {
                        this.counterFailed = true;
                        mediaError(error);
                    }
                    return 0;
                }).finally(() => { this.countRequest = null; });
            }
            return this.countRequest;
        }

        faceFor (id) {
            return id ? this.visible.find(face => face.id === String(id)) : this.primary();
        }
        point (args) { return this.faceFor(args.FACE)?.measurement.parts[parts[Number(args.PART)]?.[0]]; }
        goToPart (args, util) {
            return this.read(util, () => {
                const point = this.point(args);
                if (point) util.target.setXY(...point);
            });
        }
        pointInFaceTiltDirection (args, util) {
            return this.read(util, () => {
                const face = this.faceFor(args.FACE);
                if (face) util.target.setDirection(face.measurement.tilt);
            });
        }
        setSizeToFaceSize (args, util) {
            return this.read(util, () => {
                const face = this.faceFor(args.FACE);
                if (face) util.target.setSize(face.measurement.width);
            });
        }
        whenTilted (args) {
            const tilt = this.faceFor(args.FACE)?.measurement.tilt;
            return tilt !== undefined && (args.DIRECTION === 'left' ? tilt < 80 : tilt > 100);
        }
        whenSpriteTouchesPart (args, util) {
            const point = this.point(args);
            if (!point || !util?.target) return false;
            const drawable = runtime.renderer._allDrawables[util.target.drawableID];
            if (!drawable) return false;
            drawable.updateCPURenderAttributes();
            return drawable.isTouching(point);
        }
        whenFaceDetected () { return this.visible.length > 0; }
        faceIsDetected (args, util) { return this.read(util, () => this.visible.length > 0, false); }
        faceAction (args, util) {
            switch (args.ACTION) {
            case 'smile': return this.isSmiling(args, util);
            case 'mouthOpen': return this.isMouthOpen(args, util);
            case 'eyesClosed': return this.areEyesClosed(args, util);
            case 'eyebrowsRaised': return this.areEyebrowsRaised(args, util);
            default: return false;
            }
        }
        isSmiling (args, util) { return this.read(util, () => (this.primary()?.signals?.smile || 0) >= 0.5, false); }
        isMouthOpen (args, util) { return this.read(util, () => (this.primary()?.signals?.mouthOpening || 0) >= 0.34, false); }
        areEyesClosed (args, util) { return this.read(util, () => (this.primary()?.signals?.blink || 0) >= 0.55, false); }
        areEyebrowsRaised (args, util) { return this.read(util, () => (this.primary()?.signals?.browRaising || 0) >= 0.5, false); }
        expression (id) { return this.visible.find(face => face.id === String(id))?.expression || ''; }
        faceExpression (args, util) {
            return this.read(util, () => {
                const value = this.expression(args.FACE);
                return value ? t(value, names[value]) : '';
            }, '');
        }
        isFaceExpression (args, util) {
            return this.read(util, () => {
                const face = this.visible.find(item => item.id === String(args.FACE));
                if (!face) return false;
                const action = faceActions.find(item => item.id === args.EXPRESSION);
                return action ? matchesAction(face, action) : face.expression === args.EXPRESSION;
            }, false);
        }
        faceTilt (args, util) { return this.read(util, () => this.faceFor(args.FACE)?.measurement.tilt ?? 90, 90); }
        faceSize (args, util) { return this.read(util, () => this.faceFor(args.FACE)?.measurement.width ?? 100, 100); }

        rememberVisualBlock (effect, opcode, util) {
            this.visualBlocks.delete(effect);
            const id = util?.thread?.peekStack?.();
            const target = util?.target;
            if (id && target?.blocks.getBlock(id)?.opcode === opcode) this.visualBlocks.set(effect, {target, id, opcode});
        }

        async showLabels (args, util) {
            const revision = ++this.labelRevision;
            this.rememberVisualBlock('labels', 'faceSensing_showLabels', util);
            if (!mediaDevices.isVideoActive() || revision !== this.labelRevision) return;
            this.labelFace = args.FACE;
            this.labels = Cast.toString(args.SIZE).trim().toLowerCase() === 'auto' ? 'auto' :
                Math.min(40, Math.max(6, Cast.toNumber(args.SIZE)));
            this.publish();
        }
        hideLabels () {
            this.visualBlocks.delete('labels');
            this.labelRevision++;
            this.labels = null;
            this.publish();
        }
        async setFaceMeshVisible (args, util, opcode = 'faceSensing_setFaceMeshVisible') {
            const revision = ++this.meshRevision;
            if (args.STATE !== 'show') {
                this.visualBlocks.delete('mesh');
                this.meshVisible = false;
                this.publish();
                return;
            }
            this.rememberVisualBlock('mesh', opcode, util);
            if (mediaDevices.isVideoActive() && revision === this.meshRevision) {
                this.meshVisible = true;
                this.publish();
            }
        }
        setFaceMeshNumbers (args) { this.showNumbers = args.STATE === 'show'; this.publish(); }
        isMeshSelected (id) {
            return this.selected === 'all' || this.selected === id || (this.selected instanceof Set && this.selected.has(id));
        }
        async chooseFaceMeshes (args, util) {
            const selection = args.FACES || 'all';
            this.selected = selection === 'all' ? 'all' : new Set(selection.split(','));
            await this.setFaceMeshVisible({STATE: selection === 'none' ? 'hide' : 'show'}, util,
                'faceSensing_chooseFaceMeshes');
        }
        selectFaceMesh (args) { this.selected = String(args.FACE); this.publish(); }
        nameFaceMesh (args) {
            const face = this.visible.find(item => item.id === String(args.FACE));
            if (face) face.name = Cast.toString(args.NAME ?? '').trim();
            this.publish();
        }
        setMeshSetting (id, key, value) {
            if (id) {
                const faceId = String(id);
                this.meshSettings.set(faceId, {...this.meshSettings.get(faceId), [key]: value});
            } else {
                this[key] = value;
            }
            this.publish();
        }
        setFaceMeshScale (args) {
            this.setMeshSetting(args.FACE, 'scale', Math.min(300, Math.max(10, Cast.toNumber(args.SIZE))) / 100);
        }
        setFaceMeshZone (args) { this.setMeshSetting(args.FACE, 'position', Scratch.stageLandmarkGrid.position(args.ZONE)); }
        setFaceMeshArea (args) {
            this.setMeshSetting(args.FACE, 'position', Scratch.stageLandmarkGrid.area(args.FIRST, args.LAST));
        }
        setFaceMeshPosition (args) {
            this.setMeshSetting(args.FACE, 'position', {x: Cast.toNumber(args.X), y: Cast.toNumber(args.Y)});
        }
        followFaceMesh (args) { this.setMeshSetting(args?.FACE, 'position', null); }
    }

    Scratch.extensions.register(new SarduFaceSensing());
}()).catch(error => {
    console.error('SARDU-Block face extension could not load', error);
});
