/* 48 Active Recall Swirl Flashcards (12 per module) */
window.FLASHCARDS_48 = [
  // Module 1 (12)
  { m: 1, tag: "Laws", q: "State the Principle of Transmissibility.", a: "A force acting on a rigid body may be moved anywhere along its line of action without changing external support reactions." },
  { m: 1, tag: "Vectors", q: "Parallelogram Law resultant magnitude R?", a: "R = <span class='sqrt'><span class='rad'>√</span><span class='radicand'>P² + Q² + 2PQ cosθ</span></span>, at angle tanα = (Q sinθ)/(P + Q cosθ) from P." },
  { m: 1, tag: "Moments", q: "State Varignon's Theorem.", a: "The moment of a resultant force about any point equals the algebraic sum of the moments of its individual forces about the same point: M<sub>0</sub>(R) = ΣM<sub>0</sub>(F<sub>i</sub>)." },
  { m: 1, tag: "Couples", q: "Why is a pure couple called a free vector?", a: "Because ΣF = 0, its moment M = F·d is identical about EVERY point in the plane." },
  { m: 1, tag: "3D Forces", q: "How do you express a 3D force F along line AB?", a: "F = |F| · û, where û = <span class='frac'><span class='num'>AB</span><span class='den'>|AB|</span></span> = (Δx i + Δy j + Δz k) / <span class='sqrt'><span class='rad'>√</span><span class='radicand'>Δx² + Δy² + Δz²</span></span>." },
  { m: 1, tag: "3D Moments", q: "Direction cosines (l, m, n) identity?", a: "l² + m² + n² = 1, where l = cosθ<sub>x</sub>, m = cosθ<sub>y</sub>, n = cosθ<sub>z</sub>." },
  { m: 1, tag: "Equilibrium", q: "Conditions for 2D coplanar equilibrium?", a: "ΣF<sub>x</sub> = 0, ΣF<sub>y</sub> = 0, and ΣM<sub>z</sub> = 0 (3 independent scalar equations)." },
  { m: 1, tag: "Lami", q: "When is Lami's Theorem valid?", a: "When exactly 3 coplanar, concurrent, non-collinear forces are in equilibrium: <span class='frac'><span class='num'>F<sub>1</sub></span><span class='den'>sinα</span></span> = <span class='frac'><span class='num'>F<sub>2</sub></span><span class='den'>sinβ</span></span> = <span class='frac'><span class='num'>F<sub>3</sub></span><span class='den'>sinγ</span></span>." },
  { m: 1, tag: "Supports", q: "Unknown reactions at Roller, Hinge, and Fixed supports?", a: "Roller = 1 (⊥ surface), Hinge = 2 (H<sub>A</sub>, V<sub>A</sub>), Fixed = 3 (H<sub>A</sub>, V<sub>A</sub>, M<sub>A</sub>)." },
  { m: 1, tag: "Beams", q: "How to convert a UDL w (kN/m) over span L?", a: "Replace with a single point load W = w·L acting at the centroid <span class='frac'><span class='num'>L</span><span class='den'>2</span></span>." },
  { m: 1, tag: "Non-Concurrent", q: "How to find the line of action of resultant R?", a: "Perpendicular distance from O is d = <span class='frac'><span class='num'>|ΣM<sub>0</sub>|</span><span class='den'>R</span></span>." },
  { m: 1, tag: "Spheres", q: "Strategy for two stacked spheres in a channel?", a: "Draw FBD of the upper sphere first (only 2 unknowns: wall normal & contact normal), then solve the lower sphere." },

  // Module 2 (12)
  { m: 2, tag: "Friction", q: "When is F = μ<sub>s</sub> N valid?", a: "ONLY at impending motion! At rest below threshold, static friction equals applied driving force (F < μ<sub>s</sub> N)." },
  { m: 2, tag: "Friction", q: "Angle of Friction φ vs Angle of Repose α?", a: "tanφ = μ<sub>s</sub> and tanα = μ<sub>s</sub>, so Angle of Repose α equals Angle of Friction φ." },
  { m: 2, tag: "Ladders", q: "Direction of friction on a ladder leaning against a wall?", a: "Floor friction F<sub>A</sub> points toward the wall (opposing outward slip); wall friction F<sub>B</sub> points upward (opposing downward slip)." },
  { m: 2, tag: "Wedges", q: "Why does wedge friction reverse on lowering vs raising?", a: "Friction always opposes impending relative motion between wedge and block." },
  { m: 2, tag: "Centroid", q: "Centroid of a triangle of height h from its base?", a: "ȳ = <span class='frac'><span class='num'>h</span><span class='den'>3</span></span> from the base (2<span class='frac'><span class='num'>h</span><span class='den'>3</span></span> from the apex)." },
  { m: 2, tag: "Centroid", q: "Centroid of a semicircle of radius R from diameter?", a: "ȳ = <span class='frac'><span class='num'>4R</span><span class='den'>3π</span></span> ≈ 0.4244 R." },
  { m: 2, tag: "Centroid", q: "How are holes/cut-outs handled in composite centroids?", a: "Assign a negative area (−A<sub>i</sub>) to the cut-out in x̄ = <span class='frac'><span class='num'>ΣA<sub>i</sub>x<sub>i</sub></span><span class='den'>ΣA<sub>i</sub></span></span> and ȳ = <span class='frac'><span class='num'>ΣA<sub>i</sub>y<sub>i</sub></span><span class='den'>ΣA<sub>i</sub></span></span>." },
  { m: 2, tag: "MOI", q: "Rectangle I<sub>G</sub> and I<sub>base</sub>?", a: "I<sub>Gxx</sub> = <span class='frac'><span class='num'>bh³</span><span class='den'>12</span></span>; I<sub>base</sub> = <span class='frac'><span class='num'>bh³</span><span class='den'>3</span></span>." },
  { m: 2, tag: "MOI", q: "Triangle I<sub>G</sub> and I<sub>base</sub>?", a: "I<sub>Gxx</sub> = <span class='frac'><span class='num'>bh³</span><span class='den'>36</span></span>; I<sub>base</sub> = <span class='frac'><span class='num'>bh³</span><span class='den'>12</span></span>." },
  { m: 2, tag: "Theorems", q: "State Parallel Axis Theorem.", a: "I<sub>AB</sub> = I<sub>G</sub> + A·d², where d is the perpendicular distance between centroidal axis G and parallel axis AB." },
  { m: 2, tag: "Theorems", q: "State Perpendicular Axis Theorem & Gyration.", a: "I<sub>zz</sub> = I<sub>xx</sub> + I<sub>yy</sub> (for planar lamina); Radius of gyration k = <span class='sqrt'><span class='rad'>√</span><span class='radicand'><span class='frac'><span class='num'>I</span><span class='den'>A</span></span></span></span>." },
  { m: 2, tag: "Mass MOI", q: "Mass MOI of Thin Ring, Solid Disc, Solid Sphere?", a: "Ring: mR² | Solid Disc: ½mR² | Solid Sphere: ⅖mR²." },

  // Module 3 (12)
  { m: 3, tag: "Kinematics", q: "Differential relations of rectilinear motion?", a: "v = <span class='frac'><span class='num'>ds</span><span class='den'>dt</span></span>, a = <span class='frac'><span class='num'>dv</span><span class='den'>dt</span></span> = <span class='frac'><span class='num'>d²s</span><span class='den'>dt²</span></span> = v(<span class='frac'><span class='num'>dv</span><span class='den'>ds</span></span>)." },
  { m: 3, tag: "Graphs", q: "What does area under the v–t curve represent?", a: "Change in displacement Δs = ∫ v dt." },
  { m: 3, tag: "SUVAT", q: "Distance traveled in the nth second?", a: "s<sub>n</sub> = u + a(n − ½)." },
  { m: 3, tag: "Kinetics", q: "Braking distance on a flat road with friction μ<sub>k</sub>?", a: "a = −μ<sub>k</sub> g, so stopping distance s = <span class='frac'><span class='num'>u²</span><span class='den'>2μ<sub>k</sub>g</span></span>." },
  { m: 3, tag: "D'Alembert", q: "State D'Alembert's Principle.", a: "ΣF − ma = 0: adding a fictitious inertia force (−ma) opposite to acceleration converts dynamics into static equilibrium." },
  { m: 3, tag: "Lifts", q: "Apparent weight R in an elevator accelerating UP vs DOWN?", a: "Up (+a): R = m(g + a). Down (−a): R = m(g − a)." },
  { m: 3, tag: "Lifts", q: "What happens if elevator cable snaps (a = g ↓)?", a: "R = m(g − g) = 0 (complete weightlessness)." },
  { m: 3, tag: "Atwood", q: "Atwood machine acceleration & tension (m<sub>1</sub> > m<sub>2</sub>)?", a: "a = <span class='frac'><span class='num'>(m<sub>1</sub> − m<sub>2</sub>)g</span><span class='den'>m<sub>1</sub> + m<sub>2</sub></span></span>;  T = <span class='frac'><span class='num'>2m<sub>1</sub>m<sub>2</sub>g</span><span class='den'>m<sub>1</sub> + m<sub>2</sub></span></span>." },
  { m: 3, tag: "Pulleys", q: "Table mass m<sub>1</sub> (friction μ) + hanging mass m<sub>2</sub>?", a: "a = <span class='frac'><span class='num'>(m<sub>2</sub> − μm<sub>1</sub>)g</span><span class='den'>m<sub>1</sub> + m<sub>2</sub></span></span>." },
  { m: 3, tag: "Pulleys", q: "Movable pulley string constraint ratio?", a: "If one end is fixed and the other moves by s<sub>A</sub>, the movable pulley moves s<sub>B</sub> = <span class='frac'><span class='num'>s<sub>A</sub></span><span class='den'>2</span></span> (and a<sub>B</sub> = <span class='frac'><span class='num'>a<sub>A</sub></span><span class='den'>2</span></span>)." },
  { m: 3, tag: "Calculus", q: "When is v = u + at INVALID?", a: "Whenever acceleration a(t) varies with time or position — you must integrate a dt or v dv = a ds!" },
  { m: 3, tag: "Echo/Well", q: "Total time to hear splash when dropping stone down well depth h?", a: "t<sub>total</sub> = <span class='sqrt'><span class='rad'>√</span><span class='radicand'><span class='frac'><span class='num'>2h</span><span class='den'>g</span></span></span></span> + <span class='frac'><span class='num'>h</span><span class='den'>v<sub>sound</sub></span></span>." },

  // Module 4 (12)
  { m: 4, tag: "Curvilinear", q: "Tangential vs Normal acceleration?", a: "a<sub>t</sub> = <span class='frac'><span class='num'>dv</span><span class='den'>dt</span></span> (along tangent, changes speed); a<sub>n</sub> = <span class='frac'><span class='num'>v²</span><span class='den'>ρ</span></span> (toward center, changes direction)." },
  { m: 4, tag: "Curvilinear", q: "Maximum safe speed on a flat curve of radius ρ?", a: "v<sub>max</sub> = <span class='sqrt'><span class='rad'>√</span><span class='radicand'>μ<sub>s</sub> g ρ</span></span>." },
  { m: 4, tag: "Projectile", q: "Time of flight T & Max height H on level ground?", a: "T = <span class='frac'><span class='num'>2u sinα</span><span class='den'>g</span></span>;  H = <span class='frac'><span class='num'>u² sin²α</span><span class='den'>2g</span></span>." },
  { m: 4, tag: "Projectile", q: "Horizontal Range R & angle for max range?", a: "R = <span class='frac'><span class='num'>u² sin(2α)</span><span class='den'>g</span></span>; maximum at α = 45° (R<sub>max</sub> = <span class='frac'><span class='num'>u²</span><span class='den'>g</span></span>)." },
  { m: 4, tag: "Projectile", q: "Equation of projectile trajectory y(x)?", a: "y = x tanα − <span class='frac'><span class='num'>g x²</span><span class='den'>2u² cos²α</span></span>." },
  { m: 4, tag: "Projectile", q: "Why do α and (90° − α) give equal horizontal range?", a: "Because sin(2(90° − α)) = sin(180° − 2α) = sin(2α)." },
  { m: 4, tag: "Rotation", q: "Convert speed N (RPM) to angular velocity ω (rad/s)?", a: "ω = <span class='frac'><span class='num'>2πN</span><span class='den'>60</span></span>." },
  { m: 4, tag: "Rotation", q: "Link linear rim motion to angular motion?", a: "s = rθ,  v = rω,  a<sub>t</sub> = rα,  a<sub>n</sub> = rω²." },
  { m: 4, tag: "Rotation", q: "How many radians in 400 revolutions?", a: "θ = 400 × 2π = 800π ≈ 2513.27 rad." },
  { m: 4, tag: "Torque", q: "Newton's 2nd Law for fixed-axis rotation?", a: "ΣM<sub>G</sub> = I<sub>G</sub> α, where I<sub>G</sub> = m k² (or ½mR² for a solid drum)." },
  { m: 4, tag: "Hoisting", q: "Coupled equation for drum (I<sub>d</sub>, R) lifting load m<sub>L</sub> under torque τ?", a: "τ − m<sub>L</sub> g R = (I<sub>d</sub> + m<sub>L</sub> R²) α, with load accel a = Rα and T = m<sub>L</sub>(g + a)." },
  { m: 4, tag: "Work-Energy", q: "Rotational work-energy theorem?", a: "τ · θ = ½ I (ω<sub>2</sub>² − ω<sub>1</sub>²)." }
];
