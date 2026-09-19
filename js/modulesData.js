/**
 * YALISTHENIXS - 17-Module Curriculum Data
 */

const MODULES_DATA = [
    {
        id: "mod-1",
        number: 1,
        title: "Calisthenics Fundamentals & Mindset",
        category: "Foundations",
        description: "Understand mechanical leverage, bodyweight biomechanics, straight-arm vs bent-arm conditioning, and building tendon integrity.",
        content: `
            <h1>Module 1: Calisthenics Fundamentals & Mindset</h1>
            <span class="module-category">Foundations & Biophysics</span>

            <p>Calisthenics is not simply pushing or pulling your body; it is the art and science of manipulating <strong>body geometry, torque, and leverage</strong> to drastically alter resistance without external weights.</p>

            <h2>1. The Mechanical Advantage Principle</h2>
            <p>In weightlifting, increasing resistance requires adding iron plates. In calisthenics, resistance is modulated by lengthening or shortening the lever arm relative to the fulcrum (your joint center). For example, in a Planche, extending your body horizontally increases torque on the shoulder joint exponentially according to the equation <code>Torque = Force × Distance</code>.</p>

            <h2>2. Straight-Arm vs. Bent-Arm Conditioning</h2>
            <div class="callout-box tip">
                <div class="callout-title">Tendon Adaptation Timeline</div>
                <p>Muscle tissues adapt to overload in 2 to 4 weeks due to direct blood flow. Tendons and ligaments take 6 to 12 months to remodel. Straight-arm skills (Planche, Front Lever, Iron Cross) place enormous stress on connective tissue, requiring patience and systematic joint preparation.</p>
            </div>

            <h2>3. Core Cues: Hollow Body & Posterior Pelvic Tilt (PPT)</h2>
            <p>The foundation of all advanced skills is the <strong>Posterior Pelvic Tilt (PPT)</strong>. By tucking your tailbone, flattening your lumbar spine, and engaging the glutes and lower abs, you transform your body into a rigid kinetic chain that efficiently transfers force.</p>

            <h2>Key Progressions & Cues</h2>
            <div class="progression-flow">
                <div class="progression-step">
                    <div class="step-num">1</div>
                    <div class="step-details">
                        <h4>Supine Hollow Body Hold</h4>
                        <p>Lie flat on your back, press your lower spine firmly into the floor, extend legs and arms, and elevate head and shoulders.</p>
                        <span class="step-cue">Cue: Zero light should pass beneath your lower back.</span>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">2</div>
                    <div class="step-details">
                        <h4>Plank with Scapular Protraction & PPT</h4>
                        <p>Forearm or push-up plank position. Push the floor away actively (protraction) while squeezing glutes into PPT.</p>
                        <span class="step-cue">Cue: Dome your upper back like a shield.</span>
                    </div>
                </div>
            </div>
        `,
        quiz: {
            question: "Why do straight-arm static holds require longer recovery and build-up than bent-arm rep exercises?",
            options: [
                "Tendons and ligaments adapt much slower than muscle tissue due to minimal vascular blood supply.",
                "Bent-arm exercises bypass muscular contraction entirely.",
                "Straight-arm holds do not engage the core musculature.",
                "Muscles adapt slower than tendons, causing imbalances."
            ],
            correctIndex: 0,
            explanation: "Tendon remodeling takes up to 6-12 months, whereas muscles adapt in weeks. Straight-arm leverage exerts extreme forces directly on tendon insertions."
        }
    },
    {
        id: "mod-2",
        number: 2,
        title: "Full-Body Training Principles",
        category: "Foundations",
        description: "Kinetic chain integration, total-body tension, movement symmetry, and balance.",
        content: `
            <h1>Module 2: Full-Body Training Principles</h1>
            <span class="module-category">Foundations</span>

            <p>Full-body calisthenics training emphasizes compound multi-joint movements where muscles never work in isolation. Creating total-body tension (irradiation) unlocks neural force output across all exercises.</p>

            <h2>1. Muscle Irradiation Mechanics</h2>
            <p>When you grip a bar or floor as hard as possible, nerve impulses stimulate surrounding muscle groups (forearms, biceps, shoulders, core). This neurological phenomenon allows higher motor unit recruitment across the full chain.</p>

            <h2>2. Balancing Push, Pull, Leg & Core Vectors</h2>
            <p>A balanced program prevents structural joint issues (e.g. rounded shoulders or impingement). Every horizontal pushing movement should be paired with a horizontal pulling movement (like Inverted Rows), and vertical pushing with vertical pulling.</p>
        `,
        quiz: {
            question: "What is the primary benefit of muscle irradiation during a high-intensity hold?",
            options: [
                "It reduces heart rate during maximal effort.",
                "It recruits neighboring motor units, increasing maximum force generation and joint stability.",
                "It turns compound holds into isolated muscle movements.",
                "It allows muscles to relax fully under load."
            ],
            correctIndex: 1,
            explanation: "Irradiation spreads neural activation, stabilizing joints and increasing maximum strength output."
        }
    },
    {
        id: "mod-3",
        number: 3,
        title: "Push / Chest Mastery",
        category: "Push",
        description: "Anatomy of the Pectoralis Major, anterior deltoids, and triceps. Mastery of push-up variations, dips, and pseudo planche push-ups.",
        content: `
            <h1>Module 3: Push / Chest Mastery</h1>
            <span class="module-category">Push Mechanics</span>

            <p>Upper body pressing power relies on proper chest recruitment, elbow tracking, and scapular control (protraction at the top, depression throughout).</p>

            <h2>1. Anatomy of Calisthenics Pressing</h2>
            <p>Pressing movements target the <strong>Pectoralis Major</strong>, <strong>Anterior Deltoids</strong>, and <strong>Triceps Brachii</strong>. Scapular movement is vital: during push-ups, your shoulder blades should retract on the way down and fully protract (spread apart) at the top lockout.</p>

            <h2>2. Mechanical Advantage Progression for Chest</h2>
            <div class="progression-flow">
                <div class="progression-step">
                    <div class="step-num">1</div>
                    <div class="step-details">
                        <h4>Incline Push-Ups</h4>
                        <p>Hands elevated on a box/bench. Reduces percentage of bodyweight loaded.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">2</div>
                    <div class="step-details">
                        <h4>Strict Floor Push-Ups</h4>
                        <p>Full chest-to-deck range of motion with elbows angled back at 45 degrees (never flared at 90 degrees).</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">3</div>
                    <div class="step-details">
                        <h4>Decline Push-Ups & Ring Push-Ups</h4>
                        <p>Feet elevated or gymnastics rings. Introduces instability and higher weight load on upper chest.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">4</div>
                    <div class="step-details">
                        <h4>Pseudo Planche Push-Ups (PPPU)</h4>
                        <p>Hands placed near hips, leaning shoulders far forward over fingertips. Shifts body weight significantly onto upper chest and front delts.</p>
                    </div>
                </div>
            </div>
        `,
        quiz: {
            question: "Why should elbows be kept angled around 45 degrees rather than flared 90 degrees during push-ups?",
            options: [
                "Flaring 90 degrees reduces chest activation entirely.",
                "45 degrees protects the shoulder rotator cuff from subacromial impingement.",
                "Flaring 90 degrees removes triceps participation.",
                "45 degrees makes the exercise easier to perform with poor form."
            ],
            correctIndex: 1,
            explanation: "Flaring shoulders 90 degrees places the humeral head in an impinging position against the acromion, causing rotator cuff wear."
        }
    },
    {
        id: "mod-4",
        number: 4,
        title: "Pull / Back Mastery",
        category: "Pull",
        description: "Latissimus dorsi, rhomboids, traps, and biceps. Mastering scapular pull-ups, strict chin-ups, archer pull-ups, and chest-to-bar pull-ups.",
        content: `
            <h1>Module 4: Pull / Back Mastery</h1>
            <span class="module-category">Pull Mechanics</span>

            <p>Pulling strength builds a powerful back and protects posture. True bodyweight pulling mastery requires full range of motion: dead hang at the bottom, chest touching the bar at the top.</p>

            <h2>1. Scapular Depression & Retraction</h2>
            <p>Before bending your elbows during a pull-up, you must initiate the movement by depressing your shoulder blades (pulling shoulders down away from your ears). This engages the Lats and Lower Traps.</p>

            <h2>2. Pull-Up Progression Vector</h2>
            <div class="progression-flow">
                <div class="progression-step">
                    <div class="step-num">1</div>
                    <div class="step-details">
                        <h4>Australian / Inverted Rows</h4>
                        <p>Horizontal pulling. Build upper back density and scapular control.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">2</div>
                    <div class="step-details">
                        <h4>Scapular Pull-Ups & Eccentric Negatives</h4>
                        <p>5-second slow controlled lowering from top of pull-up bar to build initial strength.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">3</div>
                    <div class="step-details">
                        <h4>Strict Chest-to-Bar Pull-Ups</h4>
                        <p>Full extension at bottom to clavicle/chest touching bar at top.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">4</div>
                    <div class="step-details">
                        <h4>Archer Pull-Ups & High Pulls</h4>
                        <p>Pulling towards one side while keeping opposite arm straight, laying foundation for explosive muscle-ups.</p>
                    </div>
                </div>
            </div>
        `,
        quiz: {
            question: "What movement must initiate every strict pull-up from a dead hang?",
            options: [
                "Biceps elbow flexion.",
                "Kipping with the legs.",
                "Scapular depression (pulling shoulders down away from ears).",
                "Arching the lower lumbar back aggressively."
            ],
            correctIndex: 2,
            explanation: "Scapular depression engages the lats and sets a stable foundation before elbow flexors take over."
        }
    },
    {
        id: "mod-5",
        number: 5,
        title: "Arm Specialization (Biceps, Triceps, Forearms)",
        category: "Isolation & Hypertrophy",
        description: "Targeted bodyweight isolation movements: Pelican curls, bodyweight triceps extensions, dip lockouts, and false grip strength.",
        content: `
            <h1>Module 5: Arm Specialization</h1>
            <span class="module-category">Isolation & Hypertrophy</span>

            <p>While compound movements build arm size, targeted bodyweight leverage exercises isolate the Biceps Brachii, Brachialis, Triceps heads, and forearm flexors.</p>

            <h2>1. Biceps Mechanics: Bodyweight Curls & Pelican Extensions</h2>
            <p>Using gymnastics rings, lowering your body back under straps isolates the biceps through deep elbow flexion and shoulder extension.</p>

            <h2>2. Triceps Mechanics: Overhead Extensions & Dip Extensions</h2>
            <p>Placing hands on a lower bar or rings and extending elbows overhead targets the long head of the triceps, essential for arm mass and lockout power.</p>

            <h2>3. False Grip Development</h2>
            <p>Resting the wrist flexor skin directly on top of the bar or ring increases grip leverage and transfers 100% of pull power straight into the radius/ulna.</p>
        `,
        quiz: {
            question: "Which head of the triceps is primarily targeted during overhead bodyweight triceps extensions?",
            options: [
                "Lateral head.",
                "Medial head.",
                "Long head (as it crosses the shoulder joint).",
                "Brachialis."
            ],
            correctIndex: 2,
            explanation: "The long head of the triceps originates at the scapula; placing shoulders in overhead extension stretches and overloads it."
        }
    },
    {
        id: "mod-6",
        number: 6,
        title: "Shoulder Strength & Health",
        category: "Push / Health",
        description: "Rotator cuff stabilization, face pulls, shoulder dislocates, pike push-ups, and bulletproofing joints against injury.",
        content: `
            <h1>Module 6: Shoulder Strength & Health</h1>
            <span class="module-category">Push & Joint Longevity</span>

            <p>The shoulder is the most mobile and vulnerable joint in the human body. High-level calisthenics requires balancing overhead strength with rotator cuff stability.</p>

            <h2>1. Prehab Essentials: Rotator Cuff & Scapular Y-T-W-L Raises</h2>
            <p>High-frequency light resistance training targeting the Infraspinatus, Teres Minor, and Supraspinatus builds bulletproof joint integrity.</p>

            <h2>2. Overhead Pressing Mechanics: Pike Push-Up to Wall Handstand Push-Up</h2>
            <p>Pike push-ups translate horizontal body weight into vertical overhead load by elevating hips directly above shoulders.</p>
        `,
        quiz: {
            question: "Why are shoulder dislocates with a resistance band/stick recommended before heavy overhead holds?",
            options: [
                "They build maximum triceps hypertrophy.",
                "They mobilize the thoracic spine and open shoulder joint capsule through full range of motion.",
                "They replace warm-ups entirely.",
                "They shorten the rotator cuff muscles permanently."
            ],
            correctIndex: 1,
            explanation: "Dislocates safely open up thoracic and shoulder joint mobility, preventing impingement."
        }
    },
    {
        id: "mod-7",
        number: 7,
        title: "Core & Compression (L-Sit, V-Sit, Dragon Flag)",
        category: "Core Mastery",
        description: "Abdominal strength vs hip flexor compression, hollow body holds, L-sit, V-sit, and Dragon Flag execution.",
        content: `
            <h1>Module 7: Core & Compression</h1>
            <span class="module-category">Core Mastery</span>

            <p>True core power in calisthenics is not about doing sit-ups; it is about <strong>active hip flexion compression</strong> and anti-extension trunk rigidity.</p>

            <h2>1. Compression Strength Explained</h2>
            <p>Compression strength is the ability to pull your legs as close to your torso as possible using the Rectus Abdominis, Iliopsoas, and Rectus Femoris, combined with scapular depression.</p>

            <h2>2. L-Sit to V-Sit Progression Matrix</h2>
            <div class="progression-flow">
                <div class="progression-step">
                    <div class="step-num">1</div>
                    <div class="step-details">
                        <h4>Tuck L-Sit on Parallettes or Floor</h4>
                        <p>Knees tucked into chest, depress shoulders downward to lift buttocks off floor.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">2</div>
                    <div class="step-details">
                        <h4>Single-Leg Extended L-Sit</h4>
                        <p>Extend one leg straight out while keeping opposite knee tucked.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">3</div>
                    <div class="step-details">
                        <h4>Full L-Sit (90-Degree Hold)</h4>
                        <p>Legs fully extended parallel to floor, toes pointed, knees locked.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">4</div>
                    <div class="step-details">
                        <h4>V-Sit / Mannmehl Progression</h4>
                        <p>Compress thighs directly against chest with legs driving upward past 45 degrees.</p>
                    </div>
                </div>
            </div>
        `,
        quiz: {
            question: "Besides abdominal muscles, which key muscle group is crucial for holding a high L-sit / V-sit compression?",
            options: [
                "Latissimus dorsi exclusively.",
                "Hip flexors (Iliopsoas and Rectus Femoris) and lower traps.",
                "Calf muscles.",
                "Gluteus maximus."
            ],
            correctIndex: 1,
            explanation: "The hip flexors pull legs up toward chest while lower traps depress shoulders to create height."
        }
    },
    {
        id: "mod-8",
        number: 8,
        title: "Leg Strength & Mobility (Pistol Squat, Nordic Curl)",
        category: "Legs",
        description: "Bodyweight leg mastery: Pistol squats, shrimp squats, sissy squats, Nordic hamstring curls, and explosive plyometrics.",
        content: `
            <h1>Module 8: Leg Strength & Mobility</h1>
            <span class="module-category">Leg Mastery</span>

            <p>Calisthenics athletes often neglect legs due to lack of heavy barbell squatting. However, unilateral single-leg training develops elite quad strength, hamstring elasticity, and ankle mobility.</p>

            <h2>1. Unilateral Quad Progression: Pistol & Shrimp Squat</h2>
            <p>Pistol squats demand full knee flexion, ankle dorsiflexion, and glute activation. Shrimp squats isolate quad extension with elevated hip extension requirements.</p>

            <h2>2. Hamstring Dominance: The Nordic Hamstring Curl</h2>
            <p>Nordic curls load the hamstrings eccentrically with bodyweight leverage, proven to be one of the most effective exercises for hamstring hypertrophy and knee injury prevention.</p>
        `,
        quiz: {
            question: "What joint mobility limitation most commonly prevents athletes from executing a full heel-down Pistol Squat?",
            options: [
                "Lack of wrist flexibility.",
                "Poor ankle dorsiflexion.",
                "Excessive thoracic extension.",
                "Tight triceps."
            ],
            correctIndex: 1,
            explanation: "Inadequate ankle dorsiflexion prevents the shin from leaning forward, forcing the body center of mass backward off balance."
        }
    },
    {
        id: "mod-9",
        number: 9,
        title: "Full-Body Workout Templates & Routines",
        category: "Programming",
        description: "Designing beginner, intermediate, and advanced bodyweight routines: Full body vs Push/Pull/Legs vs Skill/Strength splits.",
        content: `
            <h1>Module 9: Workout Templates & Routines</h1>
            <span class="module-category">Programming</span>

            <p>Structuring calisthenics routines requires balancing high-neurological skill work (handstands, planche holds) with hypertrophy and endurance conditioning.</p>

            <h2>1. Skill-First Exercise Order</h2>
            <div class="callout-box tip">
                <div class="callout-title">Golden Rule of Workout Sequencing</div>
                <p>Always place neural skills and maximum static holds at the beginning of the workout when the central nervous system (CNS) is 100% fresh. Never perform planche or handstand practice at the end of a high-fatigue routine.</p>
            </div>

            <h2>2. Sample Intermediate Push / Pull / Leg Split</h2>
            <ul>
                <li><strong>Day 1 (Push):</strong> Handstand Push-up skill (5x3) -> Pseudo Planche Push-ups (4x8) -> Dips (3x10) -> Triceps Overhead extensions.</li>
                <li><strong>Day 2 (Pull):</strong> Front Lever Tuck holds (5x10s) -> Weighted Pull-ups (4x5) -> Inverted Rows (3x12) -> Pelican Curls.</li>
                <li><strong>Day 3 (Legs & Core):</strong> Pistol Squats (4x6/side) -> Nordic Curl Negatives (4x5) -> L-Sit holds (4x15s).</li>
            </ul>
        `,
        quiz: {
            question: "Where in a workout session should high-intensity static skill holds (e.g. Planche, Handstands) be placed?",
            options: [
                "At the very end as a finisher when muscles are exhausted.",
                "At the beginning right after warm-up when the Central Nervous System is fresh.",
                "Randomly interspersed during rest periods.",
                "Only during cool-down stretching."
            ],
            correctIndex: 1,
            explanation: "Static skills require maximum neural firing and balance; executing them fresh prevents injury and builds motor patterns faster."
        }
    },
    {
        id: "mod-10",
        number: 10,
        title: "Handstand Mastery",
        category: "Skill Mastery",
        description: "Balance biomechanics, wrist conditioning, kick-up alignment, bailouts, and chest-to-wall vs back-to-wall drills.",
        content: `
            <h1>Module 10: Handstand Mastery</h1>
            <span class="module-category">Skill Mastery</span>

            <p>The handstand is the fundamental balance skill of calisthenics. It requires hand-fingertip micro-adjustments, shoulder elevation, and straight-line body stacking.</p>

            <h2>1. Line Alignment: The Stacked Joint Concept</h2>
            <p>A perfect handstand aligns <strong>Wrists, Elbows, Shoulders, Hips, Knees, and Ankle joints</strong> directly along a single vertical line. This allows gravity to pass through bones rather than taxing muscles unnecessarily.</p>

            <h2>2. Wrist Steering Mechanics</h2>
            <p>Balance is maintained by pressing your fingertips into the floor like piano keys (overbalance correction) or pressing the heel of your palm (underbalance correction).</p>

            <h2>3. Wall Drills & Safe Bailouts</h2>
            <p>Master the pirouette bailout (turning hip and stepping out) before moving away from the wall. Chest-to-Wall drills build proper line alignment much faster than Back-to-Wall drill arching.</p>
        `,
        quiz: {
            question: "When holding a freestanding handstand, how do you correct an 'overbalance' (falling toward your back)?",
            options: [
                "By bending your elbows aggressively.",
                "By digging your fingertips firmly into the floor (fingertip steering).",
                "By arching your lower back as hard as possible.",
                "By closing your eyes."
            ],
            correctIndex: 1,
            explanation: "Digging fingertips into the floor pushes weight backward over your center of base, counteracting overbalance."
        }
    },
    {
        id: "mod-11",
        number: 11,
        title: "Handstand Push-Up (HSPU) Progression",
        category: "Skill & Strength",
        description: "Transitioning overhead balance into dynamic pressing: Wall headstands, Pike HSPU on parallettes, Wall HSPU, and Freestanding HSPU.",
        content: `
            <h1>Module 11: Handstand Push-Up (HSPU)</h1>
            <span class="module-category">Skill & Vertical Power</span>

            <p>The Handstand Push-Up combines handstand balance with vertical shoulder and triceps pressing strength.</p>

            <h2>1. The Tripod Head & Hand Positioning</h2>
            <p>When lowering into a HSPU, your head should touch the floor ahead of your hands, forming a triangle (tripod). Lowering straight down between hands causes shoulder impingement and balance loss.</p>

            <h2>2. HSPU Progression Ladder</h2>
            <div class="progression-flow">
                <div class="progression-step">
                    <div class="step-num">1</div>
                    <div class="step-details">
                        <h4>Pike Push-Ups on Floor</h4>
                        <p>Hips stacked high, lowering head forward into tripod position.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">2</div>
                    <div class="step-details">
                        <h4>Feet-Elevated Box Pike Push-Ups</h4>
                        <p>Feet on high box, increasing load transferred to shoulders.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">3</div>
                    <div class="step-details">
                        <h4>Chest-to-Wall HSPU Negatives</h4>
                        <p>5-second slow lowering to headstand from wall stack.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">4</div>
                    <div class="step-details">
                        <h4>Freestanding Parallette HSPU</h4>
                        <p>Full range deep handstand push-up with hands elevated on parallettes for full head clearance.</p>
                    </div>
                </div>
            </div>
        `,
        quiz: {
            question: "Why should the head touch the floor forward of the hands (forming a triangle) during a Handstand Push-Up?",
            options: [
                "It makes the movement purely horizontal.",
                "It creates a stable tripod base and allows correct forward forearm angle and anterior delt loading.",
                "It bypasses shoulder engagement.",
                "It eliminates the need to balance."
            ],
            correctIndex: 1,
            explanation: "The tripod shape keeps center of mass balanced and allows elbows to track backward safely."
        }
    },
    {
        id: "mod-12",
        number: 12,
        title: "Weighted Calisthenics",
        category: "Strength & Hypertrophy",
        description: "Adding external load to pull-ups, dips, and push-ups: Load parameters, progressive overload, belt usage, and rep schemes.",
        content: `
            <h1>Module 12: Weighted Calisthenics</h1>
            <span class="module-category">Advanced Hypertrophy</span>

            <p>Once bodyweight repetitions exceed 15-20 clean reps, adding external load via weight belt or vest is the fastest method to build absolute upper body strength and muscle mass.</p>

            <h2>1. The Big Two: Weighted Dip & Weighted Pull-Up</h2>
            <p>Adding weight to dips and pull-ups bridges the gap between bodyweight skills and heavy powerlifting, boosting chest, lat, and arm density rapidly.</p>

            <h2>2. Periodization & Load Progression Schemes</h2>
            <ul>
                <li><strong>Strength Phase:</strong> 3-5 sets of 3-5 reps @ 85%+ 1RM (3-5 min rest).</li>
                <li><strong>Hypertrophy Phase:</strong> 4 sets of 6-10 reps @ 70-80% 1RM (2 min rest).</li>
            </ul>
        `,
        quiz: {
            question: "What is the primary indicator that an athlete should transition from bodyweight pull-ups/dips to Weighted Calisthenics?",
            options: [
                "When they can perform 1 clean rep.",
                "When they can easily perform 15-20 strict, full range of motion repetitions with perfect form.",
                "Before mastering basic bodyweight technique.",
                "When they want to skip learning handstands."
            ],
            correctIndex: 1,
            explanation: "Achieving high clean rep counts proves joint and tendon capacity is ready for heavier external loading."
        }
    },
    {
        id: "mod-13",
        number: 13,
        title: "Planche Progression",
        category: "Elite Skill",
        description: "The Holy Grail of pushing: Physics, torque, lean, scapular protraction, tuck planche, advanced tuck, straddle, and full planche.",
        content: `
            <h1>Module 13: Planche Progression</h1>
            <span class="module-category">Elite Pushing Strength</span>

            <p>The Planche is a full body hold horizontally parallel to the ground with straight arms. It requires extraordinary anterior deltoid strength, biceps tendon resilience, and scapular protraction.</p>

            <h2>1. Torque Physics & Forward Lean</h2>
            <p>Because your feet are unsupported, your shoulders must lean significantly forward past your wrists to shift your center of gravity directly over your hands fulcrum.</p>

            <h2>2. Scapular Position: Protraction + Depression</h2>
            <p>Never collapse your shoulder blades during planche holds. Drive shoulder blades forward (protraction) and downward (depression) while maintaining a hollow body PPT.</p>

            <h2>3. Planche Progression Stages</h2>
            <div class="progression-flow">
                <div class="progression-step">
                    <div class="step-num">1</div>
                    <div class="step-details">
                        <h4>Planche Lean</h4>
                        <p>Feet on ground, leaning shoulders 45+ degrees forward with straight arms and locked elbows.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">2</div>
                    <div class="step-details">
                        <h4>Tuck Planche</h4>
                        <p>Knees pulled tightly into chest, lifting feet off ground with elevated hips.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">3</div>
                    <div class="step-details">
                        <h4>Advanced Tuck Planche</h4>
                        <p>Opening hip angle to 90 degrees, back flat parallel to ground.</p>
                    </div>
                </div>
                <div class="progression-step">
                    <div class="step-num">4</div>
                    <div class="step-details">
                        <h4>Straddle / Full Planche</h4>
                        <p>Spreading legs wide (straddle) or fully together (full planche) extended straight behind.</p>
                    </div>
                </div>
            </div>
        `,
        quiz: {
            question: "What scapular position is MANDATORY during all planche holds?",
            options: [
                "Scapular Retraction (pinching shoulder blades together).",
                "Scapular Protraction (pushing floor away and doming upper back).",
                "Complete scapular relaxation.",
                "Shrugging shoulders into ears."
            ],
            correctIndex: 1,
            explanation: "Scapular protraction engages serratus anterior and chest, locking shoulders in a stable leverage position."
        }
    },
    {
        id: "mod-14",
        number: 14,
        title: "Front Lever Progression",
        category: "Elite Skill",
        description: "Mastering horizontal pulling leverage: Lat activation, rear delts, core extension, tuck front lever, straddle, and full lever.",
        content: `
            <h1>Module 14: Front Lever Progression</h1>
            <span class="module-category">Elite Pulling Strength</span>

            <p>The Front Lever is a straight-arm static hold hanging from a bar or rings where the body is held completely horizontal face-up.</p>

            <h2>1. Latissimus Dorsi Straight-Arm Pull Power</h2>
            <p>Unlike a pull-up, the Front Lever involves zero elbow flexion. The Lats, Teres Major, and Posterior Deltoids perform high-torque shoulder extension.</p>

            <h2>2. Scapular Position: Retraction + Depression</h2>
            <p>To keep the chest open and body horizontal, pull shoulder blades back and down into retraction and depression throughout the hold.</p>

            <h2>3. Progression Hierarchy</h2>
            <ul>
                <li><strong>Tuck Front Lever:</strong> Knees locked to chest.</li>
                <li><strong>Advanced Tuck Front Lever:</strong> Knees un-tucked to 90-degree angle, flat back.</li>
                <li><strong>Single-Leg / Straddle Front Lever:</strong> One leg extended or legs spread wide to reduce leverage distance.</li>
                <li><strong>Full Front Lever:</strong> Completely straight horizontal body line from head to toe.</li>
            </ul>
        `,
        quiz: {
            question: "Which primary muscle action holds the entire body horizontal during a Front Lever?",
            options: [
                "Elbow flexion via biceps.",
                "Straight-arm shoulder extension via Lats, Teres Major, and Posterior Deltoids.",
                "Neck extension.",
                "Quadriceps contraction only."
            ],
            correctIndex: 1,
            explanation: "The Front Lever is powered by lats and rear shoulders extending the humerus against gravity."
        }
    },
    {
        id: "mod-15",
        number: 15,
        title: "Muscle-Up & Explosive Pulling",
        category: "Power & Transition",
        description: "Breaking through the transition bar barrier: Explosive high pull-ups, false grip ring muscle-ups, bar muscle-ups, and dip turn.",
        content: `
            <h1>Module 15: Muscle-Up & Explosive Pulling</h1>
            <span class="module-category">Power & Dynamic Skills</span>

            <p>The Muscle-Up combines a explosive vertical pulling movement with a fast forward transition turn and a straight-bar dip lockout.</p>

            <h2>1. Pulling Height & Trajectory</h2>
            <p>A standard pull-up stops at chin-to-bar. An explosive Muscle-Up pull must drive the bar down to waist/hips, pulling slightly around the bar rather than straight under it.</p>

            <h2>2. Ring Muscle-Up vs Bar Muscle-Up</h2>
            <p>On rings, utilizing the <strong>False Grip</strong> allows you to perform a smooth, non-explosive slow muscle-up. On a rigid bar, explosive hip drive and pulling velocity are required.</p>
        `,
        quiz: {
            question: "Why is the 'False Grip' essential for mastering slow control Ring Muscle-Ups?",
            options: [
                "It makes the rings stay completely still.",
                "It positions the wrist directly over the ring, eliminating the need to re-grip during the transition from pull to dip.",
                "It requires less arm strength.",
                "It increases kipping momentum."
            ],
            correctIndex: 1,
            explanation: "False grip places wrist joint above the ring, seamlessly converting pulling mechanics directly into dipping support."
        }
    },
    {
        id: "mod-16",
        number: 16,
        title: "Workout Programming & Periodization",
        category: "Programming & Science",
        description: "Microcycles, mesocycles, volume, intensity management, fatigue tracking, and deload weeks.",
        content: `
            <h1>Module 16: Programming & Periodization</h1>
            <span class="module-category">Training Science</span>

            <p>Progress in advanced calisthenics is not linear. Systematic periodization manages central nervous system fatigue and prevents connective tissue overuse injuries.</p>

            <h2>1. Linear vs Block Periodization for Skills</h2>
            <p>Alternate 4-week blocks between high-volume hypertrophy/bent-arm work and high-intensity static hold strength blocks.</p>

            <h2>2. Deload Weeks</h2>
            <p>Every 4th to 6th week, reduce training volume by 50% while holding intensity moderate to allow connective tissue and tendon remodeling.</p>
        `,
        quiz: {
            question: "What is the main purpose of scheduling a deload week every 4-6 weeks?",
            options: [
                "To lose all muscle mass built.",
                "To allow nervous system recovery, tendon collagen repair, and prevent overtraining injuries.",
                "To test 1-rep maximums every single day.",
                "To increase workout duration to 3 hours."
            ],
            correctIndex: 1,
            explanation: "Deloading permits tendon repair and CNS restoration, preventing chronic overuse inflammation."
        }
    },
    {
        id: "mod-17",
        number: 17,
        title: "Progression Science & Systematic Overload",
        category: "Mastery",
        description: "Manipulating leverage, tempo, density, band assistance, isometric hold times, and long-term skill progression tracking.",
        content: `
            <h1>Module 17: Progression Science & Systematic Overload</h1>
            <span class="module-category">Mastery & Long-Term Mastery</span>

            <p>When external weight is not added, calisthenics relies on subtle leverage adjustments, isometric tempo increases, and eccentric slowing.</p>

            <h2>1. Micro-Progressions</h2>
            <p>Rather than jumping directly from Tuck Planche to Straddle Planche, utilize resistance bands (band assistance reduction) or extend leg width incrementally.</p>

            <h2>2. The 30-Second Rule for Static Holds</h2>
            <div class="callout-box tip">
                <div class="callout-title">Static Hold Mastery Criterion</div>
                <p>Do not advance to a harder leverage progression until you can comfortably hold 3 to 4 sets of 8-10 seconds (total 30 seconds accumulative hold time) with pristine technique.</p>
            </div>

            <h2>3. Master Summary: The Lifetime Calisthenic Mindset</h2>
            <p>True bodyweight mastery is a marathon of consistency, tendon respect, joint mobility, and dedicated practice. You now hold the complete blueprint to train, understand, test, and master calisthenics for life.</p>
        `,
        quiz: {
            question: "According to calisthenics progression science, when should an athlete transition to a more difficult leverage progression for a static skill?",
            options: [
                "Whenever they feel like trying it.",
                "When they can comfortably accumulate ~30 seconds of high-quality hold time across clean sets in the current variation.",
                "As soon as they hold 1 sloppy second.",
                "Never, stay on beginner variations forever."
            ],
            correctIndex: 1,
            explanation: "Accumulating ~30s of total quality time proves structural readiness and minimizes injury risks before lengthening lever arms."
        }
    }
];

// Pre-defined skill list for Skill Tracker
const INITIAL_SKILLS = [
    {
        id: "skill-pullup",
        name: "Pull-Ups",
        category: "Pull",
        levels: ["Australian Rows", "Scapular Pulls", "Strict Pull-Ups (1-5)", "Strict Pull-Ups (10+)", "Chest-To-Bar Pull-Ups", "Weighted Pull-Up (+20kg)"],
        currentLevel: 2,
        maxReps: 8,
        holdSeconds: 0,
        notes: "Work on chest to bar touch"
    },
    {
        id: "skill-dip",
        name: "Dips",
        category: "Push",
        levels: ["Bench Dips", "Parallel Bar Dips (1-5)", "Strict Ring Dips", "Weighted Dips (+20kg)", "Weighted Dips (+40kg)"],
        currentLevel: 1,
        maxReps: 12,
        holdSeconds: 0,
        notes: "Depress shoulders at top"
    },
    {
        id: "skill-lsit",
        name: "L-Sit",
        category: "Core / Compression",
        levels: ["Tuck Hold (Floor)", "Tuck Hold (Parallettes)", "Single-Leg L-Sit", "Full L-Sit (Floor)", "V-Sit"],
        currentLevel: 2,
        maxReps: 0,
        holdSeconds: 15,
        notes: "Depress shoulders downward"
    },
    {
        id: "skill-handstand",
        name: "Freestanding Handstand",
        category: "Balance & Overhead",
        levels: ["Chest to Wall Hold", "Wall Kick-up & Off-Wall Taps", "Freestanding Hold (5s)", "Freestanding Hold (20s+)", "Handstand Push-Up"],
        currentLevel: 1,
        maxReps: 0,
        holdSeconds: 10,
        notes: "Focus on pushing floor away"
    },
    {
        id: "skill-planche",
        name: "Planche",
        category: "Elite Push",
        levels: ["Planche Lean", "Tuck Planche", "Adv. Tuck Planche", "Straddle Planche", "Full Planche"],
        currentLevel: 0,
        maxReps: 0,
        holdSeconds: 20,
        notes: "Keep elbows fully locked"
    },
    {
        id: "skill-frontlever",
        name: "Front Lever",
        category: "Elite Pull",
        levels: ["Tuck Front Lever", "Adv. Tuck Front Lever", "Single-Leg Front Lever", "Straddle Front Lever", "Full Front Lever"],
        currentLevel: 0,
        maxReps: 0,
        holdSeconds: 12,
        notes: "Pull bar towards hips"
    },
    {
        id: "skill-pistol",
        name: "Pistol Squat",
        category: "Leg Mobility & Strength",
        levels: ["Assisted Pistol Squat", "Box Pistol Squat", "Strict Pistol Squat (L/R)", "Weighted Pistol Squat"],
        currentLevel: 2,
        maxReps: 6,
        holdSeconds: 0,
        notes: "Watch ankle mobility"
    },
    {
        id: "skill-muscleup",
        name: "Muscle-Up",
        category: "Power & Transition",
        levels: ["High Explosive Pull-Ups", "Ring Muscle-Up (False Grip)", "Strict Bar Muscle-Up", "Weighted Muscle-Up"],
        currentLevel: 0,
        maxReps: 0,
        holdSeconds: 0,
        notes: "Work on pull-to-hip velocity"
    }
];
