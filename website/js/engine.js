'use strict';

    // Helper for clean stacked vertical fractions
    function F(n, d) {
      return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
    }

    // =========================================================================
    // 1. EXHAUSTIVE MODULE NOTES (PLAIN-TEXT UNICODE COPY + STACKED FRACTIONS)
    // =========================================================================
    var MODULES_DATA = {
      1: {
        num: 1,
        title: 'Statics, Force Vectors & Equilibrium',
        hours: '9 Contact Hours • CO1',
        summary: '3D space vectors, directional cosines, parallelogram & polygon laws, moments, couples, Varignon’s theorem, free-body diagrams, Lami’s theorem, and statically determinate beam reactions.',
        topics: [
          {
            id: 'm1-t1',
            labId: 1,
            title: '1.1 3D Forces in Space, Unit Vectors & Directional Cosines',
            formulaHtml: '<b>F</b> = |F| · <b>u</b><sub>AB</sub> = |F| · ' + F('Δx <b>i</b> + Δy <b>j</b> + Δz <b>k</b>', '√(Δx² + Δy² + Δz²)'),
            copyText: 'F⃗ = |F| · (Δx î + Δy ĵ + Δz k̂) / √(Δx² + Δy² + Δz²)\ncos α = Fₓ / F,  cos β = Fᵧ / F,  cos γ = F₂ / F\ncos²α + cos²β + cos²γ = 1\nM⃗_O = r⃗ × F⃗',
            notes: [
              '<strong>Position & Unit Vector:</strong> For a force directed from A(x<sub>1</sub>, y<sub>1</sub>, z<sub>1</sub>) to B(x<sub>2</sub>, y<sub>2</sub>, z<sub>2</sub>), the displacement vector is <b>r</b><sub>AB</sub> = (x<sub>2</sub> − x<sub>1</sub>)<b>i</b> + (y<sub>2</sub> − y<sub>1</sub>)<b>j</b> + (z<sub>2</sub> − z<sub>1</sub>)<b>k</b>.',
              '<strong>Directional Cosines:</strong> cos α = ' + F('F<sub>x</sub>', 'F') + ', cos β = ' + F('F<sub>y</sub>', 'F') + ', cos γ = ' + F('F<sub>z</sub>', 'F') + ', satisfying cos<sup>2</sup>α + cos<sup>2</sup>β + cos<sup>2</sup>γ = 1.',
              '<strong>3D Moment About Origin:</strong> <b>M</b><sub>O</sub> = <b>r</b> &times; <b>F</b> = (yF<sub>z</sub> − zF<sub>y</sub>)<b>i</b> − (xF<sub>z</sub> − zF<sub>x</sub>)<b>j</b> + (xF<sub>y</sub> − yF<sub>x</sub>)<b>k</b>.'
            ]
          },
          {
            id: 'm1-t2',
            labId: 2,
            title: '1.2 2D Force Systems, Parallelogram Law & Resultants',
            formulaHtml: 'R = √[(∑F<sub>x</sub>)<sup>2</sup> + (∑F<sub>y</sub>)<sup>2</sup>], &nbsp; θ = tan<sup>−1</sup>' + F('|∑F<sub>y</sub>|', '|∑F<sub>x</sub>|'),
            copyText: 'R = √[(∑Fₓ)² + (∑Fᵧ)²],  θ = tan⁻¹(|∑Fᵧ| / |∑Fₓ|)\nParallelogram Law: R = √(P² + Q² + 2PQ cos α),  tan θ = (Q sin α) / (P + Q cos α)',
            notes: [
              '<strong>Parallelogram Law:</strong> Two concurrent forces P and Q at angle α yield resultant R = √(P<sup>2</sup> + Q<sup>2</sup> + 2PQ cos α) inclined at tan θ = ' + F('Q sin α', 'P + Q cos α') + ' to P.',
              '<strong>Rectangular Resolution:</strong> Resolve every inclined force along X and Y axes (F<sub>x</sub> = F cos θ, F<sub>y</sub> = F sin θ) and sum algebraically.',
              '<strong>Quadrant Determination:</strong> Always check the algebraic signs of ∑F<sub>x</sub> and ∑F<sub>y</sub> before stating the direction of R.'
            ]
          },
          {
            id: 'm1-t3',
            labId: 3,
            title: '1.3 Moments, Couples & Varignon’s Theorem',
            formulaHtml: 'M<sub>O</sub>(R) = ∑M<sub>O</sub>(F<sub>i</sub>) = x · ∑F<sub>y</sub> − y · ∑F<sub>x</sub>',
            copyText: 'Varignon’s Theorem: M_O(R) = ∑M_O(Fᵢ) = x·∑Fᵧ − y·∑Fₓ\nCouple Moment: M = F · d (free vector)',
            notes: [
              '<strong>Varignon’s Theorem:</strong> The algebraic sum of moments of a system of coplanar forces about any point O equals the moment of their resultant R about the same point O.',
              '<strong>Properties of a Couple:</strong> Two equal, opposite, non-collinear parallel forces form a couple with moment M = F · d. A couple produces pure rotation with zero resultant translational force.',
              '<strong>Equivalent Force-Couple System:</strong> Any force F at A can be shifted to B by introducing a couple M = F · d.'
            ]
          },
          {
            id: 'm1-t4',
            labId: 4,
            title: '1.4 Static Equilibrium, FBD & Lami’s Theorem',
            formulaHtml: F('P', 'sin α') + ' = ' + F('Q', 'sin β') + ' = ' + F('R', 'sin γ') + ' &nbsp;|&nbsp; ∑F<sub>x</sub> = 0, ∑F<sub>y</sub> = 0, ∑M = 0',
            copyText: 'Lami’s Theorem: P / sin α = Q / sin β = R / sin γ\nEquilibrium Equations: ∑Fₓ = 0, ∑Fᵧ = 0, ∑M = 0',
            notes: [
              '<strong>Free-Body Diagram (FBD):</strong> Isolate the body from all supports and replace contacts with reactive forces: tension T along strings, normal reaction N perpendicular to smooth surfaces, and self-weight W vertically downward.',
              '<strong>Lami’s Theorem Conditions:</strong> Valid strictly for <strong>three coplanar, concurrent, non-collinear forces</strong> in equilibrium (all pointing away from or all toward the joint).'
            ]
          },
          {
            id: 'm1-t5',
            labId: 5,
            title: '1.5 Support Reactions of Statically Determinate Beams',
            formulaHtml: 'UDL: W = w · L at ' + F('L', '2') + ' &nbsp;|&nbsp; UVL: W = ' + F('1', '2') + ' w · L at ' + F('2L', '3'),
            copyText: 'UDL Load: W = w·L acting at L/2\nUVL Load: W = (1/2)w·L acting at 2L/3 from apex\nSupports: Roller = 1 reaction, Hinge = 2 reactions, Fixed = 3 reactions',
            notes: [
              '<strong>Support Types:</strong> Roller support offers 1 normal reaction (R<sub>n</sub>); Pin/Hinge offers 2 perpendicular reactions (H<sub>x</sub>, V<sub>y</sub>); Fixed support offers 3 reactions (H<sub>x</sub>, V<sub>y</sub>, M).',
              '<strong>Solution Strategy:</strong> Convert distributed loads (UDL/UVL) into equivalent point loads at their centroids, then take ∑M = 0 at the hinge first to isolate the roller reaction.'
            ]
          }
        ]
      },
      2: {
        num: 2,
        title: 'Coulomb Friction, Centroid & Moment of Inertia',
        hours: '9 Contact Hours • CO2 & CO3',
        summary: 'Dry Coulomb friction, cone of friction, blocks on inclined planes, wedge and ladder friction, centroids of composite areas, Parallel & Perpendicular Axis Theorems, and mass MOI.',
        topics: [
          {
            id: 'm2-t1',
            labId: 6,
            title: '2.1 Laws of Coulomb Friction & Inclined Planes',
            formulaHtml: 'f<sub>max</sub> = μ<sub>s</sub> · N, &nbsp; tan φ = μ<sub>s</sub>, &nbsp; P<sub>up</sub> = ' + F('W sin(θ + φ)', 'cos(α − φ)'),
            copyText: 'f_max = μₛ · N,  tan φ = μₛ\nEffort Up Incline: P_up = W sin(θ + φ) / cos(α − φ)\nEffort Down Incline: P_dn = W sin(θ − φ) / cos(α + φ)',
            notes: [
              '<strong>Limiting & Kinetic Friction:</strong> Static friction adjusts up to f<sub>max</sub> = μ<sub>s</sub>N; once sliding starts, kinetic friction drops to f<sub>k</sub> = μ<sub>k</sub>N (μ<sub>k</sub> &lt; μ<sub>s</sub>).',
              '<strong>Angle of Repose:</strong> The maximum incline angle θ<sub>max</sub> at which a block remains at rest under gravity alone equals the angle of static friction (θ<sub>max</sub> = φ).'
            ]
          },
          {
            id: 'm2-t2',
            labId: 7,
            title: '2.2 Ladder & Wedge Friction Equilibrium',
            formulaHtml: '∑F<sub>x</sub> = 0 &rArr; N<sub>w</sub> = μ<sub>f</sub> N<sub>f</sub> &nbsp;|&nbsp; ∑F<sub>y</sub> = 0 &rArr; N<sub>f</sub> + μ<sub>w</sub> N<sub>w</sub> = ∑W',
            copyText: 'Ladder Impending Slip: N_w = μ_f · N_f,  N_f + μ_w · N_w = ∑W,  ∑M_A = 0',
            notes: [
              '<strong>Impending Slip Direction:</strong> When a ladder slips downward, the foot moves outward (so floor friction f<sub>f</sub> = μ<sub>f</sub>N<sub>f</sub> acts inward) and the top slides down (so wall friction f<sub>w</sub> = μ<sub>w</sub>N<sub>w</sub> acts upward).',
              '<strong>Moment Equation:</strong> Taking ∑M<sub>A</sub> = 0 about the ladder foot eliminates both N<sub>f</sub> and f<sub>f</sub> directly.'
            ]
          },
          {
            id: 'm2-t3',
            labId: 8,
            title: '2.3 Centroid of Composite Plane Areas',
            formulaHtml: 'x̄ = ' + F('∑(A<sub>i</sub> x<sub>i</sub>)', '∑A<sub>i</sub>') + ', &nbsp; ȳ = ' + F('∑(A<sub>i</sub> y<sub>i</sub>)', '∑A<sub>i</sub>') + ', &nbsp; ȳ<sub>semi</sub> = ' + F('4R', '3π'),
            copyText: 'x̄ = ∑(Aᵢ xᵢ) / ∑Aᵢ,  ȳ = ∑(Aᵢ yᵢ) / ∑Aᵢ\nTriangle ȳ = h/3 from base,  Semicircle ȳ = 4R/(3π) from diameter',
            notes: [
              '<strong>Composite Tabular Method:</strong> Divide T, I, L, or C sections into standard rectangles, triangles, and circles. Treat cutouts/holes as negative areas (−A<sub>i</sub>).',
              '<strong>Symmetry Rule:</strong> If a section has an axis of symmetry, its centroid lies directly on that axis.'
            ]
          },
          {
            id: 'm2-t4',
            labId: 9,
            title: '2.4 Area Moment of Inertia & Axis Theorems',
            formulaHtml: 'I<sub>xx</sub> = I<sub>G</sub> + A · d<sup>2</sup>, &nbsp; I<sub>zz</sub> = I<sub>xx</sub> + I<sub>yy</sub>, &nbsp; k = √' + F('I', 'A'),
            copyText: 'Parallel Axis Theorem: I_xx = I_G + A·d²\nPerpendicular Axis Theorem: I_zz = I_xx + I_yy\nRadius of Gyration: k = √(I / A)',
            notes: [
              '<strong>Parallel Axis Theorem:</strong> I<sub>AB</sub> = I<sub>G</sub> + A d<sup>2</sup>, where I<sub>G</sub> MUST be the centroidal moment of inertia and d is the perpendicular shift between parallel axes.',
              '<strong>Standard Values:</strong> Rectangle I<sub>G</sub> = ' + F('bh<sup>3</sup>', '12') + '; Triangle I<sub>G</sub> = ' + F('bh<sup>3</sup>', '36') + '; Circle I<sub>G</sub> = ' + F('πR<sup>4</sup>', '4') + '.'
            ]
          },
          {
            id: 'm2-t5',
            labId: 10,
            title: '2.5 Mass Moment of Inertia & Rolling Down Inclines',
            formulaHtml: 'I<sub>disc</sub> = ' + F('1', '2') + ' MR<sup>2</sup>, &nbsp; I<sub>ring</sub> = MR<sup>2</sup>, &nbsp; a<sub>roll</sub> = ' + F('g sin θ', '1 + ' + F('I<sub>G</sub>', 'MR<sup>2</sup>')),
            copyText: 'Mass MOI: I_disc = (1/2)MR²,  I_ring = MR²,  I_sphere = (2/5)MR²\nRolling Acceleration Down Incline: a = g sin θ / (1 + I_G / MR²)',
            notes: [
              '<strong>Rolling Race Comparison:</strong> On an incline of angle θ, a solid disc accelerates at a<sub>disc</sub> = ' + F('2', '3') + ' g sin θ whereas a thin ring accelerates slower at a<sub>ring</sub> = ' + F('1', '2') + ' g sin θ because more mass is concentrated at the rim.',
              '<strong>No-Slip Rolling Condition:</strong> v<sub>G</sub> = R · ω and a<sub>G</sub> = R · α.'
            ]
          }
        ]
      },
      3: {
        num: 3,
        title: 'Dynamics: Rectilinear Kinematics & Kinetics',
        hours: '9 Contact Hours • CO4',
        summary: 'Rectilinear motion with uniform and variable acceleration, motion curves (s-t, v-t, a-t), Newton’s second law, D’Alembert’s principle, elevators, and connected pulley systems.',
        topics: [
          {
            id: 'm3-t1',
            labId: 11,
            title: '3.1 Rectilinear Kinematics & Motion Graphs',
            formulaHtml: 'v = ' + F('ds', 'dt') + ', &nbsp; a = ' + F('dv', 'dt') + ' = v ' + F('dv', 'ds'),
            copyText: 'v = ds/dt,  a = dv/dt = v(dv/ds)\nUniform Acceleration: v = u + at,  s = ut + (1/2)at²,  v² = u² + 2as',
            notes: [
              '<strong>Variable Acceleration Calculus:</strong> Integrate a(t) to get v(t) and s(t); use a = v(' + F('dv', 'ds') + ') when acceleration is given as a function of displacement s.',
              '<strong>Graphical Integration:</strong> Area under the a-t curve gives Δv; area under the v-t curve gives net displacement Δs.'
            ]
          },
          {
            id: 'm3-t2',
            labId: 12,
            title: '3.2 Rectilinear Kinetics (Newton’s Second Law)',
            formulaHtml: '∑F<sub>x</sub> = m · a<sub>x</sub> &rArr; P cos α − μ<sub>k</sub>(mg − P sin α) = m · a',
            copyText: '∑Fₓ = m · aₓ\nHorizontal Pull at Angle α: P cos α − μₖ(mg − P sin α) = m · a',
            notes: [
              '<strong>Normal Reaction Coupling:</strong> An upward inclined pull P at angle α reduces normal reaction to N = mg − P sin α, thereby reducing kinetic friction f<sub>k</sub> = μ<sub>k</sub>N.'
            ]
          },
          {
            id: 'm3-t3',
            labId: 13,
            title: '3.3 D’Alembert’s Principle & Elevator Dynamics',
            formulaHtml: '∑F<sub>real</sub> − m · a = 0 &nbsp;|&nbsp; Lift Floor: R = m(g &plusmn; a)',
            copyText: 'D’Alembert’s Principle: ∑F_real − m·a = 0\nElevator Floor Reaction: R = m(g + a) accelerating up, R = m(g − a) accelerating down',
            notes: [
              '<strong>Dynamic Equilibrium:</strong> Introducing the fictitious inertia force F<sub>i</sub> = −m·a opposite to acceleration converts a dynamics problem into static equilibrium (∑F = 0).',
              '<strong>Apparent Weight:</strong> Cable tension/floor reaction increases to m(g + a) when accelerating upward and drops to m(g − a) when accelerating downward.'
            ]
          },
          {
            id: 'm3-t4',
            labId: 14,
            title: '3.4 Connected Bodies & Complex Pulley Constraints',
            formulaHtml: '∑(T<sub>i</sub> · Δx<sub>i</sub>) = 0 &rArr; a<sub>free end</sub> = n · a<sub>load</sub>',
            copyText: 'Virtual Work String Constraint: ∑(Tᵢ · aᵢ) = 0\nSingle Movable Pulley: a_A = 2 · a_B,  3-Pulley Tackle: a_effort = 3 · a_load',
            notes: [
              '<strong>String Length Invariance:</strong> Differentiate total rope length twice with respect to time to relate block accelerations.',
              '<strong>Mechanical Advantage vs. Acceleration:</strong> If n rope segments support a movable pulley block, its upward acceleration is ' + F('1', 'n') + ' times the free-end acceleration.'
            ]
          }
        ]
      },
      4: {
        num: 4,
        title: 'Curvilinear Motion & Rigid Body Rotation',
        hours: '9 Contact Hours • CO4 & CO5',
        summary: 'Curvilinear motion in rectangular and normal-tangential (n-t) coordinates, radius of curvature, projectile motion subcases, and kinematics & kinetics of rigid body rotation.',
        topics: [
          {
            id: 'm4-t1',
            labId: 15,
            title: '4.1 Curvilinear Motion in Normal-Tangential (n-t) Coordinates',
            formulaHtml: 'a<sub>t</sub> = ' + F('dv', 'dt') + ', &nbsp; a<sub>n</sub> = ' + F('v<sup>2</sup>', 'ρ') + ', &nbsp; |a| = √(a<sub>t</sub><sup>2</sup> + a<sub>n</sub><sup>2</sup>)',
            copyText: 'a_t = dv/dt,  a_n = v² / ρ,  |a| = √(a_t² + a_n²)\nRadius of Curvature: ρ = [1 + (dy/dx)²]^(3/2) / |d²y/dx²|',
            notes: [
              '<strong>Physical Meaning:</strong> Tangential acceleration a<sub>t</sub> changes speed magnitude along the tangent, while normal (centripetal) acceleration a<sub>n</sub> = ' + F('v<sup>2</sup>', 'ρ') + ' bends the velocity vector toward the center of curvature C.',
              '<strong>Curvature Relation:</strong> Curvature κ = ' + F('1', 'ρ') + '; smaller radius ρ produces sharper bending and higher normal acceleration.'
            ]
          },
          {
            id: 'm4-t2',
            labId: 16,
            title: '4.2 Projectile Motion & Inclined Plane Subcases',
            formulaHtml: 'y = x tan θ − ' + F('g x<sup>2</sup>', '2u<sup>2</sup> cos<sup>2</sup>θ') + ', &nbsp; R<sub>inc</sub> = ' + F('u<sup>2</sup> sin 2α', 'g cos β') + ' (max)',
            copyText: 'Trajectory: y = x tan θ − (g x²) / (2u² cos²θ)\nLevel Ground: T = 2u sin θ / g,  H = u² sin²θ / (2g),  R = u² sin(2θ) / g\nBuilding Top (Half-Projectile): t = √(2h/g),  R = u √(2h/g)',
            notes: [
              '<strong>Subcase A (Ground-to-Ground):</strong> Maximum horizontal range R<sub>max</sub> = ' + F('u<sup>2</sup>', 'g') + ' occurs at θ = 45°.',
              '<strong>Subcase B (Building Top Half-Projectile):</strong> Horizontal launch from height h gives flight time t = √' + F('2h', 'g') + ' and horizontal range R = u√' + F('2h', 'g') + '.',
              '<strong>Subcases C &amp; D (Up &amp; Down Inclined Plane):</strong> Resolve g into g cos β perpendicular to incline and g sin β parallel to incline; maximum range occurs at α = ' + F('π', '4') + ' &mp; ' + F('β', '2') + '.'
            ]
          },
          {
            id: 'm4-t3',
            labId: 17,
            title: '4.3 Kinematics of Fixed-Axis Rigid Body Rotation',
            formulaHtml: 'ω = ' + F('2πN', '60') + ', &nbsp; ω = ω<sub>0</sub> + αt, &nbsp; θ = ω<sub>0</sub>t + ' + F('1', '2') + 'αt<sup>2</sup>',
            copyText: 'ω = 2πN / 60,  ω = ω₀ + αt,  θ = ω₀t + (1/2)αt²,  ω² = ω₀² + 2αθ\nRim Point: v = rω,  a_t = rα,  a_n = rω²',
            notes: [
              '<strong>Angular-Linear Coupling:</strong> Every point at radius r on a rotating wheel has tangential speed v = rω, tangential acceleration a<sub>t</sub> = rα, and normal acceleration a<sub>n</sub> = rω<sup>2</sup>.'
            ]
          },
          {
            id: 'm4-t4',
            labId: 18,
            title: '4.4 Kinetics of Rigid Body Rotation Under Constant Moment',
            formulaHtml: '∑M<sub>O</sub> = I<sub>O</sub> · α = (M k<sup>2</sup>) · α, &nbsp; T − m<sub>load</sub> g = m<sub>load</sub> (R · α)',
            copyText: '∑M_O = I_O · α = (M k²) · α\nHoisting Drum + Hanging Load: τ − T·R = I_drum · α,  T − m_load·g = m_load·(R·α)',
            notes: [
              '<strong>Coupled Drum &amp; Load:</strong> For a flywheel/drum of inertia I<sub>O</sub> unwinding a mass m, the net shaft torque τ − T·R equals I<sub>O</sub>α while rope tension T accelerates the hanging load at a = Rα.'
            ]
          }
        ]
      }
    };

    // =========================================================================
    // 2. FORMULA MAP DATA (2x2 GRID PER MODULE)
    // =========================================================================
    var FORMULA_GRIDS = [
      {
        mod: 1,
        title: 'Module 1: Statics, Force Vectors & Equilibrium',
        cells: [
          {
            head: '1.1 3D Forces in Space & Unit Vectors',
            eq: '<b>F</b> = |F| · ' + F('Δx <b>i</b> + Δy <b>j</b> + Δz <b>k</b>', '√(Δx² + Δy² + Δz²)'),
            bullets: [
              'Direction Cosines: cos α = ' + F('F<sub>x</sub>', 'F') + ', cos β = ' + F('F<sub>y</sub>', 'F') + ', cos γ = ' + F('F<sub>z</sub>', 'F'),
              'Identity: cos<sup>2</sup>α + cos<sup>2</sup>β + cos<sup>2</sup>γ = 1',
              '3D Moment: <b>M</b><sub>O</sub> = <b>r</b> &times; <b>F</b> (determinant expansion)'
            ]
          },
          {
            head: '1.2 2D Resultants & Varignon’s Theorem',
            eq: 'R = √[(∑F<sub>x</sub>)<sup>2</sup> + (∑F<sub>y</sub>)<sup>2</sup>], &nbsp; θ = tan<sup>−1</sup>' + F('|∑F<sub>y</sub>|', '|∑F<sub>x</sub>|'),
            bullets: [
              'Varignon’s Theorem: M<sub>O</sub>(R) = ∑M<sub>O</sub>(F<sub>i</sub>) = F<sub>y</sub>·x − F<sub>x</sub>·y',
              'Couple Moment: M = F · d (free vector; pure rotation)',
              'Verify quadrant signs of ∑F<sub>x</sub> and ∑F<sub>y</sub>'
            ]
          },
          {
            head: '1.3 Static Equilibrium & Lami’s Theorem',
            eq: F('P', 'sin α') + ' = ' + F('Q', 'sin β') + ' = ' + F('R', 'sin γ') + ' &nbsp;|&nbsp; ∑F<sub>x</sub> = 0, ∑F<sub>y</sub> = 0',
            bullets: [
              'Applies ONLY to 3 coplanar, concurrent forces in equilibrium',
              'All 3 vectors must point away from or toward the joint',
              'Two-force member: equal, opposite, collinear forces'
            ]
          },
          {
            head: '1.4 Beam Support Reactions & Loads',
            eq: 'UDL: W = w·L at ' + F('L', '2') + ' &nbsp;|&nbsp; UVL: W = ' + F('1', '2') + 'w·L at ' + F('2L', '3'),
            bullets: [
              'Roller: 1 normal reaction (R<sub>n</sub>); Hinge: 2 reactions (H<sub>x</sub>, V<sub>y</sub>)',
              'Fixed Support: 3 reactions (H<sub>x</sub>, V<sub>y</sub>, moment M)',
              'Take ∑M = 0 at hinge first to solve roller reaction directly'
            ]
          }
        ]
      },
      {
        mod: 2,
        title: 'Module 2: Coulomb Friction, Centroid & MOI',
        cells: [
          {
            head: '2.1 Coulomb Friction & Inclined Planes',
            eq: 'f<sub>max</sub> = μ<sub>s</sub> · N, &nbsp; tan φ = μ<sub>s</sub>, &nbsp; P<sub>up</sub> = ' + F('W sin(θ + φ)', 'cos(α − φ)'),
            bullets: [
              'Effort Down Incline: P<sub>dn</sub> = ' + F('W sin(θ − φ)', 'cos(α + φ)'),
              'Angle of Repose: θ<sub>max</sub> = φ (impending slip under gravity)',
              'Kinetic Friction: f<sub>k</sub> = μ<sub>k</sub> · N (μ<sub>k</sub> &lt; μ<sub>s</sub>)'
            ]
          },
          {
            head: '2.2 Ladder & Wedge Friction Equilibrium',
            eq: 'N<sub>w</sub> = μ<sub>f</sub> N<sub>f</sub> &nbsp;|&nbsp; N<sub>f</sub> + μ<sub>w</sub> N<sub>w</sub> = ∑W &nbsp;|&nbsp; ∑M<sub>A</sub> = 0',
            bullets: [
              'Impending slip: base friction acts inward; wall friction acts up',
              'Take moments about ladder foot A to eliminate N<sub>f</sub> and f<sub>f</sub>',
              'Wedge: draw separate FBDs for wedge and lifted block'
            ]
          },
          {
            head: '2.3 Centroid of Composite Plane Areas',
            eq: 'x̄ = ' + F('∑(A<sub>i</sub> x<sub>i</sub>)', '∑A<sub>i</sub>') + ', &nbsp; ȳ = ' + F('∑(A<sub>i</sub> y<sub>i</sub>)', '∑A<sub>i</sub>'),
            bullets: [
              'Triangle: ȳ = ' + F('h', '3') + ' from base; Semicircle: ȳ = ' + F('4R', '3π'),
              'Treat holes or cutouts as negative areas (−A<sub>i</sub>)',
              'Centroid always lies on any axis of symmetry'
            ]
          },
          {
            head: '2.4 Parallel Axis Theorem & Mass MOI',
            eq: 'I<sub>xx</sub> = I<sub>G</sub> + A·d<sup>2</sup>, &nbsp; I<sub>zz</sub> = I<sub>xx</sub> + I<sub>yy</sub>, &nbsp; k = √' + F('I', 'A'),
            bullets: [
              'Rectangle I<sub>G</sub> = ' + F('bh<sup>3</sup>', '12') + '; Triangle I<sub>G</sub> = ' + F('bh<sup>3</sup>', '36') + '; Circle I<sub>G</sub> = ' + F('πR<sup>4</sup>', '4'),
              'Disc I<sub>G</sub> = ' + F('1', '2') + 'MR<sup>2</sup> (a = ' + F('2', '3') + 'g sin θ); Ring I<sub>G</sub> = MR<sup>2</sup> (a = ' + F('1', '2') + 'g sin θ)'
            ]
          }
        ]
      },
      {
        mod: 3,
        title: 'Module 3: Rectilinear Dynamics & Pulley Systems',
        cells: [
          {
            head: '3.1 Rectilinear Kinematics & Calculus',
            eq: 'v = ' + F('ds', 'dt') + ', &nbsp; a = ' + F('dv', 'dt') + ' = v ' + F('dv', 'ds'),
            bullets: [
              'Uniform Accel: v = u + at, s = ut + ' + F('1', '2') + 'at<sup>2</sup>, v<sup>2</sup> = u<sup>2</sup> + 2as',
              'Area under a-t curve = Δv; area under v-t curve = Δs',
              'Use a = v(' + F('dv', 'ds') + ') when acceleration is a function of position s'
            ]
          },
          {
            head: '3.2 D’Alembert’s Principle & Elevators',
            eq: '∑F<sub>real</sub> − m·a = 0 &nbsp;|&nbsp; Lift Floor: R = m(g &plusmn; a)',
            bullets: [
              'Apply reversed inertia force (−m·a) opposite to acceleration',
              'Use (+a) accelerating upward; (−a) accelerating downward',
              'Horizontal pull at angle α: N = mg − P sin α'
            ]
          },
          {
            head: '3.3 Movable Pulley String Constraints',
            eq: '∑(T<sub>i</sub> · Δx<sub>i</sub>) = 0 &rArr; ∑(T<sub>i</sub> · a<sub>i</sub>) = 0',
            bullets: [
              'Single movable pulley (2 rope segments): a<sub>free end</sub> = 2 · a<sub>pulley</sub>',
              '3-Pulley compound tackle (3 segments): a<sub>effort</sub> = 3 · a<sub>load</sub>',
              'Count active tension segments supporting each movable block'
            ]
          },
          {
            head: '3.4 Connected Inclined + Hanging Bodies',
            eq: 'T − m<sub>A</sub> g sin θ − μ<sub>k</sub> m<sub>A</sub> g cos θ = m<sub>A</sub> a<sub>A</sub>',
            bullets: [
              'Hanging movable pulley block B: m<sub>B</sub> g − 2T = m<sub>B</sub> a<sub>B</sub>',
              'Substitute a<sub>A</sub> = 2a<sub>B</sub> to solve tension T and accelerations',
              'Verify direction of motion before assigning kinetic friction sign'
            ]
          }
        ]
      },
      {
        mod: 4,
        title: 'Module 4: Curvilinear, Projectiles & Rotation',
        cells: [
          {
            head: '4.1 Curvilinear Motion (n-t Coordinates)',
            eq: 'a<sub>t</sub> = ' + F('dv', 'dt') + ', &nbsp; a<sub>n</sub> = ' + F('v<sup>2</sup>', 'ρ') + ', &nbsp; |a| = √(a<sub>t</sub><sup>2</sup> + a<sub>n</sub><sup>2</sup>)',
            bullets: [
              'a<sub>t</sub> changes speed magnitude; a<sub>n</sub> acts toward center of curvature',
              'Curvature κ = ' + F('1', 'ρ') + '; smaller ρ causes sharper path bending',
              'Curve y(x): ρ = ' + F('[1 + (dy/dx)<sup>2</sup>]<sup>3/2</sup>', '|d<sup>2</sup>y/dx<sup>2</sup>|')
            ]
          },
          {
            head: '4.2 Projectile Trajectory & Subcases',
            eq: 'y = x tan θ − ' + F('g x<sup>2</sup>', '2u<sup>2</sup> cos<sup>2</sup>θ') + ', &nbsp; R = ' + F('u<sup>2</sup> sin 2θ', 'g'),
            bullets: [
              'Ground-to-Ground: T = ' + F('2u sin θ', 'g') + ', H = ' + F('u<sup>2</sup> sin<sup>2</sup>θ', '2g') + ' (R<sub>max</sub> at 45°)',
              'Building Top (h): t = √' + F('2h', 'g') + ', R = u√' + F('2h', 'g'),
              'Inclined Plane (±β): max range at α = ' + F('π', '4') + ' &mp; ' + F('β', '2')
            ]
          },
          {
            head: '4.3 Kinematics of Fixed-Axis Rotation',
            eq: 'ω = ' + F('2πN', '60') + ', &nbsp; ω = ω<sub>0</sub> + αt, &nbsp; θ = ω<sub>0</sub>t + ' + F('1', '2') + 'αt<sup>2</sup>',
            bullets: [
              'Angular-velocity relation: ω<sup>2</sup> = ω<sub>0</sub><sup>2</sup> + 2αθ',
              'Rim speed: v = rω; tangential accel: a<sub>t</sub> = rα',
              'Normal (centripetal) rim accel: a<sub>n</sub> = rω<sup>2</sup>'
            ]
          },
          {
            head: '4.4 Rotation Under Constant Moment',
            eq: '∑M<sub>O</sub> = I<sub>O</sub> · α = (M k<sup>2</sup>) · α &nbsp;|&nbsp; τ − T·R = I<sub>drum</sub> · α',
            bullets: [
              'Hoisted load coupling: T − m<sub>load</sub> g = m<sub>load</sub> (R · α)',
              'Work done by constant torque: W = τ · θ',
              'Rotational kinetic energy: KE<sub>rot</sub> = ' + F('1', '2') + ' I<sub>O</sub> ω<sup>2</sup>'
            ]
          }
        ]
      }
    ];

    // =========================================================================
    // 3. COMPLETE 2024–2026 PYQ ARCHIVE (WITH DETAILED FBD SVG SOLUTIONS)
    // =========================================================================
    var PYQ_DATA = [
      {
        id: 'pyq-1',
        mod: 1,
        exam: 'KTU Dec 2024',
        topic: '3D Force Vectors & Directional Cosines',
        q: 'A force vector <b>F</b> of magnitude 250 N passes from point A(2, −3, 4) m to point B(8, 5, −6) m. Express <b>F</b> in Cartesian vector form and determine its coordinate direction angles α, β, and γ.',
        steps: [
          '1. Position vector from A to B: <b>r</b><sub>AB</sub> = (8 − 2)<b>i</b> + (5 − (−3))<b>j</b> + (−6 − 4)<b>k</b> = 6<b>i</b> + 8<b>j</b> − 10<b>k</b> m.',
          '2. Magnitude: |<b>r</b><sub>AB</sub>| = √(6<sup>2</sup> + 8<sup>2</sup> + (−10)<sup>2</sup>) = √200 = 14.142 m.',
          '3. Force vector: <b>F</b> = 250 · ' + F('6<b>i</b> + 8<b>j</b> − 10<b>k</b>', '14.142') + ' = <strong>106.07 <b>i</b> + 141.42 <b>j</b> − 176.78 <b>k</b> N</strong>.',
          '4. Direction angles: α = cos<sup>−1</sup>(' + F('6', '14.142') + ') = <strong>64.9°</strong>, β = cos<sup>−1</sup>(' + F('8', '14.142') + ') = <strong>55.5°</strong>, γ = cos<sup>−1</sup>(' + F('−10', '14.142') + ') = <strong>135.0°</strong>.'
        ],
        svg: '<svg viewBox="0 0 320 130" style="width:100%;max-width:320px;display:block;margin:8px auto;"><line x1="60" y1="95" x2="60" y2="20" stroke="#64748b" stroke-width="1.5"/><line x1="60" y1="95" x2="230" y2="95" stroke="#64748b" stroke-width="1.5"/><line x1="60" y1="95" x2="25" y2="120" stroke="#64748b" stroke-width="1.5"/><line x1="60" y1="95" x2="195" y2="38" stroke="#2563eb" stroke-width="2.6"/><polygon points="195,38 184,38 189,46" fill="#2563eb"/><text x="64" y="18" font-size="10" fill="currentColor">Z</text><text x="234" y="98" font-size="10" fill="currentColor">Y</text><text x="16" y="122" font-size="10" fill="currentColor">X</text><text x="128" y="55" font-size="10" font-weight="bold" fill="#2563eb">F = 250 N (u_AB)</text><circle cx="60" cy="95" r="3" fill="#0d9488"/><text x="68" y="108" font-size="9" fill="currentColor">A(2,-3,4) -> B(8,5,-6)</text></svg>'
      },
      {
        id: 'pyq-2',
        mod: 1,
        exam: 'KTU May 2025',
        topic: 'Lami’s Theorem & Smooth Roller Equilibrium',
        q: 'A smooth circular roller of weight W = 600 N and radius r = 200 mm rests against a smooth vertical wall and is supported by a string AB of length 600 mm attached to the wall at B. Find the tension T in the string and wall reaction R<sub>w</sub>.',
        steps: [
          '1. Geometry of right triangle OAB: hypotenuse OB = L + r = 600 + 200 = 800 mm; opposite side OA = r = 200 mm.',
          '2. String inclination with vertical wall: sin θ = ' + F('200', '800') + ' = 0.25 &rArr; θ = <strong>14.48°</strong>.',
          '3. Applying Lami’s Theorem / vertical equilibrium at center O: T cos θ = W &rArr; T = ' + F('600', 'cos 14.48°') + ' = <strong>619.68 N</strong>.',
          '4. Horizontal equilibrium: R<sub>w</sub> = T sin θ = 600 tan 14.48° = <strong>154.92 N</strong>.'
        ],
        svg: '<svg viewBox="0 0 320 140" style="width:100%;max-width:320px;display:block;margin:8px auto;"><rect x="45" y="12" width="10" height="116" fill="#94a3b8" opacity="0.45"/><line x1="55" y1="12" x2="55" y2="128" stroke="#475569" stroke-width="2"/><circle cx="95" cy="92" r="38" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="2"/><line x1="55" y1="22" x2="95" y2="92" stroke="#0d9488" stroke-width="2.2"/><line x1="95" y1="92" x2="95" y2="134" stroke="#2563eb" stroke-width="2"/><line x1="55" y1="92" x2="95" y2="92" stroke="#059669" stroke-width="2" stroke-dasharray="3 2"/><text x="82" y="55" font-size="10" font-weight="bold" fill="#0d9488">T = 619.7 N</text><text x="102" y="132" font-size="10" font-weight="bold" fill="#2563eb">W = 600 N</text><text x="60" y="86" font-size="9" font-weight="bold" fill="#059669">R_w</text></svg>'
      },
      {
        id: 'pyq-3',
        mod: 2,
        exam: 'KTU Dec 2024',
        topic: 'Ladder Friction Equilibrium',
        q: 'A uniform ladder of length 5 m and weight 250 N rests against a rough vertical wall (μ<sub>w</sub> = 0.25) and a rough horizontal floor (μ<sub>f</sub> = 0.35). Find the minimum angle θ with the floor at which the ladder remains in equilibrium without slipping.',
        steps: [
          '1. Horizontal equilibrium (∑F<sub>x</sub> = 0): N<sub>w</sub> = f<sub>f</sub> = 0.35 N<sub>f</sub>.',
          '2. Vertical equilibrium (∑F<sub>y</sub> = 0): N<sub>f</sub> + f<sub>w</sub> = 250 &rArr; N<sub>f</sub> + 0.25(0.35 N<sub>f</sub>) = 250 &rArr; 1.0875 N<sub>f</sub> = 250 &rArr; N<sub>f</sub> = <strong>229.89 N</strong>.',
          '3. Wall normal reaction: N<sub>w</sub> = 0.35 &times; 229.89 = <strong>80.46 N</strong>; wall friction f<sub>w</sub> = 0.25 &times; 80.46 = <strong>20.12 N</strong>.',
          '4. Moments about foot A (∑M<sub>A</sub> = 0): 250(2.5 cos θ) = N<sub>w</sub>(5 sin θ) + f<sub>w</sub>(5 cos θ) &rArr; tan θ = ' + F('625 − 100.6', '402.3') + ' = 1.3035 &rArr; θ<sub>min</sub> = <strong>52.5°</strong>.'
        ],
        svg: '<svg viewBox="0 0 320 140" style="width:100%;max-width:320px;display:block;margin:8px auto;"><line x1="65" y1="15" x2="65" y2="122" stroke="#475569" stroke-width="2.5"/><line x1="65" y1="122" x2="245" y2="122" stroke="#475569" stroke-width="2.5"/><line x1="65" y1="28" x2="185" y2="122" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/><line x1="125" y1="75" x2="125" y2="112" stroke="#0d9488" stroke-width="1.8"/><text x="130" y="102" font-size="9.5" font-weight="bold" fill="#0d9488">W = 250 N</text><text x="155" y="116" font-size="10" font-weight="bold" fill="#2563eb">θ = 52.5°</text><text x="72" y="34" font-size="9" fill="currentColor">N_w, f_w</text></svg>'
      },
      {
        id: 'pyq-4',
        mod: 2,
        exam: 'KTU Dec 2025',
        topic: 'Centroid & Moment of Inertia of T-Section',
        q: 'Determine the centroidal moment of inertia I<sub>xx</sub> of a symmetric T-section having a top flange 120 mm &times; 20 mm and a vertical web 20 mm &times; 100 mm.',
        steps: [
          '1. Areas: Web A<sub>1</sub> = 20 &times; 100 = 2000 mm<sup>2</sup> (y<sub>1</sub> = 50 mm); Flange A<sub>2</sub> = 120 &times; 20 = 2400 mm<sup>2</sup> (y<sub>2</sub> = 110 mm).',
          '2. Centroid from bottom edge: ȳ = ' + F('2000(50) + 2400(110)', '2000 + 2400') + ' = ' + F('364000', '4400') + ' = <strong>82.73 mm</strong>.',
          '3. Web MOI about NA: I<sub>xx1</sub> = ' + F('20 &times; 100<sup>3</sup>', '12') + ' + 2000(82.73 − 50)<sup>2</sup> = 1.667 &times; 10<sup>6</sup> + 2.142 &times; 10<sup>6</sup> = 3.809 &times; 10<sup>6</sup> mm<sup>4</sup>.',
          '4. Flange MOI about NA: I<sub>xx2</sub> = ' + F('120 &times; 20<sup>3</sup>', '12') + ' + 2400(110 − 82.73)<sup>2</sup> = 0.080 &times; 10<sup>6</sup> + 1.785 &times; 10<sup>6</sup> = 1.865 &times; 10<sup>6</sup> mm<sup>4</sup>. Total I<sub>xx</sub> = <strong>5.674 &times; 10<sup>6</sup> mm<sup>4</sup></strong>.'
        ],
        svg: '<svg viewBox="0 0 320 135" style="width:100%;max-width:320px;display:block;margin:8px auto;"><rect x="95" y="18" width="130" height="20" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="1.8"/><rect x="150" y="38" width="20" height="80" fill="rgba(13,148,136,0.18)" stroke="#0d9488" stroke-width="1.8"/><line x1="75" y1="53" x2="245" y2="53" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 3"/><text x="248" y="56" font-size="9.5" font-weight="bold" fill="#059669">NA (ȳ = 82.7 mm)</text></svg>'
      },
      {
        id: 'pyq-5',
        mod: 3,
        exam: 'KTU May 2025',
        topic: 'Connected Inclined & Movable Pulley System',
        q: 'Block A (m<sub>A</sub> = 40 kg) rests on a rough 30° incline (μ<sub>k</sub> = 0.20) and is connected via a light cord over a guide pulley and a movable pulley carrying hanging Block B (m<sub>B</sub> = 60 kg). Find the acceleration of each block and cord tension T.',
        steps: [
          '1. String constraint: Movable pulley B has two vertical rope segments, so displacement x<sub>A</sub> = 2x<sub>B</sub> &rArr; <strong>a<sub>A</sub> = 2a<sub>B</sub></strong>.',
          '2. Equation of motion for Block A moving up the 30° incline: T − 40(9.81)sin 30° − 0.20(40)(9.81)cos 30° = 40 a<sub>A</sub> &rArr; T − 264.16 = 80 a<sub>B</sub>.',
          '3. Equation of motion for Block B moving downward: 60(9.81) − 2T = 60 a<sub>B</sub> &rArr; 588.6 − 2T = 60 a<sub>B</sub>.',
          '4. Solving simultaneously: 588.6 − 2(264.16 + 80 a<sub>B</sub>) = 60 a<sub>B</sub> &rArr; 220 a<sub>B</sub> = 60.28 &rArr; a<sub>B</sub> = <strong>0.274 m/s<sup>2</sup></strong>, a<sub>A</sub> = <strong>0.548 m/s<sup>2</sup></strong>, T = <strong>286.1 N</strong>.'
        ],
        svg: '<svg viewBox="0 0 320 135" style="width:100%;max-width:320px;display:block;margin:8px auto;"><polygon points="35,118 185,118 185,36" fill="rgba(37,99,235,0.08)" stroke="#64748b" stroke-width="1.5"/><rect x="92" y="64" width="30" height="20" transform="rotate(-28 107 74)" fill="#2563eb"/><circle cx="188" cy="34" r="8" fill="none" stroke="#475569" stroke-width="2"/><circle cx="222" cy="76" r="10" fill="none" stroke="#0d9488" stroke-width="2"/><rect x="208" y="92" width="28" height="24" fill="#0d9488"/><line x1="118" y1="68" x2="185" y2="28" stroke="#475569" stroke-width="1.6"/><line x1="196" y1="34" x2="212" y2="76" stroke="#475569" stroke-width="1.6"/><line x1="232" y1="76" x2="232" y2="15" stroke="#475569" stroke-width="1.6"/><text x="65" y="112" font-size="9.5" fill="currentColor">30°</text><text x="242" y="106" font-size="9.5" font-weight="bold" fill="#0d9488">m_B (a_B)</text></svg>'
      },
      {
        id: 'pyq-6',
        mod: 3,
        exam: 'KTU May 2026',
        topic: 'Rectilinear Kinematics with Variable Acceleration',
        q: 'A particle moves along a straight line with acceleration a = (6t − 12) m/s<sup>2</sup>. At t = 0, s = 0 and v = 9 m/s. Find the time when velocity becomes zero and the total distance traveled during the first 4 seconds.',
        steps: [
          '1. Velocity function: v(t) = 9 + &int;(6t − 12) dt = <strong>3t<sup>2</sup> − 12t + 9 m/s</strong>.',
          '2. Setting v(t) = 0: 3(t<sup>2</sup> − 4t + 3) = 0 &rArr; 3(t − 1)(t − 3) = 0 &rArr; velocity vanishes at <strong>t = 1 s</strong> and <strong>t = 3 s</strong>.',
          '3. Position function: s(t) = &int;(3t<sup>2</sup> − 12t + 9) dt = <strong>t<sup>3</sup> − 6t<sup>2</sup> + 9t m</strong>.',
          '4. Positions at turning points: s(0) = 0 m, s(1) = 4 m, s(3) = 0 m, s(4) = 4 m. Total path distance = |4 − 0| + |0 − 4| + |4 − 0| = <strong>12 m</strong>.'
        ],
        svg: '<svg viewBox="0 0 320 120" style="width:100%;max-width:320px;display:block;margin:8px auto;"><line x1="35" y1="65" x2="290" y2="65" stroke="#64748b" stroke-width="1.5"/><path d="M 35 25 Q 115 112 195 65 T 275 25" fill="none" stroke="#2563eb" stroke-width="2.4"/><circle cx="95" cy="65" r="3.5" fill="#059669"/><circle cx="195" cy="65" r="3.5" fill="#059669"/><text x="82" y="55" font-size="9.5" font-weight="bold" fill="#059669">t=1s (v=0)</text><text x="180" y="55" font-size="9.5" font-weight="bold" fill="#059669">t=3s (v=0)</text></svg>'
      },
      {
        id: 'pyq-7',
        mod: 4,
        exam: 'KTU Dec 2025',
        topic: 'Projectile Launched Up an Inclined Plane',
        q: 'A projectile is fired at u = 40 m/s at an angle of 50° with the horizontal up an inclined plane of slope β = 20°. Determine the range R measured along the inclined plane.',
        steps: [
          '1. Launch angle relative to the 20° inclined plane: α = 50° − 20° = <strong>30°</strong>.',
          '2. Gravity components: g<sub>x</sub> = −g sin 20° (down incline), g<sub>y</sub> = −g cos 20° (normal to incline).',
          '3. Time of flight on incline: T = ' + F('2u sin α', 'g cos β') + ' = ' + F('2(40) sin 30°', '9.81 cos 20°') + ' = <strong>4.339 s</strong>.',
          '4. Range along incline: R = u cos α · T − ' + F('1', '2') + ' g sin β · T<sup>2</sup> = 40 cos 30° (4.339) − 0.5(9.81) sin 20° (4.339)<sup>2</sup> = 150.31 − 31.58 = <strong>118.73 m</strong>.'
        ],
        svg: '<svg viewBox="0 0 320 130" style="width:100%;max-width:320px;display:block;margin:8px auto;"><line x1="30" y1="112" x2="290" y2="112" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="30" y1="112" x2="275" y2="38" stroke="#475569" stroke-width="2.2"/><path d="M 30 112 Q 135 8 228 52" fill="none" stroke="#2563eb" stroke-width="2.4"/><text x="120" y="96" font-size="9.5" fill="currentColor">β = 20°</text><text x="135" y="34" font-size="9.5" font-weight="bold" fill="#2563eb">R = 118.7 m</text></svg>'
      },
      {
        id: 'pyq-8',
        mod: 4,
        exam: 'KTU May 2026',
        topic: 'Rigid Body Rotation & Hoisting Flywheel Drum',
        q: 'A flywheel drum of mass 120 kg, radius of gyration k = 0.45 m, and rope drum radius R = 0.25 m lifts a 50 kg load via a light cable under a constant motor torque τ = 260 N·m. Find the angular acceleration α of the drum and linear acceleration a of the load.',
        steps: [
          '1. Mass moment of inertia of flywheel drum: I<sub>O</sub> = M k<sup>2</sup> = 120 &times; (0.45)<sup>2</sup> = <strong>24.30 kg·m<sup>2</sup></strong>.',
          '2. Equation of motion for hanging 50 kg load: T − 50(9.81) = 50 a &rArr; T = 490.5 + 50(0.25 α) = 490.5 + 12.5 α.',
          '3. Rotational equation for drum: τ − T·R = I<sub>O</sub> α &rArr; 260 − (490.5 + 12.5 α)(0.25) = 24.30 α.',
          '4. Solving for α: 260 − 122.625 = (24.30 + 3.125) α &rArr; α = ' + F('137.375', '27.425') + ' = <strong>5.01 rad/s<sup>2</sup></strong>; load acceleration a = Rα = 0.25(5.01) = <strong>1.25 m/s<sup>2</sup></strong>.'
        ],
        svg: '<svg viewBox="0 0 320 130" style="width:100%;max-width:320px;display:block;margin:8px auto;"><circle cx="120" cy="58" r="38" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="2.2"/><circle cx="120" cy="58" r="18" fill="none" stroke="#0d9488" stroke-width="1.8"/><line x1="138" y1="58" x2="138" y2="96" stroke="#475569" stroke-width="2"/><rect x="125" y="96" width="26" height="22" fill="#0d9488"/><text x="165" y="54" font-size="9.5" font-weight="bold" fill="#2563eb">τ = 260 N·m</text><text x="160" y="110" font-size="9.5" font-weight="bold" fill="#0d9488">m = 50 kg (a = Rα)</text></svg>'
      }
    ];

    // =========================================================================
    // 4. INTERACTIVE QUIZ & 48-CARD FLASHCARD DECK (WITH STACKED FRACTIONS)
    // =========================================================================
    var QUIZ_QUESTIONS = [
      { mod: 1, q: 'If cos α = 0.6 and cos β = 0.8 for a 3D force vector, what is |cos γ|?', opts: ['0.0', '0.5', '1.0', '0.48'], ans: 0, exp: 'Since cos²α + cos²β + cos²γ = 1, 0.36 + 0.64 + cos²γ = 1 ⇒ cos γ = 0.' },
      { mod: 1, q: 'Lami’s Theorem is valid only when:', opts: ['Three coplanar concurrent forces are in equilibrium', 'Any four forces act on a rigid beam', 'Parallel forces form a couple', 'Forces are non-concurrent'], ans: 0, exp: 'Lami’s theorem applies strictly to 3 coplanar, concurrent, non-collinear forces in static equilibrium.' },
      { mod: 2, q: 'A solid disc and a thin ring of equal mass and radius roll down an incline without slipping. Which reaches the bottom first?', opts: ['Solid disc (a = ' + F('2', '3') + 'g sin θ)', 'Thin ring (a = ' + F('1', '2') + 'g sin θ)', 'Both reach simultaneously', 'Depends on mass M'], ans: 0, exp: 'A solid disc has lower rotational inertia (' + F('1', '2') + 'MR² vs MR²), yielding higher translational acceleration ' + F('2', '3') + 'g sin θ.' },
      { mod: 2, q: 'The centroid of a semicircular lamina of radius R from its bounding diameter is:', opts: [F('4R', '3π'), F('3R', '4π'), F('2R', 'π'), F('R', '2')], ans: 0, exp: 'By integration, the centroid of a semicircular area lies at ȳ = ' + F('4R', '3π') + ' from the diameter.' },
      { mod: 3, q: 'When an elevator accelerates upward with acceleration a, the apparent weight on the floor is:', opts: ['m(g + a)', 'm(g − a)', 'mg', 'ma'], ans: 0, exp: 'By D’Alembert’s principle, R − mg − ma = 0 ⇒ R = m(g + a).' },
      { mod: 3, q: 'In a single movable pulley supporting a load B with one end fixed, if the free end moves with acceleration a, load B accelerates at:', opts: [F('a', '2'), '2a', 'a', '3a'], ans: 0, exp: 'Two rope segments support the movable pulley, so x_free = 2 x_B ⇒ a_B = ' + F('a', '2') + '.' },
      { mod: 4, q: 'Normal acceleration a<sub>n</sub> of a particle moving along a curve of radius ρ at speed v is:', opts: [F('v<sup>2</sup>', 'ρ'), F('dv', 'dt'), 'ρ · α', 'v · ρ'], ans: 0, exp: 'Normal (centripetal) acceleration equals a_n = ' + F('v²', 'ρ') + ' directed toward the center of curvature.' },
      { mod: 4, q: 'A projectile fired horizontally at speed u from a building of height h strikes the ground at horizontal range:', opts: ['u · √' + F('2h', 'g'), F('u<sup>2</sup>', 'g'), F('2u h', 'g'), 'u · ' + F('h', 'g')], ans: 0, exp: 'Vertical free-fall time is t = √(2h/g), so horizontal range R = u · t = u√(2h/g).' }
    ];

    var FLASHCARDS_DATA = [
      // Module 1 (12 cards)
      { mod: 1, front: 'Unit Vector Along Line AB', back: '<b>u</b><sub>AB</sub> = ' + F('(x<sub>2</sub>−x<sub>1</sub>)<b>i</b> + (y<sub>2</sub>−y<sub>1</sub>)<b>j</b> + (z<sub>2</sub>−z<sub>1</sub>)<b>k</b>', '|<b>r</b><sub>AB</sub>|') },
      { mod: 1, front: 'Directional Cosines Identity', back: 'cos<sup>2</sup>α + cos<sup>2</sup>β + cos<sup>2</sup>γ = 1, where cos α = ' + F('F<sub>x</sub>', 'F') },
      { mod: 1, front: '3D Moment of Force About Point O', back: '<b>M</b><sub>O</sub> = <b>r</b> &times; <b>F</b> (determinant of <b>i, j, k</b>, r<sub>x,y,z</sub>, F<sub>x,y,z</sub>)' },
      { mod: 1, front: 'Parallelogram Law Resultant', back: 'R = √(P<sup>2</sup> + Q<sup>2</sup> + 2PQ cos α), tan θ = ' + F('Q sin α', 'P + Q cos α') },
      { mod: 1, front: 'Varignon’s Theorem', back: 'Moment of resultant R about any point O equals the algebraic sum of moments of its components about O.' },
      { mod: 1, front: 'Properties of a Mechanical Couple', back: 'Two equal, opposite, parallel non-collinear forces. Resultant force = 0; moment M = F · d is a free vector.' },
      { mod: 1, front: 'Lami’s Theorem Formula', back: F('P', 'sin α') + ' = ' + F('Q', 'sin β') + ' = ' + F('R', 'sin γ') + ' (for 3 concurrent coplanar forces in equilibrium).' },
      { mod: 1, front: 'Roller vs. Hinge Support Reactions', back: 'Roller: 1 normal reaction (R<sub>n</sub>). Hinge/Pin: 2 orthogonal reactions (H<sub>x</sub>, V<sub>y</sub>).' },
      { mod: 1, front: 'Fixed (Cantilever) Support Reactions', back: '3 reactions: horizontal force H<sub>x</sub>, vertical force V<sub>y</sub>, and resisting couple moment M.' },
      { mod: 1, front: 'Equivalent Load of UDL (w N/m over L)', back: 'Total load W = w · L acting at centroid ' + F('L', '2') + ' from either end.' },
      { mod: 1, front: 'Equivalent Load of Triangular UVL', back: 'Total load W = ' + F('1', '2') + ' w · L acting at ' + F('2L', '3') + ' from zero-intensity apex.' },
      { mod: 1, front: 'Two-Force Member Equilibrium', back: 'Forces at the two pin ends must be equal in magnitude, opposite in direction, and collinear along the member.' },

      // Module 2 (12 cards)
      { mod: 2, front: 'Coulomb Static & Kinetic Friction', back: 'f<sub>max</sub> = μ<sub>s</sub> · N (limiting static); f<sub>k</sub> = μ<sub>k</sub> · N (sliding, μ<sub>k</sub> &lt; μ<sub>s</sub>).' },
      { mod: 2, front: 'Angle of Friction (φ) & Angle of Repose', back: 'tan φ = μ<sub>s</sub>. Angle of repose θ<sub>max</sub> equals φ at impending downward slip.' },
      { mod: 2, front: 'Effort to Pull Block Up Rough Incline', back: 'P<sub>up</sub> = ' + F('W sin(θ + φ)', 'cos(α − φ)') + ' (minimum effort when pull angle α = φ).' },
      { mod: 2, front: 'Ladder Friction Force Directions', back: 'At impending downward slip: floor friction acts inward toward wall; wall friction acts upward.' },
      { mod: 2, front: 'Centroid of Composite Plane Area', back: 'x̄ = ' + F('∑A<sub>i</sub>x<sub>i</sub>', '∑A<sub>i</sub>') + ', ȳ = ' + F('∑A<sub>i</sub>y<sub>i</sub>', '∑A<sub>i</sub>') + ' (subtract holes as −A<sub>i</sub>).' },
      { mod: 2, front: 'Centroid of Triangle & Semicircle', back: 'Triangle: ȳ = ' + F('h', '3') + ' from base. Semicircle: ȳ = ' + F('4R', '3π') + ' from diameter.' },
      { mod: 2, front: 'Parallel Axis Theorem', back: 'I<sub>AB</sub> = I<sub>G</sub> + A · d<sup>2</sup> (transfers strictly between centroidal axis G and parallel axis AB).' },
      { mod: 2, front: 'Perpendicular Axis Theorem', back: 'I<sub>zz</sub> = I<sub>xx</sub> + I<sub>yy</sub> (for planar laminae where X and Y lie in the plane).' },
      { mod: 2, front: 'Centroidal MOI of Rectangle & Triangle', back: 'Rectangle: I<sub>G</sub> = ' + F('bh<sup>3</sup>', '12') + '. Triangle: I<sub>G</sub> = ' + F('bh<sup>3</sup>', '36') + '.' },
      { mod: 2, front: 'Centroidal MOI of Circle & Semicircle', back: 'Circle: I<sub>G</sub> = ' + F('πR<sup>4</sup>', '4') + '. Semicircle about diameter: I<sub>base</sub> = ' + F('πR<sup>4</sup>', '8') + '.' },
      { mod: 2, front: 'Radius of Gyration (k)', back: 'k = √' + F('I', 'A') + ' (area) or k = √' + F('I', 'M') + ' (mass).' },
      { mod: 2, front: 'Solid Disc vs. Thin Ring Rolling Down Incline', back: 'Solid Disc: a = ' + F('2', '3') + 'g sin θ (faster). Thin Ring: a = ' + F('1', '2') + 'g sin θ (slower).' },

      // Module 3 (12 cards)
      { mod: 3, front: 'Differential Kinematics Relations', back: 'v = ' + F('ds', 'dt') + ', a = ' + F('dv', 'dt') + ' = v ' + F('dv', 'ds') + '.' },
      { mod: 3, front: 'Equations of Uniform Acceleration', back: 'v = u + at, s = ut + ' + F('1', '2') + 'at<sup>2</sup>, v<sup>2</sup> = u<sup>2</sup> + 2as.' },
      { mod: 3, front: 'Area Under a-t and v-t Curves', back: 'Area under a-t curve = change in velocity Δv; area under v-t curve = displacement Δs.' },
      { mod: 3, front: 'Newton’s Second Law of Motion', back: '∑<b>F</b> = m · <b>a</b> (net external force equals mass times acceleration).' },
      { mod: 3, front: 'D’Alembert’s Principle', back: '∑<b>F</b><sub>real</sub> − m<b>a</b> = 0 (inertia force −m<b>a</b> acts opposite to acceleration).' },
      { mod: 3, front: 'Elevator Floor Reaction (Up vs. Down)', back: 'Accelerating up: R = m(g + a). Accelerating down: R = m(g − a).' },
      { mod: 3, front: 'Horizontal Pull at Angle α on Rough Floor', back: 'Normal reaction N = mg − P sin α; acceleration a = ' + F('P cos α − μ<sub>k</sub>N', 'm') + '.' },
      { mod: 3, front: 'Virtual Work String Constraint', back: '∑(T<sub>i</sub> · Δx<sub>i</sub>) = 0 &rArr; ∑(T<sub>i</sub> · a<sub>i</sub>) = 0.' },
      { mod: 3, front: 'Single Movable Pulley Acceleration Ratio', back: 'Two rope segments support pulley B &rArr; a<sub>free end</sub> = 2 · a<sub>pulley</sub>.' },
      { mod: 3, front: '3-Pulley Compound Tackle Ratio', back: 'Three rope segments support load &rArr; a<sub>effort</sub> = 3 · a<sub>load</sub>.' },
      { mod: 3, front: 'Atwood Machine Acceleration & Tension', back: 'a = ' + F('(m<sub>2</sub> − m<sub>1</sub>)g', 'm<sub>1</sub> + m<sub>2</sub>') + ', T = ' + F('2 m<sub>1</sub> m<sub>2</sub> g', 'm<sub>1</sub> + m<sub>2</sub>') + '.' },
      { mod: 3, front: 'Impulsive Force & Momentum Principle', back: '&int; F dt = m v<sub>2</sub> − m v<sub>1</sub> (impulse equals change in linear momentum).' },

      // Module 4 (12 cards)
      { mod: 4, front: 'Tangential & Normal Acceleration (n-t)', back: 'a<sub>t</sub> = ' + F('dv', 'dt') + ' (speed change), a<sub>n</sub> = ' + F('v<sup>2</sup>', 'ρ') + ' (direction change toward center).' },
      { mod: 4, front: 'Total Acceleration Magnitude in Curvilinear Path', back: '|a| = √(a<sub>t</sub><sup>2</sup> + a<sub>n</sub><sup>2</sup>), inclined at tan φ = ' + F('a<sub>n</sub>', 'a<sub>t</sub>') + ' to tangent.' },
      { mod: 4, front: 'Radius of Curvature ρ of Plane Curve y(x)', back: 'ρ = ' + F('[1 + (dy/dx)<sup>2</sup>]<sup>3/2</sup>', '|d<sup>2</sup>y/dx<sup>2</sup>|') + '; curvature κ = ' + F('1', 'ρ') + '.' },
      { mod: 4, front: 'Equation of Projectile Trajectory', back: 'y = x tan θ − ' + F('g x<sup>2</sup>', '2u<sup>2</sup> cos<sup>2</sup>θ') + ' (parabolic path).' },
      { mod: 4, front: 'Projectile Time of Flight & Max Height', back: 'T = ' + F('2u sin θ', 'g') + ', H<sub>max</sub> = ' + F('u<sup>2</sup> sin<sup>2</sup>θ', '2g') + '.' },
      { mod: 4, front: 'Horizontal Projectile Range & Max Angle', back: 'R = ' + F('u<sup>2</sup> sin 2θ', 'g') + '; R<sub>max</sub> = ' + F('u<sup>2</sup>', 'g') + ' at θ = 45°.' },
      { mod: 4, front: 'Half-Projectile from Building Height h', back: 'Flight time t = √' + F('2h', 'g') + '; horizontal range R = u√' + F('2h', 'g') + '.' },
      { mod: 4, front: 'Projectile Range Up Inclined Plane (β)', back: 'R = ' + F('u<sup>2</sup>', 'g cos<sup>2</sup>β') + ' [sin(2α + β) − sin β], max at α = ' + F('π', '4') + ' − ' + F('β', '2') + '.' },
      { mod: 4, front: 'RPM to Angular Velocity Conversion', back: 'ω = ' + F('2πN', '60') + ' rad/s.' },
      { mod: 4, front: 'Fixed-Axis Rotational Kinematics', back: 'ω = ω<sub>0</sub> + αt, θ = ω<sub>0</sub>t + ' + F('1', '2') + 'αt<sup>2</sup>, ω<sup>2</sup> = ω<sub>0</sub><sup>2</sup> + 2αθ.' },
      { mod: 4, front: 'Rim Point Velocity & Acceleration', back: 'v = rω, a<sub>t</sub> = rα, a<sub>n</sub> = rω<sup>2</sup>.' },
      { mod: 4, front: 'Equation of Motion for Fixed-Axis Rotation', back: '∑M<sub>O</sub> = I<sub>O</sub> · α = (M k<sup>2</sup>) · α.' }
    ];

    // =========================================================================
    // 5. ALL 18 HD INTERACTIVE MECH LABS DEFINITIONS
    // =========================================================================
    var LABS = [
      { id: 1, mod: 1, title: '3D Forces in Space & Vectors', sliders: [{ k: 'mag', l: 'Force |F| (N)', min: 50, max: 500, step: 10, val: 250 }, { k: 'dx', l: 'Δx (m)', min: 1, max: 10, step: 1, val: 6 }, { k: 'dy', l: 'Δy (m)', min: 1, max: 10, step: 1, val: 8 }, { k: 'dz', l: 'Δz (m)', min: 1, max: 10, step: 1, val: 5 }] },
      { id: 2, mod: 1, title: '2D Force Systems & Resultants', sliders: [{ k: 'p', l: 'Force P (N)', min: 20, max: 200, step: 5, val: 120 }, { k: 'q', l: 'Force Q (N)', min: 20, max: 200, step: 5, val: 90 }, { k: 'ang', l: 'Angle α (°)', min: 15, max: 150, step: 5, val: 60 }] },
      { id: 3, mod: 1, title: 'Moments, Couples & Varignon’s Theorem', sliders: [{ k: 'f', l: 'Force F (N)', min: 20, max: 200, step: 5, val: 100 }, { k: 'arm', l: 'Lever Arm d (m)', min: 0.5, max: 5, step: 0.25, val: 2.5 }, { k: 'ang', l: 'Angle θ (°)', min: 15, max: 90, step: 5, val: 60 }] },
      { id: 4, mod: 1, title: 'Equilibrium, FBD & Lami’s Theorem', sliders: [{ k: 'w', l: 'Roller Weight W (N)', min: 100, max: 1000, step: 25, val: 600 }, { k: 'ang', l: 'Wall Angle θ (°)', min: 10, max: 45, step: 1, val: 15 }] },
      { id: 5, mod: 1, title: 'Support Reactions of Beams', sliders: [{ k: 'l', l: 'Span L (m)', min: 4, max: 12, step: 1, val: 8 }, { k: 'p', l: 'Point Load P (kN)', min: 10, max: 100, step: 5, val: 40 }, { k: 'a', l: 'Position a (m)', min: 1, max: 10, step: 0.5, val: 3 }] },
      { id: 6, mod: 2, title: 'Friction: Blocks & Inclined Planes', sliders: [{ k: 'w', l: 'Weight W (N)', min: 50, max: 500, step: 10, val: 200 }, { k: 'th', l: 'Incline θ (°)', min: 5, max: 45, step: 1, val: 25 }, { k: 'mu', l: 'Friction μ_s', min: 0.1, max: 0.7, step: 0.05, val: 0.30 }] },
      { id: 7, mod: 2, title: 'Ladder Friction Equilibrium', sliders: [{ k: 'w', l: 'Ladder Weight (N)', min: 100, max: 500, step: 20, val: 250 }, { k: 'th', l: 'Floor Angle θ (°)', min: 35, max: 75, step: 1, val: 55 }, { k: 'muf', l: 'Floor μ_f', min: 0.15, max: 0.6, step: 0.05, val: 0.35 }] },
      { id: 8, mod: 2, title: 'Centroid of Composite T-Section', sliders: [{ k: 'bf', l: 'Flange Width (mm)', min: 80, max: 200, step: 10, val: 120 }, { k: 'hw', l: 'Web Height (mm)', min: 60, max: 160, step: 10, val: 100 }] },
      { id: 9, mod: 2, title: 'Moment of Inertia & Parallel Axis', sliders: [{ k: 'b', l: 'Width b (mm)', min: 40, max: 140, step: 10, val: 80 }, { k: 'h', l: 'Depth h (mm)', min: 60, max: 200, step: 10, val: 120 }, { k: 'd', l: 'Axis Shift d (mm)', min: 0, max: 100, step: 5, val: 40 }] },
      {
        id: 10, mod: 2, title: 'Mass MOI & Rolling Down Incline',
        subcases: ['1. Ring vs. Disc Rolling Down Incline', '2. Pure Fixed-Axis Torque Comparison'],
        sliders: [{ k: 'th', l: 'Incline Angle θ (°)', min: 10, max: 40, step: 1, val: 22 }, { k: 'm', l: 'Mass M (kg)', min: 5, max: 50, step: 5, val: 20 }, { k: 'r', l: 'Radius R (m)', min: 0.2, max: 1.0, step: 0.05, val: 0.4 }]
      },
      { id: 11, mod: 3, title: 'Rectilinear Kinematics & Motion Graphs', sliders: [{ k: 'u', l: 'Initial Speed u (m/s)', min: 0, max: 20, step: 1, val: 4 }, { k: 'a', l: 'Acceleration a (m/s²)', min: 1, max: 8, step: 0.5, val: 3 }] },
      { id: 12, mod: 3, title: 'Rectilinear Kinetics (F = m·a)', sliders: [{ k: 'm', l: 'Block Mass m (kg)', min: 10, max: 100, step: 5, val: 30 }, { k: 'p', l: 'Pull Force P (N)', min: 50, max: 400, step: 10, val: 180 }, { k: 'ang', l: 'Pull Angle α (°)', min: 0, max: 45, step: 5, val: 20 }, { k: 'mu', l: 'Kinetic μ_k', min: 0.05, max: 0.5, step: 0.05, val: 0.20 }] },
      { id: 13, mod: 3, title: 'D’Alembert’s Principle & Elevator', sliders: [{ k: 'm', l: 'Passenger Mass (kg)', min: 40, max: 120, step: 5, val: 70 }, { k: 'a', l: 'Lift Accel a (m/s²)', min: -4, max: 5, step: 0.5, val: 2.5 }] },
      {
        id: 14, mod: 3, title: 'Connected Bodies & Complex Pulleys',
        subcases: ['1. Inclined Block + Movable Pulley', '2. 3-Pulley Compound Tackle', '3. Two-Pulley Vertical System'],
        sliders: [{ k: 'ma', l: 'Mass m₁ / Effort (kg)', min: 10, max: 80, step: 5, val: 35 }, { k: 'mb', l: 'Mass m₂ / Load (kg)', min: 20, max: 120, step: 5, val: 70 }, { k: 'th', l: 'Incline Angle θ (°)', min: 15, max: 45, step: 1, val: 30 }]
      },
      { id: 15, mod: 4, title: 'Curvilinear Motion (n-t Components)', sliders: [{ k: 'v', l: 'Speed v (m/s)', min: 6, max: 30, step: 1, val: 16 }, { k: 'rho', l: 'Radius of Curvature ρ (m)', min: 12, max: 90, step: 2, val: 34 }, { k: 'at', l: 'Tangential a_t (m/s²)', min: 0, max: 8, step: 0.5, val: 2.5 }] },
      {
        id: 16, mod: 4, title: 'Projectile Motion (4 Subcases)',
        subcases: ['1. Ground-to-Ground', '2. Building Top (Half-Projectile)', '3. Up-Inclined Plane (+β)', '4. Down-Inclined Plane (−β)'],
        sliders: [{ k: 'u', l: 'Launch Speed u (m/s)', min: 15, max: 55, step: 1, val: 32 }, { k: 'th', l: 'Launch Angle θ (°)', min: 0, max: 75, step: 1, val: 45 }, { k: 'extra', l: 'Height h (m) / Slope β (°)', min: 5, max: 40, step: 1, val: 18 }]
      },
      { id: 17, mod: 4, title: 'Kinematics of Fixed-Axis Rotation', sliders: [{ k: 'rpm', l: 'Speed N (RPM)', min: 30, max: 300, step: 10, val: 120 }, { k: 'alp', l: 'Angular α (rad/s²)', min: 0, max: 10, step: 0.5, val: 3 }, { k: 'r', l: 'Wheel Radius r (m)', min: 0.2, max: 1.0, step: 0.05, val: 0.5 }] },
      { id: 18, mod: 4, title: 'Rotation Under Constant Moment', sliders: [{ k: 'tau', l: 'Motor Torque τ (N·m)', min: 80, max: 400, step: 10, val: 240 }, { k: 'md', l: 'Drum Mass M (kg)', min: 40, max: 160, step: 10, val: 100 }, { k: 'ml', l: 'Hoisted Load m (kg)', min: 10, max: 80, step: 5, val: 40 }] }
    ];

    // =========================================================================
    // 6. STATE, NAVIGATION, SEARCH, ZOOM & KEYBOARD ACCESSIBILITY
    // =========================================================================
    var currentView = 'home';
    var currentLabId = 1;
    var currentSubcase = 0;
    var simParams = {};
    var simPlaying = true;
    var simTime = 0;
    var lastFrameTs = 0;
    var pyqModFilter = 'all';
    var quizList = [];
    var quizIdx = 0;
    var quizScore = 0;
    var quizAnswered = false;
    var fcDeck = [];
    var fcIdx = 0;
    var fcModFilter = 'all';
    var searchCursor = 0;
    var currentSearchMatches = [];

    function showToast(msg) {
      var el = document.getElementById('toast-msg');
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(el._timer);
      el._timer = setTimeout(function () { el.classList.remove('show'); }, 2200);
    }

    function copyFormulaText(text) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('Copied formula to clipboard');
      } catch (e) {
        showToast('Formula ready');
      }
    }

    function toggleTheme() {
      var root = document.documentElement;
      var isDark = root.classList.toggle('dark');
      document.getElementById('icon-sun').classList.toggle('hidden', !isDark);
      document.getElementById('icon-moon').classList.toggle('hidden', isDark);
      try { localStorage.setItem('sac-gcest103-theme', isDark ? 'dark' : 'light'); } catch (e) {}
    }

    function adjustZoom(delta) {
      var cur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--reader-zoom')) || 1;
      var next = Math.min(1.28, Math.max(0.84, +(cur + delta).toFixed(2)));
      document.documentElement.style.setProperty('--reader-zoom', String(next));
      showToast('Text scale: ' + Math.round(next * 100) + '%');
    }

    function navigateTo(target) {
      var views = ['home', 'module', 'labs', 'pyq', 'formulas', 'quiz', 'flashcards'];
      views.forEach(function (v) {
        var el = document.getElementById('view-' + v);
        if (el) el.classList.add('hidden');
      });

      document.querySelectorAll('.nav-pill').forEach(function (pill) {
        pill.classList.toggle('active', pill.getAttribute('data-nav') === target);
      });

      if (target.indexOf('module-') === 0) {
        var modNum = parseInt(target.split('-')[1], 10) || 1;
        var modView = document.getElementById('view-module');
        modView.classList.remove('hidden');
        triggerRollAnim(modView);
        renderModulePage(modNum);
      } else {
        var activeEl = document.getElementById('view-' + target);
        if (activeEl) {
          activeEl.classList.remove('hidden');
          triggerRollAnim(activeEl);
        }
        if (target === 'labs') {
          var stage = document.getElementById('lab-stage');
          var grid = document.getElementById('labs-grid');
          if (stage && grid && stage.parentNode !== grid.parentNode) {
            grid.parentNode.insertBefore(stage, grid);
          }
          loadLab(currentLabId, false);
        }
      }
      currentView = target;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function triggerRollAnim(el) {
      el.classList.remove('view-animate');
      void el.offsetWidth;
      el.classList.add('view-animate');
    }

    // =========================================================================
    // 7. MODULE PAGE RENDERER (TOP TOPIC SELECTOR -> NOTES -> LAB -> CARDS)
    // =========================================================================
    function renderModulePage(modNum) {
      for (var i = 1; i <= 4; i++) {
        var tab = document.getElementById('mod-tab-' + i);
        if (tab) {
          tab.style.borderColor = (i === modNum) ? 'var(--accent-blue)' : '';
          tab.style.fontWeight = (i === modNum) ? '700' : '600';
        }
      }

      var mod = MODULES_DATA[modNum];
      var root = document.getElementById('module-content-root');
      var modCards = FLASHCARDS_DATA.filter(function (c) { return c.mod === modNum; });

      var html = '';
      // 1. TOP SUBTOPIC & LAB QUICK SELECTOR
      html += '<div class="glass-card">';
      html += '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">';
      html += '<div><span class="badge">MODULE ' + mod.num + ' • ' + mod.hours + '</span>';
      html += '<h2 style="margin:5px 0 0 0; font-size:1.25rem; font-weight:800;">' + mod.title + '</h2></div>';
      html += '<button type="button" class="primary-btn" onclick="openModuleLab(' + mod.topics[0].labId + ')">Open Module ' + mod.num + ' Simulator</button>';
      html += '</div>';
      html += '<p style="margin:0 0 12px 0; font-size:0.84rem; color:var(--text-secondary);">' + mod.summary + '</p>';
      html += '<div style="font-size:0.72rem; font-weight:700; text-transform:uppercase; color:var(--accent-blue); margin-bottom:6px;">Jump to Subtopic or Launch Lab</div>';
      html += '<div style="display:flex; flex-wrap:wrap; gap:6px;">';
      mod.topics.forEach(function (t) {
        html += '<button type="button" class="secondary-btn" onclick="document.getElementById(\'' + t.id + '\').scrollIntoView({behavior:\'smooth\'})">' + t.title.split(' ')[0] + ' ' + t.title.split(' ').slice(1, 4).join(' ') + '</button>';
      });
      html += '</div></div>';

      // 2. COMPLETE HUMAN-READABLE SUBTOPIC NOTES
      mod.topics.forEach(function (t) {
        var safeCopy = t.copyText.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
        html += '<div id="' + t.id + '" class="glass-card">';
        html += '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">';
        html += '<h3 style="margin:0; font-size:1rem; font-weight:700;">' + t.title + '</h3>';
        html += '<div style="display:flex; gap:6px;">';
        html += '<button type="button" class="secondary-btn" onclick="copyFormulaText(\'' + safeCopy + '\')">Copy Formula</button>';
        html += '<button type="button" class="primary-btn" onclick="openModuleLab(' + t.labId + ')">Simulate Lab #' + t.labId + '</button>';
        html += '</div></div>';
        html += '<div class="eq-panel" style="margin-bottom:10px;">' + t.formulaHtml + '</div>';
        html += '<ul style="margin:0; padding-left:18px; font-size:0.85rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:6px;">';
        t.notes.forEach(function (n) { html += '<li>' + n + '</li>'; });
        html += '</ul></div>';
      });

      // 3. INLINE MODULE SIMULATOR STAGE SLOT
      html += '<div id="module-inline-lab-slot"></div>';

      // 4. MODULE FLASHCARDS PREVIEW
      html += '<div class="glass-card">';
      html += '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">';
      html += '<div><span class="badge badge-emerald">ACTIVE RECALL</span><h3 style="margin:4px 0 0 0; font-size:1rem; font-weight:700;">Module ' + modNum + ' Quick Revision Cards (' + modCards.length + ')</h3></div>';
      html += '<button type="button" class="secondary-btn" onclick="navigateTo(\'flashcards\'); filterFlashcards(' + modNum + ');">Full Deck &rarr;</button>';
      html += '</div>';
      html += '<div class="grid-3">';
      modCards.slice(0, 6).forEach(function (fc) {
        html += '<div class="flip-wrap" style="height:145px;" onclick="this.classList.toggle(\'flipped\')">';
        html += '<div class="flip-inner">';
        html += '<div class="flip-face flip-front"><span class="badge" style="align-self:flex-start;">MOD ' + modNum + '</span><div style="font-size:0.86rem; font-weight:700;">' + fc.front + '</div><div style="font-size:0.68rem; opacity:0.75;">Tap to flip</div></div>';
        html += '<div class="flip-face flip-back"><span class="badge badge-emerald" style="align-self:flex-start;">ANSWER</span><div class="math-serif" style="font-size:0.84rem; font-weight:600;">' + fc.back + '</div><div style="font-size:0.68rem; opacity:0.7;">Tap to return</div></div>';
        html += '</div></div>';
      });
      html += '</div></div>';

      root.innerHTML = html;
    }

    function openModuleLab(labId) {
      var slot = document.getElementById('module-inline-lab-slot');
      var stage = document.getElementById('lab-stage');
      if (slot && stage) {
        slot.appendChild(stage);
        loadLab(labId, true);
      } else {
        navigateTo('labs');
        loadLab(labId, true);
      }
    }

    // =========================================================================
    // 8. PYQ, FORMULA MAP, QUIZ & FLASHCARD RENDERERS
    // =========================================================================
    function setPyqModFilter(mod) {
      pyqModFilter = mod;
      renderPyqCards();
    }

    function renderPyqCards() {
      var q = (document.getElementById('pyq-search-input').value || '').toLowerCase();
      var grid = document.getElementById('pyq-cards-grid');
      var list = PYQ_DATA.filter(function (item) {
        var modOk = (pyqModFilter === 'all' || item.mod === pyqModFilter);
        var txtOk = !q || (item.q + ' ' + item.topic + ' ' + item.exam).toLowerCase().indexOf(q) !== -1;
        return modOk && txtOk;
      });

      grid.innerHTML = list.map(function (item) {
        var stepsHtml = item.steps.map(function (s) { return '<li style="margin-bottom:4px;">' + s + '</li>'; }).join('');
        return '<div class="glass-subcard" style="display:flex; flex-direction:column; justify-content:space-between; gap:10px;">' +
          '<div>' +
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">' +
              '<span class="badge">' + item.exam + ' • MOD ' + item.mod + '</span>' +
              '<span style="font-size:0.72rem; font-weight:600; color:var(--accent-blue);">' + item.topic + '</span>' +
            '</div>' +
            '<p style="margin:0; font-size:0.84rem; color:var(--text-primary);">' + item.q + '</p>' +
          '</div>' +
          '<div>' +
            '<button type="button" class="secondary-btn" onclick="document.getElementById(\'sol-' + item.id + '\').classList.toggle(\'hidden\')">Show Detailed Solution &amp; FBD Figure</button>' +
            '<div id="sol-' + item.id + '" class="hidden" style="margin-top:10px; padding-top:10px; border-top:1px solid var(--subcard-border); font-size:0.81rem; color:var(--text-secondary);">' +
              item.svg +
              '<ol style="margin:6px 0 0 0; padding-left:18px;">' + stepsHtml + '</ol>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    function renderFormulaSheet() {
      var root = document.getElementById('formula-map-root');
      root.innerHTML = FORMULA_GRIDS.map(function (mod) {
        var cellsHtml = mod.cells.map(function (c) {
          var bHtml = c.bullets.map(function (b) { return '<li>' + b + '</li>'; }).join('');
          return '<div class="glass-subcard">' +
            '<div style="font-size:0.88rem; font-weight:700; color:var(--accent-blue); margin-bottom:6px;">' + c.head + '</div>' +
            '<div class="eq-panel" style="margin-bottom:8px;">' + c.eq + '</div>' +
            '<ul style="margin:0; padding-left:16px; font-size:0.79rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:3px;">' + bHtml + '</ul>' +
          '</div>';
        }).join('');

        return '<div class="glass-subcard" style="padding:14px;">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">' +
            '<h3 style="margin:0; font-size:0.98rem; font-weight:700;">' + mod.title + '</h3>' +
            '<span class="badge badge-emerald">Page ' + mod.mod + ' in PDF</span>' +
          '</div>' +
          '<div class="grid-2">' + cellsHtml + '</div>' +
        '</div>';
      }).join('');
    }

    function startQuiz(mod) {
      quizList = QUIZ_QUESTIONS.filter(function (q) { return mod === 'all' || q.mod === mod; });
      quizIdx = 0;
      quizScore = 0;
      quizAnswered = false;
      renderQuizQuestion();
    }

    function renderQuizQuestion() {
      var root = document.getElementById('quiz-root');
      if (quizIdx >= quizList.length) {
        root.innerHTML = '<div style="text-align:center; padding:18px;">' +
          '<span class="badge badge-emerald">QUIZ COMPLETED</span>' +
          '<h3 style="margin:8px 0; font-size:1.3rem;">Score: ' + quizScore + ' / ' + quizList.length + '</h3>' +
          '<button type="button" class="primary-btn" onclick="startQuiz(\'all\')">Restart Quiz</button>' +
        '</div>';
        return;
      }
      var item = quizList[quizIdx];
      var optsHtml = item.opts.map(function (o, i) {
        return '<button type="button" class="glass-subcard" onclick="answerQuiz(' + i + ')" style="text-align:left; cursor:pointer; color:inherit; font-size:0.84rem; font-weight:600;">' +
          String.fromCharCode(65 + i) + '. ' + o +
        '</button>';
      }).join('');

      root.innerHTML = '<div style="display:flex; justify-content:space-between; margin-bottom:8px;">' +
        '<span class="badge">Question ' + (quizIdx + 1) + ' of ' + quizList.length + ' • Mod ' + item.mod + '</span>' +
        '<span style="font-size:0.78rem; font-weight:700; color:var(--accent-emerald);">Score: ' + quizScore + '</span>' +
      '</div>' +
      '<p style="font-size:0.94rem; font-weight:700; margin:0 0 12px 0;">' + item.q + '</p>' +
      '<div class="grid-2">' + optsHtml + '</div>' +
      '<div id="quiz-feedback" class="hidden" style="margin-top:12px; padding:10px 14px; border-radius:12px; background:var(--pill-bg); font-size:0.82rem;"></div>';
    }

    function answerQuiz(choice) {
      if (quizAnswered) return;
      quizAnswered = true;
      var item = quizList[quizIdx];
      var ok = choice === item.ans;
      if (ok) quizScore++;
      var fb = document.getElementById('quiz-feedback');
      fb.classList.remove('hidden');
      fb.innerHTML = '<strong>' + (ok ? 'Correct!' : 'Incorrect.') + '</strong> ' + item.exp +
        '<div style="margin-top:8px;"><button type="button" class="primary-btn" onclick="quizIdx++; quizAnswered=false; renderQuizQuestion();">Next Question &rarr;</button></div>';
    }

    function filterFlashcards(mod) {
      fcModFilter = mod;
      fcDeck = FLASHCARDS_DATA.filter(function (c) { return mod === 'all' || c.mod === mod; });
      fcIdx = 0;
      renderFlashcardStage();
    }

    function renderFlashcardStage() {
      var root = document.getElementById('flashcards-root');
      var card = fcDeck[fcIdx];
      root.innerHTML = '<div style="max-width:540px; margin:0 auto;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">' +
          '<span class="badge">Card ' + (fcIdx + 1) + ' of ' + fcDeck.length + ' • Module ' + card.mod + '</span>' +
          '<span style="font-size:0.74rem; color:var(--text-muted);">Tap card or press Space to flip</span>' +
        '</div>' +
        '<div id="active-fc-card" class="flip-wrap" style="height:215px;" onclick="this.classList.toggle(\'flipped\')">' +
          '<div class="flip-inner">' +
            '<div class="flip-face flip-front">' +
              '<span class="badge" style="align-self:flex-start;">CONCEPT PROMPT</span>' +
              '<div style="font-size:1.08rem; font-weight:700; text-align:center;">' + card.front + '</div>' +
              '<div style="font-size:0.72rem; opacity:0.75; text-align:center;">Tap to reveal formula / rule</div>' +
            '</div>' +
            '<div class="flip-face flip-back">' +
              '<span class="badge badge-emerald" style="align-self:flex-start;">FORMULA &amp; KEY PRINCIPLE</span>' +
              '<div class="math-serif" style="font-size:0.98rem; font-weight:600; text-align:center;">' + card.back + '</div>' +
              '<div style="font-size:0.72rem; opacity:0.72; text-align:center;">Tap to flip back</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex; justify-content:center; gap:10px; margin-top:14px;">' +
          '<button type="button" class="secondary-btn" onclick="stepFlashcard(-1)">&larr; Previous</button>' +
          '<button type="button" class="primary-btn" onclick="document.getElementById(\'active-fc-card\').classList.toggle(\'flipped\')">Flip Card</button>' +
          '<button type="button" class="secondary-btn" onclick="stepFlashcard(1)">Next &rarr;</button>' +
        '</div>' +
      '</div>';
    }

    function stepFlashcard(dir) {
      fcIdx = (fcIdx + dir + fcDeck.length) % fcDeck.length;
      renderFlashcardStage();
    }

    // Global Search Modal
    function toggleSearchModal(open) {
      var modal = document.getElementById('search-modal');
      modal.classList.toggle('hidden', !open);
      if (open) {
        var inp = document.getElementById('global-search-input');
        inp.value = '';
        runGlobalSearch('');
        setTimeout(function () { inp.focus(); }, 40);
      }
    }

    function toggleShortcutModal(open) {
      document.getElementById('shortcut-modal').classList.toggle('hidden', !open);
    }

    function runGlobalSearch(q) {
      var term = (q || '').trim().toLowerCase();
      var results = [];
      Object.keys(MODULES_DATA).forEach(function (mKey) {
        var mod = MODULES_DATA[mKey];
        mod.topics.forEach(function (t) {
          if (!term || (t.title + ' ' + t.copyText).toLowerCase().indexOf(term) !== -1) {
            results.push({ type: 'Module ' + mod.num + ' Note', title: t.title, action: function () { navigateTo('module-' + mod.num); } });
          }
        });
      });
      LABS.forEach(function (lab) {
        if (!term || lab.title.toLowerCase().indexOf(term) !== -1) {
          results.push({ type: 'Mech Lab #' + lab.id, title: lab.title, action: function () { navigateTo('labs'); loadLab(lab.id, true); } });
        }
      });
      PYQ_DATA.forEach(function (p) {
        if (!term || (p.topic + ' ' + p.exam + ' ' + p.q).toLowerCase().indexOf(term) !== -1) {
          results.push({ type: p.exam + ' PYQ', title: p.topic, action: function () { navigateTo('pyq'); } });
        }
      });
      currentSearchMatches = results.slice(0, 12);
      searchCursor = 0;
      renderSearchResults();
    }

    function renderSearchResults() {
      var box = document.getElementById('global-search-results');
      if (!currentSearchMatches.length) {
        box.innerHTML = '<div style="padding:12px; font-size:0.82rem; color:var(--text-muted);">No matching topics found.</div>';
        return;
      }
      box.innerHTML = currentSearchMatches.map(function (r, idx) {
        var activeStyle = idx === searchCursor ? 'border-color:var(--accent-blue); background:var(--pill-bg);' : '';
        return '<button type="button" class="glass-subcard" onclick="executeSearchResult(' + idx + ')" style="text-align:left; cursor:pointer; color:inherit; padding:9px 12px; ' + activeStyle + '">' +
          '<div style="font-size:0.68rem; font-weight:700; color:var(--accent-blue);">' + r.type + '</div>' +
          '<div style="font-size:0.83rem; font-weight:600;">' + r.title + '</div>' +
        '</button>';
      }).join('');
    }

    function executeSearchResult(idx) {
      if (currentSearchMatches[idx]) {
        toggleSearchModal(false);
        currentSearchMatches[idx].action();
      }
    }

    function handleSearchKeys(e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        searchCursor = (searchCursor + 1) % Math.max(1, currentSearchMatches.length);
        renderSearchResults();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        searchCursor = (searchCursor - 1 + currentSearchMatches.length) % Math.max(1, currentSearchMatches.length);
        renderSearchResults();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeSearchResult(searchCursor);
      }
    }

    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      var inInput = tag === 'input' || tag === 'textarea';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggleSearchModal(true);
        return;
      }
      if (e.key === 'Escape') {
        toggleSearchModal(false);
        toggleShortcutModal(false);
        return;
      }
      if (!inInput && e.key === '/') {
        e.preventDefault();
        toggleSearchModal(true);
        return;
      }
      if (!inInput && e.key === '?') {
        e.preventDefault();
        toggleShortcutModal(true);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === '=' || e.key === '+')) {
        e.preventDefault();
        adjustZoom(0.07);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === '-') {
        e.preventDefault();
        adjustZoom(-0.07);
        return;
      }
      if (!inInput && e.key === ']') { adjustZoom(0.07); return; }
      if (!inInput && e.key === '[') { adjustZoom(-0.07); return; }

      if (e.altKey) {
        var k = e.key.toLowerCase();
        if (k === '0' || k === 'h') { e.preventDefault(); navigateTo('home'); }
        else if (k === '1') { e.preventDefault(); navigateTo('module-1'); }
        else if (k === '2') { e.preventDefault(); navigateTo('module-2'); }
        else if (k === '3') { e.preventDefault(); navigateTo('module-3'); }
        else if (k === '4') { e.preventDefault(); navigateTo('module-4'); }
        else if (k === 'l') { e.preventDefault(); navigateTo('labs'); }
        else if (k === 'p') { e.preventDefault(); navigateTo('pyq'); }
        else if (k === 'f') { e.preventDefault(); navigateTo('formulas'); }
        else if (k === 'q') { e.preventDefault(); navigateTo('quiz'); }
        return;
      }

      if (!inInput && currentView === 'labs') {
        if (e.key === 'ArrowRight') { e.preventDefault(); stepLab(1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLab(-1); }
        else if (e.key === ' ') { e.preventDefault(); togglePlay(); }
      } else if (!inInput && currentView === 'flashcards') {
        if (e.key === 'ArrowRight') { e.preventDefault(); stepFlashcard(1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); stepFlashcard(-1); }
        else if (e.key === ' ') {
          e.preventDefault();
          var card = document.getElementById('active-fc-card');
          if (card) card.classList.toggle('flipped');
        }
      }
    });

    // =========================================================================
    // 9. HD RETINA PHYSICS ENGINE FOR ALL 18 ANIMATED MECH LABS
    // =========================================================================
    function renderLabsGrid(filterMod) {
      var grid = document.getElementById('labs-grid');
      var list = LABS.filter(function (l) { return filterMod === 'all' || l.mod === filterMod; });
      grid.innerHTML = list.map(function (lab) {
        return '<button type="button" class="glass-subcard" onclick="loadLab(' + lab.id + ', true)" style="text-align:left; cursor:pointer; color:inherit;">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">' +
            '<span class="badge">LAB #' + lab.id + ' • MOD ' + lab.mod + '</span>' +
            '<span style="font-size:0.72rem; font-weight:600; color:var(--accent-blue);">Launch &rarr;</span>' +
          '</div>' +
          '<div style="font-size:0.86rem; font-weight:700;">' + lab.title + '</div>' +
        '</button>';
      }).join('');
    }

    function loadLab(id, scrollToStage) {
      var lab = LABS.filter(function (l) { return l.id === id; })[0] || LABS[0];
      currentLabId = lab.id;
      currentSubcase = 0;
      simTime = 0;
      simPlaying = true;
      document.getElementById('play-label').textContent = 'Pause';
      document.getElementById('stage-badge').textContent = 'LAB #' + lab.id + ' • MOD ' + lab.mod;
      document.getElementById('stage-title').textContent = lab.title;

      simParams = {};
      lab.sliders.forEach(function (s) { simParams[s.k] = s.val; });

      var subBar = document.getElementById('lab-subcase-bar');
      var subBtns = document.getElementById('lab-subcase-buttons');
      if (lab.subcases && lab.subcases.length) {
        subBar.classList.remove('hidden');
        subBtns.innerHTML = lab.subcases.map(function (sc, idx) {
          return '<button type="button" class="secondary-btn" onclick="selectLabSubcase(' + idx + ')" style="' + (idx === 0 ? 'border-color:var(--accent-blue);font-weight:700;' : '') + '">' + sc + '</button>';
        }).join('');
      } else {
        subBar.classList.add('hidden');
      }

      rebuildLabSliders(lab);
      if (scrollToStage) {
        var st = document.getElementById('lab-stage');
        if (st) st.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    function selectLabSubcase(idx) {
      currentSubcase = idx;
      simTime = 0;
      var lab = LABS.filter(function (l) { return l.id === currentLabId; })[0];
      var subBtns = document.getElementById('lab-subcase-buttons').querySelectorAll('button');
      subBtns.forEach(function (b, i) {
        b.style.borderColor = (i === idx) ? 'var(--accent-blue)' : '';
        b.style.fontWeight = (i === idx) ? '700' : '600';
      });
      if (lab.id === 16 && idx === 1) {
        simParams.th = 0;
      }
      rebuildLabSliders(lab);
    }

    function updateSimParam(key, rawVal, min, max, clampNow) {
      var parsed = parseFloat(rawVal);
      if (isNaN(parsed)) {
        if (clampNow) {
          var inp = document.getElementById('input-' + key);
          if (inp) inp.value = simParams[key];
        }
        return;
      }
      if (clampNow) {
        if (parsed < min) parsed = min;
        if (parsed > max) parsed = max;
        var inp = document.getElementById('input-' + key);
        if (inp) inp.value = parsed;
      } else {
        if (parsed < min) parsed = min;
        if (parsed > max) parsed = max;
      }
      simParams[key] = parsed;
    }

    function stepSimParam(key, delta, min, max) {
      var cur = typeof simParams[key] === 'number' ? simParams[key] : parseFloat(simParams[key]) || 0;
      var next = Math.round((cur + delta) * 10000) / 10000;
      if (next < min) next = min;
      if (next > max) next = max;
      simParams[key] = next;
      var inp = document.getElementById('input-' + key);
      if (inp) inp.value = next;
    }

    function rebuildLabSliders(lab) {
      var box = document.getElementById('sim-sliders');
      box.innerHTML = lab.sliders.map(function (s) {
        // Hide incline angle input during vertical pulley setups (Setups 2 & 3 of Lab 14)
        if (lab.id === 14 && s.k === 'th' && currentSubcase > 0) return '';
        var labelText = s.l;
        if (lab.id === 16 && s.k === 'extra') {
          labelText = currentSubcase === 1 ? 'Building Height h (m)' : (currentSubcase >= 2 ? 'Incline Slope β (°)' : 'Target Marker (m)');
        }
        return '<div class="param-input-group">' +
          '<div class="param-input-header">' +
            '<label for="input-' + s.k + '">' + labelText + '</label>' +
            '<span class="param-range-hint">' + s.min + ' to ' + s.max + '</span>' +
          '</div>' +
          '<div class="param-input-row">' +
            '<button type="button" class="param-step-btn" onclick="stepSimParam(\'' + s.k + '\', ' + (-s.step) + ', ' + s.min + ', ' + s.max + ')" aria-label="Decrease ' + labelText + '">&minus;</button>' +
            '<input id="input-' + s.k + '" class="param-number-input" type="number" min="' + s.min + '" max="' + s.max + '" step="' + s.step + '" value="' + simParams[s.k] + '" oninput="updateSimParam(\'' + s.k + '\', this.value, ' + s.min + ', ' + s.max + ', false)" onchange="updateSimParam(\'' + s.k + '\', this.value, ' + s.min + ', ' + s.max + ', true)" />' +
            '<button type="button" class="param-step-btn" onclick="stepSimParam(\'' + s.k + '\', ' + s.step + ', ' + s.min + ', ' + s.max + ')" aria-label="Increase ' + labelText + '">+</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    function stepLab(dir) {
      var nextId = ((currentLabId - 1 + dir + LABS.length) % LABS.length) + 1;
      loadLab(nextId, false);
    }

    function togglePlay() {
      simPlaying = !simPlaying;
      document.getElementById('play-label').textContent = simPlaying ? 'Pause' : 'Play';
    }

    function resetSim() {
      simTime = 0;
      simPlaying = true;
      document.getElementById('play-label').textContent = 'Pause';
    }

    function getCanvasPalette() {
      var dark = document.documentElement.classList.contains('dark');
      return dark
        ? { bg: '#0b1324', grid: 'rgba(148,163,184,0.08)', text: '#f1f5f9', muted: '#94a3b8', line: '#64748b', blue: '#3b82f6', teal: '#14b8a6', emerald: '#34d399' }
        : { bg: '#f8fafc', grid: 'rgba(30,64,175,0.06)', text: '#0f172a', muted: '#475569', line: '#475569', blue: '#1d4ed8', teal: '#0d9488', emerald: '#047857' };
    }

    function drawArrow(ctx, x1, y1, x2, y2, color, width) {
      var ang = Math.atan2(y2 - y1, x2 - x1);
      var head = 9;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width || 2.4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
      ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawMassBox(ctx, x, y, w, h, fill, label) {
      ctx.save();
      ctx.fillStyle = fill;
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + w / 2, y + h / 2);
      ctx.restore();
    }

    function setReadouts(items, eqHtml) {
      document.getElementById('sim-readouts').innerHTML = items.map(function (it) {
        return '<div class="glass-subcard" style="padding:7px 9px;">' +
          '<div style="font-size:0.65rem; color:var(--text-muted); font-weight:600;">' + it[0] + '</div>' +
          '<div style="font-size:0.82rem; font-weight:700; color:var(--accent-blue);">' + it[1] + '</div>' +
        '</div>';
      }).join('');
      document.getElementById('sim-eq').innerHTML = eqHtml;
    }

    function renderSimulationFrame(ctx, W, H, t) {
      var pal = getCanvasPalette();
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle architectural grid
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (var gx = 24; gx < W; gx += 24) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
      for (var gy = 24; gy < H; gy += 24) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

      var p = simParams;
      var id = currentLabId;

      if (id === 1) {
        var rMag = Math.sqrt(p.dx * p.dx + p.dy * p.dy + p.dz * p.dz);
        var fx = p.mag * p.dx / rMag, fy = p.mag * p.dy / rMag, fz = p.mag * p.dz / rMag;
        var ox = W * 0.34, oy = H * 0.68;
        drawArrow(ctx, ox, oy, ox, oy - 140, pal.line, 1.8);
        drawArrow(ctx, ox, oy, ox + 190, oy, pal.line, 1.8);
        drawArrow(ctx, ox, oy, ox - 95, oy + 68, pal.line, 1.8);
        ctx.fillStyle = pal.muted; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Z', ox - 12, oy - 135); ctx.fillText('Y', ox + 195, oy + 4); ctx.fillText('X', ox - 108, oy + 72);
        var pulse = 1 + 0.04 * Math.sin(t * 3);
        var tx = ox + (p.dy * 16 - p.dx * 8) * pulse;
        var ty = oy - (p.dz * 14 - p.dx * 5) * pulse;
        drawArrow(ctx, ox, oy, tx, ty, pal.blue, 3);
        ctx.fillStyle = pal.blue; ctx.font = 'bold 12px Georgia, serif';
        ctx.fillText('F = ' + p.mag + ' N', tx + 8, ty - 6);
        setReadouts([['F_x', fx.toFixed(1) + ' N'], ['F_y', fy.toFixed(1) + ' N'], ['F_z', fz.toFixed(1) + ' N'], ['|r_AB|', rMag.toFixed(2) + ' m']],
          '<b>F</b> = ' + fx.toFixed(1) + '<b>i</b> + ' + fy.toFixed(1) + '<b>j</b> + ' + fz.toFixed(1) + '<b>k</b> N');
      } else if (id === 2) {
        var rad = p.ang * Math.PI / 180;
        var R = Math.sqrt(p.p * p.p + p.q * p.q + 2 * p.p * p.q * Math.cos(rad));
        var th = Math.atan2(p.q * Math.sin(rad), p.p + p.q * Math.cos(rad)) * 180 / Math.PI;
        var ox = W * 0.28, oy = H * 0.72, sc = 1.15;
        var px = ox + p.p * sc, py = oy;
        var qx = ox + p.q * sc * Math.cos(rad), qy = oy - p.q * sc * Math.sin(rad);
        drawArrow(ctx, ox, oy, px, py, pal.blue, 2.8);
        drawArrow(ctx, ox, oy, qx, qy, pal.teal, 2.8);
        ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.muted;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + qx - ox, qy); ctx.lineTo(qx, qy); ctx.stroke(); ctx.setLineDash([]);
        drawArrow(ctx, ox, oy, px + qx - ox, qy, pal.emerald, 3.2);
        ctx.fillStyle = pal.text; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('P = ' + p.p + ' N', px - 25, py + 16);
        ctx.fillText('Q = ' + p.q + ' N', qx - 20, qy - 10);
        ctx.fillStyle = pal.emerald; ctx.fillText('R = ' + R.toFixed(1) + ' N', px + qx - ox + 8, qy);
        setReadouts([['Resultant R', R.toFixed(1) + ' N'], ['Angle θ', th.toFixed(1) + '°'], ['∑F_x', (p.p + p.q * Math.cos(rad)).toFixed(1) + ' N'], ['∑F_y', (p.q * Math.sin(rad)).toFixed(1) + ' N']],
          'R = √(P<sup>2</sup> + Q<sup>2</sup> + 2PQ cos α) = <b>' + R.toFixed(1) + ' N</b>');
      } else if (id === 3) {
        var rad = p.ang * Math.PI / 180;
        var M = p.f * p.arm * Math.sin(rad);
        var ox = W * 0.25, oy = H * 0.65, bx = ox + p.arm * 55;
        ctx.strokeStyle = pal.line; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx, oy); ctx.stroke();
        ctx.fillStyle = pal.blue; ctx.beginPath(); ctx.arc(ox, oy, 7, 0, Math.PI * 2); ctx.fill();
        drawArrow(ctx, bx, oy, bx + 75 * Math.cos(rad), oy - 75 * Math.sin(rad), pal.teal, 3);
        ctx.fillStyle = pal.text; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Pivot O', ox - 18, oy + 20);
        ctx.fillText('M_O = ' + M.toFixed(1) + ' N·m', ox + 40, oy - 45);
        setReadouts([['Moment M_O', M.toFixed(1) + ' N·m'], ['Perp Arm d_⊥', (p.arm * Math.sin(rad)).toFixed(2) + ' m']],
          'M<sub>O</sub> = F · d sin θ = <b>' + M.toFixed(1) + ' N·m</b>');
      } else if (id === 4) {
        var rad = p.ang * Math.PI / 180;
        var T = p.w / Math.cos(rad), Rw = p.w * Math.tan(rad);
        var wx = W * 0.34, cy = H * 0.66, r = 42;
        ctx.fillStyle = pal.line; ctx.fillRect(wx - 12, 24, 12, H - 48);
        ctx.strokeStyle = pal.blue; ctx.lineWidth = 2.4; ctx.fillStyle = 'rgba(59,130,246,0.14)';
        ctx.beginPath(); ctx.arc(wx + r, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        var ax = wx, ay = cy - r / Math.tan(rad);
        ctx.strokeStyle = pal.teal; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(ax, Math.max(28, ay)); ctx.lineTo(wx + r, cy); ctx.stroke();
        drawArrow(ctx, wx + r, cy, wx + r, cy + 56, pal.blue, 2.6);
        drawArrow(ctx, wx, cy, wx + r, cy, pal.emerald, 2.6);
        ctx.fillStyle = pal.text; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('W=' + p.w + 'N', wx + r + 8, cy + 48);
        ctx.fillText('T=' + T.toFixed(0) + 'N', wx + r + 14, cy - 28);
        setReadouts([['Tension T', T.toFixed(1) + ' N'], ['Wall Reaction R_w', Rw.toFixed(1) + ' N']],
          'T = ' + F('W', 'cos θ') + ' = <b>' + T.toFixed(1) + ' N</b>, R<sub>w</sub> = <b>' + Rw.toFixed(1) + ' N</b>');
      } else if (id === 5) {
        var aPos = Math.min(p.a, p.l - 0.5);
        var Rb = (p.p * aPos) / p.l, Ra = p.p - Rb;
        var x1 = W * 0.16, x2 = W * 0.84, by = H * 0.55;
        var px = x1 + (aPos / p.l) * (x2 - x1);
        ctx.strokeStyle = pal.line; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(x1, by); ctx.lineTo(x2, by); ctx.stroke();
        drawArrow(ctx, px, by - 65, px, by - 5, pal.blue, 3);
        drawArrow(ctx, x1, by + 55, x1, by + 6, pal.emerald, 2.6);
        drawArrow(ctx, x2, by + 55, x2, by + 6, pal.teal, 2.6);
        ctx.fillStyle = pal.text; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('P=' + p.p + 'kN', px - 22, by - 72);
        ctx.fillText('R_A=' + Ra.toFixed(1) + 'kN', x1 - 24, by + 72);
        ctx.fillText('R_B=' + Rb.toFixed(1) + 'kN', x2 - 24, by + 72);
        setReadouts([['Reaction R_A', Ra.toFixed(2) + ' kN'], ['Reaction R_B', Rb.toFixed(2) + ' kN']],
          'R<sub>B</sub> = ' + F('P · a', 'L') + ' = <b>' + Rb.toFixed(2) + ' kN</b>');
      } else if (id === 6) {
        var rad = p.th * Math.PI / 180;
        var N = p.w * Math.cos(rad), fMax = p.mu * N, gComp = p.w * Math.sin(rad);
        var slipping = gComp > fMax;
        var slide = slipping ? ((t * 45) % 90) : 0;
        ctx.save();
        ctx.translate(W * 0.22, H * 0.78);
        ctx.strokeStyle = pal.line; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(290, 0); ctx.lineTo(290, -290 * Math.tan(rad)); ctx.closePath(); ctx.stroke();
        ctx.rotate(-rad);
        var bx = 175 - slide;
        drawMassBox(ctx, bx, -34, 54, 34, slipping ? pal.teal : pal.blue, p.w + ' N');
        drawArrow(ctx, bx + 54, -17, bx + 95, -17, pal.emerald, 2.4);
        ctx.restore();
        setReadouts([['Normal N', N.toFixed(1) + ' N'], ['Max Friction', fMax.toFixed(1) + ' N'], ['Gravity Down', gComp.toFixed(1) + ' N'], ['Status', slipping ? 'SLIDING' : 'AT REST']],
          'f<sub>max</sub> = μ<sub>s</sub> W cos θ = <b>' + fMax.toFixed(1) + ' N</b>');
      } else if (id === 7) {
        var rad = p.th * Math.PI / 180;
        var Nf = p.w / (1 + 0.25 * p.muf), Nw = p.muf * Nf;
        var wx = W * 0.28, fy = H * 0.80, len = 165;
        var fx = wx + len * Math.cos(rad), wy = fy - len * Math.sin(rad);
        ctx.strokeStyle = pal.line; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(wx, 25); ctx.lineTo(wx, fy); ctx.lineTo(W * 0.82, fy); ctx.stroke();
        ctx.strokeStyle = pal.blue; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(fx, fy); ctx.stroke();
        drawArrow(ctx, (wx + fx) / 2, (wy + fy) / 2, (wx + fx) / 2, (wy + fy) / 2 + 48, pal.teal, 2.4);
        ctx.fillStyle = pal.text; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('W=' + p.w + 'N', (wx + fx) / 2 + 8, (wy + fy) / 2 + 36);
        setReadouts([['Floor N_f', Nf.toFixed(1) + ' N'], ['Wall N_w', Nw.toFixed(1) + ' N']],
          'N<sub>f</sub> = ' + F('W', '1 + μ<sub>w</sub>μ<sub>f</sub>') + ' = <b>' + Nf.toFixed(1) + ' N</b>');
      } else if (id === 8) {
        var a1 = 20 * p.hw, a2 = p.bf * 20;
        var yBar = (a1 * (p.hw / 2) + a2 * (p.hw + 10)) / (a1 + a2);
        var cx = W * 0.5, bot = H * 0.82, sc = 0.95;
        ctx.fillStyle = 'rgba(37,99,235,0.18)'; ctx.strokeStyle = pal.blue; ctx.lineWidth = 2;
        ctx.fillRect(cx - (p.bf * sc) / 2, bot - (p.hw + 20) * sc, p.bf * sc, 20 * sc);
        ctx.strokeRect(cx - (p.bf * sc) / 2, bot - (p.hw + 20) * sc, p.bf * sc, 20 * sc);
        ctx.fillStyle = 'rgba(13,148,136,0.18)'; ctx.strokeStyle = pal.teal;
        ctx.fillRect(cx - 10 * sc, bot - p.hw * sc, 20 * sc, p.hw * sc);
        ctx.strokeRect(cx - 10 * sc, bot - p.hw * sc, 20 * sc, p.hw * sc);
        var ny = bot - yBar * sc;
        ctx.strokeStyle = pal.emerald; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(cx - 130, ny); ctx.lineTo(cx + 130, ny); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = pal.emerald; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Centroid ȳ = ' + yBar.toFixed(1) + ' mm', cx + 52, ny - 6);
        setReadouts([['Centroid ȳ', yBar.toFixed(2) + ' mm'], ['Total Area', (a1 + a2) + ' mm²']],
          'ȳ = ' + F('∑A<sub>i</sub> y<sub>i</sub>', '∑A<sub>i</sub>') + ' = <b>' + yBar.toFixed(2) + ' mm</b>');
      } else if (id === 9) {
        var Ig = (p.b * Math.pow(p.h, 3)) / 12, A = p.b * p.h;
        var Iab = Ig + A * p.d * p.d;
        var cx = W * 0.5, cy = H * 0.45;
        ctx.fillStyle = 'rgba(37,99,235,0.16)'; ctx.strokeStyle = pal.blue; ctx.lineWidth = 2;
        ctx.fillRect(cx - p.b * 0.7, cy - p.h * 0.5, p.b * 1.4, p.h);
        ctx.strokeRect(cx - p.b * 0.7, cy - p.h * 0.5, p.b * 1.4, p.h);
        ctx.strokeStyle = pal.teal; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(cx - 130, cy); ctx.lineTo(cx + 130, cy); ctx.stroke();
        ctx.strokeStyle = pal.emerald;
        ctx.beginPath(); ctx.moveTo(cx - 130, cy + p.d); ctx.lineTo(cx + 130, cy + p.d); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = pal.text; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Centroidal Axis G', cx + 65, cy - 5);
        ctx.fillText('Parallel Axis AB (d=' + p.d + 'mm)', cx + 45, cy + p.d + 14);
        setReadouts([['I_G', (Ig / 1e6).toFixed(2) + '×10⁶ mm⁴'], ['I_AB', (Iab / 1e6).toFixed(2) + '×10⁶ mm⁴']],
          'I<sub>AB</sub> = I<sub>G</sub> + A·d<sup>2</sup> = <b>' + (Iab / 1e6).toFixed(2) + ' &times; 10<sup>6</sup> mm<sup>4</sup></b>');
      } else if (id === 10) {
        // Lab 10: Ring vs. Solid Disc Rolling Down an Inclined Plane + Fixed-Axis Comparison
        var rad = p.th * Math.PI / 180;
        var g = 9.81;
        var aDisc = (2 / 3) * g * Math.sin(rad);
        var aRing = (1 / 2) * g * Math.sin(rad);

        if (currentSubcase === 0) {
          ctx.save();
          ctx.translate(W * 0.16, H * 0.24);
          ctx.strokeStyle = pal.line; ctx.lineWidth = 2.2;
          var slopeLen = 330;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(slopeLen * Math.cos(rad), slopeLen * Math.sin(rad)); ctx.lineTo(0, slopeLen * Math.sin(rad)); ctx.closePath(); ctx.stroke();
          ctx.rotate(rad);

          var cycle = (t % 3.6);
          var dPos = Math.min(slopeLen - 34, 24 + 0.5 * aDisc * 34 * cycle * cycle);
          var rPos = Math.min(slopeLen - 34, 24 + 0.5 * aRing * 34 * cycle * cycle);
          var radPx = 22;

          // Solid Disc (Blue, faster)
          ctx.save();
          ctx.translate(dPos, -radPx);
          ctx.rotate((dPos - 24) / radPx);
          ctx.fillStyle = pal.blue; ctx.beginPath(); ctx.arc(0, 0, radPx, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(radPx, 0); ctx.stroke();
          ctx.restore();

          // Thin Ring (Teal, slower)
          ctx.save();
          ctx.translate(rPos, -radPx - 2);
          ctx.rotate((rPos - 24) / radPx);
          ctx.strokeStyle = pal.teal; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, radPx - 2, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = pal.text; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(radPx - 3, 0); ctx.stroke();
          ctx.restore();
          ctx.restore();

          ctx.fillStyle = pal.blue; ctx.font = 'bold 11px sans-serif';
          ctx.fillText('Solid Disc (Blue): a = (2/3)g sin θ = ' + aDisc.toFixed(2) + ' m/s²', W * 0.44, 32);
          ctx.fillStyle = pal.teal;
          ctx.fillText('Thin Ring (Teal): a = (1/2)g sin θ = ' + aRing.toFixed(2) + ' m/s²', W * 0.44, 50);

          setReadouts([['a_disc (2/3 g sin θ)', aDisc.toFixed(2) + ' m/s²'], ['a_ring (1/2 g sin θ)', aRing.toFixed(2) + ' m/s²'], ['I_disc', (0.5 * p.m * p.r * p.r).toFixed(2) + ' kg·m²'], ['I_ring', (p.m * p.r * p.r).toFixed(2) + ' kg·m²']],
            'a<sub>disc</sub> = ' + F('2', '3') + 'g sin θ = <b>' + aDisc.toFixed(2) + ' m/s<sup>2</sup></b> vs. a<sub>ring</sub> = ' + F('1', '2') + 'g sin θ = <b>' + aRing.toFixed(2) + ' m/s<sup>2</sup></b>');
        } else {
          var Id = 0.5 * p.m * p.r * p.r, Ir = p.m * p.r * p.r;
          var torque = 40;
          var angD = 0.5 * (torque / Id) * t * t;
          var angR = 0.5 * (torque / Ir) * t * t;
          // Left: Solid Disc
          ctx.save(); ctx.translate(W * 0.32, H * 0.52); ctx.rotate(angD);
          ctx.fillStyle = pal.blue; ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(52, 0); ctx.stroke();
          ctx.restore();
          // Right: Thin Ring
          ctx.save(); ctx.translate(W * 0.68, H * 0.52); ctx.rotate(angR);
          ctx.strokeStyle = pal.teal; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 0, 48, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = pal.text; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(48, 0); ctx.stroke();
          ctx.restore();
          ctx.fillStyle = pal.text; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('Solid Disc (I = ½MR²)', W * 0.32, H * 0.84);
          ctx.fillText('Thin Ring (I = MR²)', W * 0.68, H * 0.84);
          ctx.textAlign = 'left';
          setReadouts([['I_disc', Id.toFixed(2) + ' kg·m²'], ['I_ring', Ir.toFixed(2) + ' kg·m²'], ['α_disc (40 N·m)', (torque / Id).toFixed(2) + ' rad/s²'], ['α_ring (40 N·m)', (torque / Ir).toFixed(2) + ' rad/s²']],
            'α<sub>disc</sub> = 2 · α<sub>ring</sub> under identical torque τ');
        }
      } else if (id === 11) {
        var tc = t % 4;
        var v = p.u + p.a * tc;
        var s = p.u * tc + 0.5 * p.a * tc * tc;
        var trackY = H * 0.34, carX = 45 + Math.min(W - 120, s * 6.5);
        ctx.strokeStyle = pal.line; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(35, trackY); ctx.lineTo(W - 35, trackY); ctx.stroke();
        drawMassBox(ctx, carX, trackY - 28, 52, 28, pal.blue, v.toFixed(1) + ' m/s');
        // Live v-t plot below
        var gx = 55, gy = H * 0.88, gw = W - 110, gh = 95;
        ctx.strokeStyle = pal.line; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();
        ctx.strokeStyle = pal.teal; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(gx, gy - p.u * 2); ctx.lineTo(gx + (tc / 4) * gw, gy - Math.min(gh, v * 2)); ctx.stroke();
        ctx.fillStyle = pal.muted; ctx.font = 'bold 10px sans-serif'; ctx.fillText('v-t Linear Graph (Slope = a)', gx + 8, gy - gh + 12);
        setReadouts([['Time t', tc.toFixed(2) + ' s'], ['Velocity v', v.toFixed(2) + ' m/s'], ['Displacement s', s.toFixed(2) + ' m']],
          'v = u + at = <b>' + v.toFixed(2) + ' m/s</b>, s = ut + ' + F('1', '2') + 'at<sup>2</sup> = <b>' + s.toFixed(2) + ' m</b>');
      } else if (id === 12) {
        var rad = p.ang * Math.PI / 180;
        var N = Math.max(0, p.m * 9.81 - p.p * Math.sin(rad));
        var fk = p.mu * N;
        var acc = Math.max(0, (p.p * Math.cos(rad) - fk) / p.m);
        var xPos = 60 + ((0.5 * acc * t * t * 35) % (W - 160));
        var fy = H * 0.68;
        ctx.strokeStyle = pal.line; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(35, fy); ctx.lineTo(W - 35, fy); ctx.stroke();
        drawMassBox(ctx, xPos, fy - 42, 64, 42, pal.blue, p.m + ' kg');
        drawArrow(ctx, xPos + 64, fy - 21, xPos + 64 + 65 * Math.cos(rad), fy - 21 - 65 * Math.sin(rad), pal.emerald, 2.8);
        setReadouts([['Normal N', N.toFixed(1) + ' N'], ['Friction f_k', fk.toFixed(1) + ' N'], ['Accel a', acc.toFixed(2) + ' m/s²']],
          'a = ' + F('P cos α − μ<sub>k</sub>(mg − P sin α)', 'm') + ' = <b>' + acc.toFixed(2) + ' m/s<sup>2</sup></b>');
      } else if (id === 13) {
        var R = p.m * (9.81 + p.a);
        var bob = Math.sin(t * 2.5) * (p.a * 5);
        var cx = W * 0.5, cy = H * 0.52 + bob;
        ctx.strokeStyle = pal.line; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(cx, 16); ctx.lineTo(cx, cy - 62); ctx.stroke();
        ctx.strokeStyle = pal.blue; ctx.lineWidth = 2.4;
        ctx.strokeRect(cx - 56, cy - 62, 112, 118);
        drawMassBox(ctx, cx - 22, cy + 12, 44, 42, pal.teal, p.m + ' kg');
        drawArrow(ctx, cx, cy + 56, cx, cy + 16, pal.emerald, 2.6);
        ctx.fillStyle = pal.text; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Floor Reaction R = ' + R.toFixed(1) + ' N', cx + 66, cy + 10);
        setReadouts([['Floor Reaction R', R.toFixed(1) + ' N'], ['True Weight mg', (p.m * 9.81).toFixed(1) + ' N']],
          'R = m(g + a) = <b>' + R.toFixed(1) + ' N</b>');
      } else if (id === 14) {
        // Lab 14: 3 Pulley Setups with Exact Tangent Routing & Clamped Travel
        var g = 9.81;
        if (currentSubcase === 0) {
          // Setup 1: Inclined Block m1 + Movable Pulley m2 (a1 = 2 a2)
          var rad = p.th * Math.PI / 180;
          var a2 = Math.max(-2.5, Math.min(3.5, (p.mb * g - 2 * p.ma * g * Math.sin(rad)) / (p.mb + 4 * p.ma)));
          var a1 = 2 * a2;
          var T = p.ma * (g * Math.sin(rad) + a1);
          var phase = 0.5 - 0.5 * Math.cos(t * 1.4);
          var travel = Math.sign(a2) * phase * 36;

          var ix1 = 55, iy1 = H - 38, ix2 = 235, iy2 = iy1 - (ix2 - ix1) * Math.tan(rad);
          ctx.strokeStyle = pal.line; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(ix1, iy1); ctx.lineTo(ix2, iy1); ctx.lineTo(ix2, iy2); ctx.closePath(); ctx.stroke();

          var pTopX = ix2 + 8, pTopY = iy2 - 8;
          ctx.strokeStyle = pal.line; ctx.beginPath(); ctx.arc(pTopX, pTopY, 10, 0, Math.PI * 2); ctx.stroke();

          var pMovX = pTopX + 42, pMovY = Math.max(68, Math.min(H - 85, 118 + travel));
          ctx.strokeStyle = pal.teal; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(pMovX, pMovY, 12, 0, Math.PI * 2); ctx.stroke();
          // Ceiling anchor for right segment
          ctx.fillStyle = pal.line; ctx.fillRect(pMovX + 4, 24, 16, 6);

          ctx.save();
          ctx.translate(ix1, iy1); ctx.rotate(-rad);
          var b1x = Math.max(18, Math.min(130, 68 + travel * 1.6));
          drawMassBox(ctx, b1x, -28, 44, 28, pal.blue, 'm₁=' + p.ma + 'kg');
          ctx.restore();

          // Rope segments
          var rStartX = ix1 + (b1x + 44) * Math.cos(rad) + 14 * Math.sin(rad);
          var rStartY = iy1 - (b1x + 44) * Math.sin(rad) + 14 * Math.cos(rad);
          ctx.strokeStyle = pal.muted; ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(rStartX, rStartY);
          ctx.lineTo(pTopX - 4, pTopY - 9);
          ctx.moveTo(pTopX + 10, pTopY);
          ctx.lineTo(pMovX - 12, pMovY);
          ctx.moveTo(pMovX + 12, pMovY);
          ctx.lineTo(pMovX + 12, 30);
          ctx.stroke();

          drawMassBox(ctx, pMovX - 24, pMovY + 16, 48, 30, pal.teal, 'm₂=' + p.mb + 'kg');
          setReadouts([['Accel a₁ (Incline)', a1.toFixed(2) + ' m/s²'], ['Accel a₂ (Pulley)', a2.toFixed(2) + ' m/s²'], ['Cord Tension T', T.toFixed(1) + ' N'], ['Ratio', 'a₁ = 2 a₂']],
            'a<sub>1</sub> = 2 a<sub>2</sub> = <b>' + a1.toFixed(2) + ' m/s<sup>2</sup></b>, T = <b>' + T.toFixed(1) + ' N</b>');
        } else if (currentSubcase === 1) {
          // Setup 2: 3-Pulley Compound Tackle (Exact tangent-to-tangent rope routing, a_effort = 3 a_load)
          var aLoad = (3 * p.ma * g - p.mb * g) / (9 * p.ma + p.mb);
          var aEffort = 3 * aLoad;
          var T = p.ma * (g - aEffort);
          var phase = 0.5 - 0.5 * Math.cos(t * 1.4);
          var dyLoad = Math.sign(aLoad) * phase * 24;

          var cX = W * 0.5;
          ctx.fillStyle = pal.line; ctx.fillRect(cX - 95, 22, 190, 7);

          // Upper Fixed Pulley P1 (cX - 24, y=58, r=16) & Lower Fixed Guide P3 (cX + 42, y=58, r=14)
          var p1x = cX - 24, p1y = 58, r1 = 16;
          var p2x = cX - 8, p2y = Math.max(125, Math.min(H - 85, 165 - dyLoad)), r2 = 16;
          var p3x = cX + 48, p3y = 58, r3 = 14;

          // Brackets
          ctx.strokeStyle = pal.line; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(p1x, 29); ctx.lineTo(p1x, p1y); ctx.moveTo(p3x, 29); ctx.lineTo(p3x, p3y); ctx.stroke();

          // Exact tangent-to-tangent rope path:
          // 1. Anchor at (p1x - r1, 29) -> down to P2 left tangent (p2x - r2, p2y)
          // 2. Around P2 bottom -> P2 right tangent (p2x + r2, p2y) -> up to P1 right tangent (p1x + r1, p1y)
          // 3. Over P1 top -> P1 left tangent (p1x - r1, p1y) -> across/over P3 top -> down to Effort m1
          ctx.strokeStyle = pal.muted; ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.moveTo(p2x - r2, 29);
          ctx.lineTo(p2x - r2, p2y);
          ctx.arc(p2x, p2y, r2, Math.PI, 0, true);
          ctx.lineTo(p1x + r1, p1y);
          ctx.arc(p1x, p1y, r1, 0, Math.PI, true);
          ctx.lineTo(p1x - r1, p1y + 18);
          ctx.stroke();

          // Guide segment from P1 top over P3 to Effort m1
          var m1y = Math.max(105, Math.min(H - 65, 145 + dyLoad * 2.2));
          ctx.beginPath();
          ctx.moveTo(p1x, p1y - r1);
          ctx.lineTo(p3x, p3y - r3);
          ctx.arc(p3x, p3y, r3, -Math.PI / 2, 0, false);
          ctx.lineTo(p3x + r3, m1y);
          ctx.stroke();

          // Draw Pulley Wheels
          [ [p1x, p1y, r1, pal.blue], [p2x, p2y, r2, pal.teal], [p3x, p3y, r3, pal.blue] ].forEach(function (pw) {
            ctx.fillStyle = pal.bg; ctx.strokeStyle = pw[3]; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.arc(pw[0], pw[1], pw[2], 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          });

          drawMassBox(ctx, p2x - 28, p2y + r2 + 8, 56, 32, pal.teal, 'Load ' + p.mb + 'kg');
          drawMassBox(ctx, p3x + r3 - 24, m1y, 48, 30, pal.blue, 'm₁ ' + p.ma + 'kg');

          setReadouts([['Effort Accel a₁', aEffort.toFixed(2) + ' m/s²'], ['Load Accel a₂', aLoad.toFixed(2) + ' m/s²'], ['Cord Tension T', T.toFixed(1) + ' N'], ['Constraint', 'a₁ = 3 a₂']],
            'a<sub>effort</sub> = 3 · a<sub>load</sub> = <b>' + aEffort.toFixed(2) + ' m/s<sup>2</sup></b>');
        } else {
          // Setup 3: Two-Pulley System with Strict Travel Clamping (First weight never hits ceiling)
          var a2 = (p.mb * g - 2 * p.ma * g) / (p.mb + 4 * p.ma);
          var a1 = 2 * a2;
          var T = p.ma * (g + a1);
          var phase = 0.5 - 0.5 * Math.cos(t * 1.4);
          var dy2 = Math.sign(a2) * phase * 22;
          var dy1 = -2 * dy2;

          var cX = W * 0.5;
          ctx.fillStyle = pal.line; ctx.fillRect(cX - 95, 22, 190, 7);
          var pFixX = cX - 42, pFixY = 58, r = 16;
          var pMovX = cX + 26, pMovY = Math.max(125, Math.min(H - 85, 155 + dy2));

          ctx.strokeStyle = pal.line; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(pFixX, 29); ctx.lineTo(pFixX, pFixY); ctx.stroke();

          // Clamp m1 strictly below fixed pulley (min y = 98)
          var m1Y = Math.max(98, Math.min(H - 58, 145 + dy1));

          ctx.strokeStyle = pal.muted; ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.moveTo(pFixX - r, m1Y);
          ctx.lineTo(pFixX - r, pFixY);
          ctx.arc(pFixX, pFixY, r, Math.PI, 0, false);
          ctx.lineTo(pMovX - r, pMovY);
          ctx.arc(pMovX, pMovY, r, Math.PI, 0, true);
          ctx.lineTo(pMovX + r, 29);
          ctx.stroke();

          ctx.fillStyle = pal.bg; ctx.strokeStyle = pal.blue; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.arc(pFixX, pFixY, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = pal.teal;
          ctx.beginPath(); ctx.arc(pMovX, pMovY, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

          drawMassBox(ctx, pFixX - r - 25, m1Y, 50, 30, pal.blue, 'm₁=' + p.ma + 'kg');
          drawMassBox(ctx, pMovX - 26, pMovY + r + 8, 52, 30, pal.teal, 'm₂=' + p.mb + 'kg');

          setReadouts([['Accel a₁', a1.toFixed(2) + ' m/s²'], ['Accel a₂', a2.toFixed(2) + ' m/s²'], ['Cord Tension T', T.toFixed(1) + ' N'], ['Constraint', 'a₁ = 2 a₂']],
            'a<sub>1</sub> = 2 a<sub>2</sub> = <b>' + a1.toFixed(2) + ' m/s<sup>2</sup></b>');
        }
      } else if (id === 15) {
        // Lab 15: True Curvature Bending in n-t Coordinates
        var an = (p.v * p.v) / p.rho;
        var aTot = Math.sqrt(an * an + p.at * p.at);
        var kappa = 1 / p.rho;

        // Visual radius scales directly with p.rho so smaller rho bends path sharply
        var visR = 52 + (p.rho - 12) * 2.1;
        var cx = W * 0.5, cy = H * 0.84 + (visR - 95);
        var halfSpan = Math.min(1.15, 145 / visR);

        // Osculating circle dashed arc
        ctx.save();
        ctx.strokeStyle = pal.muted; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(cx, cy, visR, -Math.PI / 2 - halfSpan * 1.15, -Math.PI / 2 + halfSpan * 1.15); ctx.stroke();
        ctx.setLineDash([]);

        // Main curved track
        ctx.strokeStyle = pal.blue; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(cx, cy, visR, -Math.PI / 2 - halfSpan, -Math.PI / 2 + halfSpan); ctx.stroke();

        // Particle moving along curve
        var ang = -Math.PI / 2 + Math.sin(t * (p.v / 14)) * (halfSpan * 0.85);
        var px = cx + visR * Math.cos(ang);
        var py = cy + visR * Math.sin(ang);

        // Radius line from Center of Curvature C to Particle
        var cVisY = Math.min(H - 18, cy);
        ctx.strokeStyle = pal.teal; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(cx, cVisY); ctx.lineTo(px, py); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = pal.teal; ctx.beginPath(); ctx.arc(cx, cVisY, 4, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 10px sans-serif'; ctx.fillText('Center C (ρ=' + p.rho + 'm)', cx + 8, cVisY - 4);

        // Tangential vector a_t & Normal vector a_n
        var tx = -Math.sin(ang), ty = Math.cos(ang);
        var nx = -Math.cos(ang), ny = -Math.sin(ang);
        drawArrow(ctx, px, py, px + tx * (22 + p.at * 6), py + ty * (22 + p.at * 6), pal.emerald, 2.6);
        drawArrow(ctx, px, py, px + nx * Math.min(85, 18 + an * 3.2), py + ny * Math.min(85, 18 + an * 3.2), pal.teal, 2.8);

        ctx.fillStyle = pal.blue; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        setReadouts([['Normal a_n', an.toFixed(2) + ' m/s²'], ['Tangential a_t', p.at.toFixed(2) + ' m/s²'], ['Total |a|', aTot.toFixed(2) + ' m/s²'], ['Curvature κ', kappa.toFixed(3) + ' m⁻¹']],
          'a<sub>n</sub> = ' + F('v<sup>2</sup>', 'ρ') + ' = <b>' + an.toFixed(2) + ' m/s<sup>2</sup></b>, |a| = <b>' + aTot.toFixed(2) + ' m/s<sup>2</sup></b>');
      } else if (id === 16) {
        // Lab 16: Projectile Motion with 4 Subcases
        var g = 9.81;
        var rad = p.th * Math.PI / 180;
        var ox = 45, oy = H - 36;

        if (currentSubcase === 0) {
          // 1. Ground-to-Ground
          var T = (2 * p.u * Math.sin(rad)) / g;
          var Hmax = (p.u * p.u * Math.sin(rad) * Math.sin(rad)) / (2 * g);
          var R = (p.u * p.u * Math.sin(2 * rad)) / g;
          var sc = Math.min((W - 90) / Math.max(40, R), (H - 70) / Math.max(20, Hmax));

          ctx.strokeStyle = pal.line; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(25, oy); ctx.lineTo(W - 25, oy); ctx.stroke();

          ctx.strokeStyle = pal.blue; ctx.lineWidth = 2.4; ctx.beginPath();
          for (var i = 0; i <= 60; i++) {
            var ti = (i / 60) * T;
            var x = ox + p.u * Math.cos(rad) * ti * sc;
            var y = oy - (p.u * Math.sin(rad) * ti - 0.5 * g * ti * ti) * sc;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();

          var tc = (t * 1.4) % Math.max(0.2, T);
          var bx = ox + p.u * Math.cos(rad) * tc * sc;
          var by = oy - (p.u * Math.sin(rad) * tc - 0.5 * g * tc * tc) * sc;
          ctx.fillStyle = pal.emerald; ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();

          setReadouts([['Range R', R.toFixed(1) + ' m'], ['Max Height H', Hmax.toFixed(1) + ' m'], ['Flight Time T', T.toFixed(2) + ' s']],
            'R = ' + F('u<sup>2</sup> sin 2θ', 'g') + ' = <b>' + R.toFixed(1) + ' m</b>');
        } else if (currentSubcase === 1) {
          // 2. Building Top (Half-Projectile)
          var h = p.extra;
          var T = Math.sqrt((2 * h) / g);
          var R = p.u * Math.cos(rad) * T;
          var sc = Math.min((W - 110) / Math.max(30, R), (H - 70) / Math.max(15, h));
          var topY = oy - h * sc;

          ctx.fillStyle = 'rgba(100,116,139,0.22)'; ctx.strokeStyle = pal.line; ctx.lineWidth = 2;
          ctx.fillRect(25, topY, 38, h * sc); ctx.strokeRect(25, topY, 38, h * sc);
          ctx.beginPath(); ctx.moveTo(25, oy); ctx.lineTo(W - 25, oy); ctx.stroke();

          var sx = 63;
          ctx.strokeStyle = pal.blue; ctx.lineWidth = 2.4; ctx.beginPath();
          for (var i = 0; i <= 50; i++) {
            var ti = (i / 50) * T;
            var x = sx + p.u * Math.cos(rad) * ti * sc;
            var y = topY + (0.5 * g * ti * ti - p.u * Math.sin(rad) * ti) * sc;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();

          var tc = (t * 1.4) % Math.max(0.2, T);
          var bx = sx + p.u * Math.cos(rad) * tc * sc;
          var by = topY + (0.5 * g * tc * tc - p.u * Math.sin(rad) * tc) * sc;
          ctx.fillStyle = pal.teal; ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();

          setReadouts([['Building Height h', h + ' m'], ['Horizontal Range R', R.toFixed(1) + ' m'], ['Flight Time t', T.toFixed(2) + ' s']],
            't = √' + F('2h', 'g') + ' = <b>' + T.toFixed(2) + ' s</b>, R = <b>' + R.toFixed(1) + ' m</b>');
        } else {
          // 3. Up-Inclined (+β) & 4. Down-Inclined (-β)
          var sign = currentSubcase === 2 ? 1 : -1;
          var beta = sign * Math.min(30, p.extra) * Math.PI / 180;
          var alpha = Math.max(0.12, rad - beta);
          var T = (2 * p.u * Math.sin(alpha)) / (g * Math.cos(beta));
          var R = (p.u * p.u / (g * Math.cos(beta) * Math.cos(beta))) * (Math.sin(2 * alpha + beta) - Math.sin(beta));
          var baseY = currentSubcase === 2 ? H - 34 : 95;
          var sc = Math.min((W - 95) / Math.max(40, Math.abs(R) * Math.cos(beta)), 2.2);

          ctx.strokeStyle = pal.line; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(ox, baseY); ctx.lineTo(ox + 280 * Math.cos(beta), baseY - 280 * Math.sin(beta)); ctx.stroke();

          ctx.strokeStyle = pal.blue; ctx.lineWidth = 2.4; ctx.beginPath();
          for (var i = 0; i <= 60; i++) {
            var ti = (i / 60) * T;
            var x = ox + p.u * Math.cos(rad) * ti * sc;
            var y = baseY - (p.u * Math.sin(rad) * ti - 0.5 * g * ti * ti) * sc;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();

          var tc = (t * 1.4) % Math.max(0.2, T);
          var bx = ox + p.u * Math.cos(rad) * tc * sc;
          var by = baseY - (p.u * Math.sin(rad) * tc - 0.5 * g * tc * tc) * sc;
          ctx.fillStyle = pal.emerald; ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();

          setReadouts([['Incline Range R', R.toFixed(1) + ' m'], ['Flight Time T', T.toFixed(2) + ' s'], ['Slope β', (sign * Math.min(30, p.extra)) + '°']],
            'T = ' + F('2u sin α', 'g cos β') + ' = <b>' + T.toFixed(2) + ' s</b>, R<sub>inc</sub> = <b>' + R.toFixed(1) + ' m</b>');
        }
      } else if (id === 17) {
        var w0 = (2 * Math.PI * p.rpm) / 60;
        var w = w0 + p.alp * (t % 5);
        var theta = w0 * (t % 5) + 0.5 * p.alp * Math.pow(t % 5, 2);
        var cx = W * 0.5, cy = H * 0.52, rPx = 78;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(theta);
        ctx.strokeStyle = pal.blue; ctx.lineWidth = 3; ctx.fillStyle = 'rgba(37,99,235,0.12)';
        ctx.beginPath(); ctx.arc(0, 0, rPx, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-rPx, 0); ctx.lineTo(rPx, 0); ctx.moveTo(0, -rPx); ctx.lineTo(0, rPx); ctx.stroke();
        ctx.fillStyle = pal.emerald; ctx.beginPath(); ctx.arc(rPx, 0, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        setReadouts([['ω_0', w0.toFixed(2) + ' rad/s'], ['Current ω', w.toFixed(2) + ' rad/s'], ['Rim Speed v', (p.r * w).toFixed(2) + ' m/s'], ['Normal a_n', (p.r * w * w).toFixed(1) + ' m/s²']],
          'ω = ' + F('2πN', '60') + ' = <b>' + w0.toFixed(2) + ' rad/s</b>, v = rω = <b>' + (p.r * w).toFixed(2) + ' m/s</b>');
      } else if (id === 18) {
        var R = 0.25, k = 0.42;
        var Id = p.md * k * k;
        var alp = (p.tau - p.ml * 9.81 * R) / (Id + p.ml * R * R);
        var aLoad = R * alp;
        var tc = t % 3.5;
        var ang = 0.5 * alp * tc * tc;
        var lift = Math.max(-55, Math.min(55, 0.5 * aLoad * tc * tc * 26));
        var cx = W * 0.42, cy = H * 0.46;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(-ang);
        ctx.fillStyle = 'rgba(37,99,235,0.14)'; ctx.strokeStyle = pal.blue; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(56, 0); ctx.stroke();
        ctx.restore();
        var lx = cx + 56, ly = Math.max(95, Math.min(H - 42, cy + 72 - lift));
        ctx.strokeStyle = pal.line; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(lx, cy); ctx.lineTo(lx, ly); ctx.stroke();
        drawMassBox(ctx, lx - 24, ly, 48, 30, pal.teal, p.ml + ' kg');
        setReadouts([['Drum I_O', Id.toFixed(2) + ' kg·m²'], ['Angular α', alp.toFixed(2) + ' rad/s²'], ['Load Accel a', aLoad.toFixed(2) + ' m/s²']],
          'α = ' + F('τ − m g R', 'I<sub>O</sub> + m R<sup>2</sup>') + ' = <b>' + alp.toFixed(2) + ' rad/s<sup>2</sup></b>');
      }
    }

    function tickCanvas(ts) {
      if (!lastFrameTs) lastFrameTs = ts;
      var dt = Math.min(0.05, (ts - lastFrameTs) / 1000);
      lastFrameTs = ts;
      if (simPlaying) simTime += dt;

      var canvas = document.getElementById('sim-canvas');
      if (canvas && canvas.offsetParent !== null) {
        var dpr = Math.max(2, window.devicePixelRatio || 2);
        var rect = canvas.getBoundingClientRect();
        var w = Math.max(280, Math.round(rect.width));
        var h = Math.max(240, Math.round(rect.height));
        if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
          canvas.width = w * dpr;
          canvas.height = h * dpr;
        }
        var ctx = canvas.getContext('2d');
        ctx.save();
        ctx.scale(dpr, dpr);
        renderSimulationFrame(ctx, w, h, simTime);
        ctx.restore();
      }
      requestAnimationFrame(tickCanvas);
    }

    // =========================================================================
    // 10. LIGHT-MODE ARCHITECTURAL PDF GENERATOR (STACKED FRACTIONS + SUBSCRIPTS)
    // =========================================================================
    function buildPdfFromCanvases(canvases, filename) {
      var objects = [];
      function addObj(str) {
        objects.push(str);
        return objects.length;
      }

      var catalogId = addObj('');
      var pagesId = addObj('');
      var pageIds = [];

      for (var i = 0; i < canvases.length; i++) {
        var c = canvases[i];
        var dataUrl = c.toDataURL('image/jpeg', 0.92);
        var b64 = dataUrl.split(',')[1];
        var bin = atob(b64);
        var len = bin.length;

        var imgId = addObj(
          '<< /Type /XObject /Subtype /Image /Width ' + c.width + ' /Height ' + c.height +
          ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + len + ' >>\nstream\n' +
          bin + '\nendstream'
        );

        var contentStream = 'q\n595.28 0 0 841.89 0 0 cm\n/Im' + i + ' Do\nQ\n';
        var contentId = addObj('<< /Length ' + contentStream.length + ' >>\nstream\n' + contentStream + 'endstream');

        var pId = addObj(
          '<< /Type /Page /Parent ' + pagesId + ' 0 R /MediaBox [0 0 595.28 841.89] ' +
          '/Resources << /XObject << /Im' + i + ' ' + imgId + ' 0 R >> >> /Contents ' + contentId + ' 0 R >>'
        );
        pageIds.push(pId);
      }

      objects[catalogId - 1] = '<< /Type /Catalog /Pages ' + pagesId + ' 0 R >>';
      objects[pagesId - 1] = '<< /Type /Pages /Kids [' + pageIds.map(function (id) { return id + ' 0 R'; }).join(' ') + '] /Count ' + pageIds.length + ' >>';

      var pdf = '%PDF-1.4\n';
      var offsets = [0];
      for (var j = 0; j < objects.length; j++) {
        offsets.push(pdf.length);
        pdf += (j + 1) + ' 0 obj\n' + objects[j] + '\nendobj\n';
      }

      var xrefStart = pdf.length;
      pdf += 'xref\n0 ' + (objects.length + 1) + '\n';
      pdf += '0000000000 65535 f \n';
      for (var k = 1; k < offsets.length; k++) {
        pdf += ('0000000000' + offsets[k]).slice(-10) + ' 00000 n \n';
      }
      pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root ' + catalogId + ' 0 R >>\nstartxref\n' + xrefStart + '\n%%EOF';

      var bytes = new Uint8Array(pdf.length);
      for (var m = 0; m < pdf.length; m++) bytes[m] = pdf.charCodeAt(m) & 0xff;
      var blob = new Blob([bytes], { type: 'application/pdf' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    }

    // Draw exact KSU CET Light Vector Artwork (Torch Flame + Pen Nib + Bold KSU CET)
    function drawKsuLightEmblem(ctx, x, y, scale) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.moveTo(10, 24);
      ctx.bezierCurveTo(6, 10, 22, 2, 44, 2);
      ctx.bezierCurveTo(32, 9, 25, 13, 22, 19);
      ctx.bezierCurveTo(29, 15, 36, 14, 41, 15);
      ctx.bezierCurveTo(31, 18, 26, 21, 25, 25);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(11, 27);
      ctx.lineTo(27, 27);
      ctx.lineTo(22, 56);
      ctx.lineTo(18, 56);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(19.5, 42);
      ctx.lineTo(19.5, 55);
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 32px Georgia, Times New Roman, serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('KSU', 33, 43);
      ctx.fillStyle = '#0284c7';
      ctx.font = '800 12px Arial, Helvetica, sans-serif';
      ctx.fillText('CET', 73, 56);
      ctx.restore();
    }

    // Draw exact SAC Learn Light Vector Artwork (Star + Laptop Frame + Rising Student + Open Book)
    function drawSacLightEmblem(ctx, x, y, scale, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha !== undefined ? alpha : 1;

      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      var sx = 40, sy = 9, spikes = 5, outerR = 7.5, innerR = 3.3;
      for (var i = 0; i < spikes * 2; i++) {
        var r = (i % 2 === 0) ? outerR : innerR;
        var ang = (i * Math.PI) / spikes - Math.PI / 2;
        if (i === 0) ctx.moveTo(sx + Math.cos(ang) * r, sy + Math.sin(ang) * r);
        else ctx.lineTo(sx + Math.cos(ang) * r, sy + Math.sin(ang) * r);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 4;
      ctx.lineJoin = 'round';
      ctx.strokeRect(11, 19, 58, 37);

      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.arc(40, 49, 23, Math.PI, 0, false);
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(44, 25, 4.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(37, 16);
      ctx.bezierCurveTo(34, 29, 35, 43, 40, 52);
      ctx.bezierCurveTo(44, 41, 51, 32, 60, 26);
      ctx.bezierCurveTo(49, 27, 43, 31, 40, 35);
      ctx.bezierCurveTo(38, 29, 37, 22, 37, 16);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(5, 67);
      ctx.quadraticCurveTo(23, 58, 40, 65);
      ctx.quadraticCurveTo(57, 58, 75, 67);
      ctx.lineTo(71, 73);
      ctx.quadraticCurveTo(56, 65, 40, 72);
      ctx.quadraticCurveTo(24, 65, 9, 73);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    // Draw Light Architectural Paper Grid, Top Logos, Centered SAC Watermark & Footer
    function drawLightStudySheetChrome(ctx, W, H, titleText, subtitleText, pageLabel) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 0.85;
      for (var gx = 28; gx < W; gx += 28) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }
      for (var gy = 28; gy < H; gy += 28) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }

      // Centered Low-Opacity SAC Learn Emblem + Title Watermark in Background
      drawSacLightEmblem(ctx, W / 2 - 140, H / 2 - 155, 3.5, 0.065);
      ctx.save();
      ctx.globalAlpha = 0.055;
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.font = 'bold 54px Georgia, Times New Roman, serif';
      ctx.fillText('SAC LEARN', W / 2, H / 2 + 150);
      ctx.font = 'bold 20px Arial, Helvetica, sans-serif';
      ctx.fillText('STUDENT ASSIST CELL • KSU CET', W / 2, H / 2 + 182);
      ctx.restore();

      // Top-Left Brand Cluster: 1. KSU CET Light Emblem, 2. SAC Learn Light Emblem
      drawKsuLightEmblem(ctx, 42, 24, 0.92);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(148, 28); ctx.lineTo(148, 76); ctx.stroke();
      drawSacLightEmblem(ctx, 158, 22, 0.72, 1);

      // Top-Right Document Header
      ctx.textAlign = 'right';
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 24px Georgia, Times New Roman, serif';
      ctx.fillText(titleText, W - 44, 48);
      ctx.fillStyle = '#1d4ed8';
      ctx.font = 'bold 14px Arial, Helvetica, sans-serif';
      ctx.fillText(subtitleText, W - 44, 71);

      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(42, 90); ctx.lineTo(W - 42, 90); ctx.stroke();

      // Compact Page Footer
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(42, H - 52); ctx.lineTo(W - 42, H - 52); ctx.stroke();
      drawKsuLightEmblem(ctx, 42, H - 46, 0.42);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#64748b';
      ctx.font = '12px Arial, Helvetica, sans-serif';
      ctx.fillText('SAC Learn • Student Assist Cell (KSU CET) • GCEST103 Engineering Mechanics', 96, H - 27);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 12px Arial, Helvetica, sans-serif';
      ctx.fillText(pageLabel, W - 44, H - 27);
    }

    // Parse HTML string with <span class="frac">, <sub>, <sup> into structured math tokens
    function tokenizeMathHtml(htmlStr) {
      var container = document.createElement('div');
      container.innerHTML = htmlStr;
      var tokens = [];

      function pushPlainWords(str, style) {
        var parts = str.split(/(\s+)/);
        for (var i = 0; i < parts.length; i++) {
          var p = parts[i];
          if (!p) continue;
          if (/^\s+$/.test(p)) {
            tokens.push({ type: 'space' });
          } else {
            var slashMatch = p.match(/^([A-Za-z0-9Δθφωαβγπ]+)\/([A-Za-z0-9Δθφωαβγπ²³]+)$/);
            if (slashMatch) {
              tokens.push({
                type: 'frac',
                num: [{ type: 'text', text: slashMatch[1], bold: style.bold }],
                den: [{ type: 'text', text: slashMatch[2], bold: style.bold }]
              });
            } else {
              tokens.push({ type: 'text', text: p, bold: style.bold });
            }
          }
        }
      }

      function walk(node, style) {
        if (node.nodeType === 3) {
          pushPlainWords(node.nodeValue, style);
          return;
        }
        if (node.nodeType !== 1) return;
        var tag = node.tagName.toLowerCase();
        if (tag === 'span' && node.classList && node.classList.contains('frac')) {
          var numEl = node.querySelector('.num');
          var denEl = node.querySelector('.den');
          tokens.push({
            type: 'frac',
            num: numEl ? tokenizeMathHtml(numEl.innerHTML) : [],
            den: denEl ? tokenizeMathHtml(denEl.innerHTML) : []
          });
          return;
        }
        if (tag === 'sub') {
          tokens.push({ type: 'sub', text: node.textContent || '' });
          return;
        }
        if (tag === 'sup') {
          tokens.push({ type: 'sup', text: node.textContent || '' });
          return;
        }
        var nextStyle = { bold: style.bold || tag === 'strong' || tag === 'b' };
        for (var c = 0; c < node.childNodes.length; c++) {
          walk(node.childNodes[c], nextStyle);
        }
      }

      walk(container, { bold: false });
      return tokens;
    }

    function measureToken(ctx, tok, fontSize, fontFamily) {
      if (tok.type === 'space') {
        ctx.font = fontSize + 'px ' + fontFamily;
        return ctx.measureText(' ').width;
      }
      if (tok.type === 'text') {
        ctx.font = (tok.bold ? 'bold ' : '') + fontSize + 'px ' + fontFamily;
        return ctx.measureText(tok.text).width;
      }
      if (tok.type === 'sub' || tok.type === 'sup') {
        ctx.font = 'bold ' + Math.round(fontSize * 0.72) + 'px ' + fontFamily;
        return ctx.measureText(tok.text).width + 1;
      }
      if (tok.type === 'frac') {
        var subSize = Math.max(11, Math.round(fontSize * 0.78));
        var numW = measureTokenList(ctx, tok.num, subSize, fontFamily);
        var denW = measureTokenList(ctx, tok.den, subSize, fontFamily);
        return Math.max(numW, denW) + 10;
      }
      return 0;
    }

    function measureTokenList(ctx, list, fontSize, fontFamily) {
      var w = 0;
      for (var i = 0; i < list.length; i++) {
        w += measureToken(ctx, list[i], fontSize, fontFamily);
      }
      return w;
    }

    function layoutMathLines(ctx, tokens, maxW, fontSize, fontFamily) {
      var groups = [];
      for (var i = 0; i < tokens.length; i++) {
        var t = tokens[i];
        if (t.type === 'space') {
          groups.push([t]);
        } else if ((t.type === 'sub' || t.type === 'sup') && groups.length > 0 && groups[groups.length - 1][0].type !== 'space') {
          groups[groups.length - 1].push(t);
        } else {
          groups.push([t]);
        }
      }

      var lines = [];
      var curLine = [];
      var curW = 0;

      for (var g = 0; g < groups.length; g++) {
        var grp = groups[g];
        var isSpace = grp[0].type === 'space';
        var gw = measureTokenList(ctx, grp, fontSize, fontFamily);
        if (isSpace && curLine.length === 0) continue;
        if (!isSpace && curW + gw > maxW && curLine.length > 0) {
          lines.push(curLine);
          curLine = grp.slice();
          curW = gw;
        } else {
          for (var k = 0; k < grp.length; k++) curLine.push(grp[k]);
          curW += gw;
        }
      }
      if (curLine.length > 0) lines.push(curLine);
      return lines;
    }

    function drawMathLines(ctx, lines, x, startY, fontSize, lineHeight, color, fontFamily) {
      ctx.save();
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';

      for (var li = 0; li < lines.length; li++) {
        var line = lines[li];
        var baseY = startY + li * lineHeight;
        var curX = x;

        for (var ti = 0; ti < line.length; ti++) {
          var tok = line[ti];
          if (tok.type === 'space') {
            ctx.font = fontSize + 'px ' + fontFamily;
            curX += ctx.measureText(' ').width;
          } else if (tok.type === 'text') {
            ctx.font = (tok.bold ? 'bold ' : '') + fontSize + 'px ' + fontFamily;
            ctx.fillText(tok.text, curX, baseY);
            curX += ctx.measureText(tok.text).width;
          } else if (tok.type === 'sub') {
            var subFont = Math.round(fontSize * 0.72);
            ctx.font = 'bold ' + subFont + 'px ' + fontFamily;
            ctx.fillText(tok.text, curX, baseY + Math.round(fontSize * 0.24));
            curX += ctx.measureText(tok.text).width + 1;
          } else if (tok.type === 'sup') {
            var supFont = Math.round(fontSize * 0.72);
            ctx.font = 'bold ' + supFont + 'px ' + fontFamily;
            ctx.fillText(tok.text, curX, baseY - Math.round(fontSize * 0.36));
            curX += ctx.measureText(tok.text).width + 1;
          } else if (tok.type === 'frac') {
            var fSize = Math.max(11, Math.round(fontSize * 0.78));
            var numW = measureTokenList(ctx, tok.num, fSize, fontFamily);
            var denW = measureTokenList(ctx, tok.den, fSize, fontFamily);
            var boxW = Math.max(numW, denW) + 8;
            var midY = baseY - Math.round(fontSize * 0.30);

            drawMathLines(ctx, [tok.num], curX + (boxW - numW) / 2, midY - 4, fSize, fSize, color, fontFamily);

            ctx.lineWidth = 1.45;
            ctx.beginPath();
            ctx.moveTo(curX + 2, midY);
            ctx.lineTo(curX + boxW - 2, midY);
            ctx.stroke();

            drawMathLines(ctx, [tok.den], curX + (boxW - denW) / 2, midY + fSize + 1, fSize, fSize, color, fontFamily);

            curX += boxW + 3;
          }
        }
      }
      ctx.restore();
    }

    // Export Questions-Only Light-Mode PYQ PDF (2024–2026)
    function downloadPyqPdf() {
      try {
        showToast('Generating Light-Mode 2024–2026 PYQ Question Bank PDF...');
        var W = 1190, H = 1684;
        var pages = [];
        var c = document.createElement('canvas'); c.width = W; c.height = H;
        var ctx = c.getContext('2d');
        var fontFamily = 'Times New Roman, Georgia, serif';
        var fontSize = 19;
        var lineHeight = 36;

        var pageNum = 1;
        drawLightStudySheetChrome(
          ctx, W, H,
          'GCEST103 — Engineering Mechanics PYQ Bank',
          'KTU B.Tech S1 Archive (2024–2026) • Questions Only',
          'Page ' + pageNum
        );

        var y = 132;
        PYQ_DATA.forEach(function (item, idx) {
          var headerBadge = (idx + 1) + '. [' + item.exam + ' • Module ' + item.mod + ' • ' + item.topic + ']';
          var tokens = tokenizeMathHtml(item.q);
          var lines = layoutMathLines(ctx, tokens, W - 124, fontSize, fontFamily);
          var boxH = 34 + lines.length * lineHeight + 14;

          if (y + boxH > H - 72) {
            pages.push(c);
            c = document.createElement('canvas'); c.width = W; c.height = H;
            ctx = c.getContext('2d');
            pageNum++;
            drawLightStudySheetChrome(
              ctx, W, H,
              'GCEST103 — Engineering Mechanics PYQ Bank',
              'KTU B.Tech S1 Archive (2024–2026) • Questions Only',
              'Page ' + pageNum
            );
            y = 132;
          }

          ctx.fillStyle = 'rgba(248, 250, 252, 0.94)';
          ctx.strokeStyle = '#93c5fd';
          ctx.lineWidth = 1.5;
          ctx.fillRect(42, y - 16, W - 84, boxH);
          ctx.strokeRect(42, y - 16, W - 84, boxH);

          ctx.fillStyle = '#1d4ed8';
          ctx.fillRect(42, y - 16, 5, boxH);

          ctx.textAlign = 'left';
          ctx.fillStyle = '#1d4ed8';
          ctx.font = 'bold 15px Arial, Helvetica, sans-serif';
          ctx.fillText(headerBadge, 60, y + 8);

          drawMathLines(ctx, lines, 60, y + 40, fontSize, lineHeight, '#0f172a', fontFamily);

          y += boxH + 18;
        });

        pages.push(c);
        buildPdfFromCanvases(pages, 'SAC_Learn_GCEST103_PYQ_Bank_2024_2026.pdf');
        showToast('Light-Mode PYQ Bank PDF Downloaded!');
      } catch (e) {
        showToast('Unable to export PDF in this browser');
      }
    }

    // Export Light-Mode 1-Module-Per-Page 2x2 Formula Sheet PDF (Strict Grid Containment)
    function downloadFormulaPdf() {
      try {
        showToast('Generating Light-Mode 2x2 Formula Map PDF (4 Pages)...');
        var W = 1190, H = 1684;
        var pages = [];
        var fontFamily = 'Times New Roman, Georgia, serif';

        FORMULA_GRIDS.forEach(function (mod, mIdx) {
          var c = document.createElement('canvas'); c.width = W; c.height = H;
          var ctx = c.getContext('2d');

          drawLightStudySheetChrome(
            ctx, W, H,
            'GCEST103 — Formula & Concept Sheet',
            mod.title + ' (1 Module / Page)',
            'Module ' + mod.mod + ' • Page ' + (mIdx + 1) + ' of 4'
          );

          var marginX = 42;
          var topY = 114;
          var bottomY = H - 70;
          var gapX = 24;
          var gapY = 24;
          var colW = (W - marginX * 2 - gapX) / 2;
          var rowH = (bottomY - topY - gapY) / 2;

          mod.cells.forEach(function (cell, ci) {
            var col = ci % 2;
            var row = Math.floor(ci / 2);
            var bx = marginX + col * (colW + gapX);
            var by = topY + row * (rowH + gapY);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 1.8;
            ctx.fillRect(bx, by, colW, rowH);
            ctx.strokeRect(bx, by, colW, rowH);

            ctx.fillStyle = '#eff6ff';
            ctx.fillRect(bx + 1, by + 1, colW - 2, 46);
            ctx.strokeStyle = '#bfdbfe';
            ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(bx, by + 47); ctx.lineTo(bx + colW, by + 47); ctx.stroke();

            ctx.textAlign = 'left';
            ctx.fillStyle = '#1e3a8a';
            ctx.font = 'bold 19px Georgia, Times New Roman, serif';
            ctx.fillText(cell.head, bx + 18, by + 30);

            ctx.save();
            ctx.beginPath();
            ctx.rect(bx + 8, by + 50, colW - 16, rowH - 58);
            ctx.clip();

            var eqTokens = tokenizeMathHtml(cell.eq);
            var eqFontSize = 18;
            var eqInnerMaxW = colW - 60;
            var eqLines = layoutMathLines(ctx, eqTokens, eqInnerMaxW, eqFontSize, fontFamily);
            while (eqLines.length > 3 && eqFontSize > 13) {
              eqFontSize -= 1;
              eqLines = layoutMathLines(ctx, eqTokens, eqInnerMaxW, eqFontSize, fontFamily);
            }
            var eqLineH = Math.round(eqFontSize * 2.15);
            var eqBoxH = eqLines.length * eqLineH + 22;

            var eqBoxX = bx + 16;
            var eqBoxY = by + 62;
            var eqBoxW = colW - 32;
            ctx.fillStyle = '#f0f9ff';
            ctx.strokeStyle = '#0d9488';
            ctx.lineWidth = 1.5;
            ctx.fillRect(eqBoxX, eqBoxY, eqBoxW, eqBoxH);
            ctx.strokeRect(eqBoxX, eqBoxY, eqBoxW, eqBoxH);

            drawMathLines(
              ctx,
              eqLines,
              eqBoxX + 14,
              eqBoxY + Math.round(eqLineH * 0.78),
              eqFontSize,
              eqLineH,
              '#0f172a',
              fontFamily
            );

            var curY = eqBoxY + eqBoxH + 34;
            var bFontSize = 16.5;
            var bLineH = 34;
            var bMaxW = colW - 44;

            cell.bullets.forEach(function (bHtml) {
              var bTokens = tokenizeMathHtml('• ' + bHtml);
              var bLines = layoutMathLines(ctx, bTokens, bMaxW, bFontSize, fontFamily);
              if (curY + (bLines.length - 1) * bLineH <= by + rowH - 14) {
                drawMathLines(ctx, bLines, bx + 20, curY, bFontSize, bLineH, '#1e293b', fontFamily);
                curY += bLines.length * bLineH + 10;
              }
            });

            ctx.restore();
          });

          pages.push(c);
        });

        buildPdfFromCanvases(pages, 'SAC_Learn_GCEST103_Formula_Sheet.pdf');
        showToast('Light-Mode 4-Page Formula Sheet PDF Downloaded!');
      } catch (e) {
        showToast('Unable to export PDF in this browser');
      }
    }

    // =========================================================================
    // 11. SYNCHRONOUS INITIALIZATION
    // =========================================================================
    (function initApp() {
      try {
        var saved = localStorage.getItem('sac-gcest103-theme');
        if (saved === 'light') {
          document.documentElement.classList.remove('dark');
          document.getElementById('icon-sun').classList.add('hidden');
          document.getElementById('icon-moon').classList.remove('hidden');
        }
      } catch (e) {}

      try {
        renderLabsGrid('all');
        loadLab(1, false);
        renderPyqCards();
        renderFormulaSheet();
        startQuiz('all');
        filterFlashcards('all');
        navigateTo('home');
        requestAnimationFrame(tickCanvas);
      } catch (err) {}
    })();
