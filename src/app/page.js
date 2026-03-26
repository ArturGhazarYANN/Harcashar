'use client';

import { Sandbox } from "@vercel/sandbox";
import styles from './page.module.css';
import { useEffect, useState } from 'react';

const sandbox = await Sandbox.create();
// HARCERI DATABASE
const quizzes = {
  Պատմություն: {
    '7': [
      {
        question: `Ո՞վ է ստեղծել հայկական այբուբենը։`,
        answers: [
          `Մովսես Խորենացի`,
          `Մեսրոպ Մաշտոց`,
          `Տիգրան Մեծ`,
          `Անանիա Շիրակացի`,
        ],
        correctAnswer: `Մեսրոպ Մաշտոց`,
        point: 4,
      },
      {
        question: `Ո՞ր թվականին է ստեղծվել հայկական այբուբենը։`,
        answers: [`301`, `387`, `405`, `451`],
        correctAnswer: `405`,
        point: 4,
      },
      {
        question: `Հայաստանը ո՞ր թվականին ընդունեց քրիստոնեությունը որպես պետական կրոն։`,
        answers: [`301`, `405`, `451`, `387`],
        correctAnswer: `301`,
        point: 4,
      },
      {
        question: `Ո՞վ էր Տիգրան Մեծը։`,
        answers: [`Թագավոր`, `Պատմիչ`, `Գիտնական`, `Զորավար`],
        correctAnswer: `Թագավոր`,
        point: 4,
      },
      {
        question: `Ո՞րն է Հայաստանի մայրաքաղաքը։`,
        answers: [`Գյումրի`, `Երևան`, `Վանաձոր`, `Կապան`],
        correctAnswer: `Երևան`,
        point: 4,
      },
      {
        question: `Ո՞վ է համարվում «Հայ պատմության հայր»։`,
        answers: [
          `Մեսրոպ Մաշտոց`,
          `Եղիշե`,
          `Մովսես Խորենացի`,
          `Դավիթ Անհաղթ`,
        ],
        correctAnswer: `Մովսես Խորենացի`,
        point: 4,
      },
      {
        question: `Ո՞ր լեռն է համարվում հայ ժողովրդի սրբազան խորհրդանիշը։`,
        answers: [`Արագած`, `Արարատ`, `Աժդահակ`, `Կապուտջուղ`],
        correctAnswer: `Արարատ`,
        point: 4,
      },
      {
        question: `Ո՞ր թագավորական տոհմին էր պատկանում Տիգրան Մեծը։`,
        answers: [`Բագրատունի`, `Արտաշեսյան`, `Արշակունի`, `Ռուբինյան`],
        correctAnswer: `Արտաշեսյան`,
        point: 4,
      },
      {
        question: `Ո՞վ էր Վարդան Մամիկոնյանը։`,
        answers: [`Թագավոր`, `Սպարապետ`, `Կաթողիկոս`, `Մատենագիր`],
        correctAnswer: `Սպարապետ`,
        point: 4,
      },
      {
        question: `Ո՞ր ճակատամարտն է կապված 451 թվականի հետ։`,
        answers: [
          `Ավարայրի ճակատամարտ`,
          `Սարդարապատի ճակատամարտ`,
          `Բաշ-Ապարանի ճակատամարտ`,
          `Ղարաքիլիսայի ճակատամարտ`,
        ],
        correctAnswer: `Ավարայրի ճակատամարտ`,
        point: 4,
      },
    ],
    '8': [
      {
        question: `Ո՞ր թագավորի օրոք Հայաստանը հասավ իր հզորության գագաթնակետին։`,
        answers: [`Արտաշես I`, `Տիգրան Մեծ`, `Արշակ II`, `Պապ թագավոր`],
        correctAnswer: `Տիգրան Մեծ`,
        point: 4,
      },
      {
        question: `Տիգրան Մեծի տերությունը ո՞ր ծովից մինչև ո՞ր ծովն էր ձգվում։`,
        answers: [
          `Սև ծովից մինչև Կասպից ծով`,
          `Կասպից ծովից մինչև Պարսից ծոց`,
          `Կասպից ծովից մինչև Միջերկրական ծով`,
          `Սև ծովից մինչև Կարմիր ծով`,
        ],
        correctAnswer: `Կասպից ծովից մինչև Միջերկրական ծով`,
        point: 4,
      },
      {
        question: `Ո՞վ հիմնեց Արտաշատ քաղաքը։`,
        answers: [`Տիգրան Մեծ`, `Արտաշես I`, `Տրդատ III`, `Արշակ I`],
        correctAnswer: `Արտաշես I`,
        point: 4,
      },
      {
        question: `Ո՞ր տոհմն է իշխել Հայաստանում արշակունիների ժամանակաշրջանում։`,
        answers: [`Արշակունի`, `Բագրատունի`, `Արտաշեսյան`, `Երվանդունի`],
        correctAnswer: `Արշակունի`,
        point: 4,
      },
      {
        question: `Ո՞ր քաղաքն էր Տիգրան Մեծի կառուցած մայրաքաղաքը։`,
        answers: [`Արմավիր`, `Դվին`, `Տիգրանակերտ`, `Վան`],
        correctAnswer: `Տիգրանակերտ`,
        point: 4,
      },
      {
        question: `Ո՞վ էր Գրիգոր Լուսավորիչը։`,
        answers: [`Թագավոր`, `Քահանայապետ`, `Հայոց առաջին կաթողիկոս`, `Զորավար`],
        correctAnswer: `Հայոց առաջին կաթողիկոս`,
        point: 4,
      },
      {
        question: `Ո՞ր թվականին բաժանվեց Մեծ Հայքի թագավորությունը Հռոմի և Պարսկաստանի միջև։`,
        answers: [`301`, `387`, `405`, `451`],
        correctAnswer: `387`,
        point: 4,
      },
      {
        question: `Ո՞ր պատմիչն է գրել «Հայոց պատմություն» աշխատությունը։`,
        answers: [`Եղիշե`, `Փավստոս Բուզանդ`, `Մովսես Խորենացի`, `Սեբեոս`],
        correctAnswer: `Մովսես Խորենացի`,
        point: 4,
      },
      {
        question: `Հայաստանում ո՞ր քաղաքն է եղել Բագրատունիների մայրաքաղաքը։`,
        answers: [`Դվին`, `Անի`, `Վան`, `Արտաշատ`],
        correctAnswer: `Անի`,
        point: 4,
      },
      {
        question: `Ինչպե՞ս էին կոչվում Հայաստանի անկախության վերականգնման համար պայքարող զինվորական ուժերը 5-րդ դարում։`,
        answers: [`Նախարարներ`, `Ազատանիներ`, `Վարդանանք`, `Մարզպաններ`],
        correctAnswer: `Վարդանանք`,
        point: 4,
      },
    ],
    '9': [
      {
        question: `Ո՞ր թվականին տեղի ունեցավ Հայոց ցեղասպանությունը։`,
        answers: [`1895`, `1915`, `1918`, `1920`],
        correctAnswer: `1915`,
        point: 4,
      },
      {
        question: `Ո՞ր թվականին հռչակվեց Հայաստանի Առաջին Հանրապետությունը։`,
        answers: [`1915`, `1917`, `1918`, `1921`],
        correctAnswer: `1918`,
        point: 4,
      },
      {
        question: `Ո՞ր ճակատամարտն է կապված 1918 թվականի մայիսի հետ։`,
        answers: [`Ավարայր`, `Սարդարապատ`, `Արցախյան`, `Անիի`],
        correctAnswer: `Սարդարապատ`,
        point: 4,
      },
      {
        question: `Ո՞վ էր Հայաստանի Առաջին Հանրապետության առաջին վարչապետը։`,
        answers: [
          `Հովհաննես Քաջազնունի`,
          `Արամ Մանուկյան`,
          `Ալեքսանդր Խատիսյան`,
          `Սիմոն Վրացյան`,
        ],
        correctAnswer: `Հովհաննես Քաջազնունի`,
        point: 4,
      },
      {
        question: `Ե՞րբ ստեղծվեց Հայկական ԽՍՀ-ն։`,
        answers: [`1918`, `1920`, `1921`, `1936`],
        correctAnswer: `1920`,
        point: 4,
      },
      {
        question: `Ո՞ր թվականին Հայաստանը վերականգնեց անկախությունը։`,
        answers: [`1988`, `1990`, `1991`, `1995`],
        correctAnswer: `1991`,
        point: 4,
      },
      {
        question: `Ի՞նչ էր Մայիսյան հերոսամարտերի հիմնական արդյունքը։`,
        answers: [
          `Հայաստանի անկախ պետականության պահպանում`,
          `Հայաստանի բաժանում`,
          `Օսմանյան հաղթանակ`,
          `Խաղաղ պայմանագիր`,
        ],
        correctAnswer: `Հայաստանի անկախ պետականության պահպանում`,
        point: 4,
      },
      {
        question: `Ո՞ր քաղաքում է գտնվում Հայոց ցեղասպանության հուշահամալիրը։`,
        answers: [`Գյումրի`, `Վանաձոր`, `Երևան`, `Էջմիածին`],
        correctAnswer: `Երևան`,
        point: 4,
      },
      {
        question: `Ո՞ր շարժումն սկսվեց 1988 թվականին Հայաստանում։`,
        answers: [
          `Արցախյան շարժում`,
          `Սասունցիների ապստամբություն`,
          `Մայիսյան ապստամբություն`,
          `Սեպտեմբերյան շարժում`,
        ],
        correctAnswer: `Արցախյան շարժում`,
        point: 4,
      },
      {
        question: `Հայաստանի Հանրապետության պետական խորհրդանիշներից ո՞րն է կապվում 1991 թվականի անկախության հետ։`,
        answers: [`Նոր դրոշ`, `Նոր մայրաքաղաք`, `Նոր լեզու`, `Նոր այբուբեն`],
        correctAnswer: `Նոր դրոշ`,
        point: 4,
      },
    ],
  },

  Աշխարհագրություն: {
    '7': [
      {
        question: `Ո՞րն է Հայաստանի ամենաերկար գետը։`,
        answers: [`Հրազդան`, `Արաքս`, `Դեբեդ`, `Ախուրյան`],
        correctAnswer: `Արաքս`,
        point: 4,
      },
      {
        question: `Ո՞րն է Հայաստանի ամենամեծ լիճը։`,
        answers: [`Արփի`, `Սևան`, `Ակնա`, `Քարի լիճ`],
        correctAnswer: `Սևան`,
        point: 4,
      },
      {
        question: `Հայաստանի մայրաքաղաքը ո՞րն է։`,
        answers: [`Գյումրի`, `Երևան`, `Կապան`, `Արտաշատ`],
        correctAnswer: `Երևան`,
        point: 4,
      },
      {
        question: `Ո՞ր լեռն է Հայաստանի ամենաբարձրը։`,
        answers: [`Աժդահակ`, `Արագած`, `Արա`, `Թեղենիս`],
        correctAnswer: `Արագած`,
        point: 4,
      },
      {
        question: `Հայաստանը ծով ունի՞։`,
        answers: [`Այո`, `Ոչ`, `Միայն լիճ`, `Միայն գետ`],
        correctAnswer: `Ոչ`,
        point: 4,
      },
      {
        question: `Ո՞ր մայրցամաքում է գտնվում Հայաստանը։`,
        answers: [`Եվրոպա`, `Ասիա`, `Աֆրիկա`, `Ավստրալիա`],
        correctAnswer: `Ասիա`,
        point: 4,
      },
      {
        question: `Ո՞ր երկիրն է Հայաստանի հարևանը։`,
        answers: [`Ֆրանսիա`, `Վրաստան`, `Գերմանիա`, `Եգիպտոս`],
        correctAnswer: `Վրաստան`,
        point: 4,
      },
      {
        question: `Ո՞րն է աշխարհի ամենամեծ օվկիանոսը։`,
        answers: [`Ատլանտյան`, `Հնդկական`, `Խաղաղ`, `Հյուսիսային սառուցյալ`],
        correctAnswer: `Խաղաղ`,
        point: 4,
      },
      {
        question: `Ի՞նչ է գլոբուսը։`,
        answers: [
          `Երկրի փոքրացված մոդել`,
          `Քարտեզ`,
          `Աստղադիտակ`,
          `Չափման սարք`,
        ],
        correctAnswer: `Երկրի փոքրացված մոդել`,
        point: 4,
      },
      {
        question: `Ո՞րն է աշխարհի ամենաերկար գետը։`,
        answers: [`Ամազոն`, `Նեղոս`, `Միսիսիպի`, `Յանցզի`],
        correctAnswer: `Նեղոս`,
        point: 4,
      },
    ],
    '8': [
      {
        question: `Ի՞նչ է մթնոլորտը։`,
        answers: [
          `Երկրի ջրային շերտը`,
          `Երկրի օդային շերտը`,
          `Երկրի քարային շերտը`,
          `Երկրի միջուկը`,
        ],
        correctAnswer: `Երկրի օդային շերտը`,
        point: 4,
      },
      {
        question: `Ո՞րն է ամենախոշոր մայրցամաքը։`,
        answers: [`Եվրոպա`, `Աֆրիկա`, `Եվրասիա`, `Հարավային Ամերիկա`],
        correctAnswer: `Եվրասիա`,
        point: 4,
      },
      {
        question: `Ի՞նչ է կլիման։`,
        answers: [
          `Օրվա եղանակը`,
          `Երկար ժամանակահատվածի եղանակային պայմանների ընդհանուր պատկերը`,
          `Միայն տեղումները`,
          `Միայն քամին`,
        ],
        correctAnswer: `Երկար ժամանակահատվածի եղանակային պայմանների ընդհանուր պատկերը`,
        point: 4,
      },
      {
        question: `Ո՞ր գազն է առավել շատ մթնոլորտում։`,
        answers: [`Թթվածին`, `Ազոտ`, `Ածխաթթու գազ`, `Ջրածին`],
        correctAnswer: `Ազոտ`,
        point: 4,
      },
      {
        question: `Քարտեզի մասշտաբը ինչի՞ համար է պետք։`,
        answers: [
          `Գույները որոշելու`,
          `Հեռավորությունները հասկանալու`,
          `Բարձրությունը չափելու`,
          `Լեզուն փոխելու`,
        ],
        correctAnswer: `Հեռավորությունները հասկանալու`,
        point: 4,
      },
      {
        question: `Ո՞րն է աշխարհի ամենաբարձր լեռը։`,
        answers: [`Արարատ`, `Էվերեստ`, `Արագած`, `Էլբրուս`],
        correctAnswer: `Էվերեստ`,
        point: 4,
      },
      {
        question: `Ո՞ր օվկիանոսն է ամենափոքրը։`,
        answers: [
          `Ատլանտյան`,
          `Հնդկական`,
          `Հյուսիսային սառուցյալ`,
          `Խաղաղ`,
        ],
        correctAnswer: `Հյուսիսային սառուցյալ`,
        point: 4,
      },
      {
        question: `Ի՞նչ է բնակչության խտությունը։`,
        answers: [
          `Երկրի բարձրությունը`,
          `Մարդկանց թիվը տվյալ տարածքում`,
          `Տների քանակը`,
          `Քաղաքների քանակը`,
        ],
        correctAnswer: `Մարդկանց թիվը տվյալ տարածքում`,
        point: 4,
      },
      {
        question: `Ո՞ր գոտիներում է առավել շատ շոգ լինում։`,
        answers: [`Բևեռային`, `Չափավոր`, `Արևադարձային`, `Լեռնային`],
        correctAnswer: `Արևադարձային`,
        point: 4,
      },
      {
        question: `Ի՞նչ է ռելիեֆը։`,
        answers: [
          `Երկրի մակերևույթի ձևերի ամբողջությունը`,
          `Միայն լեռները`,
          `Միայն գետերը`,
          `Միայն հարթավայրերը`,
        ],
        correctAnswer: `Երկրի մակերևույթի ձևերի ամբողջությունը`,
        point: 4,
      },
    ],
    '9': [
      {
        question: `Ո՞րն է Հայաստանի ամենաբարձր լեռնագագաթը։`,
        answers: [`Աժդահակ`, `Արագած`, `Թեղենիս`, `Կապուտջուղ`],
        correctAnswer: `Արագած`,
        point: 4,
      },
      {
        question: `Հայաստանը ո՞ր կլիմայական գոտում է հիմնականում գտնվում։`,
        answers: [`Հասարակածային`, `Չափավոր`, `Արևադարձային`, `Բևեռային`],
        correctAnswer: `Չափավոր`,
        point: 4,
      },
      {
        question: `Ո՞ր մարզն է սահմանակցում Իրանին։`,
        answers: [`Լոռի`, `Սյունիք`, `Տավուշ`, `Շիրակ`],
        correctAnswer: `Սյունիք`,
        point: 4,
      },
      {
        question: `Ո՞ր գետն է հոսում Երևանի տարածքով։`,
        answers: [`Արաքս`, `Հրազդան`, `Դեբեդ`, `Ախուրյան`],
        correctAnswer: `Հրազդան`,
        point: 4,
      },
      {
        question: `Ի՞նչ է սեյսմիկ գոտին։`,
        answers: [
          `Ջրով հարուստ տարածք`,
          `Երկրաշարժերի ակտիվ տարածք`,
          `Անտառային տարածք`,
          `Անապատային տարածք`,
        ],
        correctAnswer: `Երկրաշարժերի ակտիվ տարածք`,
        point: 4,
      },
      {
        question: `Ո՞ր երկիրն է Հայաստանի արևմտյան հարևանը։`,
        answers: [`Իրան`, `Ադրբեջան`, `Թուրքիա`, `Վրաստան`],
        correctAnswer: `Թուրքիա`,
        point: 4,
      },
      {
        question: `Ո՞ր ոլորտն է զբաղվում քարտեզների կազմմամբ։`,
        answers: [
          `Կենսաբանություն`,
          `Քարտեզագրություն`,
          `Երկրաբանություն`,
          `Մաթեմատիկա`,
        ],
        correctAnswer: `Քարտեզագրություն`,
        point: 4,
      },
      {
        question: `Սևանա լիճը քաղցրահա՞մ է, թե՞ աղի։`,
        answers: [`Աղի`, `Քաղցրահամ`, `Կիսաաղի`, `Տաք ջրային`],
        correctAnswer: `Քաղցրահամ`,
        point: 4,
      },
      {
        question: `Ո՞ր բնական երևույթն է չափվում Ռիխտերի սանդղակով։`,
        answers: [`Քամի`, `Ջերմաստիճան`, `Երկրաշարժ`, `Անձրև`],
        correctAnswer: `Երկրաշարժ`,
        point: 4,
      },
      {
        question: `Ի՞նչ է ժամային գոտին։`,
        answers: [
          `Լեռնային տարածք`,
          `Տարածք, որտեղ ընդունված է միևնույն ժամանակը`,
          `Անտառային գոտի`,
          `Քամոտ շրջան`,
        ],
        correctAnswer: `Տարածք, որտեղ ընդունված է միևնույն ժամանակը`,
        point: 4,
      },
    ],
  },

  Մաթեմատիկա: {
    '7': [
      {
        question: `7 × 8 = ?`,
        answers: [`54`, `56`, `58`, `64`],
        correctAnswer: `56`,
        point: 4,
      },
      {
        question: `12 ÷ 3 = ?`,
        answers: [`2`, `3`, `4`, `6`],
        correctAnswer: `4`,
        point: 4,
      },
      {
        question: `5² = ?`,
        answers: [`10`, `15`, `20`, `25`],
        correctAnswer: `25`,
        point: 4,
      },
      {
        question: `10% of 100 = ?`,
        answers: [`5`, `10`, `20`, `50`],
        correctAnswer: `10`,
        point: 4,
      },
      {
        question: `3 × 4 × 2 = ?`,
        answers: [`12`, `24`, `18`, `20`],
        correctAnswer: `24`,
        point: 4,
      },
      {
        question: `100 - 25 = ?`,
        answers: [`70`, `75`, `80`, `85`],
        correctAnswer: `75`,
        point: 4,
      },
      {
        question: `15 ÷ 5 = ?`,
        answers: [`2`, `3`, `4`, `5`],
        correctAnswer: `3`,
        point: 4,
      },
      {
        question: `9 + 11 = ?`,
        answers: [`18`, `19`, `20`, `21`],
        correctAnswer: `20`,
        point: 4,
      },
      {
        question: `6 × 6 = ?`,
        answers: [`30`, `36`, `42`, `48`],
        correctAnswer: `36`,
        point: 4,
      },
      {
        question: `81 ÷ 9 = ?`,
        answers: [`7`, `8`, `9`, `10`],
        correctAnswer: `9`,
        point: 4,
      },
    ],
    '8': [
      {
        question: `(-5) + 8 = ?`,
        answers: [`3`, `-3`, `13`, `0`],
        correctAnswer: `3`,
        point: 4,
      },
      {
        question: `2x = 10, x = ?`,
        answers: [`2`, `5`, `10`, `20`],
        correctAnswer: `5`,
        point: 4,
      },
      {
        question: `3² + 4² = ?`,
        answers: [`7`, `12`, `25`, `49`],
        correctAnswer: `25`,
        point: 4,
      },
      {
        question: `1/2 + 1/2 = ?`,
        answers: [`1`, `2`, `1/2`, `0`],
        correctAnswer: `1`,
        point: 4,
      },
      {
        question: `0.5 × 10 = ?`,
        answers: [`2`, `5`, `10`, `50`],
        correctAnswer: `5`,
        point: 4,
      },
      {
        question: `4(x + 1) = 20, x = ?`,
        answers: [`3`, `4`, `5`, `6`],
        correctAnswer: `4`,
        point: 4,
      },
      {
        question: `25% of 200 = ?`,
        answers: [`25`, `40`, `50`, `75`],
        correctAnswer: `50`,
        point: 4,
      },
      {
        question: `√81 = ?`,
        answers: [`7`, `8`, `9`, `10`],
        correctAnswer: `9`,
        point: 4,
      },
      {
        question: `3/4 of 20 = ?`,
        answers: [`10`, `12`, `15`, `18`],
        correctAnswer: `15`,
        point: 4,
      },
      {
        question: `7x - 7 = 0, x = ?`,
        answers: [`0`, `1`, `7`, `-1`],
        correctAnswer: `1`,
        point: 4,
      },
    ],
    '9': [
      {
        question: `x² = 49, x = ?`,
        answers: [`7`, `-7`, `7 և -7`, `0`],
        correctAnswer: `7 և -7`,
        point: 4,
      },
      {
        question: `2x + 3 = 11, x = ?`,
        answers: [`2`, `3`, `4`, `5`],
        correctAnswer: `4`,
        point: 4,
      },
      {
        question: `sin 90° = ?`,
        answers: [`0`, `1`, `-1`, `1/2`],
        correctAnswer: `1`,
        point: 4,
      },
      {
        question: `5² - 3² = ?`,
        answers: [`8`, `16`, `25`, `34`],
        correctAnswer: `16`,
        point: 4,
      },
      {
        question: `| -12 | = ?`,
        answers: [`-12`, `12`, `0`, `1`],
        correctAnswer: `12`,
        point: 4,
      },
      {
        question: `Եթե a = 2, b = 3, ապա ab = ?`,
        answers: [`5`, `6`, `8`, `9`],
        correctAnswer: `6`,
        point: 4,
      },
      {
        question: `3x - 9 = 0, x = ?`,
        answers: [`1`, `2`, `3`, `4`],
        correctAnswer: `3`,
        point: 4,
      },
      {
        question: `π-ի մոտավոր արժեքը ո՞րն է։`,
        answers: [`2.14`, `3.14`, `4.13`, `3.41`],
        correctAnswer: `3.14`,
        point: 4,
      },
      {
        question: `10² = ?`,
        answers: [`10`, `20`, `100`, `1000`],
        correctAnswer: `100`,
        point: 4,
      },
      {
        question: `1.2 + 2.8 = ?`,
        answers: [`3`, `4`, `4.0`, `5`],
        correctAnswer: `4.0`,
        point: 4,
      },
    ],
  },

  Գրականություն: {
    '7': [
      {
        question: `Ո՞վ է գրել «Շունն ու կատուն» ստեղծագործությունը։`,
        answers: [
          `Հովհաննես Թումանյան`,
          `Ավետիք Իսահակյան`,
          `Եղիշե Չարենց`,
          `Դերենիկ Դեմիրճյան`,
        ],
        correctAnswer: `Հովհաննես Թումանյան`,
        point: 4,
      },
      {
        question: `Ո՞վ է հայ մեծ բանաստեղծներից մեկը։`,
        answers: [
          `Հովհաննես Թումանյան`,
          `Ալեքսանդր Պուշկին`,
          `Ուիլյամ Շեքսպիր`,
          `Գյոթե`,
        ],
        correctAnswer: `Հովհաննես Թումանյան`,
        point: 4,
      },
      {
        question: `Ի՞նչ է առակը։`,
        answers: [
          `Կարճ ուսուցողական ստեղծագործություն`,
          `Երկար վեպ`,
          `Գիտական հոդված`,
          `Պիես`,
        ],
        correctAnswer: `Կարճ ուսուցողական ստեղծագործություն`,
        point: 4,
      },
      {
        question: `Ո՞րն է բանաստեղծության հիմնական հատկանիշը։`,
        answers: [
          `Ռիթմ և հանգ`,
          `Միայն երկխոսություն`,
          `Միայն փաստեր`,
          `Միայն նկարներ`,
        ],
        correctAnswer: `Ռիթմ և հանգ`,
        point: 4,
      },
      {
        question: `Ո՞վ է «Անուշ» պոեմի հեղինակը։`,
        answers: [
          `Հովհաննես Թումանյան`,
          `Ավետիք Իսահակյան`,
          `Պարույր Սևակ`,
          `Վահան Տերյան`,
        ],
        correctAnswer: `Հովհաննես Թումանյան`,
        point: 4,
      },
      {
        question: `Ի՞նչ է հեքիաթը։`,
        answers: [
          `Ժողովրդական կամ հեղինակային երևակայական պատմություն`,
          `Միայն իրական դեպք`,
          `Մաթեմատիկական խնդիր`,
          `Քարտեզ`,
        ],
        correctAnswer: `Ժողովրդական կամ հեղինակային երևակայական պատմություն`,
        point: 4,
      },
      {
        question: `Ո՞րն է գրական հերոսի բնութագրի մասը։`,
        answers: [
          `Արտաքին և ներքին գծեր`,
          `Միայն տարիքը`,
          `Միայն անունը`,
          `Միայն հագուստը`,
        ],
        correctAnswer: `Արտաքին և ներքին գծեր`,
        point: 4,
      },
      {
        question: `Ի՞նչ է հեղինակը փոխանցում ստեղծագործության միջոցով։`,
        answers: [
          `Միտք և զգացում`,
          `Միայն թվեր`,
          `Միայն օրենքներ`,
          `Միայն ամսաթվեր`,
        ],
        correctAnswer: `Միտք և զգացում`,
        point: 4,
      },
      {
        question: `Ո՞վ է գրել «Կիկոսի մահը»։`,
        answers: [
          `Հովհաննես Թումանյան`,
          `Ավետիք Իսահակյան`,
          `Վահան Տերյան`,
          `Նար-Դոս`,
        ],
        correctAnswer: `Հովհաննես Թումանյան`,
        point: 4,
      },
      {
        question: `Ի՞նչ է պատմվածքը։`,
        answers: [
          `Փոքրածավալ արձակ ստեղծագործություն`,
          `Երկար գիտական գիրք`,
          `Միայն բանաստեղծություն`,
          `Միայն առած`,
        ],
        correctAnswer: `Փոքրածավալ արձակ ստեղծագործություն`,
        point: 4,
      },
    ],
    '8': [
      {
        question: `Ո՞վ է «Աբու-Լալա Մահարի» պոեմի հեղինակը։`,
        answers: [
          `Ավետիք Իսահակյան`,
          `Հովհաննես Շիրազ`,
          `Եղիշե Չարենց`,
          `Վահան Տերյան`,
        ],
        correctAnswer: `Ավետիք Իսահակյան`,
        point: 4,
      },
      {
        question: `Ո՞վ է «Ես իմ անուշ Հայաստանի» բանաստեղծության հեղինակը։`,
        answers: [
          `Եղիշե Չարենց`,
          `Վահան Տերյան`,
          `Պարույր Սևակ`,
          `Հովհաննես Թումանյան`,
        ],
        correctAnswer: `Եղիշե Չարենց`,
        point: 4,
      },
      {
        question: `Ի՞նչ է փոխաբերությունը։`,
        answers: [
          `Պատկերավոր արտահայտություն`,
          `Թվաբանական գործողություն`,
          `Պատմական փաստ`,
          `Քարտեզի մասշտաբ`,
        ],
        correctAnswer: `Պատկերավոր արտահայտություն`,
        point: 4,
      },
      {
        question: `Ի՞նչ է թեման գրական ստեղծագործության մեջ։`,
        answers: [
          `Գլխավոր նյութը կամ հարցը`,
          `Միայն վերնագիրը`,
          `Միայն հերոսի անունը`,
          `Միայն հեղինակի տարիքը`,
        ],
        correctAnswer: `Գլխավոր նյութը կամ հարցը`,
        point: 4,
      },
      {
        question: `Ի՞նչ է գաղափարը գրական ստեղծագործության մեջ։`,
        answers: [
          `Հիմնական միտքը`,
          `Միայն կերպարի անունը`,
          `Միայն դեպքի վայրը`,
          `Միայն խոսքի ձևը`,
        ],
        correctAnswer: `Հիմնական միտքը`,
        point: 4,
      },
      {
        question: `Ո՞վ է «Հայոց լեռներում» բանաստեղծության հեղինակը։`,
        answers: [
          `Ավետիք Իսահակյան`,
          `Վահան Տերյան`,
          `Պարույր Սևակ`,
          `Հովհաննես Շիրազ`,
        ],
        correctAnswer: `Ավետիք Իսահակյան`,
        point: 4,
      },
      {
        question: `Ի՞նչ է հերոսի ներքին խոսքը։`,
        answers: [
          `Հերոսի մտքերը`,
          `Հերոսի հագուստը`,
          `Հեղինակի անունը`,
          `Տեքստի վերնագիրը`,
        ],
        correctAnswer: `Հերոսի մտքերը`,
        point: 4,
      },
      {
        question: `Ի՞նչ է սյուժեն։`,
        answers: [
          `Դեպքերի զարգացումը ստեղծագործության մեջ`,
          `Միայն վերջաբանը`,
          `Միայն առաջին նախադասությունը`,
          `Միայն բնապատկերը`,
        ],
        correctAnswer: `Դեպքերի զարգացումը ստեղծագործության մեջ`,
        point: 4,
      },
      {
        question: `Վահան Տերյանը հիմնականում ի՞նչ ժանրում է ստեղծագործել։`,
        answers: [`Բանաստեղծություն`, `Դրամա`, `Վեպ`, `Էպոս`],
        correctAnswer: `Բանաստեղծություն`,
        point: 4,
      },
      {
        question: `Ի՞նչ է բնապատկերը գրականության մեջ։`,
        answers: [
          `Բնության նկարագրություն`,
          `Միայն մարդու դիմանկար`,
          `Միայն փաստաթուղթ`,
          `Միայն ժամանակի նշում`,
        ],
        correctAnswer: `Բնության նկարագրություն`,
        point: 4,
      },
    ],
    '9': [
      {
        question: `Ո՞վ է «Անլռելի զանգակատուն» պոեմի հեղինակը։`,
        answers: [
          `Պարույր Սևակ`,
          `Եղիշե Չարենց`,
          `Հովհաննես Շիրազ`,
          `Ավետիք Իսահակյան`,
        ],
        correctAnswer: `Պարույր Սևակ`,
        point: 4,
      },
      {
        question: `Ո՞վ է «Դանիել Վարուժան» գրողի իրական անունը։`,
        answers: [
          `Դանիել Չպուգքյարյան`,
          `Սողոմոն Սողոմոնյան`,
          `Գևորգ Սողոմոնյան`,
          `Հակոբ Մելիք-Հակոբյան`,
        ],
        correctAnswer: `Դանիել Չպուգքյարյան`,
        point: 4,
      },
      {
        question: `Ո՞ր ժանրին է պատկանում վեպը։`,
        answers: [`Արձակ`, `Քնարերգություն`, `Դրամա`, `Առակ`],
        correctAnswer: `Արձակ`,
        point: 4,
      },
      {
        question: `Ի՞նչ է հակադրությունը գրականության մեջ։`,
        answers: [
          `Երկու հակադիր պատկերների կամ մտքերի համադրում`,
          `Միայն հանգ`,
          `Միայն վերնագիր`,
          `Միայն հեղինակային ստորագրություն`,
        ],
        correctAnswer: `Երկու հակադիր պատկերների կամ մտքերի համադրում`,
        point: 4,
      },
      {
        question: `Ո՞վ է «Սամվել» վեպի հեղինակը։`,
        answers: [`Րաֆֆի`, `Նար-Դոս`, `Դերենիկ Դեմիրճյան`, `Պերճ Պռոշյան`],
        correctAnswer: `Րաֆֆի`,
        point: 4,
      },
      {
        question: `Ի՞նչ է կերպարը գրական ստեղծագործության մեջ։`,
        answers: [
          `Գործող անձ կամ պատկեր`,
          `Միայն հեղինակ`,
          `Միայն ընթերցող`,
          `Միայն նկարազարդում`,
        ],
        correctAnswer: `Գործող անձ կամ պատկեր`,
        point: 4,
      },
      {
        question: `Ո՞վ է «Մթնշաղի անուրջներ» ժողովածուի հեղինակը։`,
        answers: [
          `Վահան Տերյան`,
          `Եղիշե Չարենց`,
          `Պարույր Սևակ`,
          `Հովհաննես Շիրազ`,
        ],
        correctAnswer: `Վահան Տերյան`,
        point: 4,
      },
      {
        question: `Ի՞նչ է խոսքի ոճական երանգավորումը։`,
        answers: [
          `Բառերի արտահայտչական գույնը`,
          `Միայն ուղղագրությունը`,
          `Միայն էջի չափը`,
          `Միայն գրքի կազմը`,
        ],
        correctAnswer: `Բառերի արտահայտչական գույնը`,
        point: 4,
      },
      {
        question: `Ո՞վ է «Քաոս» վեպի հեղինակը։`,
        answers: [`Շիրվանզադե`, `Րաֆֆի`, `Նար-Դոս`, `Պռոշյան`],
        correctAnswer: `Շիրվանզադե`,
        point: 4,
      },
      {
        question: `Գրականության մեջ ի՞նչ է կոնֆլիկտը։`,
        answers: [
          `Հակասություն կերպարների, միջավայրի կամ մտքերի միջև`,
          `Միայն վերջաբան`,
          `Միայն նկարագրություն`,
          `Միայն վերնագիր`,
        ],
        correctAnswer: `Հակասություն կերպարների, միջավայրի կամ մտքերի միջև`,
        point: 4,
      },
    ],
  },

  Տրամաբանական: {
    '7': [
      {
        question: `If it's raining at midnight, is it possible to expect sunny weather in 72 hours?`,
        answers: [`Yes`, `No`, `Only if it's summer`, `Only if it's winter`],
        correctAnswer: `No`,
        point: 4,
      },
      {
        question: `How many months in a year have 28 days?`,
        answers: [`1`, `2`, `6`, `12`],
        correctAnswer: `12`,
        point: 4,
      },
      {
        question: `If you were born 10 years ago, how old would you be?`,
        answers: [`5`, `10`, `20`, `It depends`],
        correctAnswer: `10`,
        point: 4,
      },
      {
        question: `You have only one match. In a dark room there is a kerosene lamp, a stove, and a candle. What will you light first?`,
        answers: [`Kerosene lamp`, `Stove`, `Candle`, `The match`],
        correctAnswer: `The match`,
        point: 4,
      },
      {
        question: `Which clock shows the correct time twice a day?`,
        answers: [`Digital clock`, `Broken clock`, `Atomic clock`, `Stopwatch`],
        correctAnswer: `Broken clock`,
        point: 4,
      },
      {
        question: `On a square table, one corner was sawed off. How many corners does the table now have?`,
        answers: [`2`, `3`, `5`, `4`],
        correctAnswer: `5`,
        point: 4,
      },
      {
        question: `If you take 2 from 5 apples, how many do you have?`,
        answers: [`2`, `3`, `5`, `0`],
        correctAnswer: `2`,
        point: 4,
      },
      {
        question: `A bat and a ball cost $1.10 in total. The bat costs $1 more than the ball. How much does the ball cost?`,
        answers: [`$0.10`, `$0.05`, `$0.01`, `$0.50`],
        correctAnswer: `$0.05`,
        point: 4,
      },
      {
        question: `Which is heavier: 1 kg of iron or 1 kg of cotton?`,
        answers: [`Iron`, `Cotton`, `Same`, `Depends`],
        correctAnswer: `Same`,
        point: 4,
      },
      {
        question: `If you divide 30 by 1/2, what do you get?`,
        answers: [`15`, `30`, `60`, `10`],
        correctAnswer: `60`,
        point: 4,
      },
    ],
    '8': [
      {
        question: `If 5 machines make 5 items in 5 minutes, how long will 100 machines take to make 100 items?`,
        answers: [`100 minutes`, `20 minutes`, `5 minutes`, `1 minute`],
        correctAnswer: `5 minutes`,
        point: 4,
      },
      {
        question: `Which number comes next in the sequence: 2, 6, 12, 20, 30, ?`,
        answers: [`36`, `40`, `42`, `44`],
        correctAnswer: `42`,
        point: 4,
      },
      {
        question: `A farmer has 17 sheep. All but 9 run away. How many sheep are left?`,
        answers: [`8`, `9`, `17`, `0`],
        correctAnswer: `9`,
        point: 4,
      },
      {
        question: `If you pass the person in second place in a race, what place are you in?`,
        answers: [`First`, `Second`, `Third`, `Last`],
        correctAnswer: `Second`,
        point: 4,
      },
      {
        question: `If today is Monday, what day will it be after 100 days?`,
        answers: [`Tuesday`, `Wednesday`, `Thursday`, `Friday`],
        correctAnswer: `Wednesday`,
        point: 4,
      },
      {
        question: `What has keys but can't open locks?`,
        answers: [`Map`, `Piano`, `Book`, `Clock`],
        correctAnswer: `Piano`,
        point: 4,
      },
      {
        question: `What has to be broken before you can use it?`,
        answers: [`Glass`, `Egg`, `Stone`, `Door`],
        correctAnswer: `Egg`,
        point: 4,
      },
      {
        question: `What gets wetter the more it dries?`,
        answers: [`Water`, `Towel`, `Soap`, `Sun`],
        correctAnswer: `Towel`,
        point: 4,
      },
      {
        question: `What has a head and a tail but no body?`,
        answers: [`Snake`, `Coin`, `Fish`, `Bottle`],
        correctAnswer: `Coin`,
        point: 4,
      },
      {
        question: `What can travel around the world while staying in the same corner?`,
        answers: [`Stamp`, `Bird`, `Plane`, `Cloud`],
        correctAnswer: `Stamp`,
        point: 4,
      },
    ],
    '9': [
      {
        question: `Which comes once in a minute, twice in a moment, but never in a thousand years?`,
        answers: [`The letter M`, `The number 1`, `A second`, `A sound`],
        correctAnswer: `The letter M`,
        point: 4,
      },
      {
        question: `The more you take, the more you leave behind. What are they?`,
        answers: [`Coins`, `Footsteps`, `Books`, `Shadows`],
        correctAnswer: `Footsteps`,
        point: 4,
      },
      {
        question: `What begins with T, ends with T, and has T in it?`,
        answers: [`Tent`, `Teapot`, `Ticket`, `Toast`],
        correctAnswer: `Teapot`,
        point: 4,
      },
      {
        question: `What can fill a room but takes up no space?`,
        answers: [`Air`, `Light`, `Water`, `Heat`],
        correctAnswer: `Light`,
        point: 4,
      },
      {
        question: `What has one eye but cannot see?`,
        answers: [`Needle`, `Storm`, `Bird`, `Button`],
        correctAnswer: `Needle`,
        point: 4,
      },
      {
        question: `What has many teeth but cannot bite?`,
        answers: [`Dog`, `Comb`, `Shark`, `Key`],
        correctAnswer: `Comb`,
        point: 4,
      },
      {
        question: `What goes up but never comes down?`,
        answers: [`Smoke`, `Balloon`, `Age`, `Rain`],
        correctAnswer: `Age`,
        point: 4,
      },
      {
        question: `What has hands but cannot clap?`,
        answers: [`Clock`, `Robot`, `Tree`, `Shadow`],
        correctAnswer: `Clock`,
        point: 4,
      },
      {
        question: `What can you catch but not throw?`,
        answers: [`A ball`, `A cold`, `A stick`, `A coin`],
        correctAnswer: `A cold`,
        point: 4,
      },
      {
        question: `What kind of band never plays music?`,
        answers: [`Rock band`, `Rubber band`, `Jazz band`, `School band`],
        correctAnswer: `Rubber band`,
        point: 4,
      },
    ],
  },

  Խառը: {
    '7': [
      {
        question: `Ո՞վ է ստեղծել հայկական այբուբենը։`,
        answers: [
          `Մովսես Խորենացի`,
          `Մեսրոպ Մաշտոց`,
          `Տիգրան Մեծ`,
          `Անանիա Շիրակացի`,
        ],
        correctAnswer: `Մեսրոպ Մաշտոց`,
        point: 4,
      },
      {
        question: `Ո՞րն է Հայաստանի ամենամեծ լիճը։`,
        answers: [`Արփի`, `Սևան`, `Ակնա`, `Քարի լիճ`],
        correctAnswer: `Սևան`,
        point: 4,
      },
      {
        question: `7 × 8 = ?`,
        answers: [`54`, `56`, `58`, `64`],
        correctAnswer: `56`,
        point: 4,
      },
      {
        question: `Ո՞վ է գրել «Շունն ու կատուն» ստեղծագործությունը։`,
        answers: [
          `Հովհաննես Թումանյան`,
          `Ավետիք Իսահակյան`,
          `Եղիշե Չարենց`,
          `Դերենիկ Դեմիրճյան`,
        ],
        correctAnswer: `Հովհաննես Թումանյան`,
        point: 4,
      },
      {
        question: `How many months in a year have 28 days?`,
        answers: [`1`, `2`, `6`, `12`],
        correctAnswer: `12`,
        point: 4,
      },
      {
        question: `Հայաստանը երբ ընդունեց քրիստոնեությունը որպես պետական կրոն։`,
        answers: [`301`, `387`, `405`, `451`],
        correctAnswer: `301`,
        point: 4,
      },
      {
        question: `Ի՞նչ է գլոբուսը։`,
        answers: [
          `Երկրի փոքրացված մոդել`,
          `Քարտեզ`,
          `Աստղադիտակ`,
          `Չափման սարք`,
        ],
        correctAnswer: `Երկրի փոքրացված մոդել`,
        point: 4,
      },
      {
        question: `5² = ?`,
        answers: [`10`, `15`, `20`, `25`],
        correctAnswer: `25`,
        point: 4,
      },
      {
        question: `Ի՞նչ է առակը։`,
        answers: [
          `Կարճ ուսուցողական ստեղծագործություն`,
          `Երկար վեպ`,
          `Գիտական հոդված`,
          `Պիես`,
        ],
        correctAnswer: `Կարճ ուսուցողական ստեղծագործություն`,
        point: 4,
      },
      {
        question: `If you divide 30 by 1/2, what do you get?`,
        answers: [`15`, `30`, `60`, `10`],
        correctAnswer: `60`,
        point: 4,
      },
    ],
    '8': [
      {
        question: `Ո՞ր քաղաքն էր Տիգրան Մեծի կառուցած մայրաքաղաքը։`,
        answers: [`Արմավիր`, `Դվին`, `Տիգրանակերտ`, `Վան`],
        correctAnswer: `Տիգրանակերտ`,
        point: 4,
      },
      {
        question: `Ո՞րն է ամենախոշոր մայրցամաքը։`,
        answers: [`Եվրոպա`, `Աֆրիկա`, `Եվրասիա`, `Հարավային Ամերիկա`],
        correctAnswer: `Եվրասիա`,
        point: 4,
      },
      {
        question: `2x = 10, x = ?`,
        answers: [`2`, `5`, `10`, `20`],
        correctAnswer: `5`,
        point: 4,
      },
      {
        question: `Ո՞վ է «Ես իմ անուշ Հայաստանի» բանաստեղծության հեղինակը։`,
        answers: [
          `Եղիշե Չարենց`,
          `Վահան Տերյան`,
          `Պարույր Սևակ`,
          `Հովհաննես Թումանյան`,
        ],
        correctAnswer: `Եղիշե Չարենց`,
        point: 4,
      },
      {
        question: `What has to be broken before you can use it?`,
        answers: [`Glass`, `Egg`, `Stone`, `Door`],
        correctAnswer: `Egg`,
        point: 4,
      },
      {
        question: `Ո՞ր թվականին բաժանվեց Մեծ Հայքի թագավորությունը Հռոմի և Պարսկաստանի միջև։`,
        answers: [`301`, `387`, `405`, `451`],
        correctAnswer: `387`,
        point: 4,
      },
      {
        question: `Ի՞նչ է կլիման։`,
        answers: [
          `Օրվա եղանակը`,
          `Երկար ժամանակահատվածի եղանակային պայմանների ընդհանուր պատկերը`,
          `Միայն տեղումները`,
          `Միայն քամին`,
        ],
        correctAnswer: `Երկար ժամանակահատվածի եղանակային պայմանների ընդհանուր պատկերը`,
        point: 4,
      },
      {
        question: `√81 = ?`,
        answers: [`7`, `8`, `9`, `10`],
        correctAnswer: `9`,
        point: 4,
      },
      {
        question: `Ի՞նչ է սյուժեն։`,
        answers: [
          `Դեպքերի զարգացումը ստեղծագործության մեջ`,
          `Միայն վերջաբանը`,
          `Միայն առաջին նախադասությունը`,
          `Միայն բնապատկերը`,
        ],
        correctAnswer: `Դեպքերի զարգացումը ստեղծագործության մեջ`,
        point: 4,
      },
      {
        question: `What gets wetter the more it dries?`,
        answers: [`Water`, `Towel`, `Soap`, `Sun`],
        correctAnswer: `Towel`,
        point: 4,
      },
    ],
    '9': [
      {
        question: `Ո՞ր թվականին հռչակվեց Հայաստանի Առաջին Հանրապետությունը։`,
        answers: [`1915`, `1917`, `1918`, `1921`],
        correctAnswer: `1918`,
        point: 4,
      },
      {
        question: `Ի՞նչ է սեյսմիկ գոտին։`,
        answers: [
          `Ջրով հարուստ տարածք`,
          `Երկրաշարժերի ակտիվ տարածք`,
          `Անտառային տարածք`,
          `Անապատային տարածք`,
        ],
        correctAnswer: `Երկրաշարժերի ակտիվ տարածք`,
        point: 4,
      },
      {
        question: `x² = 49, x = ?`,
        answers: [`7`, `-7`, `7 և -7`, `0`],
        correctAnswer: `7 և -7`,
        point: 4,
      },
      {
        question: `Ո՞վ է «Անլռելի զանգակատուն» պոեմի հեղինակը։`,
        answers: [
          `Պարույր Սևակ`,
          `Եղիշե Չարենց`,
          `Հովհաննես Շիրազ`,
          `Ավետիք Իսահակյան`,
        ],
        correctAnswer: `Պարույր Սևակ`,
        point: 4,
      },
      {
        question: `What can fill a room but takes up no space?`,
        answers: [`Air`, `Light`, `Water`, `Heat`],
        correctAnswer: `Light`,
        point: 4,
      },
      {
        question: `Ո՞ր թվականին Հայաստանը վերականգնեց անկախությունը։`,
        answers: [`1988`, `1990`, `1991`, `1995`],
        correctAnswer: `1991`,
        point: 4,
      },
      {
        question: `Սևանա լիճը քաղցրահա՞մ է, թե՞ աղի։`,
        answers: [`Աղի`, `Քաղցրահամ`, `Կիսաաղի`, `Տաք ջրային`],
        correctAnswer: `Քաղցրահամ`,
        point: 4,
      },
      {
        question: `π-ի մոտավոր արժեքը ո՞րն է։`,
        answers: [`2.14`, `3.14`, `4.13`, `3.41`],
        correctAnswer: `3.14`,
        point: 4,
      },
      {
        question: `Գրականության մեջ ի՞նչ է կոնֆլիկտը։`,
        answers: [
          `Հակասություն կերպարների, միջավայրի կամ մտքերի միջև`,
          `Միայն վերջաբան`,
          `Միայն նկարագրություն`,
          `Միայն վերնագիր`,
        ],
        correctAnswer: `Հակասություն կերպարների, միջավայրի կամ մտքերի միջև`,
        point: 4,
      },
      {
        question: `What goes up but never comes down?`,
        answers: [`Smoke`, `Balloon`, `Age`, `Rain`],
        correctAnswer: `Age`,
        point: 4,
      },
    ],
  },
};

export default function Home() {
  const [step, setStep] = useState('subject');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [selectedCustomTest, setSelectedCustomTest] = useState(null);

  const [Index, setIndex] = useState(0);
  const [ListAnswers, setListAnswers] = useState([]);
  const [QuantityAnswers, setQuantityAnswers] = useState({
    allPoint: 0,
    correct: 0,
    incorrect: 0,
    unanswered: 0,
  });

  const [customTests, setCustomTests] = useState([]);
  const [newTestTitle, setNewTestTitle] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswers, setNewAnswers] = useState(['', '', '', '']);
  const [newCorrectAnswer, setNewCorrectAnswer] = useState('');
  const [newPoint, setNewPoint] = useState(4);
  const [draftQuestions, setDraftQuestions] = useState([]);

  useEffect(() => {
    const savedTests = localStorage.getItem('customTests');
    if (savedTests) {
      setCustomTests(JSON.parse(savedTests));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('customTests', JSON.stringify(customTests));
  }, [customTests]);

  const containerAnswers = selectedCustomTest
    ? selectedCustomTest.questions
    : selectedSubject && selectedGrade
      ? quizzes[selectedSubject][selectedGrade]
      : [];

  function resetQuizState() {
    setIndex(0);
    setListAnswers([]);
    setQuantityAnswers({
      allPoint: 0,
      correct: 0,
      incorrect: 0,
      unanswered: 0,
    });
  }

  function resetCustomForm() {
    setNewTestTitle('');
    setNewQuestion('');
    setNewAnswers(['', '', '', '']);
    setNewCorrectAnswer('');
    setNewPoint(4);
    setDraftQuestions([]);
  }

  function chooseSubject(subject) {
    setSelectedSubject(subject);
    setSelectedGrade('');
    setSelectedCustomTest(null);
    resetQuizState();
    setStep('grade');
  }

  function chooseGrade(grade) {
    setSelectedGrade(grade);
    setSelectedCustomTest(null);
    resetQuizState();
    setStep('quiz');
  }

  function openCreateTest() {
    setSelectedCustomTest(null);
    setSelectedSubject('');
    setSelectedGrade('');
    resetQuizState();
    resetCustomForm();
    setStep('create-test');
  }

  function openMyTests() {
    setSelectedCustomTest(null);
    setSelectedSubject('');
    setSelectedGrade('');
    resetQuizState();
    setStep('my-tests');
  }

  function goToSubjects() {
    setSelectedCustomTest(null);
    setSelectedSubject('');
    setSelectedGrade('');
    resetQuizState();
    setStep('subject');
  }

  function addDraftQuestion() {
    if (!newQuestion.trim()) return;
    if (newAnswers.some(answer => !answer.trim())) return;
    if (!newCorrectAnswer.trim()) return;
    if (!newAnswers.includes(newCorrectAnswer)) return;

    const questionItem = {
      question: newQuestion,
      answers: [...newAnswers],
      correctAnswer: newCorrectAnswer,
      point: Number(newPoint) || 4,
    };

    setDraftQuestions([...draftQuestions, questionItem]);
    setNewQuestion('');
    setNewAnswers(['', '', '', '']);
    setNewCorrectAnswer('');
    setNewPoint(4);
  }

  function saveCustomTest() {
    if (!newTestTitle.trim() || draftQuestions.length === 0) return;

    const newTest = {
      id: Date.now(),
      title: newTestTitle,
      questions: [...draftQuestions],
    };

    setCustomTests([...customTests, newTest]);
    resetCustomForm();
    setStep('my-tests');
  }

  function openCustomTest(test) {
    setSelectedCustomTest(test);
    setSelectedSubject('');
    setSelectedGrade('');
    resetQuizState();
    setStep('quiz');
  }

  function deleteCustomTest(id) {
    setCustomTests(customTests.filter(test => test.id !== id));
  }

  function next() {
    if (ListAnswers.length === Index) {
      ListAnswers[Index] = {
        chusedAnswer: ``,
        correctAnswer: false,
        chusedAnswers: containerAnswers[Index].answers.map(element => {
          if (containerAnswers[Index].correctAnswer === element) {
            return (
              <div
                key={element}
                className={`${styles.notSelected} ${styles.correctAnswer}`}
              >
                {element}
              </div>
            );
          }
          return (
            <div key={element} className={styles.notSelected}>
              {element}
            </div>
          );
        }),
      };

      QuantityAnswers.unanswered = QuantityAnswers.unanswered + 1;
      setListAnswers([...ListAnswers]);
      setQuantityAnswers({
        ...QuantityAnswers,
      });
    }

    if (containerAnswers.length === Index + 1) {
      setQuantityAnswers(
        ListAnswers.reduce(
          (accumulator, _, i) => {
            if (ListAnswers[i].correctAnswer) {
              accumulator.allPoint =
                accumulator.allPoint + containerAnswers[i].point;
              accumulator.correct = accumulator.correct + 1;
            } else if (ListAnswers[i].chusedAnswer !== ``) {
              accumulator.incorrect = accumulator.incorrect + 1;
            }
            return accumulator;
          },
          {
            allPoint: 0,
            correct: 0,
            incorrect: 0,
            unanswered: QuantityAnswers.unanswered,
          },
        ),
      );
    }

    setIndex(Index + 1);
  }

  function back() {
    if (Index !== 0) {
      setIndex(Index - 1);
    }
  }

  function answer(e) {
    const correctAnswer =
      e.target.textContent === containerAnswers[Index].correctAnswer;

    ListAnswers[Index] = {
      chusedAnswer: e.target.textContent,
      correctAnswer,
      chusedAnswers: containerAnswers[Index].answers.map(element => {
        if (
          (correctAnswer && element === e.target.textContent) ||
          containerAnswers[Index].correctAnswer === element
        ) {
          return (
            <div
              key={element}
              className={`${styles.notSelected} ${styles.correctAnswer}`}
            >
              {element}
            </div>
          );
        }
        if (e.target.textContent === element) {
          return (
            <div
              key={element}
              className={`${styles.notSelected} ${styles.chusedAnswer}`}
            >
              {element}
            </div>
          );
        }
        return (
          <div key={element} className={styles.notSelected}>
            {element}
          </div>
        );
      }),
    };
    setListAnswers([...ListAnswers]);
  }

  if (step === 'subject') {
    return (
      <div className={styles.main}>
        <div className={styles.container}>
          <div className={styles.question}>Ընտրիր առարկան</div>
          <div className={styles.answers}>
            {Object.keys(quizzes).map(subject => (
              <div
                key={subject}
                className={styles.answer}
                onClick={() => chooseSubject(subject)}
              >
                {subject}
              </div>
            ))}
          </div>
          <div className={styles.buttonLayout}>
            <button className={styles.buttonBack} onClick={openMyTests}>
              Իմ թեստերը
            </button>
            <button className={styles.buttonNext} onClick={openCreateTest}>
              Ստեղծել թեստ
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'grade') {
    return (
      <div className={styles.main}>
        <div className={styles.container}>
          <div className={styles.question}>{selectedSubject}</div>
          <div className={styles.answers}>
            {Object.keys(quizzes[selectedSubject]).map(grade => (
              <div
                key={grade}
                className={styles.answer}
                onClick={() => chooseGrade(grade)}
              >
                {grade}րդ դասարան
              </div>
            ))}
          </div>
          <div className={styles.buttonLayout}>
            <button className={styles.buttonBack} onClick={goToSubjects}>
              back
            </button>
            <div></div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'create-test') {
    return (
      <div className={styles.main}>
        <div className={styles.container}>
          <div className={styles.question}>Ստեղծել նոր թեստ</div>

          <input
            className={styles.input}
            placeholder="Թեստի անունը"
            value={newTestTitle}
            onChange={e => setNewTestTitle(e.target.value)}
          />

          <input
            className={styles.input}
            placeholder="Հարց"
            value={newQuestion}
            onChange={e => setNewQuestion(e.target.value)}
          />

          {newAnswers.map((answer, index) => (
            <input
              key={index}
              className={styles.input}
              placeholder={`Պատասխան ${index + 1}`}
              value={answer}
              onChange={e => {
                const updated = [...newAnswers];
                updated[index] = e.target.value;
                setNewAnswers(updated);
              }}
            />
          ))}

          <input
            className={styles.input}
            placeholder="Ճիշտ պատասխանը"
            value={newCorrectAnswer}
            onChange={e => setNewCorrectAnswer(e.target.value)}
          />

          <input
            className={styles.input}
            type="number"
            placeholder="Միավոր"
            value={newPoint}
            onChange={e => setNewPoint(e.target.value)}
          />

          <div className={styles.buttonLayout}>
            <button className={styles.buttonBack} onClick={goToSubjects}>
              back
            </button>
            <button className={styles.buttonNext} onClick={addDraftQuestion}>
              add
            </button>
          </div>

          <div className={styles.point}>
            Ավելացված հարցեր՝ {draftQuestions.length}
          </div>

          <button className={styles.buttonNext} onClick={saveCustomTest}>
            save test
          </button>
        </div>
      </div>
    );
  }

if (step === 'my-tests') {
  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <div className={styles.question1}>Իմ թեստերը</div>

        {customTests.length === 0 ? (
          <div className={styles.emptyState}>Դեռ թեստ չկա</div>
        ) : (
          <div className={styles.testsList}>
            {customTests.map(test => (
              <div key={test.id} className={styles.testCard}>
                <div className={styles.testTitle}>{test.title}</div>

                <div className={styles.testMeta}>
                  Հարցերի քանակ՝ {test.questions.length}
                </div>

                <div className={styles.cardButtons}>
                  <button
                    className={styles.smallButton}
                    onClick={() => deleteCustomTest(test.id)}
                  >
                    delete
                  </button>

                  <button
                    className={styles.smallButton}
                    onClick={() => openCustomTest(test)}
                  >
                    start
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className={styles.bottomButtons}>
          <button className={styles.buttonBack} onClick={goToSubjects}>
            back
          </button>
          <button className={styles.buttonNext} onClick={openCreateTest}>
            create
          </button>
        </div>
      </div>
    </div>
  );
}

  return (
    <div className={styles.main}>
      <div className={styles.container}>
        {containerAnswers.length !== Index && containerAnswers.length > 0 && (
          <>
            <div className={styles.question}>
              {containerAnswers[Index].question}
            </div>
            <div className={styles.answers}>
              {containerAnswers[Index].answers.map(e => (
                <div
                  key={e}
                  className={`${styles.answer} ${
                    e === ListAnswers[Index]?.chusedAnswer
                      ? styles.chusedAnswer
                      : ''
                  }`}
                  onClick={answer}
                >
                  {e}
                </div>
              ))}
            </div>
            <div className={styles.buttonLayout}>
              <button className={styles.buttonBack} onClick={back}>
                back
              </button>
              <button className={styles.buttonNext} onClick={next}>
                {containerAnswers.length === Index + 1 ? `finish` : `next`}
              </button>
            </div>
          </>
        )}

        {containerAnswers.length === Index &&
          containerAnswers.length > 0 &&
          ListAnswers.map((e, i) => (
            <div key={i} className={styles.resultBlock}>
              <div className={styles.question}>
                {containerAnswers[i].question}
              </div>
              <div
                className={e.chusedAnswer ? styles.point : styles.unanswered}
              >{`point ${containerAnswers[i].point}`}</div>
              <div className={styles.answers}>{e.chusedAnswers}</div>
            </div>
          ))}

        {containerAnswers.length === Index && containerAnswers.length > 0 && (
          <>
            <div
              className={styles.point}
            >{`point ${QuantityAnswers.allPoint}`}</div>
            <div className={styles.point}>
              {`correct ${QuantityAnswers.correct}`}
            </div>
            <div className={styles.point}>
              {`incorrect ${QuantityAnswers.incorrect}`}
            </div>
            <div className={styles.point}>
              {`unanswered ${QuantityAnswers.unanswered}`}
            </div>

            <div className={styles.buttonLayout}>
              <button
                className={styles.buttonBack}
                onClick={() => {
                  if (selectedCustomTest) {
                    setSelectedCustomTest(null);
                    resetQuizState();
                    setStep('my-tests');
                  } else {
                    setSelectedGrade('');
                    resetQuizState();
                    setStep('grade');
                  }
                }}
              >
                back
              </button>
              <button className={styles.buttonNext} onClick={goToSubjects}>
                menu
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}



await sandbox.stop();