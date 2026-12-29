// EDIT THIS FILE. price is in rand.
const PRODUCTS = [
    {
        "name":  "Air filter GY6 (AIR 001 AIR)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-gy6-air-001-air-p7.jpg",
        "description":  "Air filter spare for GY6. Details: TRIANGLE, CONE FILTERS. Code AIR 001 AIR."
    },
    {
        "name":  "Air filter (AIR 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-general-air-004-p7.jpg",
        "description":  "Air filter spare. Details: 32MM. Code AIR 004."
    },
    {
        "name":  "Air filter GY6 (AIR 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-gy6-air-008-p7.jpg",
        "description":  "Air filter spare for GY6. Details: SQUARE. Code AIR 008."
    },
    {
        "name":  "Air filter SUZUKI AN 125 (AIR 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-suzuki-an-125-air-013-p7.jpg",
        "description":  "Air filter spare for SUZUKI AN 125. Details: GY6. Code AIR 013."
    },
    {
        "name":  "Air filter POCKET BIKE (AIR 015)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-pocket-bike-air-015-p7.jpg",
        "description":  "Air filter spare for POCKET BIKE. Details: PULLSTART. Code AIR 015."
    },
    {
        "name":  "Air filter HONDA ELITE (AIR 036)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-honda-elite-air-036-p7.jpg",
        "description":  "Air filter spare for HONDA ELITE. Code AIR 036."
    },
    {
        "name":  "Exhaust pipe GY6 (PIPE 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Exhaust pipe",
        "price":  1,
        "image":  "images/exhaust-pipe-gy6-pipe-003-p7.jpg",
        "description":  "Exhaust pipe spare for GY6. Details: J PIPE. Code PIPE 003."
    },
    {
        "name":  "Air filter GY6 (AIR 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-gy6-air-002-p7.jpg",
        "description":  "Air filter spare for GY6. Details: ROUND, PITBIKE AIR FILTERS. Code AIR 002."
    },
    {
        "name":  "Air filter (AIR 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-general-air-007-p7.jpg",
        "description":  "Air filter spare. Details: 35MM. Code AIR 007."
    },
    {
        "name":  "Air filter LINHAI 260 (AIR 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-linhai-260-air-012-p7.jpg",
        "description":  "Air filter spare for LINHAI 260. Details: ATV UNIVERSAL. Code AIR 012."
    },
    {
        "name":  "Air filter HONDA XR (AIR 014)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-honda-xr-air-014-p7.jpg",
        "description":  "Air filter spare for HONDA XR. Details: HOLE TO HOLE 81MM \u0026 109M. Code AIR 014."
    },
    {
        "name":  "Air filter YBR 125 (AIR 033)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-ybr-125-air-033-p7.jpg",
        "description":  "Air filter spare for YBR 125. Code AIR 033."
    },
    {
        "name":  "Air filter XR 125 (AIR 035)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-xr-125-air-035-p7.jpg",
        "description":  "Air filter spare for XR 125. Code AIR 035."
    },
    {
        "name":  "Air filter VELOCITY CGL 125/1 (AIR 038)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Air filter",
        "price":  1,
        "image":  "images/air-filter-velocity-cgl-125-1-air-038-p7.jpg",
        "description":  "Air filter spare for VELOCITY CGL 125/1. Code AIR 038."
    },
    {
        "name":  "Other spares COOLING COVERS (W7-15)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cooling-covers-w7-15-p7.jpg",
        "description":  "Other spares spare for COOLING COVERS. Details: GY6 125 TO 150. Code W7-15."
    },
    {
        "name":  "Other spares LINHAI (W8-16)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-linhai-w8-16-p8.jpg",
        "description":  "Other spares spare for LINHAI. Details: WHEEL BEARINGS, SIZE: 302005. Code W8-16."
    },
    {
        "name":  "Yoke bearing GN 125 (BLA 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Yoke bearing",
        "price":  1,
        "image":  "images/yoke-bearing-gn-125-bla-010-p8.jpg",
        "description":  "Yoke bearing spare for GN 125. Details: YOKE BEARINGS, SIZE: 45x25x12.95, 48x27x13. Code BLA 010."
    },
    {
        "name":  "Other spares CG 125 (W8-18)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-w8-18-p8.jpg",
        "description":  "Other spares spare for CG 125. Details: YOKE BEARINGS, SIZE: 41x22.5x12.5, 41x24x13. Code W8-18."
    },
    {
        "name":  "Yoke bearing GY6 (BLA 012A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Yoke bearing",
        "price":  1,
        "image":  "images/yoke-bearing-gy6-bla-012a-p8.jpg",
        "description":  "Yoke bearing spare for GY6. Details: YOKE BEARINGS, SIZE:, 48x30.7/46x30x(12.5), 43x28/42.5x25x(10.8). Code BLA 012A."
    },
    {
        "name":  "Spring set (SPRINGS 1PRINGS)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Spring set",
        "price":  1,
        "image":  "images/spring-set-general-springs-1prings-p8.jpg",
        "description":  "Spring set spare. Details: SPRING SET CG,, CD 110, GY6, 84mm, 102mm,, 104mm. Code SPRINGS 1PRINGS."
    },
    {
        "name":  "Yoke bearing ADVENTURE (BLA 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Yoke bearing",
        "price":  1,
        "image":  "images/yoke-bearing-adventure-bla-012-p8.jpg",
        "description":  "Yoke bearing spare for ADVENTURE. Details: YOKE BEARINGS, SIZE: 62x35x17.25, 45x26x12.5. Code BLA 012."
    },
    {
        "name":  "Yoke bearing PIT BIKE (BLA 020)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Yoke bearing",
        "price":  1,
        "image":  "images/yoke-bearing-pit-bike-bla-020-p8.jpg",
        "description":  "Yoke bearing spare for PIT BIKE. Details: YOKE BEARINGS. Code BLA 020."
    },
    {
        "name":  "Spring set (SPRING 2)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Spring set",
        "price":  1,
        "image":  "images/spring-set-general-spring-2-p8.jpg",
        "description":  "Spring set spare. Details: SPRING SET CG 125,, CGL 125 150, 101,8MM, 104,7MM, 83MM. Code SPRING 2."
    },
    {
        "name":  "Spring set CGL (SPRING C)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Spring set",
        "price":  1,
        "image":  "images/spring-set-cgl-spring-c-p8.jpg",
        "description":  "Spring set spare for CGL. Details: MAIN STAND SPRING. Code SPRING C."
    },
    {
        "name":  "Brake part FA 54 (BRAKE 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-54-brake-001-p9.jpg",
        "description":  "Brake part spare for FA 54. Details: Honda MB50, CB125,CG125,CG150. Code BRAKE 001."
    },
    {
        "name":  "Brake part FA 37 (BRAKE 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-37-brake-004-p9.jpg",
        "description":  "Brake part spare for FA 37. Details: GY6. Code BRAKE 004."
    },
    {
        "name":  "Brake part AG 100 (BRAKE 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-ag-100-brake-007-p9.jpg",
        "description":  "Brake part spare for AG 100. Details: Yamaha AG100. Code BRAKE 007."
    },
    {
        "name":  "Brake part CH90 (BRAKE 10)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-ch90-brake-10-p9.jpg",
        "description":  "Brake part spare for CH90. Details: SYM/HONDA, FA151. Code BRAKE 10."
    },
    {
        "name":  "Brake part FA 235 (BRAKE 021)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-235-brake-021-p9.jpg",
        "description":  "Brake part spare for FA 235. Code BRAKE 021."
    },
    {
        "name":  "Brake part GS125R (BRAKE 024)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-gs125r-brake-024-p9.jpg",
        "description":  "Brake part spare for GS125R. Details: FA715, HONDA CBF 150. Code BRAKE 024."
    },
    {
        "name":  "Brake part FA 343 (BRAKE 027)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-343-brake-027-p9.jpg",
        "description":  "Brake part spare for FA 343. Details: HONDA CBR125/, HONDA XL125. Code BRAKE 027."
    },
    {
        "name":  "Brake part FA 475 (BRAKE 033)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-475-brake-033-p9.jpg",
        "description":  "Brake part spare for FA 475. Details: LINHAI 260. Code BRAKE 033."
    },
    {
        "name":  "Brake part SYM (BRAKE 039)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-sym-brake-039-p9.jpg",
        "description":  "Brake part spare for SYM. Details: FA264. Code BRAKE 039."
    },
    {
        "name":  "Brake part FA 152 (BRAKE 042)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-152-brake-042-p9.jpg",
        "description":  "Brake part spare for FA 152. Details: HONDA E-STORM. Code BRAKE 042."
    },
    {
        "name":  "Other spares FA 101 (W9-35)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-fa-101-w9-35-p9.jpg",
        "description":  "Other spares spare for FA 101. Details: Yamaha DT80,DT125. Code W9-35."
    },
    {
        "name":  "Brake part FA 93 (BRAKE 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-93-brake-003-p9.jpg",
        "description":  "Brake part spare for FA 93. Details: F32. Code BRAKE 003."
    },
    {
        "name":  "Brake part FA 165 (BRAKE 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-165-brake-005-p9.jpg",
        "description":  "Brake part spare for FA 165. Code BRAKE 005."
    },
    {
        "name":  "Brake part FA 135 (BRAKE 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-135-brake-006-p9.jpg",
        "description":  "Brake part spare for FA 135. Code BRAKE 006."
    },
    {
        "name":  "Brake part FA 169 (BRAKE 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-169-brake-008-p9.jpg",
        "description":  "Brake part spare for FA 169. Details: BWS. Code BRAKE 008."
    },
    {
        "name":  "Brake part FX100 (BRAKE 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fx100-brake-009-p9.jpg",
        "description":  "Brake part spare for FX100. Code BRAKE 009."
    },
    {
        "name":  "Brake part FA 208 (BRAKE 11)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-208-brake-11-p9.jpg",
        "description":  "Brake part spare for FA 208. Code BRAKE 11."
    },
    {
        "name":  "Brake part FA 86 (BRAKE 020)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-86-brake-020-p9.jpg",
        "description":  "Brake part spare for FA 86. Code BRAKE 020."
    },
    {
        "name":  "Brake part AG 50 (BRAKE 022)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-ag-50-brake-022-p9.jpg",
        "description":  "Brake part spare for AG 50. Code BRAKE 022."
    },
    {
        "name":  "Brake part LINHAI 260 (BRAKE 023)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-linhai-260-brake-023-p9.jpg",
        "description":  "Brake part spare for LINHAI 260. Details: FA 270. Code BRAKE 023."
    },
    {
        "name":  "Brake part FA 143 (BRAKE)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-143-brake-p9.jpg",
        "description":  "Brake part spare for FA 143. Details: HONDA XR. Code BRAKE."
    },
    {
        "name":  "Brake part FA 617 (BRAKE 026)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-617-brake-026-p9.jpg",
        "description":  "Brake part spare for FA 617. Details: GS125R. Code BRAKE 026."
    },
    {
        "name":  "Brake part FA 375 (BRAKE)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-375-brake-p9.jpg",
        "description":  "Brake part spare for FA 375. Details: HONDA XR CBF, CBR125. Code BRAKE."
    },
    {
        "name":  "Brake part HONDA (BRAKE 029)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-honda-brake-029-p9.jpg",
        "description":  "Brake part spare for HONDA. Details: FA 629, CB 125, CBR 125, CBF 150. Code BRAKE 029."
    },
    {
        "name":  "Brake part ATV (BRAKE)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-atv-brake-p9.jpg",
        "description":  "Brake part spare for ATV. Details: EXPLORER, FA 416. Code BRAKE."
    },
    {
        "name":  "Brake part BIG BOY (BRAKE 038)",
        "bike":  "Big Boy",
        "bikes":  [
                      "Big Boy"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-big-boy-brake-038-p9.jpg",
        "description":  "Brake part spare for BIG BOY. Details: SYM,HONDA,SWIFT, FA151. Code BRAKE 038."
    },
    {
        "name":  "Brake part YBR (BRAKE 040)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-ybr-brake-040-p9.jpg",
        "description":  "Brake part spare for YBR. Details: YAMAHA, FA464. Code BRAKE 040."
    },
    {
        "name":  "Brake part HONDA (BRAKE 041)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-honda-brake-041-p9.jpg",
        "description":  "Brake part spare for HONDA. Details: ELITE, FA143. Code BRAKE 041."
    },
    {
        "name":  "Brake part FA 84 (BRAKE 043)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fa-84-brake-043-p9.jpg",
        "description":  "Brake part spare for FA 84. Code BRAKE 043."
    },
    {
        "name":  "Chain tensioner CG 125 (TEN 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain tensioner",
        "price":  1,
        "image":  "images/chain-tensioner-cg-125-ten-001-p10.jpg",
        "description":  "Chain tensioner spare for CG 125. Details: CHAIN TENTIONER. Code TEN 001."
    },
    {
        "name":  "Chain tensioner CG 125 (TEN 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain tensioner",
        "price":  1,
        "image":  "images/chain-tensioner-cg-125-ten-004-p10.jpg",
        "description":  "Chain tensioner spare for CG 125. Details: GN125, CHAIN TENTIONER. Code TEN 004."
    },
    {
        "name":  "Wheel hub CGL 125 150 (HUB 003)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Wheel hub",
        "price":  1,
        "image":  "images/wheel-hub-cgl-125-150-hub-003-p10.jpg",
        "description":  "Wheel hub spare for CGL 125 150. Details: E-STORM, VELOCITY. Code HUB 003."
    },
    {
        "name":  "Wheel hub CD110 (HUB 11A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Wheel hub",
        "price":  1,
        "image":  "images/wheel-hub-cd110-hub-11a-p10.jpg",
        "description":  "Wheel hub spare for CD110. Details: REAR HUB, NO BEARINGS. Code HUB 11A."
    },
    {
        "name":  "Other spares VELOCITY (W10-58)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-velocity-w10-58-p10.jpg",
        "description":  "Other spares spare for VELOCITY. Details: 150 CGL, BACK BRAKE, RETAINING ROD, WITH BOLT AND PIN. Code W10-58."
    },
    {
        "name":  "Wheel hub CGL 125 150 (HUB 15A)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Wheel hub",
        "price":  1,
        "image":  "images/wheel-hub-cgl-125-150-hub-15a-p10.jpg",
        "description":  "Wheel hub spare for CGL 125 150. Details: VELOCITY, FRONT BRAKE ARM, ASSEMBLY. Code HUB 15A."
    },
    {
        "name":  "Brake rod CD 110 (BRROD 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake rod",
        "price":  1,
        "image":  "images/brake-rod-cd-110-brrod-001-p10.jpg",
        "description":  "Brake rod spare for CD 110. Code BRROD 001."
    },
    {
        "name":  "Brake rod CG 125 (BRROD 004)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Brake rod",
        "price":  1,
        "image":  "images/brake-rod-cg-125-brrod-004-p10.jpg",
        "description":  "Brake rod spare for CG 125. Details: 150 VELOCITY, LITTLE LONGER, THAN BRROD 002. Code BRROD 004."
    },
    {
        "name":  "Chain tensioner CD 110 (TEN 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain tensioner",
        "price":  1,
        "image":  "images/chain-tensioner-cd-110-ten-002-p10.jpg",
        "description":  "Chain tensioner spare for CD 110. Details: CHAIN TENTIONER. Code TEN 002."
    },
    {
        "name":  "Chain tensioner CGL 125 (TEN 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain tensioner",
        "price":  1,
        "image":  "images/chain-tensioner-cgl-125-ten-003-p10.jpg",
        "description":  "Chain tensioner spare for CGL 125. Details: CHAIN TENTIONER. Code TEN 003."
    },
    {
        "name":  "Chain tensioner CG 125 (TEN 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain tensioner",
        "price":  1,
        "image":  "images/chain-tensioner-cg-125-ten-005-p10.jpg",
        "description":  "Chain tensioner spare for CG 125. Details: CHAIN TENTIONER, ID HOLE: 18MM. Code TEN 005."
    },
    {
        "name":  "Chain tensioner VELOCITY (TEN 007)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Chain tensioner",
        "price":  1,
        "image":  "images/chain-tensioner-velocity-ten-007-p10.jpg",
        "description":  "Chain tensioner spare for VELOCITY. Details: G, CARGO 150/175, !!, CHAIN TENTIONER, EAR. Code TEN 007."
    },
    {
        "name":  "Wheel hub CD 110 (HUB 11)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Wheel hub",
        "price":  1,
        "image":  "images/wheel-hub-cd-110-hub-11-p10.jpg",
        "description":  "Wheel hub spare for CD 110. Details: REAR HUB, WITH BEARINGS. Code HUB 11."
    },
    {
        "name":  "Wheel hub GN125 (HUB 12)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Wheel hub",
        "price":  1,
        "image":  "images/wheel-hub-gn125-hub-12-p10.jpg",
        "description":  "Wheel hub spare for GN125. Details: REAR HUB. Code HUB 12."
    },
    {
        "name":  "Other spares CD 110 (W10-70)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cd-110-w10-70-p10.jpg",
        "description":  "Other spares spare for CD 110. Details: REAR HUB STUD, ONT. Code W10-70."
    },
    {
        "name":  "Other spares VELOCITY (W10-71)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-velocity-w10-71-p10.jpg",
        "description":  "Other spares spare for VELOCITY. Details: CG 150, SPROCKET HUB PIN. Code W10-71."
    },
    {
        "name":  "Other spares CGL 125 15 (W10-72)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cgl-125-15-w10-72-p10.jpg",
        "description":  "Other spares spare for CGL 125 15. Details: VELOCITY, FRONT HUB, ODS. Code W10-72."
    },
    {
        "name":  "Wheel hub CGL 125 (HUB 16A)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Wheel hub",
        "price":  1,
        "image":  "images/wheel-hub-cgl-125-hub-16a-p10.jpg",
        "description":  "Wheel hub spare for CGL 125. Details: 150 VELOCITY, BACK BRAKE ARM, ASSEMBLY. Code HUB 16A."
    },
    {
        "name":  "Other spares CG 125 (W10-74)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-w10-74-p10.jpg",
        "description":  "Other spares spare for CG 125. Code W10-74."
    },
    {
        "name":  "Brake rod GN 125 (BRROD 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake rod",
        "price":  1,
        "image":  "images/brake-rod-gn-125-brrod-003-p10.jpg",
        "description":  "Brake rod spare for GN 125. Code BRROD 003."
    },
    {
        "name":  "Brake rod VELOCITY (BRROD 005)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Brake rod",
        "price":  1,
        "image":  "images/brake-rod-velocity-brrod-005-p10.jpg",
        "description":  "Brake rod spare for VELOCITY. Details: G, CARGO 150/175. Code BRROD 005."
    },
    {
        "name":  "Brake part GY6 CG (BRAKE 15)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-gy6-cg-brake-15-p11.jpg",
        "description":  "Brake part spare for GY6 CG. Details: JONWAY SPIRIT, CG 125 \u0026 GY6, 105/25MM. Code BRAKE 15."
    },
    {
        "name":  "Brake part AX 100 (BRAKE 19)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-ax-100-brake-19-p11.jpg",
        "description":  "Brake part spare for AX 100. Details: 110/29MM. Code BRAKE 19."
    },
    {
        "name":  "Brake part XR 125 (BRAKE 045)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-xr-125-brake-045-p11.jpg",
        "description":  "Brake part spare for XR 125. Details: 110/25MM. Code BRAKE 045."
    },
    {
        "name":  "Brake part BWS/PGO (BRAKE D 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-bws-pgo-brake-d-001-p11.jpg",
        "description":  "Brake part spare for BWS/PGO. Details: CENTER HOLE:41MM, HOLES: 3, HOLE- HOLE:57MM, OD: 155MM, FLAT DISK. Code BRAKE D 001."
    },
    {
        "name":  "Brake part JAVA 170 (BRAKE D 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-java-170-brake-d-006-p11.jpg",
        "description":  "Brake part spare for JAVA 170. Details: CENTER HOLE:58MM, HOLES: 3, HOLE-HOLE:69MM, OD: 181MM, FLAT DISK. Code BRAKE D 006."
    },
    {
        "name":  "Brake part GY6 (BRAKE BOLT 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-gy6-brake-bolt-1-p11.jpg",
        "description":  "Brake part spare for GY6. Details: 20MMX8MM, SET OF 4. Code BRAKE BOLT 1."
    },
    {
        "name":  "Other spares GN 125 (W11-84)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gn-125-w11-84-p11.jpg",
        "description":  "Other spares spare for GN 125. Details: FITS VELOCITY, 125/28MM. Code W11-84."
    },
    {
        "name":  "Brake part AN 125 (BRAKE 17)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-an-125-brake-17-p11.jpg",
        "description":  "Brake part spare for AN 125. Details: 115/25MM. Code BRAKE 17."
    },
    {
        "name":  "Brake part C 100 (BRAKE 20)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-c-100-brake-20-p11.jpg",
        "description":  "Brake part spare for C 100. Details: 105/102/24MM. Code BRAKE 20."
    },
    {
        "name":  "Brake part EBC S636 (BRAKE 044)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-ebc-s636-brake-044-p11.jpg",
        "description":  "Brake part spare for EBC S636. Details: 144/30MM. Code BRAKE 044."
    },
    {
        "name":  "Brake part SYM XS (BRAKE 046)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-sym-xs-brake-046-p11.jpg",
        "description":  "Brake part spare for SYM XS. Details: 130/30MM. Code BRAKE 046."
    },
    {
        "name":  "Brake part FXD 125 (BRAKE 047)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-fxd-125-brake-047-p11.jpg",
        "description":  "Brake part spare for FXD 125. Details: Fits VELOCITY \u0026, E-Storm Bajaj, 125/27/8MM. Code BRAKE 047."
    },
    {
        "name":  "Brake part GOMOTO (BRAKE D 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-gomoto-brake-d-005-p11.jpg",
        "description":  "Brake part spare for GOMOTO. Details: CITY, CENTER HOLE:48.5MM, HOLES: 3, HOLE - HOLE:57MM, OD: 180MM, DOMED DISK. Code BRAKE D 005."
    },
    {
        "name":  "Brake part URBAN (BRAKE D 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-urban-brake-d-002-p11.jpg",
        "description":  "Brake part spare for URBAN. Details: GALACTICA, CENTER HOLE:58MM, HOLES: 3, HOLE - HOLE:69MM, OD: 180MM, FLAT DISK. Code BRAKE D 002."
    },
    {
        "name":  "Brake part GY6 (BRAKE D 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-gy6-brake-d-007-p11.jpg",
        "description":  "Brake part spare for GY6. Details: CENTER HOLE:41MM, HOLES: 3, HOLE -HOLE:57MM, OD: 180MM, FLAT DISK. Code BRAKE D 007."
    },
    {
        "name":  "Brake part GY6 (BRAKE BOLT 2)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake part",
        "price":  1,
        "image":  "images/brake-part-gy6-brake-bolt-2-p11.jpg",
        "description":  "Brake part spare for GY6. Details: 30MMX8MM, SET OF 4. Code BRAKE BOLT 2."
    },
    {
        "name":  "Brake caliper FA 86 (CAL 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake caliper",
        "price":  1,
        "image":  "images/brake-caliper-fa-86-cal-001-p12.jpg",
        "description":  "Brake caliper spare for FA 86. Details: LEFT BRAKE, CALIPER. Code CAL 001."
    },
    {
        "name":  "Other spares FA86 (W12-96)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-fa86-w12-96-p12.jpg",
        "description":  "Other spares spare for FA86. Details: RIGHT BRAKE, CALIPER. Code W12-96."
    },
    {
        "name":  "Brake caliper (CAL 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake caliper",
        "price":  1,
        "image":  "images/brake-caliper-general-cal-004-p12.jpg",
        "description":  "Brake caliper spare. Details: BRAKE CALIPER, RATTLE PLATE. Code CAL 004."
    },
    {
        "name":  "Brake caliper (CAL 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake caliper",
        "price":  1,
        "image":  "images/brake-caliper-general-cal-005-p12.jpg",
        "description":  "Brake caliper spare. Details: BRAKE CALIPER, RATTLE PLATE. Code CAL 005."
    },
    {
        "name":  "Brake caliper GN 125 (CAL 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake caliper",
        "price":  1,
        "image":  "images/brake-caliper-gn-125-cal-007-p12.jpg",
        "description":  "Brake caliper spare for GN 125. Details: CALIPER. Code CAL 007."
    },
    {
        "name":  "Pull starter PULLSTART (PULL 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Pull starter",
        "price":  1,
        "image":  "images/pull-starter-pullstart-pull-001-p12.jpg",
        "description":  "Pull starter spare for PULLSTART. Details: 50CC, CLUTCH. Code PULL 001."
    },
    {
        "name":  "Other spares PULLSTART (W12-101)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-pullstart-w12-101-p12.jpg",
        "description":  "Other spares spare for PULLSTART. Details: 50CC, PULLSTART UNIT. Code W12-101."
    },
    {
        "name":  "Pull starter PULLSTART (PULL 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Pull starter",
        "price":  1,
        "image":  "images/pull-starter-pullstart-pull-004-p12.jpg",
        "description":  "Pull starter spare for PULLSTART. Details: 50CC, HUB \u0026 SPROCKET, 7 SPLINE, M YOKE. Code PULL 004."
    },
    {
        "name":  "Yoke GN 125 (YOKE 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Yoke",
        "price":  1,
        "image":  "images/yoke-gn-125-yoke-001-p12.jpg",
        "description":  "Yoke spare for GN 125. Details: BOTTOM. Code YOKE 001."
    },
    {
        "name":  "Other spares CGL 125 (W12-104)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cgl-125-w12-104-p12.jpg",
        "description":  "Other spares spare for CGL 125. Details: BOTTOM. Code W12-104."
    },
    {
        "name":  "Yoke VELOCITY (YOKE 004)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Yoke",
        "price":  1,
        "image":  "images/yoke-velocity-yoke-004-p12.jpg",
        "description":  "Yoke spare for VELOCITY. Details: CARGO 175, BOTTOM YOKE, INCL. BEARING, \u0026 NUT. Code YOKE 004."
    },
    {
        "name":  "Yoke CGL 125 (YOKE 005)",
        "bike":  "Big Boy",
        "bikes":  [
                      "Big Boy",
                      "Velocity"
                  ],
        "category":  "Yoke",
        "price":  1,
        "image":  "images/yoke-cgl-125-yoke-005-p12.jpg",
        "description":  "Yoke spare for CGL 125. Details: BIG BOY VELOCITY, BOTTOM, YOKE. Code YOKE 005."
    },
    {
        "name":  "Yoke GN 125 (YOKE 001A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Yoke",
        "price":  1,
        "image":  "images/yoke-gn-125-yoke-001a-p12.jpg",
        "description":  "Yoke spare for GN 125. Details: TOP. Code YOKE 001A."
    },
    {
        "name":  "Other spares CG 125 (W12-108)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-w12-108-p12.jpg",
        "description":  "Other spares spare for CG 125. Details: TOP. Code W12-108."
    },
    {
        "name":  "Yoke VELOCITY (YOKE 004B)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Yoke",
        "price":  1,
        "image":  "images/yoke-velocity-yoke-004b-p12.jpg",
        "description":  "Yoke spare for VELOCITY. Details: CARGO 150/175, NEW SPEC, YOKE CLIPS CARGO. Code YOKE 004B."
    },
    {
        "name":  "Yoke HONDA (YOKE 00)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Yoke",
        "price":  1,
        "image":  "images/yoke-honda-yoke-00-p12.jpg",
        "description":  "Yoke spare for HONDA. Code YOKE 00."
    },
    {
        "name":  "Brake caliper (CAL 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake caliper",
        "price":  1,
        "image":  "images/brake-caliper-general-cal-003-p12.jpg",
        "description":  "Brake caliper spare. Details: BRAKE CALIPER, BUSHES RUBBER SET. Code CAL 003."
    },
    {
        "name":  "Brake caliper FA54 (CAL 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake caliper",
        "price":  1,
        "image":  "images/brake-caliper-fa54-cal-006-p12.jpg",
        "description":  "Brake caliper spare for FA54. Details: RIGHT BRAKE, CALIPER. Code CAL 006."
    },
    {
        "name":  "Brake caliper HONDA XR (CAL 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Brake caliper",
        "price":  1,
        "image":  "images/brake-caliper-honda-xr-cal-008-p12.jpg",
        "description":  "Brake caliper spare for HONDA XR. Details: FRONT, CALIPER. Code CAL 008."
    },
    {
        "name":  "Pull starter PULLSTART (PULL 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Pull starter",
        "price":  1,
        "image":  "images/pull-starter-pullstart-pull-003-p12.jpg",
        "description":  "Pull starter spare for PULLSTART. Details: 32CC, PULLSTART UNIT. Code PULL 003."
    },
    {
        "name":  "Yoke JONWAY (YOKE 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Yoke",
        "price":  1,
        "image":  "images/yoke-jonway-yoke-003-p12.jpg",
        "description":  "Yoke spare for JONWAY. Details: ADVENTURE, AND SOME 170 CC. Code YOKE 003."
    },
    {
        "name":  "Yoke VELOCITY (YOKE 004A)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Yoke",
        "price":  1,
        "image":  "images/yoke-velocity-yoke-004a-p12.jpg",
        "description":  "Yoke spare for VELOCITY. Details: CARGO 175, TOP YOKE. Code YOKE 004A."
    },
    {
        "name":  "Yoke CG 125 150 (YOKE SKREW)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Yoke",
        "price":  1,
        "image":  "images/yoke-cg-125-150-yoke-skrew-p12.jpg",
        "description":  "Yoke spare for CG 125 150. Code YOKE SKREW."
    },
    {
        "name":  "Lever CD 110 (LEV 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-cd-110-lev-010-p14.jpg",
        "description":  "Lever spare for CD 110. Details: 70 TO 125 CC, QUADS. Code LEV 010."
    },
    {
        "name":  "Lever CG 125 150 (LEV 033)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-cg-125-150-lev-033-p14.jpg",
        "description":  "Lever spare for CG 125 150. Details: BRAKE PEDAL, VELOCITY, NDS. Code LEV 033."
    },
    {
        "name":  "Other spares CGL 150 (W14-122)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cgl-150-w14-122-p14.jpg",
        "description":  "Other spares spare for CGL 150. Details: MAIN STAND, VELOCITY. Code W14-122."
    },
    {
        "name":  "Other spares GY6 (W14-125)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w14-125-p14.jpg",
        "description":  "Other spares spare for GY6. Details: KICK START LEVER. Code W14-125."
    },
    {
        "name":  "Kick starter GY6 (KICK 002B)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Kick starter",
        "price":  1,
        "image":  "images/kick-starter-gy6-kick-002b-p14.jpg",
        "description":  "Kick starter spare for GY6. Details: KICK START, GEAR SHAFT, 159MM. Code KICK 002B."
    },
    {
        "name":  "Kick starter TITAN 200 (KICK 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Kick starter",
        "price":  1,
        "image":  "images/kick-starter-titan-200-kick-005-p14.jpg",
        "description":  "Kick starter spare for TITAN 200. Details: KICK START LEVER, Honda XR, 16mm. Code KICK 005."
    },
    {
        "name":  "Other spares CG 125 150 (W14-129)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-150-w14-129-p14.jpg",
        "description":  "Other spares spare for CG 125 150. Code W14-129."
    },
    {
        "name":  "Lever GN 125 (LEV 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-gn-125-lev-012-p14.jpg",
        "description":  "Lever spare for GN 125. Code LEV 012."
    },
    {
        "name":  "Lever HONDA XR (LEV 014)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-honda-xr-lev-014-p14.jpg",
        "description":  "Lever spare for HONDA XR. Details: GEAR SELECTING, PEDAL. Code LEV 014."
    },
    {
        "name":  "Other spares HONDA XR (W14-132)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-honda-xr-w14-132-p14.jpg",
        "description":  "Other spares spare for HONDA XR. Details: BRAKE PEDAL, HONDA XR 125, SANLING, FOOT REST. Code W14-132."
    },
    {
        "name":  "Foot rest CGL 125 150 (FOOT 002)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Foot rest",
        "price":  1,
        "image":  "images/foot-rest-cgl-125-150-foot-002-p14.jpg",
        "description":  "Foot rest spare for CGL 125 150. Details: FOOT REST AND SIDE, STAND, VELOCITY, COD, CG C, CGL. Code FOOT 002."
    },
    {
        "name":  "Foot rest (FOOT 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Foot rest",
        "price":  1,
        "image":  "images/foot-rest-general-foot-005-p14.jpg",
        "description":  "Foot rest spare. Details: CG CGL, CGL FOOTPEG, RUBBERS. Code FOOT 005."
    },
    {
        "name":  "Other spares GY6 (W14-138)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w14-138-p14.jpg",
        "description":  "Other spares spare for GY6. Details: KICK START, GEAR SHAFT, 146MM. Code W14-138."
    },
    {
        "name":  "Kick starter GY6 (KICK 002A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Kick starter",
        "price":  1,
        "image":  "images/kick-starter-gy6-kick-002a-p14.jpg",
        "description":  "Kick starter spare for GY6. Details: KICK START, GEAR SHAFT, 129MM. Code KICK 002A."
    },
    {
        "name":  "Kick starter GY6 (KICK 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Kick starter",
        "price":  1,
        "image":  "images/kick-starter-gy6-kick-003-p14.jpg",
        "description":  "Kick starter spare for GY6. Details: KICK START, COUNTER GEAR. Code KICK 003."
    },
    {
        "name":  "Kick starter CG 125 (KICK 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Kick starter",
        "price":  1,
        "image":  "images/kick-starter-cg-125-kick-004-p14.jpg",
        "description":  "Kick starter spare for CG 125. Details: KICK START LEVER. Code KICK 004."
    },
    {
        "name":  "Kick starter GN 125 (KICK 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Kick starter",
        "price":  1,
        "image":  "images/kick-starter-gn-125-kick-006-p14.jpg",
        "description":  "Kick starter spare for GN 125. Details: KICK START LEVER. Code KICK 006."
    },
    {
        "name":  "Kick starter YBR 125 (KICK 007)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Kick starter",
        "price":  1,
        "image":  "images/kick-starter-ybr-125-kick-007-p14.jpg",
        "description":  "Kick starter spare for YBR 125. Details: KICK START LEVER. Code KICK 007."
    },
    {
        "name":  "Kick starter HONDA 125 (KICK 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Kick starter",
        "price":  1,
        "image":  "images/kick-starter-honda-125-kick-010-p14.jpg",
        "description":  "Kick starter spare for HONDA 125. Details: KICK START LEVER, 159MM. Code KICK 010."
    },
    {
        "name":  "Starter part (START 15)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-general-start-15-p15.jpg",
        "description":  "Starter part spare. Details: CG 125/150, 9 SPLINE. Code START 15."
    },
    {
        "name":  "Starter part (START 19)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-general-start-19-p15.jpg",
        "description":  "Starter part spare. Details: HONDA ELITE, 9 SPLINE. Code START 19."
    },
    {
        "name":  "Starter part CD 110 (START 22)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-cd-110-start-22-p15.jpg",
        "description":  "Starter part spare for CD 110. Details: TOP MOUNT. Code START 22."
    },
    {
        "name":  "Starter part (START 27)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-general-start-27-p15.jpg",
        "description":  "Starter part spare. Details: YAMAHA 700, ATV. Code START 27."
    },
    {
        "name":  "Starter part GY6 125/150 (START B1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-gy6-125-150-start-b1-p15.jpg",
        "description":  "Starter part spare for GY6 125/150. Code START B1."
    },
    {
        "name":  "Starter part POLARIS (START B4)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-polaris-start-b4-p15.jpg",
        "description":  "Starter part spare for POLARIS. Code START B4."
    },
    {
        "name":  "Starter part GY6 125/150 (START 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-gy6-125-150-start-007-p15.jpg",
        "description":  "Starter part spare for GY6 125/150. Code START 007."
    },
    {
        "name":  "Other spares (W15-153)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w15-153-p15.jpg",
        "description":  "Other spares spare. Details: GY6 125/150, 9 SPLINE. Code W15-153."
    },
    {
        "name":  "Starter part CG 200 (START 13)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-cg-200-start-13-p15.jpg",
        "description":  "Starter part spare for CG 200. Details: 11 SPLINE. Code START 13."
    },
    {
        "name":  "Starter part (START 16)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-general-start-16-p15.jpg",
        "description":  "Starter part spare. Details: LINHAI 260/300. Code START 16."
    },
    {
        "name":  "Starter part GPR 250 (START 18)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-gpr-250-start-18-p15.jpg",
        "description":  "Starter part spare for GPR 250. Details: 11 SPLINE. Code START 18."
    },
    {
        "name":  "Starter part (START 20)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-general-start-20-p15.jpg",
        "description":  "Starter part spare. Details: CG 125 150, 9 SPLINE, BLACK. Code START 20."
    },
    {
        "name":  "Starter part YBR 125 (START 21)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-ybr-125-start-21-p15.jpg",
        "description":  "Starter part spare for YBR 125. Details: 9 SPLINE. Code START 21."
    },
    {
        "name":  "Starter part DY100 (START 23)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-dy100-start-23-p15.jpg",
        "description":  "Starter part spare for DY100. Details: BOTTOM MOUNT. Code START 23."
    },
    {
        "name":  "Starter part CH 250 (START 25)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-ch-250-start-25-p15.jpg",
        "description":  "Starter part spare for CH 250. Details: T 250CC SCOOTERS, 9 SPLINE. Code START 25."
    },
    {
        "name":  "Starter part (START 34)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-general-start-34-p15.jpg",
        "description":  "Starter part spare. Details: L: BWS 2 STROKE, 9 SPLINE. Code START 34."
    },
    {
        "name":  "Other spares YBR 125 (W15-162)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-ybr-125-w15-162-p15.jpg",
        "description":  "Other spares spare for YBR 125. Code W15-162."
    },
    {
        "name":  "Starter part XR 125 (START B3)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-xr-125-start-b3-p15.jpg",
        "description":  "Starter part spare for XR 125. Code START B3."
    },
    {
        "name":  "Starter part HONDA (START B5)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-honda-start-b5-p15.jpg",
        "description":  "Starter part spare for HONDA. Details: KAWASAKI, SUZUKI, YAMAHA, 10X10X6MM 59 OD, R RELAY. Code START B5."
    },
    {
        "name":  "Starter part HONDA (START B6)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-honda-start-b6-p15.jpg",
        "description":  "Starter part spare for HONDA. Details: KAWASAKI, SUZUKI, YAMAHA, 10X10X6MM 59 OD. Code START B6."
    },
    {
        "name":  "Other spares CG (W15-166)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w15-166-p15.jpg",
        "description":  "Other spares spare for CG. Code W15-166."
    },
    {
        "name":  "Starter part YBR (START 009)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-ybr-start-009-p15.jpg",
        "description":  "Starter part spare for YBR. Code START 009."
    },
    {
        "name":  "Starter part (START 17)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-general-start-17-p15.jpg",
        "description":  "Starter part spare. Details: LINHAI 260/300. Code START 17."
    },
    {
        "name":  "Bulb (BULB 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-001-p16.jpg",
        "description":  "Bulb spare. Details: 35W/35W/12V, BA20/S2, EXELITE BRAND. Code BULB 001."
    },
    {
        "name":  "Bulb (BULB 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-005-p16.jpg",
        "description":  "Bulb spare. Details: 3W/12V, 1X9.5D W3W, EXELITE BRAND. Code BULB 005."
    },
    {
        "name":  "Bulb (BULB 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-008-p16.jpg",
        "description":  "Bulb spare. Details: 10W/12V, BA15S, T16 R10W, EXELITE BRAND. Code BULB 008."
    },
    {
        "name":  "Bulb (BULB 021)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-021-p16.jpg",
        "description":  "Bulb spare. Details: 35W/35W/12V, P15D-25-3, EXELITE BRAND. Code BULB 021."
    },
    {
        "name":  "Bulb (BULB 030)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-030-p16.jpg",
        "description":  "Bulb spare. Details: 35W/35W/12V, M5 BA20D, EXELITE BRAND. Code BULB 030."
    },
    {
        "name":  "Bulb (BULB 034)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-034-p16.jpg",
        "description":  "Bulb spare. Details: 10W/12V, BAU15S, T16 RY10W, EXELITE BRAND. Code BULB 034."
    },
    {
        "name":  "Bulb (BULB 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-002-p16.jpg",
        "description":  "Bulb spare. Details: 35W/35W/12V, H4/HS1, EXELITE BRAND. Code BULB 002."
    },
    {
        "name":  "Bulb (BULB 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-004-p16.jpg",
        "description":  "Bulb spare. Details: 55W/12V, H1, EXELITE BRAND. Code BULB 004."
    },
    {
        "name":  "Bulb (BULB 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-006-p16.jpg",
        "description":  "Bulb spare. Details: 21W/5W/12V, S25 12V P21/5W, TAIL LIGHT, EXELITE BRAND. Code BULB 006."
    },
    {
        "name":  "Bulb (BULB 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-007-p16.jpg",
        "description":  "Bulb spare. Details: 10W/12V, BAU15S, T16 RY10W, EXELITE BRAND. Code BULB 007."
    },
    {
        "name":  "Bulb (BULB 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-009-p16.jpg",
        "description":  "Bulb spare. Details: 35W/35W/12V, P15D-25-1, EXELITE BRAND. Code BULB 009."
    },
    {
        "name":  "Bulb (BULB 018)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-018-p16.jpg",
        "description":  "Bulb spare. Details: 25W/25W/12V, BA20/S1, EXELITE BRAND. Code BULB 018."
    },
    {
        "name":  "Bulb (BULB 022)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-022-p16.jpg",
        "description":  "Bulb spare. Details: 12V, BA20 BASE, LED, EXELITE BRAND. Code BULB 022."
    },
    {
        "name":  "Bulb (BULB 023)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-023-p16.jpg",
        "description":  "Bulb spare. Details: ( HIGH QUALITY ), 12V, BA20 BASE, LED, EXELITE BRAND. Code BULB 023."
    },
    {
        "name":  "Bulb (BULB 031)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-031-p16.jpg",
        "description":  "Bulb spare. Details: 21W/12V, W3X16D W21W, EXELITE BRAND. Code BULB 031."
    },
    {
        "name":  "Bulb (BULB 032)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-032-p16.jpg",
        "description":  "Bulb spare. Details: 21W/12V, W3X16D WY21W, NATURAL AMBER, EXELITE BRAND. Code BULB 032."
    },
    {
        "name":  "Bulb (BULB 034A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb",
        "price":  1,
        "image":  "images/bulb-general-bulb-034a-p16.jpg",
        "description":  "Bulb spare. Details: 10W/12V, BA15S, T16 RY10W, EXELITE BRAND. Code BULB 034A."
    },
    {
        "name":  "Light GN TYPE (LIGH 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-gn-type-ligh-001-p17.jpg",
        "description":  "Light spare for GN TYPE. Details: SIZE: 170MM, BOLT TO BOLT. Code LIGH 001."
    },
    {
        "name":  "Other spares CG 125 (W17-187)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-w17-187-p17.jpg",
        "description":  "Other spares spare for CG 125. Code W17-187."
    },
    {
        "name":  "Light GN TYPE (LIGH 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-gn-type-ligh-004-p17.jpg",
        "description":  "Light spare for GN TYPE. Details: SIZE: 180MM, BOLT TO BOLT. Code LIGH 004."
    },
    {
        "name":  "Light GN TYPE (LIGH 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-gn-type-ligh-005-p17.jpg",
        "description":  "Light spare for GN TYPE. Details: SIZE: 200MM, BOLT TO BOLT. Code LIGH 005."
    },
    {
        "name":  "Light CG 125 (LIGH 00)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-cg-125-ligh-00-p17.jpg",
        "description":  "Light spare for CG 125. Code LIGH 00."
    },
    {
        "name":  "Light CG CGL (LIGH 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-cg-cgl-ligh-008-p17.jpg",
        "description":  "Light spare for CG CGL. Details: DESCRIPTION, TAIL LIGHT CGL. Code LIGH 008."
    },
    {
        "name":  "Light HONDA (LIGH 01)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-honda-ligh-01-p17.jpg",
        "description":  "Light spare for HONDA. Details: HEADLIGHT WITH, PANEL. Code LIGH 01."
    },
    {
        "name":  "Light VELOCITY (LIGH 011)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-velocity-ligh-011-p17.jpg",
        "description":  "Light spare for VELOCITY. Details: CARGO 175, HEAD LIGHT. Code LIGH 011."
    },
    {
        "name":  "Bulb holder (WIRE 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb holder",
        "price":  1,
        "image":  "images/bulb-holder-general-wire-010-p17.jpg",
        "description":  "Bulb holder spare. Details: BA20D, BULB HOLDER. Code WIRE 010."
    },
    {
        "name":  "Other spares (W17-196)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w17-196-p17.jpg",
        "description":  "Other spares spare. Details: 1X9.5D, BULB HOLDER, PUSH IN, ACKETS. Code W17-196."
    },
    {
        "name":  "Light (LIGH HOL 1)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-general-ligh-hol-1-p17.jpg",
        "description":  "Light spare. Details: LIGHT HOLDER CG, CGL 125 150, VELOCITY. Code LIGH HOL 1."
    },
    {
        "name":  "Light E-STORM (LIGH 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-e-storm-ligh-003-p17.jpg",
        "description":  "Light spare for E-STORM. Details: HONDA. Code LIGH 003."
    },
    {
        "name":  "Light E-STORM (LIGH 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-e-storm-ligh-006-p17.jpg",
        "description":  "Light spare for E-STORM. Details: HONDA, HEADLIGHT WITH, PANEL. Code LIGH 006."
    },
    {
        "name":  "Light VELOCITY CGL (LIGH 009)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-velocity-cgl-ligh-009-p17.jpg",
        "description":  "Light spare for VELOCITY CGL. Details: DESCRIPTION, HEAD LIGHT CGL, VELOCITY 150, Metal. Code LIGH 009."
    },
    {
        "name":  "Light VELOCITY (LIGH 014)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-velocity-ligh-014-p17.jpg",
        "description":  "Light spare for VELOCITY. Details: G, !CARGO 150/175, TAIL LIGHT. Code LIGH 014."
    },
    {
        "name":  "Bulb holder (WIRE 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb holder",
        "price":  1,
        "image":  "images/bulb-holder-general-wire-011-p17.jpg",
        "description":  "Bulb holder spare. Details: H4/HS1, BULB HOLDER. Code WIRE 011."
    },
    {
        "name":  "Light VELOCITY (LIGH HOL 2)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Light",
        "price":  1,
        "image":  "images/light-velocity-ligh-hol-2-p17.jpg",
        "description":  "Light spare for VELOCITY. Details: CARGO 175, LIGHT HOLDER. Code LIGH HOL 2."
    },
    {
        "name":  "Bush CG 125 (BUSH 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-cg-125-bush-001-p18.jpg",
        "description":  "Bush spare for CG 125. Details: SET OF 4, BUSHES/DAMPERS, ID:9MM OD:24MM, W15.5MM:S 18MM. Code BUSH 001."
    },
    {
        "name":  "Bush WY 125 (BUSH 030)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-wy-125-bush-030-p18.jpg",
        "description":  "Bush spare for WY 125. Details: SET OF 4, BUSHES/DAMPERS, ID:9.3MM OD:24MM, W20MM:S 18.5MM, MOUNTING. Code BUSH 030."
    },
    {
        "name":  "Bush GY6 125 (BUSH 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-gy6-125-bush-003-p18.jpg",
        "description":  "Bush spare for GY6 125. Details: SET OF 2, ENGIN MOUNTING, ID:10MM OD:28MM, W20MM:S 22MM, M BUSHES. Code BUSH 003."
    },
    {
        "name":  "Bush GY6 125 (BUSH 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-gy6-125-bush-004-p18.jpg",
        "description":  "Bush spare for GY6 125. Details: SET OF 2, SWING ARM, ID:10.4MM OD:30, W:29.5MM:S 35MM. Code BUSH 004."
    },
    {
        "name":  "Bush CG 125 (BUSH 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-cg-125-bush-008-p18.jpg",
        "description":  "Bush spare for CG 125. Details: SET OF 2, SWING ARM BUSHES, ID: 12MM OD:25 MM, W: 34.5 MM :S 34 MM. Code BUSH 008."
    },
    {
        "name":  "Bush YBR 125 (BUSH 010)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-ybr-125-bush-010-p18.jpg",
        "description":  "Bush spare for YBR 125. Details: SET OF 2, SWING ARM BUSHES, ID: 14 MM OD: 24MM, W: 44.5MM:S 35 MM. Code BUSH 010."
    },
    {
        "name":  "Bush GS 125 (BUSH 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-gs-125-bush-011-p18.jpg",
        "description":  "Bush spare for GS 125. Details: SET OF 2, SWING ARM BUSHES, ID: 14 MM OD:26MM, W: 53MM:S 42.5 MM, AR BUSHES. Code BUSH 011."
    },
    {
        "name":  "Bush CG 125 (BUSH 002 H)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-cg-125-bush-002-h-p18.jpg",
        "description":  "Bush spare for CG 125. Details: SET OF 4, SCREW STUDS, PANE. Code BUSH 002 H."
    },
    {
        "name":  "Other spares (W18-213)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w18-213-p18.jpg",
        "description":  "Other spares spare. Details: PANEL CLIP, RUBBERS, BIG, CO. Code W18-213."
    },
    {
        "name":  "Other spares (W18-214)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w18-214-p18.jpg",
        "description":  "Other spares spare. Details: PANEL CLIP, RUBBERS, SMALL, BUSHES, CO. Code W18-214."
    },
    {
        "name":  "Other spares GY6 125 (W18-215)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-125-w18-215-p18.jpg",
        "description":  "Other spares spare for GY6 125. Details: KICKSTART BUSH. Code W18-215."
    },
    {
        "name":  "Bush CBT 125 (BUSH 031)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-cbt-125-bush-031-p18.jpg",
        "description":  "Bush spare for CBT 125. Details: SET OF 4, BUSHES/DAMPERS, ID:9.3MM OD:28MM, W22MM:S 20MM. Code BUSH 031."
    },
    {
        "name":  "Bush WY 125 (BUSH 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-wy-125-bush-009-p18.jpg",
        "description":  "Bush spare for WY 125. Details: SET OF 2, SWING ARM BUSHES, ID: 12MM OD: 25MM, W: 44.5MM:S 41MM. Code BUSH 009."
    },
    {
        "name":  "Bush CG200/250 (BUSH 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-cg200-250-bush-013-p18.jpg",
        "description":  "Bush spare for CG200/250. Details: SET OF 2, SWING ARM BUSHES, ID: 12MM OD:28 MM, W:39.5 MM :S 36,5 MM. Code BUSH 013."
    },
    {
        "name":  "Bush CBT 125 (BUSH 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-cbt-125-bush-012-p18.jpg",
        "description":  "Bush spare for CBT 125. Details: (SET OF 4) L:41MM, SCREW STUDS, PIN DIAMETER: 9MM, THREAD: 10MM. Code BUSH 012."
    },
    {
        "name":  "Other spares GY6 125 (W18-220)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-125-w18-220-p18.jpg",
        "description":  "Other spares spare for GY6 125. Details: MAIN STAND, RUBBER. Code W18-220."
    },
    {
        "name":  "Bush GY6 125 (BUSH 005A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bush",
        "price":  1,
        "image":  "images/bush-gy6-125-bush-005a-p18.jpg",
        "description":  "Bush spare for GY6 125. Details: KICKSTART BUSH, BUSH IN CASING COVER. Code BUSH 005A."
    },
    {
        "name":  "Side panel GN 125 (PANEL 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Side panel",
        "price":  1,
        "image":  "images/side-panel-gn-125-panel-1-p19.jpg",
        "description":  "Side panel spare for GN 125. Details: SIDE PANELS, COLOR: METALIC RED. Code PANEL 1."
    },
    {
        "name":  "Side panel CGL 125 (PANEL 3)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Side panel",
        "price":  1,
        "image":  "images/side-panel-cgl-125-panel-3-p19.jpg",
        "description":  "Side panel spare for CGL 125. Details: FRONT FENDER, COLOR: METALIC RED. Code PANEL 3."
    },
    {
        "name":  "Side panel VELOCITY (PANEL 7)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Side panel",
        "price":  1,
        "image":  "images/side-panel-velocity-panel-7-p19.jpg",
        "description":  "Side panel spare for VELOCITY. Details: MING, CARGO 150 / 175, ON !!!, NEW SPEC, FRONT FENDER, WHITE. Code PANEL 7."
    },
    {
        "name":  "Handlebar (HBAR)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Handlebar",
        "price":  1,
        "image":  "images/handlebar-general-hbar-p19.jpg",
        "description":  "Handlebar spare. Details: HANDEL BAR C, CG 150, VELOCITY, SILVER. Code HBAR."
    },
    {
        "name":  "Top box (TOP 0T01OP BOX)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Top box",
        "price":  1,
        "image":  "images/top-box-general-top-0t01op-box-p19.jpg",
        "description":  "Top box spare. Details: TOP BOX SMALL. Code TOP 0T01OP BOX."
    },
    {
        "name":  "Other spares CGL 125 (W19-228)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cgl-125-w19-228-p19.jpg",
        "description":  "Other spares spare for CGL 125. Details: SIDE PANELS, COLOR: BLACK. Code W19-228."
    },
    {
        "name":  "Side panel CGL 125 (PANEL 2A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Side panel",
        "price":  1,
        "image":  "images/side-panel-cgl-125-panel-2a-p19.jpg",
        "description":  "Side panel spare for CGL 125. Details: SIDE PANELS, COLOR: WHITE. Code PANEL 2A."
    },
    {
        "name":  "Side panel CGL 125 (PANEL 3A)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Side panel",
        "price":  1,
        "image":  "images/side-panel-cgl-125-panel-3a-p19.jpg",
        "description":  "Side panel spare for CGL 125. Details: FRONT FENDER WHITE, VELOCITY, COLOR: WHITE. Code PANEL 3A."
    },
    {
        "name":  "Side panel CGL 125 (PANEL 3B)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Side panel",
        "price":  1,
        "image":  "images/side-panel-cgl-125-panel-3b-p19.jpg",
        "description":  "Side panel spare for CGL 125. Details: FRONT FENDER BLACK, VELOCITY, COLOR: BLACK. Code PANEL 3B."
    },
    {
        "name":  "Side panel VELOCITY (PANEL 6)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Side panel",
        "price":  1,
        "image":  "images/side-panel-velocity-panel-6-p19.jpg",
        "description":  "Side panel spare for VELOCITY. Details: CG 150, 175 CARGO, CHAIN GUARD. Code PANEL 6."
    },
    {
        "name":  "Side panel VELOCITY (PANEL 5)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Side panel",
        "price":  1,
        "image":  "images/side-panel-velocity-panel-5-p19.jpg",
        "description":  "Side panel spare for VELOCITY. Details: CARGO 175, SIDE PANELS. Code PANEL 5."
    },
    {
        "name":  "Other spares (W19-235)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w19-235-p19.jpg",
        "description":  "Other spares spare. Details: HANDLE BAR CG 125, 150, VELOCITY, BLACK. Code W19-235."
    },
    {
        "name":  "Handlebar (HBAR 002)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Handlebar",
        "price":  1,
        "image":  "images/handlebar-general-hbar-002-p19.jpg",
        "description":  "Handlebar spare. Details: VELOCITY CARGO 175, BLACK. Code HBAR 002."
    },
    {
        "name":  "Top box (TOP 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Top box",
        "price":  1,
        "image":  "images/top-box-general-top-002-p19.jpg",
        "description":  "Top box spare. Details: TOP BOX 24 LITER. Code TOP 002."
    },
    {
        "name":  "Other spares (W19-239)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w19-239-p19.jpg",
        "description":  "Other spares spare. Details: LEFT CASING, VELOCITY. Code W19-239."
    },
    {
        "name":  "Cable GY6 (CABLE 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-gy6-cable-001-p20.jpg",
        "description":  "Cable spare for GY6. Details: 1800MM, THROTTLE. Code CABLE 001."
    },
    {
        "name":  "Cable GY6 (CABLE 002A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-gy6-cable-002a-p20.jpg",
        "description":  "Cable spare for GY6. Details: 2100MM, PLATE, THROTTLE. Code CABLE 002A."
    },
    {
        "name":  "Cable AX 100 (CABLE 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-ax-100-cable-005-p20.jpg",
        "description":  "Cable spare for AX 100. Details: THROTTLE. Code CABLE 005."
    },
    {
        "name":  "Cable XR GY5 (CABLE 017)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-xr-gy5-cable-017-p20.jpg",
        "description":  "Cable spare for XR GY5. Details: CASING: 940MM, INNER: 1050MM, THROTTLE. Code CABLE 017."
    },
    {
        "name":  "Cable YBR 125 (CABLE 030)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-ybr-125-cable-030-p20.jpg",
        "description":  "Cable spare for YBR 125. Details: THROTTLE. Code CABLE 030."
    },
    {
        "name":  "Cable BWS 100 (CABLE 062)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-bws-100-cable-062-p20.jpg",
        "description":  "Cable spare for BWS 100. Details: LIMITED STOCK. Code CABLE 062."
    },
    {
        "name":  "Cable CG 250 (CABLE 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cg-250-cable-006-p20.jpg",
        "description":  "Cable spare for CG 250. Details: CASING: 1140MM, INNER: 1275MM, CLUTCH. Code CABLE 006."
    },
    {
        "name":  "Cable CG 150 (CABLE 029)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cg-150-cable-029-p20.jpg",
        "description":  "Cable spare for CG 150. Details: CASING: 990 MM, INNER: 1080MM, VELOCITY, SANLING. Code CABLE 029."
    },
    {
        "name":  "Cable YBR 125 (CABLE 078)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-ybr-125-cable-078-p20.jpg",
        "description":  "Cable spare for YBR 125. Details: 2004-2014 SANLING. Code CABLE 078."
    },
    {
        "name":  "Other spares GY6 (W20-249)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w20-249-p20.jpg",
        "description":  "Other spares spare for GY6. Details: 2100MM, THROTTLE. Code W20-249."
    },
    {
        "name":  "Cable GY6 (CABLE 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-gy6-cable-002-p20.jpg",
        "description":  "Cable spare for GY6. Details: 1800MM, PLATE, THROTTLE. Code CABLE 002."
    },
    {
        "name":  "Cable CG 125/150 (CABLE 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cg-125-150-cable-003-p20.jpg",
        "description":  "Cable spare for CG 125/150. Details: CASING: 900MM, INNER: 1000MM, THROTTLE. Code CABLE 003."
    },
    {
        "name":  "Cable CG 200 (CABLE 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cg-200-cable-004-p20.jpg",
        "description":  "Cable spare for CG 200. Details: CASING: 1015MM, INNER: 1115MM, THROTTLE. Code CABLE 004."
    },
    {
        "name":  "Cable CD 110 (CABLE 015)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cd-110-cable-015-p20.jpg",
        "description":  "Cable spare for CD 110. Details: THROTTLE AND SOME, PITBIKES. Code CABLE 015."
    },
    {
        "name":  "Cable GN 125 (CABLE 016)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-gn-125-cable-016-p20.jpg",
        "description":  "Cable spare for GN 125. Details: THROTTLE. Code CABLE 016."
    },
    {
        "name":  "Cable PITBIKE (CABLE 024)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-pitbike-cable-024-p20.jpg",
        "description":  "Cable spare for PITBIKE. Details: CASING: 730MM, INNER: 800MM, THROTTLE. Code CABLE 024."
    },
    {
        "name":  "Cable CG 250 (CABLE 027)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cg-250-cable-027-p20.jpg",
        "description":  "Cable spare for CG 250. Details: 1 INTO 2 SPLIT, THROTTLE. Code CABLE 027."
    },
    {
        "name":  "Cable YBR TYPE (CABLE 031)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-ybr-type-cable-031-p20.jpg",
        "description":  "Cable spare for YBR TYPE. Details: CASING: 860MM, INNER: 990MM, THROTTLE. Code CABLE 031."
    },
    {
        "name":  "Cable LINHAI (CABLE 055)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-linhai-cable-055-p20.jpg",
        "description":  "Cable spare for LINHAI. Details: THROTTLE, CABLE BOTTOM, PULL CABLE. Code CABLE 055."
    },
    {
        "name":  "Other spares CG 125 (W20-260)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-w20-260-p20.jpg",
        "description":  "Other spares spare for CG 125. Details: CASING: 925MM, INNER: 1030MM, CLUTCH. Code W20-260."
    },
    {
        "name":  "Cable CG 200 (CABLE 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cg-200-cable-009-p20.jpg",
        "description":  "Cable spare for CG 200. Details: CASING: 1140MM, INNER: 1250MM, CLUTCH. Code CABLE 009."
    },
    {
        "name":  "Cable CG 150 (CABLE 029A)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cg-150-cable-029a-p20.jpg",
        "description":  "Cable spare for CG 150. Details: CASING: 990 MM, INNER: 1080MM, VELOCITY, JWBP. Code CABLE 029A."
    },
    {
        "name":  "Cable VELOCITY (CABLE 033)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-velocity-cable-033-p20.jpg",
        "description":  "Cable spare for VELOCITY. Details: ING, CARGO 150/175, NEW SPEC, N !!!, CLUTCH. Code CABLE 033."
    },
    {
        "name":  "Cable YBR 125 (CABLE 078A)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-ybr-125-cable-078a-p20.jpg",
        "description":  "Cable spare for YBR 125. Details: 2004-2014 JWBP. Code CABLE 078A."
    },
    {
        "name":  "Cable XR (CABLE 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-xr-cable-011-p21.jpg",
        "description":  "Cable spare for XR. Details: CASING: 1100MM, OD: 11.9 MM, SPEEDO CABLE. Code CABLE 011."
    },
    {
        "name":  "Cable UNIVERSAL (CABLE 012A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-universal-cable-012a-p21.jpg",
        "description":  "Cable spare for UNIVERSAL. Details: SQUARE TO SQUARE, SPEEDO CABLE, CASING: 1100MM. Code CABLE 012A."
    },
    {
        "name":  "Cable CD 110 (CABLE 019)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cd-110-cable-019-p21.jpg",
        "description":  "Cable spare for CD 110. Details: SPEEDO CABLE, CASING: 932MM. Code CABLE 019."
    },
    {
        "name":  "Cable CGL 150 (CABLE 072)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cgl-150-cable-072-p21.jpg",
        "description":  "Cable spare for CGL 150. Details: VELOCITY, SPEEDO CABLE. Code CABLE 072."
    },
    {
        "name":  "Cable GY6 (CABLE 021)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-gy6-cable-021-p21.jpg",
        "description":  "Cable spare for GY6. Details: INNER: 1980MM, BRAKE CABLE. Code CABLE 021."
    },
    {
        "name":  "Other spares CG (W21-271)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w21-271-p21.jpg",
        "description":  "Other spares spare for CG. Details: CASING: 1100MM, OD: 14 MM, SPEEDO CABLE. Code W21-271."
    },
    {
        "name":  "Cable GY6 (CABLE 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-gy6-cable-012-p21.jpg",
        "description":  "Cable spare for GY6. Details: SQUARE TO SQUARE, SPEEDO CABLE, CASING: 940MM. Code CABLE 012."
    },
    {
        "name":  "Cable GN 125 (CABLE 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-gn-125-cable-013-p21.jpg",
        "description":  "Cable spare for GN 125. Details: SQUARE TO, FEMALE, SPEEDO CABLE. Code CABLE 013."
    },
    {
        "name":  "Cable CG 125 (CABLE 018)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cg-125-cable-018-p21.jpg",
        "description":  "Cable spare for CG 125. Details: SQUARE TO, FEMALE, SPEEDO CABLE, CASING: 800MM. Code CABLE 018."
    },
    {
        "name":  "Cable REVIVAL (CABLE 020)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-revival-cable-020-p21.jpg",
        "description":  "Cable spare for REVIVAL. Details: SPEEDO CABLE, CASING: 950MM. Code CABLE 020."
    },
    {
        "name":  "Cable VELOCITY (CABLE 032)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-velocity-cable-032-p21.jpg",
        "description":  "Cable spare for VELOCITY. Details: NG, CARGO 150 / 175, !!!NEW SPEC. Code CABLE 032."
    },
    {
        "name":  "Other spares GY6 (W21-278)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w21-278-p21.jpg",
        "description":  "Other spares spare for GY6. Details: INNER: 2125MM, BRAKE CABLE. Code W21-278."
    },
    {
        "name":  "Cable CD 110 (CABLE 023)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cd-110-cable-023-p21.jpg",
        "description":  "Cable spare for CD 110. Details: INNER: 1215MM, BRAKE CABLE. Code CABLE 023."
    },
    {
        "name":  "Cable CGL 150 (CABLE 077)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Cable",
        "price":  1,
        "image":  "images/cable-cgl-150-cable-077-p21.jpg",
        "description":  "Cable spare for CGL 150. Details: FRONT BRAKE, CABLE VELOCITY. Code CABLE 077."
    },
    {
        "name":  "Other spares GY6 (W22-281)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w22-281-p22.jpg",
        "description":  "Other spares spare for GY6. Details: 125/150, CAMSHAFT. Code W22-281."
    },
    {
        "name":  "Camshaft GY6 (CAM 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-gy6-cam-007-p22.jpg",
        "description":  "Camshaft spare for GY6. Details: 50/80cc, CAMSHAFT. Code CAM 007."
    },
    {
        "name":  "Camshaft GY6/WH (CAM 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-gy6-wh-cam-004-p22.jpg",
        "description":  "Camshaft spare for GY6/WH. Details: WH/GY6 170, CAMSHAFT. Code CAM 004."
    },
    {
        "name":  "Camshaft CB/WY (CAM 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-cb-wy-cam-006-p22.jpg",
        "description":  "Camshaft spare for CB/WY. Details: CB 125/150, CAMSHAFT. Code CAM 006."
    },
    {
        "name":  "Camshaft WH 170 (CAM 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-wh-170-cam-005-p22.jpg",
        "description":  "Camshaft spare for WH 170. Details: GY6/WH170, CAMSHAFT AND, CAM HOLDER SET, AND ROCKER, HAFT GEARS AND T. Code CAM 005."
    },
    {
        "name":  "Camshaft CB (CAM 018)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-cb-cam-018-p22.jpg",
        "description":  "Camshaft spare for CB. Details: CB125/150, GEAR. Code CAM 018."
    },
    {
        "name":  "Camshaft WH (CAM 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-wh-cam-002-p22.jpg",
        "description":  "Camshaft spare for WH. Details: 125/150, CAMSHAFT. Code CAM 002."
    },
    {
        "name":  "Camshaft (CAM 019)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-general-cam-019-p22.jpg",
        "description":  "Camshaft spare. Details: CG CAMSHAFT, CAMSHAFT, ASSEMBLY. Code CAM 019."
    },
    {
        "name":  "Camshaft GN125 (CAM 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-gn125-cam-012-p22.jpg",
        "description":  "Camshaft spare for GN125. Details: CAMSHAFT WITH, CAM GEAR. Code CAM 012."
    },
    {
        "name":  "Camshaft CB/WY (CAM 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-cb-wy-cam-009-p22.jpg",
        "description":  "Camshaft spare for CB/WY. Details: CB200/250, E- STORM 125/200, CAMSHAFT. Code CAM 009."
    },
    {
        "name":  "Camshaft BEARING (CAM 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-bearing-cam-003-p22.jpg",
        "description":  "Camshaft spare for BEARING. Details: CAMSHAFT, GY6 125/150, 6002. Code CAM 003."
    },
    {
        "name":  "Carburettor GY6 125 (CARB 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-gy6-125-carb-001-p23.jpg",
        "description":  "Carburettor spare for GY6 125. Details: MANI: 32MM, AIR FILTER: 42MM, DIAPHRAM: 22MM, CARB LENGTH:110. Code CARB 001."
    },
    {
        "name":  "Carburettor CG 150 (CARB 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cg-150-carb-004-p23.jpg",
        "description":  "Carburettor spare for CG 150. Details: MANI: 27MM, AIR FILTER: 38MM, SLIDE: 22MM, CARB LENGTH:80MM, BOLT TO BOLT:42MM. Code CARB 004."
    },
    {
        "name":  "Carburettor TH 90 (CARB 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-th-90-carb-006-p23.jpg",
        "description":  "Carburettor spare for TH 90. Details: CRF70/XR75/CRF79, MANI: 17MM, AIR FILTER:31MM, SLIDE: 16MM, CARB LENGTH:64MM, BOLT TO BOLT:43MM. Code CARB 006."
    },
    {
        "name":  "Carburettor CD 110 (CARB 006C)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cd-110-carb-006c-p23.jpg",
        "description":  "Carburettor spare for CD 110. Details: MANI: 19MM, AIR FILTER:35MM, SLIDE:15MM, CARB LENGTH:71MM, BOLT TO BOLT:43MM, VUKA 110. Code CARB 006C."
    },
    {
        "name":  "Carburettor LINHAI (CARB 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-linhai-carb-011-p23.jpg",
        "description":  "Carburettor spare for LINHAI. Details: 260 RUSTLER, MANI: 36MM, AIR FILTER: 46MM, CARB LENGTH:83MM. Code CARB 011."
    },
    {
        "name":  "Carburettor GN 250 (CARB 25)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-gn-250-carb-25-p23.jpg",
        "description":  "Carburettor spare for GN 250. Details: MANI: 34MM, AIR FILTER: 50MM, LENGTH: 107MM. Code CARB 25."
    },
    {
        "name":  "Other spares GY6 150 (W23-298)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-150-w23-298-p23.jpg",
        "description":  "Other spares spare for GY6 150. Details: MANI: 32MM, AIR FILTER: 42MM, DIAPHRAM: 24MM, CARB LENGTH:110. Code W23-298."
    },
    {
        "name":  "Carburettor CG 125 (CARB 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cg-125-carb-003-p23.jpg",
        "description":  "Carburettor spare for CG 125. Details: MANI: 26MM, AIR FILTER: 38MM, SLIDE: 20MM, CARB LENGTH:80MM, BOLT TO BOLT:42MM. Code CARB 003."
    },
    {
        "name":  "Carburettor CG 200/250 (CARB 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cg-200-250-carb-005-p23.jpg",
        "description":  "Carburettor spare for CG 200/250. Details: MANI: 30MM, AIR FILTER: 42MM, SLIDE: 24MM, CARB LENGTH:80MM, BOLT TO BOLT:42MM. Code CARB 005."
    },
    {
        "name":  "Carburettor CG 250 (CARB 005A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cg-250-carb-005a-p23.jpg",
        "description":  "Carburettor spare for CG 250. Details: MANI: 30MM, AIR FILTER: 42MM, SLIDE: 24MM, 2 CABLE WITH FUEL, ADVANCE PUMP, CARB LENGTH:80MM. Code CARB 005A."
    },
    {
        "name":  "Carburettor JH70 (CARB 006A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-jh70-carb-006a-p23.jpg",
        "description":  "Carburettor spare for JH70. Details: MANI: 18MM, AIR FILTER: 35MM, SLIDE: 15MM, CARB LENGTH:72MM, BOLT TO BOLT:43MM. Code CARB 006A."
    },
    {
        "name":  "Carburettor DY 100 (CARB 006B)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-dy-100-carb-006b-p23.jpg",
        "description":  "Carburettor spare for DY 100. Details: MANI: 21.5MM, AIR FILTER: 38MM, SLIDE: 18MM, CARB LENGTH:75MM, BOLT TO BOLT:42MM, PITBIKES. Code CARB 006B."
    },
    {
        "name":  "Carburettor GY6 250 (CARB 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-gy6-250-carb-007-p23.jpg",
        "description":  "Carburettor spare for GY6 250. Details: MANI: 35.5MM, AIR FILTER: 49MM, LENGTH: 105MM. Code CARB 007."
    },
    {
        "name":  "Carburettor 50CC (CARB 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-50cc-carb-008-p23.jpg",
        "description":  "Carburettor spare for 50CC. Details: 2 STROKE, PULLSTART. Code CARB 008."
    },
    {
        "name":  "Carburettor POCKET (CARB 19)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-pocket-carb-19-p23.jpg",
        "description":  "Carburettor spare for POCKET. Details: BIKE, MANI: 17MM, AIR FILTER: 26MM, LENGTH: 30.5MM. Code CARB 19."
    },
    {
        "name":  "Carburettor BWS 100 (CARB 20)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-bws-100-carb-20-p23.jpg",
        "description":  "Carburettor spare for BWS 100. Details: MANI: 23MM, AIR FILTER: 35MM, SLIDE: 15MM, CARB LENGTH:84MM. Code CARB 20."
    },
    {
        "name":  "Carburettor GN 125 (CARB 26)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-gn-125-carb-26-p23.jpg",
        "description":  "Carburettor spare for GN 125. Details: MANI: 36MM, AIR FILTER: 45MM, CARB LENGTH:85MM. Code CARB 26."
    },
    {
        "name":  "Carburettor YBR 125 (CARB 28)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-ybr-125-carb-28-p23.jpg",
        "description":  "Carburettor spare for YBR 125. Details: YAMAHA YBR 125. Code CARB 28."
    },
    {
        "name":  "Carburettor GY6 125 (CARB 009 C)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-gy6-125-carb-009-c-p24.jpg",
        "description":  "Carburettor spare for GY6 125. Details: 22MM. Code CARB 009 C."
    },
    {
        "name":  "Carburettor GY6 150 (CARB 13)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-gy6-150-carb-13-p24.jpg",
        "description":  "Carburettor spare for GY6 150. Code CARB 13."
    },
    {
        "name":  "Carburettor CG 200 (CARB 16)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cg-200-carb-16-p24.jpg",
        "description":  "Carburettor spare for CG 200. Details: C. Code CARB 16."
    },
    {
        "name":  "Carburettor CG 125 (CARB SLIDE 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cg-125-carb-slide-1-p24.jpg",
        "description":  "Carburettor spare for CG 125. Details: SIZE:20MMX36MM. Code CARB SLIDE 1."
    },
    {
        "name":  "Fuel pump GY6 (FUEL 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-gy6-fuel-007-p24.jpg",
        "description":  "Fuel pump spare for GY6. Details: FUEL PUMP BIG. Code FUEL 007."
    },
    {
        "name":  "Pump LINHAI 260 (PUMP 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Pump",
        "price":  1,
        "image":  "images/pump-linhai-260-pump-001-p24.jpg",
        "description":  "Pump spare for LINHAI 260. Details: WATER PUMP. Code PUMP 001."
    },
    {
        "name":  "Other spares GY6 150 (W24-317)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-150-w24-317-p24.jpg",
        "description":  "Other spares spare for GY6 150. Details: 24MM. Code W24-317."
    },
    {
        "name":  "Carburettor GY6 125 (CARB 12)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-gy6-125-carb-12-p24.jpg",
        "description":  "Carburettor spare for GY6 125. Code CARB 12."
    },
    {
        "name":  "Carburettor CG 125 (CARB 14)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cg-125-carb-14-p24.jpg",
        "description":  "Carburettor spare for CG 125. Code CARB 14."
    },
    {
        "name":  "Carburettor CG 150 (CARB 15)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cg-150-carb-15-p24.jpg",
        "description":  "Carburettor spare for CG 150. Code CARB 15."
    },
    {
        "name":  "Carburettor CD 110 (CARB 17)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cd-110-carb-17-p24.jpg",
        "description":  "Carburettor spare for CD 110. Details: CD 125 PITBIKE. Code CARB 17."
    },
    {
        "name":  "Carburettor CG 150 (CARB SLIDE 2)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cg-150-carb-slide-2-p24.jpg",
        "description":  "Carburettor spare for CG 150. Details: SIZE: 22MMX38MM. Code CARB SLIDE 2."
    },
    {
        "name":  "Carburettor CG 200 (CARB SLIDE 3)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Carburettor",
        "price":  1,
        "image":  "images/carburettor-cg-200-carb-slide-3-p24.jpg",
        "description":  "Carburettor spare for CG 200. Details: SIZE: 24MMX39MM. Code CARB SLIDE 3."
    },
    {
        "name":  "Other spares GY6 125/150 (W24-324)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-125-150-w24-324-p24.jpg",
        "description":  "Other spares spare for GY6 125/150. Details: GE FLOAT. Code W24-324."
    },
    {
        "name":  "Fuel pump GY6 (FUEL 14)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-gy6-fuel-14-p24.jpg",
        "description":  "Fuel pump spare for GY6. Details: 3 WIRES, UMPS. Code FUEL 14."
    },
    {
        "name":  "Other spares LINHAI (W24-326)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-linhai-w24-326-p24.jpg",
        "description":  "Other spares spare for LINHAI. Details: FUEL PUMP, PUMPS. Code W24-326."
    },
    {
        "name":  "Fuel pump (FUEL 10)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-general-fuel-10-p24.jpg",
        "description":  "Fuel pump spare. Details: FUEL FILTER, CG / GY6. Code FUEL 10."
    },
    {
        "name":  "Pump LINHAI (PUMP 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Pump",
        "price":  1,
        "image":  "images/pump-linhai-pump-002-p24.jpg",
        "description":  "Pump spare for LINHAI. Details: YP 250 SCOOTERS, PUMP GEAR. Code PUMP 002."
    },
    {
        "name":  "Exhaust pipe LINHAI 260 (PIPE 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Exhaust pipe",
        "price":  1,
        "image":  "images/exhaust-pipe-linhai-260-pipe-006-p24.jpg",
        "description":  "Exhaust pipe spare for LINHAI 260. Details: WATER PIPE. Code PIPE 006."
    },
    {
        "name":  "Switch GY6 (SWIT 001 S)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gy6-swit-001-s-p25.jpg",
        "description":  "Switch spare for GY6. Details: START SWITCH. Code SWIT 001 S."
    },
    {
        "name":  "Other spares GY6 (W25-331)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w25-331-p25.jpg",
        "description":  "Other spares spare for GY6. Details: HOOTER SWITCH. Code W25-331."
    },
    {
        "name":  "Switch GY6 (SWIT 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gy6-swit-004-p25.jpg",
        "description":  "Switch spare for GY6. Details: DIM \u0026 BRIGHT WITH, PASSING SWITCH. Code SWIT 004."
    },
    {
        "name":  "Switch GY6 (SWIT 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gy6-swit-005-p25.jpg",
        "description":  "Switch spare for GY6. Details: LIGHTS ON/OFF, SWITCH. Code SWIT 005."
    },
    {
        "name":  "Switch UNIVERSAL (SWIT 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-universal-swit-007-p25.jpg",
        "description":  "Switch spare for UNIVERSAL. Details: START \u0026 KILL, SWITCH UNIT. Code SWIT 007."
    },
    {
        "name":  "Switch GY6/CG (SWIT 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gy6-cg-swit-008-p25.jpg",
        "description":  "Switch spare for GY6/CG. Details: MICRO BRAKE SWITCH, LEFT. Code SWIT 008."
    },
    {
        "name":  "Switch CG (SWIT 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-cg-swit-013-p25.jpg",
        "description":  "Switch spare for CG. Details: REAR BRAKE, SWITCH. Code SWIT 013."
    },
    {
        "name":  "Throttle GY6 (THR 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Throttle",
        "price":  1,
        "image":  "images/throttle-gy6-thr-001-p25.jpg",
        "description":  "Throttle spare for GY6. Details: ADVENTURE, THROTTLE BASE, CELLPHO, CODE. Code THR 001."
    },
    {
        "name":  "Throttle CD 110 (THR 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Throttle",
        "price":  1,
        "image":  "images/throttle-cd-110-thr-002-p25.jpg",
        "description":  "Throttle spare for CD 110. Details: VUKA 110 SPIRIT 125, THROTTLE UNIT, ER WITH CHARGER. Code THR 002."
    },
    {
        "name":  "Other spares CELLPHONE (W25-339)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cellphone-w25-339-p25.jpg",
        "description":  "Other spares spare for CELLPHONE. Details: HOLDER WITH, CHARGER, 6,5 INCH. Code W25-339."
    },
    {
        "name":  "Switch GY6 (SWIT 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gy6-swit-003-p25.jpg",
        "description":  "Switch spare for GY6. Details: DIM \u0026 BRIGHT. Code SWIT 003."
    },
    {
        "name":  "Switch GY6 (SWIT 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gy6-swit-006-p25.jpg",
        "description":  "Switch spare for GY6. Details: INDICATOR, SWITCH. Code SWIT 006."
    },
    {
        "name":  "Switch GY6/CG (SWIT 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gy6-cg-swit-009-p25.jpg",
        "description":  "Switch spare for GY6/CG. Details: MICRO BRAKE, SWITCH - RIGHT. Code SWIT 009."
    },
    {
        "name":  "Switch GY6/CG (SWIT 014)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gy6-cg-swit-014-p25.jpg",
        "description":  "Switch spare for GY6/CG. Details: BRAKE SWITCH, ON LEVER. Code SWIT 014."
    },
    {
        "name":  "Throttle HONDA XR (THR 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Throttle",
        "price":  1,
        "image":  "images/throttle-honda-xr-thr-003-p25.jpg",
        "description":  "Throttle spare for HONDA XR. Details: THROTTLE UNIT. Code THR 003."
    },
    {
        "name":  "Other spares (W25-345)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w25-345-p25.jpg",
        "description":  "Other spares spare. Details: MIDEL: CELLPHONE, HOLDER TYPE 2. Code W25-345."
    },
    {
        "name":  "CDI unit GY6 / (CDI)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-gy6-cdi-p26.jpg",
        "description":  "CDI unit spare for GY6 /. Details: BASHAN EXPLOR 250, 6 PINS, GY6 125/150, DC BIG. Code CDI."
    },
    {
        "name":  "CDI unit GY6 (CDI 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-gy6-cdi-003-p26.jpg",
        "description":  "CDI unit spare for GY6. Details: 6 PINS, GY6 125/150, AC. Code CDI 003."
    },
    {
        "name":  "CDI unit GN 125 (CDI 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-gn-125-cdi-007-p26.jpg",
        "description":  "CDI unit spare for GN 125. Details: 6 PINS. Code CDI 007."
    },
    {
        "name":  "CDI unit GN 125 (CDI 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-gn-125-cdi-010-p26.jpg",
        "description":  "CDI unit spare for GN 125. Details: 5 WIRES. Code CDI 010."
    },
    {
        "name":  "CDI unit LINHAI (CDI 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-linhai-cdi-013-p26.jpg",
        "description":  "CDI unit spare for LINHAI. Details: LINHAI 260, 8 PINS. Code CDI 013."
    },
    {
        "name":  "CDI unit AN 125 (CDI 016)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-an-125-cdi-016-p26.jpg",
        "description":  "CDI unit spare for AN 125. Details: 8 PINS. Code CDI 016."
    },
    {
        "name":  "Bulb holder GY6 (WIRE 004 CD)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb holder",
        "price":  1,
        "image":  "images/bulb-holder-gy6-wire-004-cd-p26.jpg",
        "description":  "Bulb holder spare for GY6. Details: WIRE ADAPTOR, PLUGS CDI. Code WIRE 004 CD."
    },
    {
        "name":  "Other spares JH 70 (W26-353)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-jh-70-w26-353-p26.jpg",
        "description":  "Other spares spare for JH 70. Details: 5 PINS, JH 70 TO 125, AC. Code W26-353."
    },
    {
        "name":  "CDI unit TB110 (CDI 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-tb110-cdi-002-p26.jpg",
        "description":  "CDI unit spare for TB110. Details: 4 PINS, DC. Code CDI 002."
    },
    {
        "name":  "CDI unit YBR (CDI 005)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-ybr-cdi-005-p26.jpg",
        "description":  "CDI unit spare for YBR. Details: 8 PINS. Code CDI 005."
    },
    {
        "name":  "CDI unit SUZUKI EN (CDI 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-suzuki-en-cdi-006-p26.jpg",
        "description":  "CDI unit spare for SUZUKI EN. Details: 8 PINS. Code CDI 006."
    },
    {
        "name":  "CDI unit CG 125 (CDI 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-cg-125-cdi-008-p26.jpg",
        "description":  "CDI unit spare for CG 125. Details: 6 PINS, AC. Code CDI 008."
    },
    {
        "name":  "CDI unit GY6 (CDI 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-gy6-cdi-009-p26.jpg",
        "description":  "CDI unit spare for GY6. Details: PERFORMANCE, 6 PINS, AC. Code CDI 009."
    },
    {
        "name":  "CDI unit YBR 125 (CDI 011)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-ybr-125-cdi-011-p26.jpg",
        "description":  "CDI unit spare for YBR 125. Details: 6 PINS. Code CDI 011."
    },
    {
        "name":  "CDI unit CG 125 (CDI 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-cg-125-cdi-012-p26.jpg",
        "description":  "CDI unit spare for CG 125. Details: 150, 6 PINS, DC BIG. Code CDI 012."
    },
    {
        "name":  "CDI unit TWIN (CDI 014)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-twin-cdi-014-p26.jpg",
        "description":  "CDI unit spare for TWIN. Details: TWIN 250, 8 PINS. Code CDI 014."
    },
    {
        "name":  "CDI unit GY6 (CDI 015)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "CDI unit",
        "price":  1,
        "image":  "images/cdi-unit-gy6-cdi-015-p26.jpg",
        "description":  "CDI unit spare for GY6. Details: PERFORMANCE, 6 PINS, DC. Code CDI 015."
    },
    {
        "name":  "Bulb holder CG (WIRE 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb holder",
        "price":  1,
        "image":  "images/bulb-holder-cg-wire-005-p26.jpg",
        "description":  "Bulb holder spare for CG. Details: WIRE ADAPTOR, PLUGS CDI. Code WIRE 005."
    },
    {
        "name":  "Fuel pump GY6 (FUEL 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-gy6-fuel-001-p28.jpg",
        "description":  "Fuel pump spare for GY6. Details: FUEL PUMP SCREW IN, TANK. Code FUEL 001."
    },
    {
        "name":  "Other spares CG 125 (W28-367)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-w28-367-p28.jpg",
        "description":  "Other spares spare for CG 125. Details: VELOCITY, CGL. Code W28-367."
    },
    {
        "name":  "Fuel pump GY6 125 150 (FUEL 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-gy6-125-150-fuel-004-p28.jpg",
        "description":  "Fuel pump spare for GY6 125 150. Code FUEL 004."
    },
    {
        "name":  "Fuel pump UNIVERSAL (FUEL 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-universal-fuel-005-p28.jpg",
        "description":  "Fuel pump spare for UNIVERSAL. Details: FUEL COCK. Code FUEL 005."
    },
    {
        "name":  "Fuel pump CG/GN (FUEL 006A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-cg-gn-fuel-006a-p28.jpg",
        "description":  "Fuel pump spare for CG/GN. Details: 3 SCREW, FLAT TURNING KNOB. Code FUEL 006A."
    },
    {
        "name":  "Fuel pump PITBIKE (FUEL 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-pitbike-fuel-008-p28.jpg",
        "description":  "Fuel pump spare for PITBIKE. Code FUEL 008."
    },
    {
        "name":  "Fuel pump YZ / CG / CB (FUEL 011)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125",
                      "Velocity"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-yz-cg-cb-fuel-011-p28.jpg",
        "description":  "Fuel pump spare for YZ / CG / CB. Details: YBR / VELOCITY, 2 SCREW SHORT, INSTRUM. Code FUEL 011."
    },
    {
        "name":  "Other spares GN 125 (W28-373)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gn-125-w28-373-p28.jpg",
        "description":  "Other spares spare for GN 125. Code W28-373."
    },
    {
        "name":  "Instrument cluster CGL 125 (CLUST 2)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Instrument cluster",
        "price":  1,
        "image":  "images/instrument-cluster-cgl-125-clust-2-p28.jpg",
        "description":  "Instrument cluster spare for CGL 125. Details: ELECTRONIC REV. Code CLUST 2."
    },
    {
        "name":  "Instrument cluster CGL 125 (CLUST 2A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Instrument cluster",
        "price":  1,
        "image":  "images/instrument-cluster-cgl-125-clust-2a-p28.jpg",
        "description":  "Instrument cluster spare for CGL 125. Details: WIRES: 5+7, CABLE REV. Code CLUST 2A."
    },
    {
        "name":  "Instrument cluster E-STORM (CLUST 3)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Instrument cluster",
        "price":  1,
        "image":  "images/instrument-cluster-e-storm-clust-3-p28.jpg",
        "description":  "Instrument cluster spare for E-STORM. Details: WIRES: 6+6+5L, ELECTRONIC REV. Code CLUST 3."
    },
    {
        "name":  "Instrument cluster GY5 (CLUST 5)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Instrument cluster",
        "price":  1,
        "image":  "images/instrument-cluster-gy5-clust-5-p28.jpg",
        "description":  "Instrument cluster spare for GY5. Details: CABLE TYPE, WIRES: 6+1L AND, 4+1L. Code CLUST 5."
    },
    {
        "name":  "Instrument cluster CGL125 150 (CLUST 6)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Instrument cluster",
        "price":  1,
        "image":  "images/instrument-cluster-cgl125-150-clust-6-p28.jpg",
        "description":  "Instrument cluster spare for CGL125 150. Details: VELOCITY, TER LENS. Code CLUST 6."
    },
    {
        "name":  "Other spares VUKA (W28-380)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-vuka-w28-380-p28.jpg",
        "description":  "Other spares spare for VUKA. Details: XR 125. Code W28-380."
    },
    {
        "name":  "Lens VUKA 110 (LENS 3)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lens",
        "price":  1,
        "image":  "images/lens-vuka-110-lens-3-p28.jpg",
        "description":  "Lens spare for VUKA 110. Details: SPIRIT. Code LENS 3."
    },
    {
        "name":  "Lens VUKA (LENS 4)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lens",
        "price":  1,
        "image":  "images/lens-vuka-lens-4-p28.jpg",
        "description":  "Lens spare for VUKA. Details: XS 125. Code LENS 4."
    },
    {
        "name":  "Fuel pump CG 125 (FUEL 003A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-cg-125-fuel-003a-p28.jpg",
        "description":  "Fuel pump spare for CG 125. Details: FUEL COCK, FINE THREAD. Code FUEL 003A."
    },
    {
        "name":  "Fuel pump CG/GN (FUEL 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-cg-gn-fuel-006-p28.jpg",
        "description":  "Fuel pump spare for CG/GN. Details: 2 SCREW, ROUND TURNING, KNOB. Code FUEL 006."
    },
    {
        "name":  "Fuel pump 50CC (FUEL 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel pump",
        "price":  1,
        "image":  "images/fuel-pump-50cc-fuel-009-p28.jpg",
        "description":  "Fuel pump spare for 50CC. Details: PULLSTART TYPE. Code FUEL 009."
    },
    {
        "name":  "Fuel tank CG/CG (TANK 00)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuel tank",
        "price":  1,
        "image":  "images/fuel-tank-cg-cg-tank-00-p28.jpg",
        "description":  "Fuel tank spare for CG/CG. Details: FUEL TAN. Code TANK 00."
    },
    {
        "name":  "Instrument cluster REVIVAL (CLUST 4)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Instrument cluster",
        "price":  1,
        "image":  "images/instrument-cluster-revival-clust-4-p28.jpg",
        "description":  "Instrument cluster spare for REVIVAL. Details: LEFT: IND,LIGHTS, RIGHT:FUEL GUAGE, WIRES: 8. Code CLUST 4."
    },
    {
        "name":  "Instrument cluster VELOCITY (CLUST 7)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Instrument cluster",
        "price":  1,
        "image":  "images/instrument-cluster-velocity-clust-7-p28.jpg",
        "description":  "Instrument cluster spare for VELOCITY. Details: CARGO 175. Code CLUST 7."
    },
    {
        "name":  "Lens ADVENTURE (LENS 2)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lens",
        "price":  1,
        "image":  "images/lens-adventure-lens-2-p28.jpg",
        "description":  "Lens spare for ADVENTURE. Code LENS 2."
    },
    {
        "name":  "Lens SET OF 4, (LENS 5)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lens",
        "price":  1,
        "image":  "images/lens-set-of-4-lens-5-p28.jpg",
        "description":  "Lens spare for SET OF 4,. Details: LENS1 TO LENS 4. Code LENS 5."
    },
    {
        "name":  "Timing chain guide GY6 (GUIDE 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Timing chain guide",
        "price":  1,
        "image":  "images/timing-chain-guide-gy6-guide-1-p30.jpg",
        "description":  "Timing chain guide spare for GY6. Details: GY6 125/150, TIMING CHAIN. Code GUIDE 1."
    },
    {
        "name":  "Timing chain guide LINHAI (GUIDE 4)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Timing chain guide",
        "price":  1,
        "image":  "images/timing-chain-guide-linhai-guide-4-p30.jpg",
        "description":  "Timing chain guide spare for LINHAI. Details: LINHAI 260, TIMING CHAIN. Code GUIDE 4."
    },
    {
        "name":  "Other spares GY6 (W30-395)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w30-395-p30.jpg",
        "description":  "Other spares spare for GY6. Details: GY6 125/150, CRANK SHAFT, PIN SIZE: 15MM. Code W30-395."
    },
    {
        "name":  "Crankshaft CG (CRA 002A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-cg-cra-002a-p30.jpg",
        "description":  "Crankshaft spare for CG. Details: CG 125/150, CRANK SHAFT, PUSH ROD TYPE, PIN SIZE: 13MM. Code CRA 002A."
    },
    {
        "name":  "Crankshaft CG 250 (CRA 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-cg-250-cra-006-p30.jpg",
        "description":  "Crankshaft spare for CG 250. Details: CRANK SHAFT, PUSH ROD TYPE, PIN SIZE: 16MM. Code CRA 006."
    },
    {
        "name":  "Crankshaft GY6 170 (CRA 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-gy6-170-cra-008-p30.jpg",
        "description":  "Crankshaft spare for GY6 170. Details: GY6/WH 170, CRANK SHAFT, PIN SIZE: 15MM. Code CRA 008."
    },
    {
        "name":  "Crankshaft CBB 250 (CRA 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-cbb-250-cra-010-p30.jpg",
        "description":  "Crankshaft spare for CBB 250. Details: CRANK SHAFT, PIN SIZE: 15MM. Code CRA 010."
    },
    {
        "name":  "Crankshaft CG 250 (CRA 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-cg-250-cra-012-p30.jpg",
        "description":  "Crankshaft spare for CG 250. Details: CRANK SHAFT, PIN SIZE: 15MM. Code CRA 012."
    },
    {
        "name":  "Crankshaft HONDA XR (CRA 045)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-honda-xr-cra-045-p30.jpg",
        "description":  "Crankshaft spare for HONDA XR. Details: 125, CRANK SHAFT, PUSH ROD TYPE. Code CRA 045."
    },
    {
        "name":  "Other spares CB (W30-403)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cb-w30-403-p30.jpg",
        "description":  "Other spares spare for CB. Details: CB 125/150, TIMING CHAIN. Code W30-403."
    },
    {
        "name":  "Timing chain guide GN 125 (GUIDE 3)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Timing chain guide",
        "price":  1,
        "image":  "images/timing-chain-guide-gn-125-guide-3-p30.jpg",
        "description":  "Timing chain guide spare for GN 125. Details: TIMING CHAIN. Code GUIDE 3."
    },
    {
        "name":  "Timing chain guide YBR 125 (GUIDE 5)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Timing chain guide",
        "price":  1,
        "image":  "images/timing-chain-guide-ybr-125-guide-5-p30.jpg",
        "description":  "Timing chain guide spare for YBR 125. Details: TIMING CHAIN, KEYWAY. Code GUIDE 5."
    },
    {
        "name":  "Timing chain guide XR 125 (GUIDE 6)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Timing chain guide",
        "price":  1,
        "image":  "images/timing-chain-guide-xr-125-guide-6-p30.jpg",
        "description":  "Timing chain guide spare for XR 125. Details: CBF 150, TIMING CHAIN. Code GUIDE 6."
    },
    {
        "name":  "Crankshaft GY6 (CRA 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-gy6-cra-003-p30.jpg",
        "description":  "Crankshaft spare for GY6. Details: KEYWAY CRANK, SHAFTS. Code CRA 003."
    },
    {
        "name":  "Crankshaft CG (CRA 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-cg-cra-002-p30.jpg",
        "description":  "Crankshaft spare for CG. Details: CG 125/150, PUSH ROD TYPE, PPIINN SSIIZZEE:: 1155MMMM. Code CRA 002."
    },
    {
        "name":  "Crankshaft CG 200 (CRA 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-cg-200-cra-005-p30.jpg",
        "description":  "Crankshaft spare for CG 200. Details: CRANK SHAFT, PUSH ROD TYPE, PIN SIZE: 15MM. Code CRA 005."
    },
    {
        "name":  "Crankshaft CD110 (CRA 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-cd110-cra-007-p30.jpg",
        "description":  "Crankshaft spare for CD110. Details: CD110 SEMI, AUTOMATIC, SHORT SHAFT, PIN SIZE: 13MM. Code CRA 007."
    },
    {
        "name":  "Crankshaft LINHAI (CRA 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-linhai-cra-009-p30.jpg",
        "description":  "Crankshaft spare for LINHAI. Details: LINHAI 260, CRANK SHAFT, C300, PIN SIZE: 17MM. Code CRA 009."
    },
    {
        "name":  "Crankshaft CH 250 (CRA 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-ch-250-cra-011-p30.jpg",
        "description":  "Crankshaft spare for CH 250. Details: 250 SCOOTER, CRANK SHAFT, PIN SIZE: 17MM. Code CRA 011."
    },
    {
        "name":  "Crankshaft VELOCITY (CRA 013)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-velocity-cra-013-p30.jpg",
        "description":  "Crankshaft spare for VELOCITY. Details: CARGO 150 / 175, NEW SPEC, PUSH ROD TYPE. Code CRA 013."
    },
    {
        "name":  "Crankshaft HONDA (CRA 031)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-honda-cra-031-p30.jpg",
        "description":  "Crankshaft spare for HONDA. Details: XR, TIMING CHAIN TYPE. Code CRA 031."
    },
    {
        "name":  "Crankshaft HONDA XR (CRA 045A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Crankshaft",
        "price":  1,
        "image":  "images/crankshaft-honda-xr-cra-045a-p30.jpg",
        "description":  "Crankshaft spare for HONDA XR. Details: 125, 2ND CRANK BEARING, PUSH ROD TYPE. Code CRA 045A."
    },
    {
        "name":  "Cylinder GY6 125 (CYL 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-gy6-125-cyl-002-p31.jpg",
        "description":  "Cylinder spare for GY6 125. Details: CENTRE, HEIGHT: 69MM, TIMING CHAIN, PISTON: 52.4 MM, PIN: 15MM. Code CYL 002."
    },
    {
        "name":  "Other spares GY6 150 (W31-417)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-150-w31-417-p31.jpg",
        "description":  "Other spares spare for GY6 150. Details: CENTRE, HEIGHT: 69MM, TIMING CHAIN, PISTON: 57.4 MM, PIN: 15MM. Code W31-417."
    },
    {
        "name":  "Cylinder WH 125 (CYL 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-wh-125-cyl-008-p31.jpg",
        "description":  "Cylinder spare for WH 125. Details: OFFSET, HEIGHT: 69MM, TIMING CHAIN, PISTON: 52.4 MM, PIN: 15MM. Code CYL 008."
    },
    {
        "name":  "Cylinder WH150 (CYL 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-wh150-cyl-007-p31.jpg",
        "description":  "Cylinder spare for WH150. Details: OFFSET, HEIGHT: 69MM, TIMING CHAIN, PISTON: 57.4 MM, PIN: 15MM. Code CYL 007."
    },
    {
        "name":  "Cylinder CG 125 (CYL 004 CG)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-cg-125-cyl-004-cg-p31.jpg",
        "description":  "Cylinder spare for CG 125. Details: HEIGHT: 68MM, PUSHROD, PISTON: 56.5 MM, PIN: 15MM. Code CYL 004 CG."
    },
    {
        "name":  "Other spares CG 150 (W31-421)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-150-w31-421-p31.jpg",
        "description":  "Other spares spare for CG 150. Details: SYM 150, HEIGHT: 68MM, PUSHROD, PISTON: 62MM, PIN: 15MM. Code W31-421."
    },
    {
        "name":  "Cylinder CG 200 (CYL 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-cg-200-cyl-006-p31.jpg",
        "description":  "Cylinder spare for CG 200. Details: HEIGHT: 76.5MM, PUSHROD, PISTON: 63 MM, PIN: 15MM. Code CYL 006."
    },
    {
        "name":  "Cylinder CG 250 (CYL 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-cg-250-cyl-010-p31.jpg",
        "description":  "Cylinder spare for CG 250. Details: HEIGHT: 80MM, PUSHROD, PISTON: 67MM, PIN: 16MM. Code CYL 010."
    },
    {
        "name":  "Cylinder CG 125 (CYL 028)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-cg-125-cyl-028-p31.jpg",
        "description":  "Cylinder spare for CG 125. Details: HEIGHT: 69 MM, HONDA PUSHROD JWBP, PISTON: 56.5MM, PIN: 13MM, TS CHAIN DRIVE. Code CYL 028."
    },
    {
        "name":  "Cylinder E-STORM (CYL 011 CB)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-e-storm-cyl-011-cb-p31.jpg",
        "description":  "Cylinder spare for E-STORM. Details: CB 125, HEIGHT: 68MM, TIMING CHAIN, PISTON: 56.5MM, PIN: 15MM. Code CYL 011 CB."
    },
    {
        "name":  "Other spares CB150 (W31-426)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cb150-w31-426-p31.jpg",
        "description":  "Other spares spare for CB150. Details: HEIGHT: 68MM, TIMING CHAIN, PISTON: 62MM, PIN: 15MM. Code W31-426."
    },
    {
        "name":  "Cylinder CB250 (CYL 019)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-cb250-cyl-019-p31.jpg",
        "description":  "Cylinder spare for CB250. Details: HEIGHT: 81MM, TIMING CHAIN, PISTON: 65.5MM, PIN: 15MM. Code CYL 019."
    },
    {
        "name":  "Cylinder CB200 (CYL 020)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-cb200-cyl-020-p31.jpg",
        "description":  "Cylinder spare for CB200. Details: HEIGHT: 76MM, TIMING CHAIN, PISTON: 63.5MM, PIN: 15MM. Code CYL 020."
    },
    {
        "name":  "Cylinder WH170 (CYL 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-wh170-cyl-013-p31.jpg",
        "description":  "Cylinder spare for WH170. Details: OFFSET, HEIGHT: 69MM, TIMING CHAIN, PISTON: 61MM, PIN: 15MM. Code CYL 013."
    },
    {
        "name":  "Cylinder CG 150 (CYL 005A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-cg-150-cyl-005a-p31.jpg",
        "description":  "Cylinder spare for CG 150. Details: HEIGHT: 68MM, PUSHROD, PISTON: 62MM, PIN: 15MM, BLACK IN COLOR. Code CYL 005A."
    },
    {
        "name":  "Cylinder LX 200 (CYL 021)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-lx-200-cyl-021-p31.jpg",
        "description":  "Cylinder spare for LX 200. Details: HEIGHT: 76MM, PUSHROD, PISTON: 63.5MM, PIN: 15MM. Code CYL 021."
    },
    {
        "name":  "Cylinder GN125 EN (CYL 015)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-gn125-en-cyl-015-p31.jpg",
        "description":  "Cylinder spare for GN125 EN. Details: HEIGHT: 69.5MM, TIMING CHAIN, PISTON: 57MM, PIN: 14MM. Code CYL 015."
    },
    {
        "name":  "Cylinder GN125 EN (CYL 025)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-gn125-en-cyl-025-p31.jpg",
        "description":  "Cylinder spare for GN125 EN. Details: HEIGHT: 69.5MM, TIMING CHAIN, PISTON: 57MM, PIN: 14MM. Code CYL 025."
    },
    {
        "name":  "Cylinder CD110 (CYL 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-cd110-cyl-001-p32.jpg",
        "description":  "Cylinder spare for CD110. Details: HEIGHT: 69MM, TIMING CHAIN, PISTON: 52.4 MM, PIN: 13MM. Code CYL 001."
    },
    {
        "name":  "Cylinder (CYL 018)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-general-cyl-018-p32.jpg",
        "description":  "Cylinder spare. Details: LINHAI 300, HEIGHT: 83.5MM, TIMING CHAIN, PISTON: 72MM, PIN: 17MM. Code CYL 018."
    },
    {
        "name":  "Cylinder YBR125 (CYL 014)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-ybr125-cyl-014-p32.jpg",
        "description":  "Cylinder spare for YBR125. Details: HEIGHT: 65MM, TIMING CHAIN, PISTON: 54MM, PIN: 15MM. Code CYL 014."
    },
    {
        "name":  "Cylinder (CYL 017)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-general-cyl-017-p32.jpg",
        "description":  "Cylinder spare. Details: LINHAI 260, HEIGHT: 83MM, TIMING CHAIN, PISTON: 70MM, PIN: 17MM. Code CYL 017."
    },
    {
        "name":  "Cylinder BWS100 (CYL 024A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-bws100-cyl-024a-p32.jpg",
        "description":  "Cylinder spare for BWS100. Details: HEIGHT: 86MM, 2 STROKE, BORE: 52MM, CYLINDER SET, JWBP. Code CYL 024A."
    },
    {
        "name":  "Cylinder XR125L (CYL 027)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder",
        "price":  1,
        "image":  "images/cylinder-xr125l-cyl-027-p32.jpg",
        "description":  "Cylinder spare for XR125L. Details: CBF 125, CHAIN DRIVE, HEIGHT: 62MM, PISTON: 52.4MM, PIN: 13MM. Code CYL 027."
    },
    {
        "name":  "Other spares CG 125 (W33-441)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-w33-441-p33.jpg",
        "description":  "Other spares spare for CG 125. Details: SPROCKET LOCKING, PLATE. Code W33-441."
    },
    {
        "name":  "Chain 428H 136L (CHA 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain",
        "price":  1,
        "image":  "images/chain-428h-136l-cha-001-p33.jpg",
        "description":  "Chain spare for 428H 136L. Details: CHAIN. Code CHA 001."
    },
    {
        "name":  "Chain 520 124L (CHA 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain",
        "price":  1,
        "image":  "images/chain-520-124l-cha-008-p33.jpg",
        "description":  "Chain spare for 520 124L. Details: CHAIN. Code CHA 008."
    },
    {
        "name":  "Other spares CGL 125 150 (W33-444)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cgl-125-150-w33-444-p33.jpg",
        "description":  "Other spares spare for CGL 125 150. Details: VELOCITY. Code W33-444."
    },
    {
        "name":  "Nut GY6 (NUT 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Nut",
        "price":  1,
        "image":  "images/nut-gy6-nut-001-p33.jpg",
        "description":  "Nut spare for GY6. Details: GY6 125/150, CVT NUT. Code NUT 001."
    },
    {
        "name":  "Nut VELOCITY (NUT 004)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Nut",
        "price":  1,
        "image":  "images/nut-velocity-nut-004-p33.jpg",
        "description":  "Nut spare for VELOCITY. Details: ING, CARGO 150/175, N!!!!, REAR AXLE BOLT AND, NUT - 290 X 15 MM. Code NUT 004."
    },
    {
        "name":  "Other spares CD 110 (W33-447)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cd-110-w33-447-p33.jpg",
        "description":  "Other spares spare for CD 110. Details: SPROCKET LOCKING, PLATE. Code W33-447."
    },
    {
        "name":  "Wheel hub CG 125 (HUB LOCK 01)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Wheel hub",
        "price":  1,
        "image":  "images/wheel-hub-cg-125-hub-lock-01-p33.jpg",
        "description":  "Wheel hub spare for CG 125. Details: LOCK PLATE AND, BOLT SET. Code HUB LOCK 01."
    },
    {
        "name":  "Wheel hub CD 110 (HUB LOCK 02)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Wheel hub",
        "price":  1,
        "image":  "images/wheel-hub-cd-110-hub-lock-02-p33.jpg",
        "description":  "Wheel hub spare for CD 110. Details: LOCK PLATE AND, BOLT SET. Code HUB LOCK 02."
    },
    {
        "name":  "Other spares 428H 136L (W33-450)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-428h-136l-w33-450-p33.jpg",
        "description":  "Other spares spare for 428H 136L. Details: CHAIN GOLD COLOR. Code W33-450."
    },
    {
        "name":  "Chain 420H 138L (CHA 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain",
        "price":  1,
        "image":  "images/chain-420h-138l-cha-002-p33.jpg",
        "description":  "Chain spare for 420H 138L. Details: CHAIN. Code CHA 002."
    },
    {
        "name":  "Chain 428H (CHA 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain",
        "price":  1,
        "image":  "images/chain-428h-cha-009-p33.jpg",
        "description":  "Chain spare for 428H. Details: LINK. Code CHA 009."
    },
    {
        "name":  "Chain 420 (CHA 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain",
        "price":  1,
        "image":  "images/chain-420-cha-010-p33.jpg",
        "description":  "Chain spare for 420. Details: LINK. Code CHA 010."
    },
    {
        "name":  "Other spares CGL (W33-454)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cgl-w33-454-p33.jpg",
        "description":  "Other spares spare for CGL. Details: 125 150 VELOCITY, CHAIN GUARD, RUBBER. Code W33-454."
    },
    {
        "name":  "Nut CGL 150 (NUT 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Nut",
        "price":  1,
        "image":  "images/nut-cgl-150-nut-002-p33.jpg",
        "description":  "Nut spare for CGL 150. Details: CGL, FRONT WHEEL, AXLE BOLT,NUT, BUSH. Code NUT 002."
    },
    {
        "name":  "Nut CGL 150 (NUT 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Nut",
        "price":  1,
        "image":  "images/nut-cgl-150-nut-003-p33.jpg",
        "description":  "Nut spare for CGL 150. Details: CGL REAR WHEEL, AXLE BOLT,NUT,. Code NUT 003."
    },
    {
        "name":  "Nut VELOCITY (NUT 005)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Nut",
        "price":  1,
        "image":  "images/nut-velocity-nut-005-p33.jpg",
        "description":  "Nut spare for VELOCITY. Details: ING, CARGO 150/175, N!!!!, FRONT AXLE BOLT, AND NUT - 210 X 12MM. Code NUT 005."
    },
    {
        "name":  "Other spares CG (W35-458)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w35-458-p35.jpg",
        "description":  "Other spares spare for CG. Details: CG125/150, ROCKER, ASSEMBLY. Code W35-458."
    },
    {
        "name":  "Other spares CB MO (W35-459)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cb-mo-w35-459-p35.jpg",
        "description":  "Other spares spare for CB MO. Details: CB125/150 CB, ROCKER ROC, ASSEMBLY ASS, TIMING CH, COD. Code W35-459."
    },
    {
        "name":  "Other spares GY6 (W35-460)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w35-460-p35.jpg",
        "description":  "Other spares spare for GY6. Details: TIMING CHAIN, TENTIONER, GY6 125/150, CODE:CAM TEN 0, GN 12. Code W35-460."
    },
    {
        "name":  "Other spares GY6 MOD (W35-461)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-mod-w35-461-p35.jpg",
        "description":  "Other spares spare for GY6 MOD. Details: GY6 125/150 GY6, 90 LINKS 92 L. Code W35-461."
    },
    {
        "name":  "Chain CB/WY MOD (CHA 005A COD)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain",
        "price":  1,
        "image":  "images/chain-cb-wy-mod-cha-005a-cod-p35.jpg",
        "description":  "Chain spare for CB/WY MOD. Details: 25H 25H, TIMING CHAIN TIMI, 104 LINKS 102. Code CHA 005A COD."
    },
    {
        "name":  "Chain LINHAI 260 MOD (CHA 006 COD)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain",
        "price":  1,
        "image":  "images/chain-linhai-260-mod-cha-006-cod-p35.jpg",
        "description":  "Chain spare for LINHAI 260 MOD. Details: TIMING CHAIN 3x4, 104 LINKS TIMI, 100. Code CHA 006 COD."
    },
    {
        "name":  "Chain CD110 (CHA 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Chain",
        "price":  1,
        "image":  "images/chain-cd110-cha-012-p35.jpg",
        "description":  "Chain spare for CD110. Details: TIMING CHAIN, AND TENTIONER. Code CHA 012."
    },
    {
        "name":  "Other spares GY6 (W35-465)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w35-465-p35.jpg",
        "description":  "Other spares spare for GY6. Details: GY6 125/150, ROCKER, ASSEMBLY. Code W35-465."
    },
    {
        "name":  "Other spares CG (W35-466)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w35-466-p35.jpg",
        "description":  "Other spares spare for CG. Details: ROCKER ARM SET. Code W35-466."
    },
    {
        "name":  "Other spares CB (W35-467)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cb-w35-467-p35.jpg",
        "description":  "Other spares spare for CB. Details: TIMING CHAIN, TENTIONER, CB 125/150. Code W35-467."
    },
    {
        "name":  "Camshaft (CAM TEN 003)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-general-cam-ten-003-p35.jpg",
        "description":  "Camshaft spare. Details: CH250/LINHAI, YBR 125, TIMING CHAIN, TENTIONER. Code CAM TEN 003."
    },
    {
        "name":  "Camshaft WH 125 (CAM TEN 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Camshaft",
        "price":  1,
        "image":  "images/camshaft-wh-125-cam-ten-005-p35.jpg",
        "description":  "Camshaft spare for WH 125. Details: TIMING CHAIN, TENTIONER, WH125/150. Code CAM TEN 005."
    },
    {
        "name":  "Clutch CG125 150 (CLU 001)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-cg125-150-clu-001-p36.jpg",
        "description":  "Clutch spare for CG125 150. Details: VELOCITY 175, CLUTCH CG 125, 4 BOLT. Code CLU 001."
    },
    {
        "name":  "Other spares GN 125 (W36-472)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gn-125-w36-472-p36.jpg",
        "description":  "Other spares spare for GN 125. Details: CLUTCH GN 125, SANLING. Code W36-472."
    },
    {
        "name":  "Clutch CD 110/125 (CLU 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-cd-110-125-clu-004-p36.jpg",
        "description":  "Clutch spare for CD 110/125. Details: CLUTCH, 17 T SEMI AUTOMATIC. Code CLU 004."
    },
    {
        "name":  "Clutch CD110/125 (CLU 004A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-cd110-125-clu-004a-p36.jpg",
        "description":  "Clutch spare for CD110/125. Details: CLUTCH PITBIKE, 18 T MANUAL. Code CLU 004A."
    },
    {
        "name":  "Clutch CD/110/125 (CLU 004D)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-cd-110-125-clu-004d-p36.jpg",
        "description":  "Clutch spare for CD/110/125. Details: CLUTCH, 17T SEMI AUTO, CLUTCH ONLY. Code CLU 004D."
    },
    {
        "name":  "Clutch CG 150 (CLU 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-cg-150-clu-005-p36.jpg",
        "description":  "Clutch spare for CG 150. Details: CLUTCH CG 150, 6 BOLT AND 6 PLATES. Code CLU 005."
    },
    {
        "name":  "Clutch GY6 250 (CLU 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-gy6-250-clu-008-p36.jpg",
        "description":  "Clutch spare for GY6 250. Details: REAR CLUTCH, COMPLETE. Code CLU 008."
    },
    {
        "name":  "Clutch LINHAI 260 (CLU 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-linhai-260-clu-009-p36.jpg",
        "description":  "Clutch spare for LINHAI 260. Details: 135mm, REAR CLUTCH. Code CLU 009."
    },
    {
        "name":  "Clutch GY6 125/150 (CLU 13)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-gy6-125-150-clu-13-p36.jpg",
        "description":  "Clutch spare for GY6 125/150. Details: REAR CLUTCH, COMPLETE. Code CLU 13."
    },
    {
        "name":  "Clutch CG 125 150 (CLU 017)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-cg-125-150-clu-017-p36.jpg",
        "description":  "Clutch spare for CG 125 150. Details: VELOCITY 175, CLUTCH CG 125 150. Code CLU 017."
    },
    {
        "name":  "Clutch BWS 100 (CLU 025)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-bws-100-clu-025-p36.jpg",
        "description":  "Clutch spare for BWS 100. Details: REAR CLUTCH, COMPLETE. Code CLU 025."
    },
    {
        "name":  "Clutch LINHAI 400 (CLU 026)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-linhai-400-clu-026-p36.jpg",
        "description":  "Clutch spare for LINHAI 400. Details: REAR CLUTCH, COMPLETE. Code CLU 026."
    },
    {
        "name":  "Clutch LINHAI (CLU 051)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-linhai-clu-051-p36.jpg",
        "description":  "Clutch spare for LINHAI. Details: 260/300 HEAVY DUTY, 144MM, REAR CLUTCH. Code CLU 051."
    },
    {
        "name":  "Other spares LINHAI (W36-484)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-linhai-w36-484-p36.jpg",
        "description":  "Other spares spare for LINHAI. Details: 260/300 HEAVY DUTY, 144MM, REAR CLUTCH, WEIGHTS. Code W36-484."
    },
    {
        "name":  "Yoke bearing (BLA 023)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Yoke bearing",
        "price":  1,
        "image":  "images/yoke-bearing-general-bla-023-p36.jpg",
        "description":  "Yoke bearing spare. Details: 26MM/10MM8MM, CLUTCH BEARING, 6000. Code BLA 023."
    },
    {
        "name":  "Yoke bearing (BLA 024)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Yoke bearing",
        "price":  1,
        "image":  "images/yoke-bearing-general-bla-024-p36.jpg",
        "description":  "Yoke bearing spare. Details: 35MM/17MM/8MM, CLUTCH BEARING, 16003, BASKETS. Code BLA 024."
    },
    {
        "name":  "Clutch YBR 125 (CLU B001)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-ybr-125-clu-b001-p36.jpg",
        "description":  "Clutch spare for YBR 125. Details: CLUTCH BASKET. Code CLU B001."
    },
    {
        "name":  "Other spares CG (W36-488)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w36-488-p36.jpg",
        "description":  "Other spares spare for CG. Details: 125/150/200, CLUTCH BASKET, 28/30MM SPLINE. Code W36-488."
    },
    {
        "name":  "Clutch CG (CLU B004)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-cg-clu-b004-p36.jpg",
        "description":  "Clutch spare for CG. Details: 125/150/200, CLUTCH BASKET, 28/30MM SPLINE, PLATES. Code CLU B004."
    },
    {
        "name":  "Clutch part CG/CB (CLUP 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch part",
        "price":  1,
        "image":  "images/clutch-part-cg-cb-clup-001-p36.jpg",
        "description":  "Clutch part spare for CG/CB. Details: SET OF 5, OD:120MM/ID91. Code CLUP 001."
    },
    {
        "name":  "Clutch part GN (CLUP 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch part",
        "price":  1,
        "image":  "images/clutch-part-gn-clup-003-p36.jpg",
        "description":  "Clutch part spare for GN. Details: SET OF 5, OD:127MM/114 ID96. Code CLUP 003."
    },
    {
        "name":  "Clutch GN 125 (CLU 003A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-gn-125-clu-003a-p36.jpg",
        "description":  "Clutch spare for GN 125. Details: CLUTCH GN 125, From Suzuki, factory suplier. Code CLU 003A."
    },
    {
        "name":  "Clutch CD/110/125 (CLU 004B)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-cd-110-125-clu-004b-p36.jpg",
        "description":  "Clutch spare for CD/110/125. Details: CLUTCH, 17T SEMI AUTO. Code CLU 004B."
    },
    {
        "name":  "Clutch CG 150 (CLU 005A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-cg-150-clu-005a-p36.jpg",
        "description":  "Clutch spare for CG 150. Details: 6 BOLT, 6 PLATE, COMPLETE WITH, BASKET. Code CLU 005A."
    },
    {
        "name":  "Clutch GY6 125/150 (CLU 12)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-gy6-125-150-clu-12-p36.jpg",
        "description":  "Clutch spare for GY6 125/150. Details: REAR CLUTCH, COMPLETE. Code CLU 12."
    },
    {
        "name":  "Clutch CG 250 (CLU 018)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-cg-250-clu-018-p36.jpg",
        "description":  "Clutch spare for CG 250. Details: CLUTCH CG 250, 6 BOLT, 7 \u0026 6 plates. Code CLU 018."
    },
    {
        "name":  "Clutch YBR 125 (CLU 050)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-ybr-125-clu-050-p36.jpg",
        "description":  "Clutch spare for YBR 125. Details: CLUTCH YBR 125. Code CLU 050."
    },
    {
        "name":  "Clutch HONDA XR (CLU 054)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-honda-xr-clu-054-p36.jpg",
        "description":  "Clutch spare for HONDA XR. Details: 125/150 - 4 BOLT, SPLINE CENTRE. Code CLU 054."
    },
    {
        "name":  "Clutch GN 125 (CLU B003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-gn-125-clu-b003-p36.jpg",
        "description":  "Clutch spare for GN 125. Details: CLUTCH BASKET. Code CLU B003."
    },
    {
        "name":  "Clutch part CG/CB (CLUP 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch part",
        "price":  1,
        "image":  "images/clutch-part-cg-cb-clup-002-p36.jpg",
        "description":  "Clutch part spare for CG/CB. Details: OD:110/ID82.5, SET OF 4. Code CLUP 002."
    },
    {
        "name":  "Clutch part GN (CLUP 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch part",
        "price":  1,
        "image":  "images/clutch-part-gn-clup-004-p36.jpg",
        "description":  "Clutch part spare for GN. Details: OD:115/ID96, SET OF 4. Code CLUP 004."
    },
    {
        "name":  "Starter part GY6 (START 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-gy6-start-001-p37.jpg",
        "description":  "Starter part spare for GY6. Details: STARTER CLUTCH, GY6 125/150. Code START 001."
    },
    {
        "name":  "Starter part LINHAI (START 044)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Starter part",
        "price":  1,
        "image":  "images/starter-part-linhai-start-044-p37.jpg",
        "description":  "Starter part spare for LINHAI. Details: STARTER CLUTCH, LINHAI 260. Code START 044."
    },
    {
        "name":  "Clutch (CLU 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-general-clu-006-p37.jpg",
        "description":  "Clutch spare. Details: GY6 250, CVT FRONT, CLUTCH. Code CLU 006."
    },
    {
        "name":  "Clutch GY6 125 150 (CLUTCH 10-1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-gy6-125-150-clutch-10-1-p37.jpg",
        "description":  "Clutch spare for GY6 125 150. Details: CVT FRONT, CLUTCH JWBP, GY6 125/150. Code CLUTCH 10-1."
    },
    {
        "name":  "Clutch SYM 125 (CLUTCH 15)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-sym-125-clutch-15-p37.jpg",
        "description":  "Clutch spare for SYM 125. Details: SYM XPRO 125, CVT FRONT, CLUTCH. Code CLUTCH 15."
    },
    {
        "name":  "Clutch (CLU 14D C)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-general-clu-14d-c-p37.jpg",
        "description":  "Clutch spare. Details: HONDA DYLAN BWS 100/ P, SIZE: 20/15 SIZE, CVT SLIDES, CODE: C. Code CLU 14D C."
    },
    {
        "name":  "Other spares CG 200 (W37-509)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-200-w37-509-p37.jpg",
        "description":  "Other spares spare for CG 200. Details: STARTER CLUTCH, 20 ROLLERS. Code W37-509."
    },
    {
        "name":  "Other spares CG CGL (W37-511)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-cgl-w37-511-p37.jpg",
        "description":  "Other spares spare for CG CGL. Details: STARTER CLUTCH, BOLTS, SET OF 3. Code W37-511."
    },
    {
        "name":  "Other spares GY6 125 150 (W37-512)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-125-150-w37-512-p37.jpg",
        "description":  "Other spares spare for GY6 125 150. Details: CVT FRONT, CLUTCH SANLING, GY6 125/150. Code W37-512."
    },
    {
        "name":  "Clutch GY6 125 150 (CLUTCH 10-1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-gy6-125-150-clutch-10-1-p37.jpg",
        "description":  "Clutch spare for GY6 125 150. Details: CVT FRONT, CLUTCH JWBP, GY6 125/150. Code CLUTCH 10-1."
    },
    {
        "name":  "Clutch GY6 17 (CLUTCH 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-gy6-17-clutch-1-p37.jpg",
        "description":  "Clutch spare for GY6 17. Details: CVT FRON, CLUTCH SANLING. Code CLUTCH 1."
    },
    {
        "name":  "Clutch GY6 170 (CLUTCH 11-1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-gy6-170-clutch-11-1-p37.jpg",
        "description":  "Clutch spare for GY6 170. Details: CVT FRONT, CLUTCH JWBP. Code CLUTCH 11-1."
    },
    {
        "name":  "Clutch LINHA (CLUTCH 2)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-linha-clutch-2-p37.jpg",
        "description":  "Clutch spare for LINHA. Details: CVT FRON, LINHAI 260/30. Code CLUTCH 2."
    },
    {
        "name":  "Clutch (CLU 024)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-general-clu-024-p37.jpg",
        "description":  "Clutch spare. Details: BWS 100, PGO 110, CVT FRONT, CLUTCH. Code CLU 024."
    },
    {
        "name":  "Clutch (CLU 11 COD)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Clutch",
        "price":  1,
        "image":  "images/clutch-general-clu-11-cod-p37.jpg",
        "description":  "Clutch spare. Details: L: GY6 125/150 MODE, FRONT CLUTCH FRO, SLIDES. Code CLU 11 COD."
    },
    {
        "name":  "Other spares JH 125 (W38-519)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-jh-125-w38-519-p38.jpg",
        "description":  "Other spares spare for JH 125. Details: POLES:, PHASE: SINGLE, WIRES: 5 WIRES, OD:88.2 ID:29.4. Code W38-519."
    },
    {
        "name":  "Other spares GY6 125 (W38-520)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-125-w38-520-p38.jpg",
        "description":  "Other spares spare for GY6 125. Details: POLES: 6, PHASE: SINGLE, WIRES: 5 WIRES, OD: 83 ID:29. Code W38-520."
    },
    {
        "name":  "Coil GY6 125/150 (COIL 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-gy6-125-150-coil-005-p38.jpg",
        "description":  "Coil spare for GY6 125/150. Details: POLES: 11, PHASE: SINGLE, WIRES: 6 WIRES, OD: 88 ID: 29. Code COIL 005."
    },
    {
        "name":  "Coil CG 125/150 (COIL 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-cg-125-150-coil-007-p38.jpg",
        "description":  "Coil spare for CG 125/150. Details: POLES: 8 3 BOLTS, PHASE: SINGLE, WIRES: 5 WIRES, OD: 89 ID: 32. Code COIL 007."
    },
    {
        "name":  "Coil XR 125 (COIL 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-xr-125-coil-009-p38.jpg",
        "description":  "Coil spare for XR 125. Details: STATOR COIL XR 125. Code COIL 009."
    },
    {
        "name":  "Coil CG 125/150 (COIL 014)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-cg-125-150-coil-014-p38.jpg",
        "description":  "Coil spare for CG 125/150. Details: POLES: 12 POLE, PHASE: 3 PHASE, WIRES: 5 WIRES, OD: 89 ID: 32. Code COIL 014."
    },
    {
        "name":  "Coil LINHAI 260 (COIL 20)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-linhai-260-coil-20-p38.jpg",
        "description":  "Coil spare for LINHAI 260. Details: POLES: 18 POLE, PHASE: 3 PHASE, WIRES: 5 WIRES, OD: 93 ID: 35, PICK-UP. Code COIL 20."
    },
    {
        "name":  "Other spares CG (W38-526)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w38-526-p38.jpg",
        "description":  "Other spares spare for CG. Details: WIRES: 2. Code W38-526."
    },
    {
        "name":  "Coil YBR 125 (COIL PIC 003)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-ybr-125-coil-pic-003-p38.jpg",
        "description":  "Coil spare for YBR 125. Details: WIRES: 2, STATOR CO. Code COIL PIC 003."
    },
    {
        "name":  "Coil JH 70 (COIL 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-jh-70-coil-002-p38.jpg",
        "description":  "Coil spare for JH 70. Details: POLES:, PHASE: SINGLE, WIRES: 6 WIRES, OD:115 ID: 30. Code COIL 002."
    },
    {
        "name":  "Other spares GY6 125/150 (W38-529)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-125-150-w38-529-p38.jpg",
        "description":  "Other spares spare for GY6 125/150. Details: POLES: 8, PHASE: SINGLE, WIRES: 5 WIRES, OD: 88 ID:29. Code W38-529."
    },
    {
        "name":  "Coil GY6 125/150 (COIL 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-gy6-125-150-coil-006-p38.jpg",
        "description":  "Coil spare for GY6 125/150. Details: POLES: 12, PHASE: 3 PHASE, WIRES: 5 WIRES, OD: 89 ID: 29. Code COIL 006."
    },
    {
        "name":  "Coil YAMAHA YBR (COIL 008)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-yamaha-ybr-coil-008-p38.jpg",
        "description":  "Coil spare for YAMAHA YBR. Details: POLES: 7 POLE, PHASE: SINGLE, WIRES: 8 WIRES, OD: 97 ID: 37. Code COIL 008."
    },
    {
        "name":  "Coil CG 125/150 (COIL 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-cg-125-150-coil-013-p38.jpg",
        "description":  "Coil spare for CG 125/150. Details: POLES: 18, PHASE: 3 PHASE, WIRES: 5 WIRES, OD: 93 ID: 32. Code COIL 013."
    },
    {
        "name":  "Coil GY6 125/150 (COIL 015)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-gy6-125-150-coil-015-p38.jpg",
        "description":  "Coil spare for GY6 125/150. Details: POLES: 11 POLE, PHASE: 3 PHASE, WIRES: 6 WIRES, OD: 88 ID: 29. Code COIL 015."
    },
    {
        "name":  "Coil GY6 (COIL PIC 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-gy6-coil-pic-002-p38.jpg",
        "description":  "Coil spare for GY6. Details: WIRES: 1. Code COIL PIC 002."
    },
    {
        "name":  "Coil CBF 150 / XR (COIL PIC 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-cbf-150-xr-coil-pic-004-p38.jpg",
        "description":  "Coil spare for CBF 150 / XR. Details: WIRES: 2. Code COIL PIC 004."
    },
    {
        "name":  "Other spares (W38-537)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w38-537-p38.jpg",
        "description":  "Other spares spare. Details: WIRE PLUG FOR STATOR, COIL, YELLOW,WHITE,GREEN,, BLACK, SINGLE PHASE, LIMITED STOCK. Code W38-537."
    },
    {
        "name":  "Oil seal GY6125/150 (OIL 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-gy6125-150-oil-001-p39.jpg",
        "description":  "Oil seal spare for GY6125/150. Details: GY6, OIL SEAL KIT, SEALS. Code OIL 001."
    },
    {
        "name":  "Other spares CG125/150 (W39-539)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg125-150-w39-539-p39.jpg",
        "description":  "Other spares spare for CG125/150. Details: OIL SEAL KIT. Code W39-539."
    },
    {
        "name":  "Oil seal GY6 (OIL 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-gy6-oil-011-p39.jpg",
        "description":  "Oil seal spare for GY6. Details: STARTER MOTOR, OIL SEAL, OLS. Code OIL 011."
    },
    {
        "name":  "Other spares (W39-541)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w39-541-p39.jpg",
        "description":  "Other spares spare. Details: GY6 125/150. Code W39-541."
    },
    {
        "name":  "Tool (TOOL 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tool",
        "price":  1,
        "image":  "images/tool-general-tool-001-p39.jpg",
        "description":  "Tool spare. Details: FLY WHEEL PULLER, GY6. Code TOOL 001."
    },
    {
        "name":  "Other spares (W39-543)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w39-543-p39.jpg",
        "description":  "Other spares spare. Details: OIL FITER TOOL, CG 125. Code W39-543."
    },
    {
        "name":  "Tool (TOOL 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tool",
        "price":  1,
        "image":  "images/tool-general-tool-004-p39.jpg",
        "description":  "Tool spare. Details: STARTER CLUTCH, NUT REMOVING, TOOL GY6. Code TOOL 004."
    },
    {
        "name":  "Tool (TOOL 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tool",
        "price":  1,
        "image":  "images/tool-general-tool-006-p39.jpg",
        "description":  "Tool spare. Details: TIMING CHAIN, BREAKING TOOL, ON COILS. Code TOOL 006."
    },
    {
        "name":  "Coil GY6 (COIL 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-gy6-coil-011-p39.jpg",
        "description":  "Coil spare for GY6. Details: IGNITION COIL. Code COIL 011."
    },
    {
        "name":  "Other spares GY6 (W39-547)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w39-547-p39.jpg",
        "description":  "Other spares spare for GY6. Details: PERFORMANCE, IGNITION COIL. Code W39-547."
    },
    {
        "name":  "Coil LINHAI (COIL 21)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-linhai-coil-21-p39.jpg",
        "description":  "Coil spare for LINHAI. Details: LINHAI 260, IGNITION COIL. Code COIL 21."
    },
    {
        "name":  "Oil seal CD 110 (OIL 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-cd-110-oil-003-p39.jpg",
        "description":  "Oil seal spare for CD 110. Details: OIL SEAL KIT. Code OIL 003."
    },
    {
        "name":  "Oil seal CG200/250 (OIL 015)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-cg200-250-oil-015-p39.jpg",
        "description":  "Oil seal spare for CG200/250. Details: OIL SEAL KIT. Code OIL 015."
    },
    {
        "name":  "Tool (TOOL 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tool",
        "price":  1,
        "image":  "images/tool-general-tool-003-p39.jpg",
        "description":  "Tool spare. Details: CHAIN BREAKING, TOOL. Code TOOL 003."
    },
    {
        "name":  "Tool (TOOL 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tool",
        "price":  1,
        "image":  "images/tool-general-tool-008-p39.jpg",
        "description":  "Tool spare. Details: ENGIN MOUNTING, BUSH REMOVING, TOOL GY6. Code TOOL 008."
    },
    {
        "name":  "Coil CG (COIL 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-cg-coil-012-p39.jpg",
        "description":  "Coil spare for CG. Details: IGNITION COIL. Code COIL 012."
    },
    {
        "name":  "Coil AX 100 (COIL 040)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Coil",
        "price":  1,
        "image":  "images/coil-ax-100-coil-040-p39.jpg",
        "description":  "Coil spare for AX 100. Details: IGNITION COIL. Code COIL 040."
    },
    {
        "name":  "Switch GY6 (SWIT CON 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gy6-swit-con-1-p40.jpg",
        "description":  "Switch spare for GY6. Details: LEFT 8 WIRES, RIGHT 7 WIRES. Code SWIT CON 1."
    },
    {
        "name":  "Switch REVIVAL (SWIT CON 3)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-revival-swit-con-3-p40.jpg",
        "description":  "Switch spare for REVIVAL. Details: LEFT 8 WIRES, RIGHT 5 WIRES. Code SWIT CON 3."
    },
    {
        "name":  "Switch HONDA (SWIT CON 5)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-honda-swit-con-5-p40.jpg",
        "description":  "Switch spare for HONDA. Details: UNIVERSAL, ,, ML EFT 10 WIRES, RIGHT 8 WIRES, TTLE. Code SWIT CON 5."
    },
    {
        "name":  "Switch CG/CBB (SWIT CON 2)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-cg-cbb-swit-con-2-p40.jpg",
        "description":  "Switch spare for CG/CBB. Details: LEFT 9+1+2 WIRES, RIGHT 7+1+2 WIRES, HING, H. Code SWIT CON 2."
    },
    {
        "name":  "Switch GS/GN (SWIT CON 4)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gs-gn-swit-con-4-p40.jpg",
        "description":  "Switch spare for GS/GN. Details: LEFT 8 WIRES, RIGHT 8 WIRES, HT, THROTTLE. Code SWIT CON 4."
    },
    {
        "name":  "Switch CGL 125 (SWIT CON 6)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-cgl-125-swit-con-6-p40.jpg",
        "description":  "Switch spare for CGL 125. Details: : HOOTER, 150, DICATOR,, \u0026 BRIGHT,, CHOKE, OTTLE. Code SWIT CON 6."
    },
    {
        "name":  "Switch HONDA XR 12 6 (SWIT CON 8)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-honda-xr-12-6-swit-con-8-p40.jpg",
        "description":  "Switch spare for HONDA XR 12 6. Details: LEFT CONTROLLER, SWITCH, T. Code SWIT CON 8."
    },
    {
        "name":  "Dipstick GY6 (DIP 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Dipstick",
        "price":  1,
        "image":  "images/dipstick-gy6-dip-001-p41.jpg",
        "description":  "Dipstick spare for GY6. Details: GY6 125/150, DIPSTICK. Code DIP 001."
    },
    {
        "name":  "Other spares GY6 (W41-563)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w41-563-p41.jpg",
        "description":  "Other spares spare for GY6. Details: 125/150, SUMP PLUG. Code W41-563."
    },
    {
        "name":  "Other spares (W41-564)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w41-564-p41.jpg",
        "description":  "Other spares spare. Details: PER METER PER M, 4 MM 5 MM. Code W41-564."
    },
    {
        "name":  "Dipstick CG (DIP 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Dipstick",
        "price":  1,
        "image":  "images/dipstick-cg-dip-002-p41.jpg",
        "description":  "Dipstick spare for CG. Details: CG 125/150, DIPSTICK. Code DIP 002."
    },
    {
        "name":  "Dipstick CD110 (DIP 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Dipstick",
        "price":  1,
        "image":  "images/dipstick-cd110-dip-003-p41.jpg",
        "description":  "Dipstick spare for CD110. Details: CD110/TB110, DIPSTICK. Code DIP 003."
    },
    {
        "name":  "Other spares CG (W41-567)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w41-567-p41.jpg",
        "description":  "Other spares spare for CG. Details: CG 125/150/200, OIL SUMP SEAL, BOTTOM. Code W41-567."
    },
    {
        "name":  "Other spares CG 125 (W41-568)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-w41-568-p41.jpg",
        "description":  "Other spares spare for CG 125. Details: 150/ 200, SUMP PLUG. Code W41-568."
    },
    {
        "name":  "Exhaust pipe LINHAI (PIPE 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Exhaust pipe",
        "price":  1,
        "image":  "images/exhaust-pipe-linhai-pipe-006-p41.jpg",
        "description":  "Exhaust pipe spare for LINHAI. Details: 260, WATER PIPE. Code PIPE 006."
    },
    {
        "name":  "Other spares (W42-570)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w42-570-p42.jpg",
        "description":  "Other spares spare. Details: 001 CG CGL 125, 002 JH 70 68mm, 003 DY 100/110, 004 GN 125 80m, 005 YBR 125 79, 006 CG CGL 125, VELOC. Code W42-570."
    },
    {
        "name":  "Speedo drive GY6 (SPEED 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Speedo drive",
        "price":  1,
        "image":  "images/speedo-drive-gy6-speed-1-p42.jpg",
        "description":  "Speedo drive spare for GY6. Details: SPEEDO DRIVE. Code SPEED 1."
    },
    {
        "name":  "Muffler (MUFF 10)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-general-muff-10-p42.jpg",
        "description":  "Muffler spare. Details: ADVENTURE, LONG. Code MUFF 10."
    },
    {
        "name":  "Muffler GY6 1 (MUFF 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-gy6-1-muff-1-p42.jpg",
        "description":  "Muffler spare for GY6 1. Details: 13 INCH WHEE, WILL FIT 170 C, ENTERPRIZE. Code MUFF 1."
    },
    {
        "name":  "Muffler GY6 (MUFF 0)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-gy6-muff-0-p42.jpg",
        "description":  "Muffler spare for GY6. Details: FISH MOUTH, MUFFLER T. Code MUFF 0."
    },
    {
        "name":  "Speedo drive CG/ XR (SPEED 2)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Speedo drive",
        "price":  1,
        "image":  "images/speedo-drive-cg-xr-speed-2-p42.jpg",
        "description":  "Speedo drive spare for CG/ XR. Details: SPEEDO DRIVE. Code SPEED 2."
    },
    {
        "name":  "Speedo drive REVIVAL (SPEED 3)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Speedo drive",
        "price":  1,
        "image":  "images/speedo-drive-revival-speed-3-p42.jpg",
        "description":  "Speedo drive spare for REVIVAL. Details: YESTERDAY, SPEEDO DRIVE. Code SPEED 3."
    },
    {
        "name":  "Speedo drive HONDA XR (SPEED 4)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Speedo drive",
        "price":  1,
        "image":  "images/speedo-drive-honda-xr-speed-4-p42.jpg",
        "description":  "Speedo drive spare for HONDA XR. Details: SPEEDO DRIVE, LERS. Code SPEED 4."
    },
    {
        "name":  "Other spares GY6 125 (W42-578)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-125-w42-578-p42.jpg",
        "description":  "Other spares spare for GY6 125. Details: 10 INCH WHEEL, 2 BRACKETS FOR, MUD GUARD. Code W42-578."
    },
    {
        "name":  "Muffler GY6 150 (MUFF 13)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-gy6-150-muff-13-p42.jpg",
        "description":  "Muffler spare for GY6 150. Code MUFF 13."
    },
    {
        "name":  "Muffler BWS 100 (MUFF 15)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-bws-100-muff-15-p42.jpg",
        "description":  "Muffler spare for BWS 100. Code MUFF 15."
    },
    {
        "name":  "Muffler GY6 (MUFF 016)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-gy6-muff-016-p42.jpg",
        "description":  "Muffler spare for GY6. Details: FISH MOUTH, MUFFLER. Code MUFF 016."
    },
    {
        "name":  "Muffler CGL 12 (MUFF 17)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-cgl-12-muff-17-p42.jpg",
        "description":  "Muffler spare for CGL 12. Details: 150, VELOCITY. Code MUFF 17."
    },
    {
        "name":  "Muffler GY6 (MUFF 029)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-gy6-muff-029-p42.jpg",
        "description":  "Muffler spare for GY6. Details: CARBON, RACING. Code MUFF 029."
    },
    {
        "name":  "Other spares GY6 1 (W43-584)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-1-w43-584-p43.jpg",
        "description":  "Other spares spare for GY6 1. Details: HEIGHT: 60 M, VALVES YES, CENTRE YES. Code W43-584."
    },
    {
        "name":  "Cylinder head GY61 (HEAD)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder head",
        "price":  1,
        "image":  "images/cylinder-head-gy61-head-p43.jpg",
        "description":  "Cylinder head spare for GY61. Details: HEIGHT: 60MM, VALVES YES, CENTRE YES, SECONDARY, AIR SYSTEM. Code HEAD."
    },
    {
        "name":  "Cylinder head WH1 (HEAD)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder head",
        "price":  1,
        "image":  "images/cylinder-head-wh1-head-p43.jpg",
        "description":  "Cylinder head spare for WH1. Details: HEIGHT: 72MM, VALVES YES, OFF CENTRE YES. Code HEAD."
    },
    {
        "name":  "Cylinder head CG12 (HEAD)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder head",
        "price":  1,
        "image":  "images/cylinder-head-cg12-head-p43.jpg",
        "description":  "Cylinder head spare for CG12. Details: HEIGHT: 82MM, VALVES INCLUDED YES, PU. Code HEAD."
    },
    {
        "name":  "Cylinder head CB12 (HEAD)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder head",
        "price":  1,
        "image":  "images/cylinder-head-cb12-head-p43.jpg",
        "description":  "Cylinder head spare for CB12. Details: HEIGHT: 82MM, VALVES INCLDED NO, CODE. Code HEAD."
    },
    {
        "name":  "Cylinder head GN125 (HEAD25)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder head",
        "price":  1,
        "image":  "images/cylinder-head-gn125-head25-p43.jpg",
        "description":  "Cylinder head spare for GN125. Details: HEIGHT: 78MM, LVES INCLUDED. Code HEAD25."
    },
    {
        "name":  "Cylinder head HONDA (HEAD 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder head",
        "price":  1,
        "image":  "images/cylinder-head-honda-head-007-p43.jpg",
        "description":  "Cylinder head spare for HONDA. Details: XR 125, VALVES INCLUDED. Code HEAD 007."
    },
    {
        "name":  "Cylinder head GY6 (HEAD 15)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder head",
        "price":  1,
        "image":  "images/cylinder-head-gy6-head-15-p43.jpg",
        "description":  "Cylinder head spare for GY6. Details: BREATHER PLATE, FOR HEAD. Code HEAD 15."
    },
    {
        "name":  "Valve part GY6 (VAL 01V1 AL)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Valve part",
        "price":  1,
        "image":  "images/valve-part-gy6-val-01v1-al-p44.jpg",
        "description":  "Valve part spare for GY6. Details: VALVE SPRING, AND COTTER, KIT GY6 125/150. Code VAL 01V1 AL."
    },
    {
        "name":  "Valve part GY6 (VAL 10)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Valve part",
        "price":  1,
        "image":  "images/valve-part-gy6-val-10-p44.jpg",
        "description":  "Valve part spare for GY6. Details: SET OF 2. Code VAL 10."
    },
    {
        "name":  "Muffler GY6 (MUFF 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-gy6-muff-005-p44.jpg",
        "description":  "Muffler spare for GY6. Details: 6MM HEAD STUD, SET OF 2. Code MUFF 005."
    },
    {
        "name":  "Other spares GY6 (W44-595)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w44-595-p44.jpg",
        "description":  "Other spares spare for GY6. Details: HEAD ACCESSO. Code W44-595."
    },
    {
        "name":  "Cylinder head GY6 (HEAD T 2)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder head",
        "price":  1,
        "image":  "images/cylinder-head-gy6-head-t-2-p44.jpg",
        "description":  "Cylinder head spare for GY6. Details: TAPPIT COVER, SPARK P. Code HEAD T 2."
    },
    {
        "name":  "Spark plug (SPLUG 002 CO)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Spark plug",
        "price":  1,
        "image":  "images/spark-plug-general-splug-002-co-p44.jpg",
        "description":  "Spark plug spare. Details: D8EA B. Code SPLUG 002 CO."
    },
    {
        "name":  "Other spares (W44-598)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w44-598-p44.jpg",
        "description":  "Other spares spare. Details: BPM7A/L7TC. Code W44-598."
    },
    {
        "name":  "Other spares CG (W44-599)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w44-599-p44.jpg",
        "description":  "Other spares spare for CG. Details: VALVE SPRING, AND COTTER, KIT, EM SEALS. Code W44-599."
    },
    {
        "name":  "Valve part LINHAI (VAL 020)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Valve part",
        "price":  1,
        "image":  "images/valve-part-linhai-val-020-p44.jpg",
        "description":  "Valve part spare for LINHAI. Details: VALVE SPRING, AND COTTER, KIT. Code VAL 020."
    },
    {
        "name":  "Other spares CG (W44-601)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w44-601-p44.jpg",
        "description":  "Other spares spare for CG. Details: SET OF 2, STUDS. Code W44-601."
    },
    {
        "name":  "Valve part LINHAI (VAL 015)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Valve part",
        "price":  1,
        "image":  "images/valve-part-linhai-val-015-p44.jpg",
        "description":  "Valve part spare for LINHAI. Details: RUSTLER 260, SET OF 2. Code VAL 015."
    },
    {
        "name":  "Other spares GY (W44-603)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy-w44-603-p44.jpg",
        "description":  "Other spares spare for GY. Details: 8MM HEAD, SET OF 2, ESOR C. Code W44-603."
    },
    {
        "name":  "Muffler CG (MUFF 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-cg-muff-007-p44.jpg",
        "description":  "Muffler spare for CG. Details: 6MM HEAD STUD, SET OF 2. Code MUFF 007."
    },
    {
        "name":  "Other spares CG (W44-605)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w44-605-p44.jpg",
        "description":  "Other spares spare for CG. Code W44-605."
    },
    {
        "name":  "Cylinder head GY6 (HEAD T 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Cylinder head",
        "price":  1,
        "image":  "images/cylinder-head-gy6-head-t-1-p44.jpg",
        "description":  "Cylinder head spare for GY6. Details: TAPPIT COVER. Code HEAD T 1."
    },
    {
        "name":  "Other spares (W44-607)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w44-607-p44.jpg",
        "description":  "Other spares spare. Details: BM6A. Code W44-607."
    },
    {
        "name":  "Spark plug (SPLUG 005 CO)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Spark plug",
        "price":  1,
        "image":  "images/spark-plug-general-splug-005-co-p44.jpg",
        "description":  "Spark plug spare. Details: CR9E. Code SPLUG 005 CO."
    },
    {
        "name":  "Spark plug (SPLUG 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Spark plug",
        "price":  1,
        "image":  "images/spark-plug-general-splug-006-p44.jpg",
        "description":  "Spark plug spare. Details: BP6HS. Code SPLUG 006."
    },
    {
        "name":  "Spark plug (SPLUG 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Spark plug",
        "price":  1,
        "image":  "images/spark-plug-general-splug-008-p44.jpg",
        "description":  "Spark plug spare. Details: CR8E. Code SPLUG 008."
    },
    {
        "name":  "Gasket set (GAS 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-general-gas-008-p45.jpg",
        "description":  "Gasket set spare. Details: GY6 125, TOP SET. Code GAS 008."
    },
    {
        "name":  "Gasket set (GAS 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-general-gas-011-p45.jpg",
        "description":  "Gasket set spare. Details: WH 170, HEAD \u0026 BASE. Code GAS 011."
    },
    {
        "name":  "Gasket set GY6 (GAS 014C)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-gy6-gas-014c-p45.jpg",
        "description":  "Gasket set spare for GY6. Details: GY6 125/150, GY6 SIDE CASING, GASKET. Code GAS 014C."
    },
    {
        "name":  "Gasket set YBR 125 (GAS 033A)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-ybr-125-gas-033a-p45.jpg",
        "description":  "Gasket set spare for YBR 125. Details: OP SET COMPLETE. Code GAS 033A."
    },
    {
        "name":  "Gasket set LINHAI (GAS 035)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-linhai-gas-035-p45.jpg",
        "description":  "Gasket set spare for LINHAI. Details: LINHAI 260, HEAD \u0026 BASE. Code GAS 035."
    },
    {
        "name":  "Gasket set GY6 (GAS 050)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-gy6-gas-050-p45.jpg",
        "description":  "Gasket set spare for GY6. Details: GY6 125/150, TAPPIT COVER, GASKET. Code GAS 050."
    },
    {
        "name":  "Other spares (W45-617)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w45-617-p45.jpg",
        "description":  "Other spares spare. Details: GY6 150, TOP SET. Code W45-617."
    },
    {
        "name":  "Gasket set CD 110 (GAS 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cd-110-gas-010-p45.jpg",
        "description":  "Gasket set spare for CD 110. Details: TOP SET. Code GAS 010."
    },
    {
        "name":  "Gasket set WH125 (GAS 014A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-wh125-gas-014a-p45.jpg",
        "description":  "Gasket set spare for WH125. Details: TOP SET. Code GAS 014A."
    },
    {
        "name":  "Gasket set WH150 (GAS 014B)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-wh150-gas-014b-p45.jpg",
        "description":  "Gasket set spare for WH150. Details: TOP SET. Code GAS 014B."
    },
    {
        "name":  "Gasket set CG (GAS 014D)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cg-gas-014d-p45.jpg",
        "description":  "Gasket set spare for CG. Details: CG 125/150, COIL COVER, GASKET. Code GAS 014D."
    },
    {
        "name":  "Gasket set CB 200 (GAS 025A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cb-200-gas-025a-p45.jpg",
        "description":  "Gasket set spare for CB 200. Details: 63MM, TOP SET 5 PIECE. Code GAS 025A."
    },
    {
        "name":  "Gasket set GN 125 (GAS 034A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-gn-125-gas-034a-p45.jpg",
        "description":  "Gasket set spare for GN 125. Details: HEAD \u0026 BASE. Code GAS 034A."
    },
    {
        "name":  "Gasket set GN 125 (GAS 034A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-gn-125-gas-034a-p45.jpg",
        "description":  "Gasket set spare for GN 125. Details: TOP SET, COMPLETE. Code GAS 034A."
    },
    {
        "name":  "Gasket set LINHAI (GAS 036)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-linhai-gas-036-p45.jpg",
        "description":  "Gasket set spare for LINHAI. Details: LINHAI 300, HEAD \u0026 BASE. Code GAS 036."
    },
    {
        "name":  "Gasket set TB (GAS 037)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-tb-gas-037-p45.jpg",
        "description":  "Gasket set spare for TB. Details: CD 110, PITBIKE, TOP SET. Code GAS 037."
    },
    {
        "name":  "Gasket set BWS (GAS 051)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-bws-gas-051-p45.jpg",
        "description":  "Gasket set spare for BWS. Details: 100, HEAD \u0026 BASE, ASKETS. Code GAS 051."
    },
    {
        "name":  "Gasket set WH (GAS 055)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-wh-gas-055-p45.jpg",
        "description":  "Gasket set spare for WH. Details: WH125/150, TAPPIT COVER, GASKET. Code GAS 055."
    },
    {
        "name":  "Gasket set GY6125 (GAS 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-gy6125-gas-001-p46.jpg",
        "description":  "Gasket set spare for GY6125. Code GAS 001."
    },
    {
        "name":  "Gasket set CG 150 (GAS 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cg-150-gas-004-p46.jpg",
        "description":  "Gasket set spare for CG 150. Details: SYM, PUSH ROD. Code GAS 004."
    },
    {
        "name":  "Gasket set XR 125 (GAS 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-xr-125-gas-007-p46.jpg",
        "description":  "Gasket set spare for XR 125. Code GAS 007."
    },
    {
        "name":  "Gasket set CB 150 (GAS 016)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cb-150-gas-016-p46.jpg",
        "description":  "Gasket set spare for CB 150. Code GAS 016."
    },
    {
        "name":  "Gasket set CG 125 (GAS 019)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cg-125-gas-019-p46.jpg",
        "description":  "Gasket set spare for CG 125. Details: BALANCE SHAFT. Code GAS 019."
    },
    {
        "name":  "Gasket set CG 250 (GAS 022)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cg-250-gas-022-p46.jpg",
        "description":  "Gasket set spare for CG 250. Details: BALANCE SHAFT. Code GAS 022."
    },
    {
        "name":  "Gasket set CB 250 (GAS 026)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cb-250-gas-026-p46.jpg",
        "description":  "Gasket set spare for CB 250. Details: IG BOY GPR 250, BALANCE SHAFT, 65.5mm. Code GAS 026."
    },
    {
        "name":  "Gasket set GN 125 (GAS 043)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-gn-125-gas-043-p46.jpg",
        "description":  "Gasket set spare for GN 125. Code GAS 043."
    },
    {
        "name":  "Other spares (W46-637)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w46-637-p46.jpg",
        "description":  "Other spares spare. Details: GY6 150. Code W46-637."
    },
    {
        "name":  "Gasket set CG 125 (GAS 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cg-125-gas-003-p46.jpg",
        "description":  "Gasket set spare for CG 125. Code GAS 003."
    },
    {
        "name":  "Gasket set CG 200 (GAS 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cg-200-gas-005-p46.jpg",
        "description":  "Gasket set spare for CG 200. Code GAS 005."
    },
    {
        "name":  "Gasket set CD 110 (GAS 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cd-110-gas-006-p46.jpg",
        "description":  "Gasket set spare for CD 110. Code GAS 006."
    },
    {
        "name":  "Gasket set (GAS 012)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-general-gas-012-p46.jpg",
        "description":  "Gasket set spare. Details: G, VELOCITY, ARGO 150 / 175, !NEW SPEC. Code GAS 012."
    },
    {
        "name":  "Gasket set CB 125 (GAS 015)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cb-125-gas-015-p46.jpg",
        "description":  "Gasket set spare for CB 125. Details: HONDA E-STORM, CHAIN DRIVE. Code GAS 015."
    },
    {
        "name":  "Gasket set CB 200 (GAS 017)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cb-200-gas-017-p46.jpg",
        "description":  "Gasket set spare for CB 200. Code GAS 017."
    },
    {
        "name":  "Gasket set CB 250 (GAS 018)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cb-250-gas-018-p46.jpg",
        "description":  "Gasket set spare for CB 250. Code GAS 018."
    },
    {
        "name":  "Gasket set CG 150 (GAS 020)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cg-150-gas-020-p46.jpg",
        "description":  "Gasket set spare for CG 150. Details: BALANCE SHAFT. Code GAS 020."
    },
    {
        "name":  "Gasket set CG 200 (GAS 021)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cg-200-gas-021-p46.jpg",
        "description":  "Gasket set spare for CG 200. Details: BALANC SHAFT. Code GAS 021."
    },
    {
        "name":  "Gasket set CB 200 (GAS 025)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cb-200-gas-025-p46.jpg",
        "description":  "Gasket set spare for CB 200. Details: BALANCE SHAFT. Code GAS 025."
    },
    {
        "name":  "Gasket set CB 250 (GAS 026A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cb-250-gas-026a-p46.jpg",
        "description":  "Gasket set spare for CB 250. Details: BALNCA SHAFT, 69mm. Code GAS 026A."
    },
    {
        "name":  "Gasket set TB 110 (GAS 042)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-tb-110-gas-042-p46.jpg",
        "description":  "Gasket set spare for TB 110. Details: PITBIKE OVAL, HEAD GASKET. Code GAS 042."
    },
    {
        "name":  "Gasket set CG 250 (GAS 045)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-cg-250-gas-045-p46.jpg",
        "description":  "Gasket set spare for CG 250. Code GAS 045."
    },
    {
        "name":  "Gasket set LINHAI (GAS 052)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gasket set",
        "price":  1,
        "image":  "images/gasket-set-linhai-gas-052-p46.jpg",
        "description":  "Gasket set spare for LINHAI. Details: 260. Code GAS 052."
    },
    {
        "name":  "Shock absorber LEIKE 125 (SHOCK 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Shock absorber",
        "price":  1,
        "image":  "images/shock-absorber-leike-125-shock-1-p47.jpg",
        "description":  "Shock absorber spare for LEIKE 125. Details: SCOOTER. Code SHOCK 1."
    },
    {
        "name":  "Other spares CG 125 150 (W47-654)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-150-w47-654-p47.jpg",
        "description":  "Other spares spare for CG 125 150. Details: DISK BRAKE. Code W47-654."
    },
    {
        "name":  "Shock absorber CGL 125 (SHOCK 4)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Shock absorber",
        "price":  1,
        "image":  "images/shock-absorber-cgl-125-shock-4-p47.jpg",
        "description":  "Shock absorber spare for CGL 125. Details: DRUM BRAKES, VELOCITY. Code SHOCK 4."
    },
    {
        "name":  "Shock absorber CGL 125 150 (SHOCK 6)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Shock absorber",
        "price":  1,
        "image":  "images/shock-absorber-cgl-125-150-shock-6-p47.jpg",
        "description":  "Shock absorber spare for CGL 125 150. Details: BACK SHOCKS, VELOCITY, 315MM HOLE - HOLE. Code SHOCK 6."
    },
    {
        "name":  "Shock absorber BIG BOY (SHOCK 8)",
        "bike":  "Big Boy",
        "bikes":  [
                      "Big Boy"
                  ],
        "category":  "Shock absorber",
        "price":  1,
        "image":  "images/shock-absorber-big-boy-shock-8-p47.jpg",
        "description":  "Shock absorber spare for BIG BOY. Details: CARGO 175, FRONT SHOCKS, NO BOOT RUBBER INC. Code SHOCK 8."
    },
    {
        "name":  "Shock absorber HONDA XR (SHOCK BT 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Shock absorber",
        "price":  1,
        "image":  "images/shock-absorber-honda-xr-shock-bt-1-p47.jpg",
        "description":  "Shock absorber spare for HONDA XR. Details: BOOT RUBBER FOR, HONDA XR ONLY, IMS. Code SHOCK BT 1."
    },
    {
        "name":  "Rim CGL 125 (RIM 001)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Rim",
        "price":  1,
        "image":  "images/rim-cgl-125-rim-001-p47.jpg",
        "description":  "Rim spare for CGL 125. Details: FRONT RIM, DRUM BRAKE, 1,4X18, FITS VELOCITY 150, TYPE 1. Code RIM 001."
    },
    {
        "name":  "Other spares CGL 125 (W47-660)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cgl-125-w47-660-p47.jpg",
        "description":  "Other spares spare for CGL 125. Details: FRONT RIM, DRUM BRAKE, 1,4X18, FITS VELOCITY 150, TYPE 2. Code W47-660."
    },
    {
        "name":  "Shock absorber GN 125 (SHOCK 3)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Shock absorber",
        "price":  1,
        "image":  "images/shock-absorber-gn-125-shock-3-p47.jpg",
        "description":  "Shock absorber spare for GN 125. Details: DISK BRAKE. Code SHOCK 3."
    },
    {
        "name":  "Shock absorber HONDA XR (SHOCK 7)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Shock absorber",
        "price":  1,
        "image":  "images/shock-absorber-honda-xr-shock-7-p47.jpg",
        "description":  "Shock absorber spare for HONDA XR. Details: DRUM BRAKES, SHOCK SET ONLY. Code SHOCK 7."
    },
    {
        "name":  "Rim VELOCITY 150 (RIM 003)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Rim",
        "price":  1,
        "image":  "images/rim-velocity-150-rim-003-p47.jpg",
        "description":  "Rim spare for VELOCITY 150. Details: BACK RIM, DRUM TYPE. Code RIM 003."
    },
    {
        "name":  "Rim HONDA XR (RIM 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Rim",
        "price":  1,
        "image":  "images/rim-honda-xr-rim-005-p47.jpg",
        "description":  "Rim spare for HONDA XR. Details: FRONT RIM. Code RIM 005."
    },
    {
        "name":  "Fuse (FUSE 001 F)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuse",
        "price":  1,
        "image":  "images/fuse-general-fuse-001-f-p48.jpg",
        "description":  "Fuse spare. Details: FUSE GY6. Code FUSE 001 F."
    },
    {
        "name":  "Switch TITAN (SWIT)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-titan-swit-p48.jpg",
        "description":  "Switch spare for TITAN. Details: 4 WIRE. Code SWIT."
    },
    {
        "name":  "Switch GN 125 (SWIT 016)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gn-125-swit-016-p48.jpg",
        "description":  "Switch spare for GN 125. Details: 6 WIRES. Code SWIT 016."
    },
    {
        "name":  "Switch SYM (SWIT 018)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-sym-swit-018-p48.jpg",
        "description":  "Switch spare for SYM. Code SWIT 018."
    },
    {
        "name":  "Switch CG1 (SWIT 02)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-cg1-swit-02-p48.jpg",
        "description":  "Switch spare for CG1. Code SWIT 02."
    },
    {
        "name":  "Other spares GY6 (W48-672)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w48-672-p48.jpg",
        "description":  "Other spares spare for GY6. Details: 3 WIRE FLICKER, RELAY. Code W48-672."
    },
    {
        "name":  "Other spares GY6 (W48-673)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w48-673-p48.jpg",
        "description":  "Other spares spare for GY6. Details: 3 PIN FLICKER, RELAY FOR LED. Code W48-673."
    },
    {
        "name":  "Other spares (W48-674)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w48-674-p48.jpg",
        "description":  "Other spares spare. Details: FUSE HOLDER, ON SETS. Code W48-674."
    },
    {
        "name":  "Fuse (FUSE 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Fuse",
        "price":  1,
        "image":  "images/fuse-general-fuse-003-p48.jpg",
        "description":  "Fuse spare. Details: FUSE HOLDER WITH, LIVE WIRE AND, BATTERY, CONNECTOR. Code FUSE 003."
    },
    {
        "name":  "Other spares DY 100 (W48-676)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-dy-100-w48-676-p48.jpg",
        "description":  "Other spares spare for DY 100. Code W48-676."
    },
    {
        "name":  "Switch ADVENTURE (SWIT 015)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-adventure-swit-015-p48.jpg",
        "description":  "Switch spare for ADVENTURE. Details: GY6. Code SWIT 015."
    },
    {
        "name":  "Switch GN 125 (SWIT 016A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gn-125-swit-016a-p48.jpg",
        "description":  "Switch spare for GN 125. Details: 6 WIRE IGNITION, WITH TANK CAP. Code SWIT 016A."
    },
    {
        "name":  "Switch WY 125 (SWIT 017)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-wy-125-swit-017-p48.jpg",
        "description":  "Switch spare for WY 125. Details: HONDA. Code SWIT 017."
    },
    {
        "name":  "Switch UNIVERSAL (SWIT 019)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-universal-swit-019-p48.jpg",
        "description":  "Switch spare for UNIVERSAL. Details: CG CGL VELOCITY. Code SWIT 019."
    },
    {
        "name":  "Switch GY200 (SWIT 020)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-gy200-swit-020-p48.jpg",
        "description":  "Switch spare for GY200. Code SWIT 020."
    },
    {
        "name":  "Switch CB/CBF (SWIT 55)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-cb-cbf-swit-55-p48.jpg",
        "description":  "Switch spare for CB/CBF. Details: VFR/CBR400, TANK CAP WITH, LOCK AND IGNITION, UNIVERSAL IGNITION. Code SWIT 55."
    },
    {
        "name":  "Switch VELOCITY (SWIT 025)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Switch",
        "price":  1,
        "image":  "images/switch-velocity-swit-025-p48.jpg",
        "description":  "Switch spare for VELOCITY. Details: CARGO 175, IGNITION \u0026 KEY SET. Code SWIT 025."
    },
    {
        "name":  "Other spares GY6 (W48-685)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w48-685-p48.jpg",
        "description":  "Other spares spare for GY6. Details: 2 PIN FLICKER, RELAY. Code W48-685."
    },
    {
        "name":  "Other spares GY6 (W48-686)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w48-686-p48.jpg",
        "description":  "Other spares spare for GY6. Details: RELAY. Code W48-686."
    },
    {
        "name":  "Other spares UNIVERSAL (W48-687)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-universal-w48-687-p48.jpg",
        "description":  "Other spares spare for UNIVERSAL. Details: HOOTER. Code W48-687."
    },
    {
        "name":  "Other spares ALARM (W48-688)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-alarm-w48-688-p48.jpg",
        "description":  "Other spares spare for ALARM. Details: UNIVERSAL. Code W48-688."
    },
    {
        "name":  "Oil seal (OIL 0)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-general-oil-0-p49.jpg",
        "description":  "Oil seal spare. Details: : CG 125 15, OIL FILTE. Code OIL 0."
    },
    {
        "name":  "Oil seal (OIL 0)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-general-oil-0-p49.jpg",
        "description":  "Oil seal spare. Details: CD 11, OIL PUM. Code OIL 0."
    },
    {
        "name":  "Oil seal (OIL 0)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-general-oil-0-p49.jpg",
        "description":  "Oil seal spare. Details: MODE, T 125/CG20, OIL PUM, 46M. Code OIL 0."
    },
    {
        "name":  "Gearbox part CG 125 (GEAR 001)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Gearbox part",
        "price":  1,
        "image":  "images/gearbox-part-cg-125-gear-001-p49.jpg",
        "description":  "Gearbox part spare for CG 125. Details: VELOCITY, NON BALANCE, SHAFT TYPE, MAIN AND, COUNTER SHAFT. Code GEAR 001."
    },
    {
        "name":  "Gearbox part CG 250 (GEAR 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gearbox part",
        "price":  1,
        "image":  "images/gearbox-part-cg-250-gear-003-p49.jpg",
        "description":  "Gearbox part spare for CG 250. Details: NON BALANCE, SHAFT TYPE, MAIN AND, COUNTER SHAFT, PUSH RO. Code GEAR 003."
    },
    {
        "name":  "Other spares CG125 MO (W49-694)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg125-mo-w49-694-p49.jpg",
        "description":  "Other spares spare for CG125 MO. Details: LENGTH: 141MM LEN, PUSH RODS PUSH, SET OF 2 SET O, VELOCITY 175 -- COD, MO, LEN. Code W49-694."
    },
    {
        "name":  "Gearbox part CG 125 (GEAR 041)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gearbox part",
        "price":  1,
        "image":  "images/gearbox-part-cg-125-gear-041-p49.jpg",
        "description":  "Gearbox part spare for CG 125. Details: LENGTH 19.5MM, GEAR SELECTOR SHAFT. Code GEAR 041."
    },
    {
        "name":  "Other spares CG (W49-696)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w49-696-p49.jpg",
        "description":  "Other spares spare for CG. Details: CG125/ 150, OIL PUMP. Code W49-696."
    },
    {
        "name":  "Oil seal GY6 (OIL 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-gy6-oil-007-p49.jpg",
        "description":  "Oil seal spare for GY6. Details: OIL PUMP. Code OIL 007."
    },
    {
        "name":  "Oil seal (OIL 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-general-oil-010-p49.jpg",
        "description":  "Oil seal spare. Details: /CG 150/200, OIL PUMP, 39T, L 014. Code OIL 010."
    },
    {
        "name":  "Oil seal (OIL 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-general-oil-012-p49.jpg",
        "description":  "Oil seal spare. Details: GN 125, OIL FILTER. Code OIL 012."
    },
    {
        "name":  "Oil seal (OIL 014)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-general-oil-014-p49.jpg",
        "description":  "Oil seal spare. Details: TBT110/WAVE125, OIL PUMP, DISCONTINUED, RBOX. Code OIL 014."
    },
    {
        "name":  "Oil seal CGL (OIL 45)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Oil seal",
        "price":  1,
        "image":  "images/oil-seal-cgl-oil-45-p49.jpg",
        "description":  "Oil seal spare for CGL. Details: CG125/ 150, Y VELOCITY, ARGO 150/175. Code OIL 45."
    },
    {
        "name":  "Gearbox part CG 200 (GEAR 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gearbox part",
        "price":  1,
        "image":  "images/gearbox-part-cg-200-gear-002-p49.jpg",
        "description":  "Gearbox part spare for CG 200. Details: NON BALANCE, SHAFT TYPE, MAIN AND, COUNTER SHAFT. Code GEAR 002."
    },
    {
        "name":  "Gearbox part CG 150 (GEAR 008)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Gearbox part",
        "price":  1,
        "image":  "images/gearbox-part-cg-150-gear-008-p49.jpg",
        "description":  "Gearbox part spare for CG 150. Details: VELOCITY, NON BALANCE, MAIN AND, COUNTER SHAFT. Code GEAR 008."
    },
    {
        "name":  "Gearbox part CG 150 (GEAR 041A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gearbox part",
        "price":  1,
        "image":  "images/gearbox-part-cg-150-gear-041a-p49.jpg",
        "description":  "Gearbox part spare for CG 150. Details: LENGTH 20.5MM, GEAR SELECTOR SHAFT. Code GEAR 041A."
    },
    {
        "name":  "Gearbox part CG 200 (GEAR 041B)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Gearbox part",
        "price":  1,
        "image":  "images/gearbox-part-cg-200-gear-041b-p49.jpg",
        "description":  "Gearbox part spare for CG 200. Details: LENGTH 21.5MM, GEAR SELECTOR SHAFT, 5 GEARS. Code GEAR 041B."
    },
    {
        "name":  "Grip GY6 (GRIP 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Grip",
        "price":  1,
        "image":  "images/grip-gy6-grip-001-p50.jpg",
        "description":  "Grip spare for GY6. Code GRIP 001."
    },
    {
        "name":  "Other spares CG (W50-707)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-w50-707-p50.jpg",
        "description":  "Other spares spare for CG. Code W50-707."
    },
    {
        "name":  "Grip XR 125 (GRIP 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Grip",
        "price":  1,
        "image":  "images/grip-xr-125-grip-004-p50.jpg",
        "description":  "Grip spare for XR 125. Code GRIP 004."
    },
    {
        "name":  "Lever GY6 (LEV 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-gy6-lev-001-p50.jpg",
        "description":  "Lever spare for GY6. Details: LEFT. Code LEV 001."
    },
    {
        "name":  "Other spares GY6 (W50-710)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w50-710-p50.jpg",
        "description":  "Other spares spare for GY6. Details: RIGHT. Code W50-710."
    },
    {
        "name":  "Lever GY6 (LEV 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-gy6-lev-004-p50.jpg",
        "description":  "Lever spare for GY6. Details: HYDROLIC RIGHT. Code LEV 004."
    },
    {
        "name":  "Lever PITBIKE (LEV 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-pitbike-lev-005-p50.jpg",
        "description":  "Lever spare for PITBIKE. Details: FOLDING LEVER, SET. Code LEV 005."
    },
    {
        "name":  "Lever CG125 (LEV 020)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-cg125-lev-020-p50.jpg",
        "description":  "Lever spare for CG125. Details: LEFT. Code LEV 020."
    },
    {
        "name":  "Lever CG125 (LEV 021)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-cg125-lev-021-p50.jpg",
        "description":  "Lever spare for CG125. Details: RIGHT. Code LEV 021."
    },
    {
        "name":  "Lever CG125 (LEV 023)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-cg125-lev-023-p50.jpg",
        "description":  "Lever spare for CG125. Details: LEVER ASSEMBLY, RIGHT. Code LEV 023."
    },
    {
        "name":  "Lever TB 110 (LEV 024)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-tb-110-lev-024-p50.jpg",
        "description":  "Lever spare for TB 110. Code LEV 024."
    },
    {
        "name":  "Lever GN 125 (LEV 027)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-gn-125-lev-027-p50.jpg",
        "description":  "Lever spare for GN 125. Details: BRAKE AND, CLUTCH LEVER. Code LEV 027."
    },
    {
        "name":  "Lever CG125 (LEV 040)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-cg125-lev-040-p50.jpg",
        "description":  "Lever spare for CG125. Details: LEVER ASSEMBLY, LEFT, VELOCITY. Code LEV 040."
    },
    {
        "name":  "Lever YBR 125 (LEV 049)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-ybr-125-lev-049-p50.jpg",
        "description":  "Lever spare for YBR 125. Details: LEVER ASSEMBLY, LEFT CLUTCH. Code LEV 049."
    },
    {
        "name":  "Lever YBR 125 (LEV 052)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-ybr-125-lev-052-p50.jpg",
        "description":  "Lever spare for YBR 125. Details: LEVER ASSEMBLY, RIGHT BRAKE. Code LEV 052."
    },
    {
        "name":  "Lever HONDA AC (LEV 056)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-honda-ac-lev-056-p50.jpg",
        "description":  "Lever spare for HONDA AC. Details: LEVER ASSEMBLY, RIGHT BRAKE. Code LEV 056."
    },
    {
        "name":  "Lever VELOCITY (LEV 059)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-velocity-lev-059-p50.jpg",
        "description":  "Lever spare for VELOCITY. Details: CARGO 175, LEVER SSEMBLY, LEFT - CLUTCH. Code LEV 059."
    },
    {
        "name":  "Grip REVIVAL (GRIP 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Grip",
        "price":  1,
        "image":  "images/grip-revival-grip-003-p50.jpg",
        "description":  "Grip spare for REVIVAL. Details: YESTERDAY, 25MM. Code GRIP 003."
    },
    {
        "name":  "Grip GN 125 (GRIP 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Grip",
        "price":  1,
        "image":  "images/grip-gn-125-grip-006-p50.jpg",
        "description":  "Grip spare for GN 125. Code GRIP 006."
    },
    {
        "name":  "Lever GY6 (LEV 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-gy6-lev-003-p50.jpg",
        "description":  "Lever spare for GY6. Details: HYDROLIC LEFT. Code LEV 003."
    },
    {
        "name":  "Lever REVIVAL (LEV 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-revival-lev-006-p50.jpg",
        "description":  "Lever spare for REVIVAL. Details: LEVER ASSEMBLY, LEFT. Code LEV 006."
    },
    {
        "name":  "Lever CG125 (LEV 022)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-cg125-lev-022-p50.jpg",
        "description":  "Lever spare for CG125. Details: LEVER ASSEMBLY, LEFT. Code LEV 022."
    },
    {
        "name":  "Lever CGL 125 (LEV 025)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-cgl-125-lev-025-p50.jpg",
        "description":  "Lever spare for CGL 125. Details: LEVER SET. Code LEV 025."
    },
    {
        "name":  "Lever CG125 (LEV 041)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-cg125-lev-041-p50.jpg",
        "description":  "Lever spare for CG125. Details: LEVER ASSEMBLY, RIGHT, VELOCITY. Code LEV 041."
    },
    {
        "name":  "Lever (LEV 055)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-general-lev-055-p50.jpg",
        "description":  "Lever spare. Details: LEVER ADJUSTER. Code LEV 055."
    },
    {
        "name":  "Lever VELOCITY (LEV 058)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Lever",
        "price":  1,
        "image":  "images/lever-velocity-lev-058-p50.jpg",
        "description":  "Lever spare for VELOCITY. Details: CARGO 175, LEVER ASSEMBLY, RIGHT - BRAKE. Code LEV 058."
    },
    {
        "name":  "Muffler GY6 (MUFF 001 M)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-gy6-muff-001-m-p51.jpg",
        "description":  "Muffler spare for GY6. Details: MUFFLER CLAMPS, SET OF 2, 115MM DIAMETER. Code MUFF 001 M."
    },
    {
        "name":  "Muffler CG (MUFF 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-cg-muff-002-p51.jpg",
        "description":  "Muffler spare for CG. Details: MUFFLER FRONT, BRACKETS. Code MUFF 002."
    },
    {
        "name":  "Mirror GY6 (MIR 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-gy6-mir-001-p51.jpg",
        "description":  "Mirror spare for GY6. Details: 8 MM. Code MIR 001."
    },
    {
        "name":  "Mirror CG (MIR 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-cg-mir-004-p51.jpg",
        "description":  "Mirror spare for CG. Details: 10 MM. Code MIR 004."
    },
    {
        "name":  "Mirror YESTERDAY (MIR 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-yesterday-mir-008-p51.jpg",
        "description":  "Mirror spare for YESTERDAY. Details: REVIVAL, 10 MM. Code MIR 008."
    },
    {
        "name":  "Mirror SH1235 (MIR 010A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-sh1235-mir-010a-p51.jpg",
        "description":  "Mirror spare for SH1235. Details: 8 MM BOLTS. Code MIR 010A."
    },
    {
        "name":  "Mirror HONDA (MIR 015)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-honda-mir-015-p51.jpg",
        "description":  "Mirror spare for HONDA. Details: XR 8 MM, MIRROR SET. Code MIR 015."
    },
    {
        "name":  "Other spares GY6 (W51-740)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w51-740-p51.jpg",
        "description":  "Other spares spare for GY6. Details: MUFFLER CLAMPS, SET OF 2, 105MM DIAMETER. Code W51-740."
    },
    {
        "name":  "Muffler CG (MUFF 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-cg-muff-002-p51.jpg",
        "description":  "Muffler spare for CG. Details: HALF MOONS, MUFFLER. Code MUFF 002."
    },
    {
        "name":  "Muffler GY6 (MUFF 022)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Muffler",
        "price":  1,
        "image":  "images/muffler-gy6-muff-022-p51.jpg",
        "description":  "Muffler spare for GY6. Details: MANIFOLD, ADVENTURE. Code MUFF 022."
    },
    {
        "name":  "Mirror VELOCITY 17 (MIR 002)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-velocity-17-mir-002-p51.jpg",
        "description":  "Mirror spare for VELOCITY 17. Details: MING, N!!!!, MIRROR. Code MIR 002."
    },
    {
        "name":  "Mirror CG (MIR 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-cg-mir-003-p51.jpg",
        "description":  "Mirror spare for CG. Details: 8 MM. Code MIR 003."
    },
    {
        "name":  "Mirror (MIR 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-general-mir-005-p51.jpg",
        "description":  "Mirror spare. Details: ADVENTURE, WITH INDICATORS. Code MIR 005."
    },
    {
        "name":  "Mirror GY6 (MIR 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-gy6-mir-007-p51.jpg",
        "description":  "Mirror spare for GY6. Details: 10 MM. Code MIR 007."
    },
    {
        "name":  "Mirror (MIR 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-general-mir-009-p51.jpg",
        "description":  "Mirror spare. Details: YAMAHA BWS, 10 MM, LEFT HAND, THREAD. Code MIR 009."
    },
    {
        "name":  "Mirror SH1235 (MIR 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-sh1235-mir-010-p51.jpg",
        "description":  "Mirror spare for SH1235. Details: 8 MM AND, 10MM, BOLTS. Code MIR 010."
    },
    {
        "name":  "Mirror GPR (MIR 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-gpr-mir-011-p51.jpg",
        "description":  "Mirror spare for GPR. Details: 10 MM. Code MIR 011."
    },
    {
        "name":  "Mirror CG (MIR 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-cg-mir-013-p51.jpg",
        "description":  "Mirror spare for CG. Details: 10 MM, SQUARE TYPE. Code MIR 013."
    },
    {
        "name":  "Mirror (MIR AD)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-general-mir-ad-p51.jpg",
        "description":  "Mirror spare. Details: UNIVERSAL, 8 MM AND 10MM, ADAPTOR. Code MIR AD."
    },
    {
        "name":  "Voltage regulator GY6/CG (VOLT 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-cg-volt-001-p52.jpg",
        "description":  "Voltage regulator spare for GY6/CG. Details: 4 WIRE. Code VOLT 001."
    },
    {
        "name":  "Voltage regulator GY6 (VOLT 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-volt-003-p52.jpg",
        "description":  "Voltage regulator spare for GY6. Details: 4 PINS. Code VOLT 003."
    },
    {
        "name":  "Voltage regulator GY6/CG (VOLT 005A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-cg-volt-005a-p52.jpg",
        "description":  "Voltage regulator spare for GY6/CG. Details: 6 PINS 3 PHASE. Code VOLT 005A."
    },
    {
        "name":  "Voltage regulator GY6/CG (VOLT 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-cg-volt-008-p52.jpg",
        "description":  "Voltage regulator spare for GY6/CG. Details: 6 WIRES, 3 PHASE 8 FINS. Code VOLT 008."
    },
    {
        "name":  "Voltage regulator GY6/CG (VOLT 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-cg-volt-012-p52.jpg",
        "description":  "Voltage regulator spare for GY6/CG. Details: 7 WIRES, 3 PHASE. Code VOLT 012."
    },
    {
        "name":  "Bulb holder (WIRE 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb holder",
        "price":  1,
        "image":  "images/bulb-holder-general-wire-003-p52.jpg",
        "description":  "Bulb holder spare. Details: STRAIGHT FEMALE, CONNECTOR, SET OF 10. Code WIRE 003."
    },
    {
        "name":  "Bulb holder (WIRE 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb holder",
        "price":  1,
        "image":  "images/bulb-holder-general-wire-008-p52.jpg",
        "description":  "Bulb holder spare. Details: ROUND MALE, CONNECTOR, SET OF 10. Code WIRE 008."
    },
    {
        "name":  "Other spares GY6/CG (W52-760)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-cg-w52-760-p52.jpg",
        "description":  "Other spares spare for GY6/CG. Details: 4 WIRE, BIG MALE PINS, NO PLUG, STOCK CLEARANCE. Code W52-760."
    },
    {
        "name":  "Voltage regulator GY6/CG (VOLT 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-cg-volt-002-p52.jpg",
        "description":  "Voltage regulator spare for GY6/CG. Details: 5 WIRE. Code VOLT 002."
    },
    {
        "name":  "Voltage regulator GY6 (VOLT 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-volt-004-p52.jpg",
        "description":  "Voltage regulator spare for GY6. Details: 4 PINS. Code VOLT 004."
    },
    {
        "name":  "Voltage regulator GY6/CG (VOLT 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-cg-volt-005-p52.jpg",
        "description":  "Voltage regulator spare for GY6/CG. Details: 6 PINS 3 PHASE. Code VOLT 005."
    },
    {
        "name":  "Voltage regulator GY6/CG (VOLT 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-cg-volt-006-p52.jpg",
        "description":  "Voltage regulator spare for GY6/CG. Details: 4 PINS BIG. Code VOLT 006."
    },
    {
        "name":  "Voltage regulator GY6/CG (VOLT 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-cg-volt-007-p52.jpg",
        "description":  "Voltage regulator spare for GY6/CG. Details: 5 WIRES, 3 PHASE. Code VOLT 007."
    },
    {
        "name":  "Voltage regulator GY6/CG (VOLT 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-cg-volt-009-p52.jpg",
        "description":  "Voltage regulator spare for GY6/CG. Details: 6 WIRES, 3 PHASE. Code VOLT 009."
    },
    {
        "name":  "Voltage regulator GY6/CG (VOLT 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-cg-volt-010-p52.jpg",
        "description":  "Voltage regulator spare for GY6/CG. Details: 6 WIRES, 3 PHASE. Code VOLT 010."
    },
    {
        "name":  "Voltage regulator GY6/CG (VOLT 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-gy6-cg-volt-013-p52.jpg",
        "description":  "Voltage regulator spare for GY6/CG. Details: 6 WIRES, 3 PHASE. Code VOLT 013."
    },
    {
        "name":  "Voltage regulator CBF 150 / XR (VOLT 014)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-cbf-150-xr-volt-014-p52.jpg",
        "description":  "Voltage regulator spare for CBF 150 / XR. Details: PINS: 4. Code VOLT 014."
    },
    {
        "name":  "Voltage regulator (VOLT 034)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Voltage regulator",
        "price":  1,
        "image":  "images/voltage-regulator-general-volt-034-p52.jpg",
        "description":  "Voltage regulator spare. Details: VOLTAGE REGULATOR, YAMAHA YBR 125. Code VOLT 034."
    },
    {
        "name":  "Other spares (W52-771)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w52-771-p52.jpg",
        "description":  "Other spares spare. Details: BATTERY WIRE, CONNECTOR, SET OF 10. Code W52-771."
    },
    {
        "name":  "Bulb holder (WIRE 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb holder",
        "price":  1,
        "image":  "images/bulb-holder-general-wire-007-p52.jpg",
        "description":  "Bulb holder spare. Details: STRAIGHT MALE, CONNECTOR, SET OF 10. Code WIRE 007."
    },
    {
        "name":  "Bulb holder (WIRE 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Bulb holder",
        "price":  1,
        "image":  "images/bulb-holder-general-wire-009-p52.jpg",
        "description":  "Bulb holder spare. Details: ROUND FEMALE, CONNECTOR, SET OF 10. Code WIRE 009."
    },
    {
        "name":  "Other spares (W52-774)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w52-774-p52.jpg",
        "description":  "Other spares spare. Details: 4MM HEAT SHRINK, PER METER. Code W52-774."
    },
    {
        "name":  "Manifold GY6 125/150 (MANI 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-gy6-125-150-mani-001-p53.jpg",
        "description":  "Manifold spare for GY6 125/150. Details: 1 PIN. Code MANI 001."
    },
    {
        "name":  "Manifold CG 150 (MANI 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-cg-150-mani-004-p53.jpg",
        "description":  "Manifold spare for CG 150. Details: STRAIGHT, ID: 28MM, HOLE TO HOLE: 55MM, BOLT TO BOLT:43MM, HIGHEST: 40MM, LOWEST: 36MM. Code MANI 004."
    },
    {
        "name":  "Manifold GY6 50/80CC (MANI 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-gy6-50-80cc-mani-012-p53.jpg",
        "description":  "Manifold spare for GY6 50/80CC. Details: 1 PIN. Code MANI 012."
    },
    {
        "name":  "Manifold CG 125/150 (MANI 016)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-cg-125-150-mani-016-p53.jpg",
        "description":  "Manifold spare for CG 125/150. Details: ID: 28MM, HOLE TO HOLE:56MM, BOLT TO BOLT: 42MM, HIGHEST: 57MM, LOWEST: 36MM. Code MANI 016."
    },
    {
        "name":  "Manifold CH 250 (MANI 032)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-ch-250-mani-032-p53.jpg",
        "description":  "Manifold spare for CH 250. Details: 1 PIN, ID: 32MM, HOLE TO HOLE:49MM. Code MANI 032."
    },
    {
        "name":  "Manifold GY6 125/150 (MANI 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-gy6-125-150-mani-006-p53.jpg",
        "description":  "Manifold spare for GY6 125/150. Details: INTAKE, MANIFOLD GASKET. Code MANI 006."
    },
    {
        "name":  "Manifold CG 200 (MANI 025)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-cg-200-mani-025-p53.jpg",
        "description":  "Manifold spare for CG 200. Details: INTAKE, MANIFOLD GASKET. Code MANI 025."
    },
    {
        "name":  "Other spares GY6 125/15 (W53-782)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-125-15-w53-782-p53.jpg",
        "description":  "Other spares spare for GY6 125/15. Details: 2 PIN. Code W53-782."
    },
    {
        "name":  "Manifold CG 125 (MANI 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-cg-125-mani-003-p53.jpg",
        "description":  "Manifold spare for CG 125. Details: BENT, ID: 28MM, HOLE TO HOLE:55MM, BOLT TO BOLT: 42MM, HIGHEST: 50MM, LOWEST: 25MM. Code MANI 003."
    },
    {
        "name":  "Manifold CG 200 (MANI 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-cg-200-mani-005-p53.jpg",
        "description":  "Manifold spare for CG 200. Details: ID: 30MM, HOLE TO HOLE:55MM, BOLT TO BOLT: 42MM, HIGHEST: 38MM, LOWEST: 34MM. Code MANI 005."
    },
    {
        "name":  "Manifold GN 125 (MANI 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-gn-125-mani-010-p53.jpg",
        "description":  "Manifold spare for GN 125. Details: ID:24MM, HOLE TO HOLE:53MM. Code MANI 010."
    },
    {
        "name":  "Manifold CG 125 (MANI 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-cg-125-mani-013-p53.jpg",
        "description":  "Manifold spare for CG 125. Details: BENT 1 PIN, ID: 28MM, HOLE TO HOLE:55MM, BOLT TO BOLT: 42MM, HIGHEST: 50MM, LOWEST: 27MM. Code MANI 013."
    },
    {
        "name":  "Manifold CG 200 (MANI 014)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-cg-200-mani-014-p53.jpg",
        "description":  "Manifold spare for CG 200. Code MANI 014."
    },
    {
        "name":  "Manifold MC-54 (MANI 020)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-mc-54-mani-020-p53.jpg",
        "description":  "Manifold spare for MC-54. Details: LINHAI 260, ID: 29MM, HOLE TO HOLE:55MM. Code MANI 020."
    },
    {
        "name":  "Manifold TB 200 (MANI 030)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-tb-200-mani-030-p53.jpg",
        "description":  "Manifold spare for TB 200. Details: ID: 31MM, HOLE TO HOLE:55MM, BOLT TO BOLT: 42MM, HIGHEST: 37MM, LOWEST: 35MM. Code MANI 030."
    },
    {
        "name":  "Manifold CG 125 (MANI 035)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-cg-125-mani-035-p53.jpg",
        "description":  "Manifold spare for CG 125. Details: STRAIGHT 1 PIN, ID: 29MM, HOLE TO HOLE:55MM, BOLT TO BOLT:42MM, HIGHEST: 39MM, LOWEST: 35MM. Code MANI 035."
    },
    {
        "name":  "Manifold TB 125/150 (MANI 036)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-tb-125-150-mani-036-p53.jpg",
        "description":  "Manifold spare for TB 125/150. Details: ID: 28MM, HOLE TO HOLE:56MM, BOLT TO BOLT: 42MM, HIGHEST: 35MM, LOWEST: 32MM. Code MANI 036."
    },
    {
        "name":  "Manifold JH 70/110 (MANI 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-jh-70-110-mani-008-p53.jpg",
        "description":  "Manifold spare for JH 70/110. Details: INTAKE, MANIFOLD GASKET. Code MANI 008."
    },
    {
        "name":  "Manifold CG 125/150 (MANI 026)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-cg-125-150-mani-026-p53.jpg",
        "description":  "Manifold spare for CG 125/150. Details: INTAKE, MANIFOLD GASKET. Code MANI 026."
    },
    {
        "name":  "Manifold CG 125, 150, (MANI 037)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Manifold",
        "price":  1,
        "image":  "images/manifold-cg-125-150-mani-037-p53.jpg",
        "description":  "Manifold spare for CG 125, 150,. Details: 200CC, INTAKE MANIFOLD, SEAL, CARBURETOR. Code MANI 037."
    },
    {
        "name":  "Indicator GN 125 (IND 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-gn-125-ind-001-p54.jpg",
        "description":  "Indicator spare for GN 125. Code IND 001."
    },
    {
        "name":  "Indicator HONDA (IND 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-honda-ind-004-p54.jpg",
        "description":  "Indicator spare for HONDA. Details: WY100-WY150, HJ125-HJ150, CGL125-CGL150. Code IND 004."
    },
    {
        "name":  "Indicator HONDA (IND 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-honda-ind-008-p54.jpg",
        "description":  "Indicator spare for HONDA. Details: E-STORM. Code IND 008."
    },
    {
        "name":  "Indicator RETRO (IND 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-retro-ind-011-p54.jpg",
        "description":  "Indicator spare for RETRO. Details: REVIVAL. Code IND 011."
    },
    {
        "name":  "Indicator D56 (IND D56)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-d56-ind-d56-p54.jpg",
        "description":  "Indicator spare for D56. Details: LED AMBER. Code IND D56."
    },
    {
        "name":  "Seat CG CGL 125 15 (SEAT 01)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Seat",
        "price":  1,
        "image":  "images/seat-cg-cgl-125-15-seat-01-p54.jpg",
        "description":  "Seat spare for CG CGL 125 15. Details: VELOCITY. Code SEAT 01."
    },
    {
        "name":  "Other spares CG 125 (W54-801)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-w54-801-p54.jpg",
        "description":  "Other spares spare for CG 125. Code W54-801."
    },
    {
        "name":  "Indicator BM 100 (IND 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-bm-100-ind-003-p54.jpg",
        "description":  "Indicator spare for BM 100. Details: Universal, Bajaj Boxer. Code IND 003."
    },
    {
        "name":  "Indicator TVS (IND 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-tvs-ind-005-p54.jpg",
        "description":  "Indicator spare for TVS. Details: Suzuki TVS 100. Code IND 005."
    },
    {
        "name":  "Indicator BM150 (IND 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-bm150-ind-006-p54.jpg",
        "description":  "Indicator spare for BM150. Details: Bajaj Boxer, BM150cc. Code IND 006."
    },
    {
        "name":  "Indicator CGL (IND 008A)",
        "bike":  "Big Boy",
        "bikes":  [
                      "Big Boy",
                      "Velocity"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-cgl-ind-008a-p54.jpg",
        "description":  "Indicator spare for CGL. Details: BIGBOY VELOCITY, UNIVERSAL. Code IND 008A."
    },
    {
        "name":  "Indicator VELOCITY (IND 009)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-velocity-ind-009-p54.jpg",
        "description":  "Indicator spare for VELOCITY. Details: NG, CARGO 150 / 175, NEW SPEC. Code IND 009."
    },
    {
        "name":  "Indicator CG 125 (IND 017)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-cg-125-ind-017-p54.jpg",
        "description":  "Indicator spare for CG 125. Details: FRONT. Code IND 017."
    },
    {
        "name":  "Indicator D07 (IND D07)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-d07-ind-d07-p54.jpg",
        "description":  "Indicator spare for D07. Details: LED AMBER. Code IND D07."
    },
    {
        "name":  "Indicator D74 (IND D74)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Indicator",
        "price":  1,
        "image":  "images/indicator-d74-ind-d74-p54.jpg",
        "description":  "Indicator spare for D74. Details: LED AMBER. Code IND D74."
    },
    {
        "name":  "Other spares GY6 (W55-811)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w55-811-p55.jpg",
        "description":  "Other spares spare for GY6. Details: LEFT HAND W, 8MM MIRRO, HOLE. Code W55-811."
    },
    {
        "name":  "Mirror GY6 (MAS)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-gy6-mas-p55.jpg",
        "description":  "Mirror spare for GY6. Details: RIGHT HAND, 10MM MIRRO, HOLE. Code MAS."
    },
    {
        "name":  "Mirror REVI (MAS)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-revi-mas-p55.jpg",
        "description":  "Mirror spare for REVI. Details: RIGHT HAND, 10MM MIRRO, HOLE, FOR 25MM. Code MAS."
    },
    {
        "name":  "Mirror ATV (MAS 020 L)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-atv-mas-020-l-p55.jpg",
        "description":  "Mirror spare for ATV. Details: LEFT HAND BIG, WITH HANDBRAKE, LOCK. Code MAS 020 L."
    },
    {
        "name":  "Mirror (MAS R 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-general-mas-r-1-p55.jpg",
        "description":  "Mirror spare. Details: 12MM SPIRAL, REPAIR KIT. Code MAS R 1."
    },
    {
        "name":  "Mirror (MAS B 1)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-general-mas-b-1-p55.jpg",
        "description":  "Mirror spare. Details: BANJO BOLT, 8 MM, MAST. Code MAS B 1."
    },
    {
        "name":  "Mirror UNIVERSL (MAS 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-universl-mas-006-p55.jpg",
        "description":  "Mirror spare for UNIVERSL. Details: REAR BRAKE PUMP, HOLES APART, CENTER TO CENTER, 40MM AND 50MM. Code MAS 006."
    },
    {
        "name":  "Other spares GY6 (W55-818)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-gy6-w55-818-p55.jpg",
        "description":  "Other spares spare for GY6. Details: RIGHT HAND W, 8MM MIRROR, HOLE. Code W55-818."
    },
    {
        "name":  "Mirror GN/CG (MAS 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-gn-cg-mas-003-p55.jpg",
        "description":  "Mirror spare for GN/CG. Details: RIGHT HAND WITH, 10MM MIRROR, HOLE. Code MAS 003."
    },
    {
        "name":  "Mirror GY6 (MAS 00)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-gy6-mas-00-p55.jpg",
        "description":  "Mirror spare for GY6. Details: LEFT HAND WIT, NO MIRROR, HOLE. Code MAS 00."
    },
    {
        "name":  "Mirror ATV (MAS 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-atv-mas-011-p55.jpg",
        "description":  "Mirror spare for ATV. Details: LEFT HAND WITH, HANDBRAKE LOCK. Code MAS 011."
    },
    {
        "name":  "Mirror REVIVA (MAS 01)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-reviva-mas-01-p55.jpg",
        "description":  "Mirror spare for REVIVA. Details: LEFT HAND WIT, 10MM MIRROR, HOLE, FOR 25MM. Code MAS 01."
    },
    {
        "name":  "Mirror GY6 (MAS 016)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-gy6-mas-016-p55.jpg",
        "description":  "Mirror spare for GY6. Details: LEFT HAND WITH, 10MM MIRROR, HOLE. Code MAS 016."
    },
    {
        "name":  "Mirror ATV (MAS 020 R)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-atv-mas-020-r-p55.jpg",
        "description":  "Mirror spare for ATV. Details: RIGHT HAND BIG, WITH HANDBRAKE, LOCK. Code MAS 020 R."
    },
    {
        "name":  "Mirror (MAS R 2)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-general-mas-r-2-p55.jpg",
        "description":  "Mirror spare. Details: 12MM STANDARD, REPAIR KIT. Code MAS R 2."
    },
    {
        "name":  "Mirror (MAS R 3)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-general-mas-r-3-p55.jpg",
        "description":  "Mirror spare. Details: MASTER CYLINDER, GLAS REPAIR KIT. Code MAS R 3."
    },
    {
        "name":  "Mirror (MAS B 2)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-general-mas-b-2-p55.jpg",
        "description":  "Mirror spare. Details: BANJO BOLT, 10 MM. Code MAS B 2."
    },
    {
        "name":  "Mirror UNIVERSL (MAS 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-universl-mas-007-p55.jpg",
        "description":  "Mirror spare for UNIVERSL. Details: REAR BRAKE PUMP, HOLES APART, CENTER TO CENTER, 40MM. Code MAS 007."
    },
    {
        "name":  "Mirror UNIVERSL (MAS 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Mirror",
        "price":  1,
        "image":  "images/mirror-universl-mas-008-p55.jpg",
        "description":  "Mirror spare for UNIVERSL. Details: REAR BRAKE PUMP, REV FUNCTION, HOLES APART, CENTER TO CENTER. Code MAS 008."
    },
    {
        "name":  "Other spares (W56-830)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w56-830-p56.jpg",
        "description":  "Other spares spare. Details: GY6 125, DTH: 52.4MM, HEIGHT: 37MM, G PIN: 15MM, TO TOP: 12MM. Code W56-830."
    },
    {
        "name":  "Piston kit (PIS 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-004-p56.jpg",
        "description":  "Piston kit spare. Details: CG 150, WIDTH: 62MM, HEIGHT: 50MM, G PIN: 15MM, TO TOP: 16MM, ELOCITY. Code PIS 004."
    },
    {
        "name":  "Piston kit (PIS 007)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-007-p56.jpg",
        "description":  "Piston kit spare. Details: CD 110, WIDTH:52,4MM, HEIGHT: 37MM, G PIN: 13MM, TO TOP: 12MM, V. Code PIS 007."
    },
    {
        "name":  "Piston kit (PIS 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-010-p56.jpg",
        "description":  "Piston kit spare. Details: CG 200, WIDTH: 63MM, HEIGHT: 50MM, G PIN: 15MM, TO TOP: 16MM, VA. Code PIS 010."
    },
    {
        "name":  "Piston kit (PIS 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-013-p56.jpg",
        "description":  "Piston kit spare. Details: GY6 150 O/S, WIDTH: 58MM, HEIGHT: 38MM, G PIN: 15MM, O TOP: 12MM. Code PIS 013."
    },
    {
        "name":  "Piston kit (PIS 016)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-016-p56.jpg",
        "description":  "Piston kit spare. Details: L LINHAI 300, WIDTH: 72MM, HEIGHT: 42MM, G PIN: 17MM, TO TOP: 12MM, VA, 69. Code PIS 016."
    },
    {
        "name":  "Other spares (W56-836)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w56-836-p56.jpg",
        "description":  "Other spares spare. Details: GY6 150, DTH: 57.4MM, HEIGHT: 38.5, G PIN: 15MM, TO TOP: 13MM. Code W56-836."
    },
    {
        "name":  "Piston kit (PIS 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-005-p56.jpg",
        "description":  "Piston kit spare. Details: CB 200, DTH: 63.5MM, HEIGHT: 45MM, G PIN: 15MM, O TOP 14.5MM. Code PIS 005."
    },
    {
        "name":  "Piston kit (PIS 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-006-p56.jpg",
        "description":  "Piston kit spare. Details: WH 125, WIDTH: 52,4MM, HEIGHT: 37MM, G PIN: 15MM, TO TOP: 12MM. Code PIS 006."
    },
    {
        "name":  "Piston kit (PIS 008)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-008-p56.jpg",
        "description":  "Piston kit spare. Details: CG 250, WIDTH: 67MM, EIGHT: 46.5MM, G PIN: 16MM, O TOP: 16.5MM, TOP. Code PIS 008."
    },
    {
        "name":  "Piston kit (PIS 009)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-009-p56.jpg",
        "description":  "Piston kit spare. Details: GY6/WH 170, WIDTH: 61MM, EIGHT: 38.5MM, G PIN: 15MM, TO TOP: 12MM. Code PIS 009."
    },
    {
        "name":  "Piston kit (PIS 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-011-p56.jpg",
        "description":  "Piston kit spare. Details: CB 250, DTH: 65.5MM, HEIGHT: 43MM, G PIN: 15MM, TO TOP: 15MM. Code PIS 011."
    },
    {
        "name":  "Piston kit (PIS 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-012-p56.jpg",
        "description":  "Piston kit spare. Details: DY 90, WIDTH: 47MM, HEIGHT: 41MM, G PIN: 13MM, TO TOP: 13MM. Code PIS 012."
    },
    {
        "name":  "Piston kit (PIS 014)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-014-p56.jpg",
        "description":  "Piston kit spare. Details: LF 125, WIDTH: 52MM, EIGHT: 37.5MM, G PIN: 14MM, TOP:13MM. Code PIS 014."
    },
    {
        "name":  "Piston kit (PIS 015)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-015-p56.jpg",
        "description":  "Piston kit spare. Details: :LINHAI 260, WIDTH: 70MM, HEIGHT: 42MM, G PIN: 17MM, TO TOP: 12MM. Code PIS 015."
    },
    {
        "name":  "Piston kit (PIS 017)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-017-p56.jpg",
        "description":  "Piston kit spare. Details: YP 250, WIDTH: 69MM, HEIGHT: 49MM, G PIN: 17MM, TO TOP: 16MM. Code PIS 017."
    },
    {
        "name":  "Piston kit (PIS 018)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-018-p56.jpg",
        "description":  "Piston kit spare. Details: CH 250, WIDTH: 72MM, EIGHT: 45.5MM, G PIN: 17MM, TO TOP: 14MM. Code PIS 018."
    },
    {
        "name":  "Piston kit (PIS 019)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-019-p57.jpg",
        "description":  "Piston kit spare. Details: GN 125, WIDTH: 57MM, HEIGHT: 41MM, G PIN: 14MM, N TO TOP: 14MM, VAL, 52,. Code PIS 019."
    },
    {
        "name":  "Piston kit BWS 100 (PIS 023)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-bws-100-pis-023-p57.jpg",
        "description":  "Piston kit spare for BWS 100. Details: WIDTH: 52MM, HEIGHT: 60.5MM, G PIN: 14MM, G PIN TO TOP: 26.5MM, DOMED TOP. Code PIS 023."
    },
    {
        "name":  "Piston kit (PIS 027)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-027-p57.jpg",
        "description":  "Piston kit spare. Details: YBR 125, WIDTH: 54MM. Code PIS 027."
    },
    {
        "name":  "Other spares CG200 MO (W57-851)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg200-mo-w57-851-p57.jpg",
        "description":  "Other spares spare for CG200 MO. Details: SIZE: 63MM SIZ, 63*1.0*1.0*2.0 67*. Code W57-851."
    },
    {
        "name":  "Other spares (W57-852)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w57-852-p57.jpg",
        "description":  "Other spares spare. Details: XR 125, WIDTH: 52,4MM, HEIGHT: 37.5MM, G PIN: 13MM, N TO TOP: 14MM, V, 5. Code W57-852."
    },
    {
        "name":  "Piston kit (PIS 021)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-021-p57.jpg",
        "description":  "Piston kit spare. Details: CG 125, WIDTH: 56,5MM, HEIGHT: 38MM, G PN: 13MM, TO TOP: 15,5MM. Code PIS 021."
    },
    {
        "name":  "Piston kit (PIS 024)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-024-p57.jpg",
        "description":  "Piston kit spare. Details: L: CBF/CRF150, 150L 2014-2018, 7.30x0,8X0.8X1.5, IDTH: 57.3MM, HEIGHT: 35 MM, G PIN: 14MM, TO TOP: 13.5MM, V, 5. Code PIS 024."
    },
    {
        "name":  "Piston kit (PIS 026)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-general-pis-026-p57.jpg",
        "description":  "Piston kit spare. Details: EL: WAVE 125, WIDTH: 54MM, EIGHT: 37.5MM, G PIN: 14MM, TO TOP: 13MM. Code PIS 026."
    },
    {
        "name":  "Piston kit CG 150 (PIS 030)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Piston kit",
        "price":  1,
        "image":  "images/piston-kit-cg-150-pis-030-p57.jpg",
        "description":  "Piston kit spare for CG 150. Details: VELOCITY, WIDTH: 62MM, HEIGHT: 50MM, G PIN: 13MM, N TO TOP: 15MM. Code PIS 030."
    },
    {
        "name":  "Rim valve (VALB)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Rim valve",
        "price":  1,
        "image":  "images/rim-valve-general-valb-p58.jpg",
        "description":  "Rim valve spare. Details: RIM VALVE BENT. Code VALB."
    },
    {
        "name":  "Rim valve (VALB 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Rim valve",
        "price":  1,
        "image":  "images/rim-valve-general-valb-003-p58.jpg",
        "description":  "Rim valve spare. Details: RIM VALVE, STRAIGHT, BLACK. Code VALB 003."
    },
    {
        "name":  "Other spares (W58-860)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w58-860-p58.jpg",
        "description":  "Other spares spare. Details: RIM VALVE SCR, BENT. Code W58-860."
    },
    {
        "name":  "Rim valve (VALB 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Rim valve",
        "price":  1,
        "image":  "images/rim-valve-general-valb-002-p58.jpg",
        "description":  "Rim valve spare. Details: RIM VALVE, STRAIGHT, CHROME, FIX. Code VALB 002."
    },
    {
        "name":  "Tyre repair (TY FIX 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-fix-002-p58.jpg",
        "description":  "Tyre repair spare. Details: TYRE FIX BOX, 31 STRIPS IN BOX. Code TY FIX 002."
    },
    {
        "name":  "Sprocket TB/CD 110 (SPRO 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-tb-cd-110-spro-004-p59.jpg",
        "description":  "Sprocket spare for TB/CD 110. Details: CENTER: 54MM, HOLE TO HOLE: 49MM, HOLES ACROSS:70MM, BOLT HOLE SIZE: 8.5, TEETH: 36, PITCH: 428 FLAT. Code SPRO 004."
    },
    {
        "name":  "Sprocket YBR 125 (SPRO 008)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-ybr-125-spro-008-p59.jpg",
        "description":  "Sprocket spare for YBR 125. Details: CENTER: 64MM, HOLE TO HOLE:57MM, HOLES ACROSS:80MM, BOLT HOLE SIZE: 8,5MM, TEETH: 45, PITCH: 428 FLAT. Code SPRO 008."
    },
    {
        "name":  "Sprocket GN 125 (SPRO 012)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-gn-125-spro-012-p59.jpg",
        "description":  "Sprocket spare for GN 125. Details: CENTER: 58, HOLE TO HOLE:55MM, HOLES ACROSS:78MM, BOLT HOLE SIZE: 8,5MM, TEETH: 42, PITCH: 428 FLAT. Code SPRO 012."
    },
    {
        "name":  "Sprocket CGL 125 (SPRO 019)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-cgl-125-spro-019-p59.jpg",
        "description":  "Sprocket spare for CGL 125. Details: CENTER: 58MM, HOLE TO HOLE:55MM, HOLES ACROSS:78MM, BOLT HOLE SIZE: 8.5, TEETH: 38, PITCH: 428, FLAT:. Code SPRO 019."
    },
    {
        "name":  "Sprocket YBR 125 (SPRO 050)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-ybr-125-spro-050-p59.jpg",
        "description":  "Sprocket spare for YBR 125. Details: SPROCKET KIT, 45T + 14T 428PITCH. Code SPRO 050."
    },
    {
        "name":  "Sprocket XR 125 (SPRO 053)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-xr-125-spro-053-p59.jpg",
        "description":  "Sprocket spare for XR 125. Details: SPROCKET KIT, 54T + 17T 428 PITCH. Code SPRO 053."
    },
    {
        "name":  "Other spares AX 100 (W59-872)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-ax-100-w59-872-p59.jpg",
        "description":  "Other spares spare for AX 100. Details: SPLINE: 16/20, TEETH: 14, 428. Code W59-872."
    },
    {
        "name":  "Sprocket CG 125 (SPRO 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-cg-125-spro-003-p59.jpg",
        "description":  "Sprocket spare for CG 125. Details: SPLINE: 18/20, TEETH: 15, 428. Code SPRO 003."
    },
    {
        "name":  "Sprocket YBR 125 (SPRO 017)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-ybr-125-spro-017-p59.jpg",
        "description":  "Sprocket spare for YBR 125. Details: SPLINE: 16/20, TEETH: 16 428. Code SPRO 017."
    },
    {
        "name":  "Sprocket GN 125 (SPRO 018)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-gn-125-spro-018-p59.jpg",
        "description":  "Sprocket spare for GN 125. Details: SPLINE: 18, TEETH: 16 428. Code SPRO 018."
    },
    {
        "name":  "Sprocket YBR 125 (SPRO 022)",
        "bike":  "YBR 125",
        "bikes":  [
                      "YBR 125"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-ybr-125-spro-022-p59.jpg",
        "description":  "Sprocket spare for YBR 125. Details: SPLINE: 16/20, TEETH: 14T 428, TS REAR. Code SPRO 022."
    },
    {
        "name":  "Other spares AX 100 (W59-877)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-ax-100-w59-877-p59.jpg",
        "description":  "Other spares spare for AX 100. Details: CENTER: 52MM, HOLE TO HOLE: 48MM, HOLES ACROSS: 68, BOLT HOLE SIZE: 8.5, TEETH: 42, PITCH: 428 FLAT. Code W59-877."
    },
    {
        "name":  "Sprocket CG 125 (SPRO 006)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-cg-125-spro-006-p59.jpg",
        "description":  "Sprocket spare for CG 125. Details: CENTER: 58MM, HOLE TO HOLE:64MM, HOLES ACROSS: 90mm, BOLT HOLE SIZE: 10.5, TEETH: 38, PITCH: 428 FLAT. Code SPRO 006."
    },
    {
        "name":  "Sprocket (SPRO 009)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-general-spro-009-p59.jpg",
        "description":  "Sprocket spare. Details: Velocity E-storm, CENTER: 64MM, HOLE TO HOLE: 57MM, HOLES ACROSS: 80MM, BOLT HOLE SIZE: 8.5, TEETH: 38, PITCH: 428 DOMED. Code SPRO 009."
    },
    {
        "name":  "Sprocket (SPRO 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-general-spro-011-p59.jpg",
        "description":  "Sprocket spare. Details: E-STORM/ GPR, CENTER: 64MM, HOLE TO HOLE: 57MM, HOLES ACROSS:80MM, BOLT HOLE SIZE: 8.5, TEETH: 41, PITCH: 428 DOMED. Code SPRO 011."
    },
    {
        "name":  "Sprocket SYM XS (SPRO 016)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-sym-xs-spro-016-p59.jpg",
        "description":  "Sprocket spare for SYM XS. Details: CENTER: 64MM, HOLE TO HOLE: 57MM, HOLES ACROSS:80MM, BOLT HOLE SIZE:8.5, TEETH:40, PITCH: 428 FLAT. Code SPRO 016."
    },
    {
        "name":  "Other spares CD110 (W59-884)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cd110-w59-884-p59.jpg",
        "description":  "Other spares spare for CD110. Details: SPROCKET KIT, 36T + 14T 428PITCH. Code W59-884."
    },
    {
        "name":  "Sprocket GPR/CGL/ (SPRO 052)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-gpr-cgl-spro-052-p59.jpg",
        "description":  "Sprocket spare for GPR/CGL/. Details: E-STORM/VELOCITY, SPROCKET KIT, DOMED, 41T + 15T 428PITCH. Code SPRO 052."
    },
    {
        "name":  "Sprocket (SPRO 054)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Sprocket",
        "price":  1,
        "image":  "images/sprocket-general-spro-054-p59.jpg",
        "description":  "Sprocket spare. Details: Velocity E-storm, CENTER: 64MM, HOLE TO HOLE: 57MM, HOLES ACROSS: 80MM, BOLT HOLE SIZE: 8.5, TEETH: 38 and 15T, PITCH: 4. Code SPRO 054."
    },
    {
        "name":  "Other spares CG 125 (W59-887)",
        "bike":  "Velocity",
        "bikes":  [
                      "Velocity"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-cg-125-w59-887-p59.jpg",
        "description":  "Other spares spare for CG 125. Details: SPROCKET \u0026 CHAIN KIT, CENTER: 58MM, HOLE TO HOLE:64MM, HOLES ACROSS: 90, BOLT HOLE SIZE: 10.5, TEETH: 38, FRONT: 15T 18/. Code W59-887."
    },
    {
        "name":  "Tyre repair (TY 001)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-001-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 3.50X10, TUBELESS. Code TY 001."
    },
    {
        "name":  "Tyre repair (TY 003)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-003-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 130/60X13, TUBELESS. Code TY 003."
    },
    {
        "name":  "Tyre repair (TY 005)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-005-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 3.00-17, TUBE TYPE. Code TY 005."
    },
    {
        "name":  "Tyre repair (TY 007)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-007-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 4.10-18, TUBE TYPE. Code TY 007."
    },
    {
        "name":  "Tyre repair (TY 009A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-009a-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 120/70X12, TUBELESS. Code TY 009A."
    },
    {
        "name":  "Tyre repair (TY 011)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-011-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 2.50-17, TUBE TYPE, FRONT, DISCONTINUED!. Code TY 011."
    },
    {
        "name":  "Tyre repair (TY 014)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-014-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 275/300/19, HONDA XR, FRONT. Code TY 014."
    },
    {
        "name":  "Other spares (W60-895)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Other spares",
        "price":  1,
        "image":  "images/other-spares-general-w60-895-p60.jpg",
        "description":  "Other spares spare. Details: SIZE: 3.50X10, TUBELESS. Code W60-895."
    },
    {
        "name":  "Tyre repair (TY 002)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-002-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 120/70X12, TUBELESS. Code TY 002."
    },
    {
        "name":  "Tyre repair (TY 003A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-003a-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 130/60X13, TUBELESS. Code TY 003A."
    },
    {
        "name":  "Tyre repair (TY 004)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-004-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 2.75-17, TUBELESS. Code TY 004."
    },
    {
        "name":  "Tyre repair (TY 006A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-006a-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 3.00-18, TUBELESS. Code TY 006A."
    },
    {
        "name":  "Tyre repair (TY 006B)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-006b-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 3.00-18, TUBELESS, LONG LIFE, HIGH MILAGE, FOR DELIVERY, BIKES. Code TY 006B."
    },
    {
        "name":  "Tyre repair (TY 008)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-008-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 2.75-21, TUBE TYPE. Code TY 008."
    },
    {
        "name":  "Tyre repair (TY 009)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-009-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 120/70X12, TUBELESS. Code TY 009."
    },
    {
        "name":  "Tyre repair (TY 010)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-010-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 3.00-17, TUBE TYPE. Code TY 010."
    },
    {
        "name":  "Tyre repair (TY 010A)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-010a-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 3.00-17, TUBE TYPE. Code TY 010A."
    },
    {
        "name":  "Tyre repair (TY 012)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-012-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 2.75-18, TUBELESS, FRONT. Code TY 012."
    },
    {
        "name":  "Tyre repair (TY 013)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-013-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 90/90X12, TUBELESS. Code TY 013."
    },
    {
        "name":  "Tyre repair (TY 018)",
        "bike":  "Other models",
        "bikes":  [
                      "Other models"
                  ],
        "category":  "Tyre repair",
        "price":  1,
        "image":  "images/tyre-repair-general-ty-018-p60.jpg",
        "description":  "Tyre repair spare. Details: SIZE: 110/90-17, TUBELESS. Code TY 018."
    }
]

// Complete bikes and quads
PRODUCTS.push(...[
 {
  "name": "Zain 125cc Commercial Delivery Bike",
  "bike": "Zain",
  "bikes": [
   "Zain"
  ],
  "fitment": "Zain",
  "category": "Motorcycles",
  "price": 1,
  "image": "images/zain-125cc-delivery-bike.jpg",
  "description": "Delivery motorcycle with a rear carrier rack. Air-cooled 4-stroke, model FT125-2."
 },
 {
  "name": "Zain 125cc Commuter Scooter",
  "bike": "Zain",
  "bikes": [
   "Zain"
  ],
  "fitment": "Zain",
  "category": "Scooters",
  "price": 1,
  "image": "images/zain-125cc-scooter.jpg",
  "description": "Automatic twist-and-go scooter for town riding, with underseat storage and a rear rack."
 },
 {
  "name": "49cc Kids Mini Quad Bike",
  "bike": "Quad bikes",
  "bikes": [
   "Quad bikes"
  ],
  "fitment": "Quad bikes",
  "category": "Quad bikes",
  "price": 1,
  "image": "images/49cc-kids-mini-quad.jpg",
  "description": "Entry-level kids quad. 2-stroke engine, pull start, safety speed governor. Tyre shown: 16x8-7."
 },
 {
  "name": "110cc Junior Utility Quad Bike",
  "bike": "Quad bikes",
  "bikes": [
   "Quad bikes"
  ],
  "fitment": "Quad bikes",
  "category": "Quad bikes",
  "price": 1,
  "image": "images/110cc-junior-utility-quad.jpg",
  "description": "Junior quad with 4-stroke automatic engine, push-button start and utility racks. Tyre shown: AT21x7-10."
 },
 {
  "name": "125cc Teen Sport Quad Bike",
  "bike": "Quad bikes",
  "bikes": [
   "Quad bikes"
  ],
  "fitment": "Quad bikes",
  "category": "Quad bikes",
  "price": 1,
  "image": "images/125cc-teen-sport-quad.jpg",
  "description": "Sport quad for teens. 4-stroke engine, hydraulic brakes, dual shocks and a rear rack."
 },
 {
  "name": "125cc Heavy-Duty Quad Bike",
  "bike": "Quad bikes",
  "bikes": [
   "Quad bikes"
  ],
  "fitment": "Quad bikes",
  "category": "Quad bikes",
  "price": 1,
  "image": "images/125cc-heavy-duty-quad.jpg",
  "description": "Full-size adult quad with high ground clearance and a rear carrier, for off-road utility use."
 }
]);
