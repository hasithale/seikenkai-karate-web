type Technique = readonly [direction: 'Forward' | 'Backward', technique: string];

const punch = ['Forward', 'Chudan Jun-zuki'] as const;
const ageUke = ['Backward', 'Jodan Age-uke'] as const;
const forwardAgeUke = ['Forward', ageUke[1]] as const;
const sotoUke = ['Forward', 'Chudan Soto-uke'] as const;
const uchiUke = ['Backward', 'Chudan Uchi-uke'] as const;
const shutoUke = ['Forward', 'Shuto-uke'] as const;
const maeGeri = ['Forward', 'Mae-geri'] as const;
const mawashiGeri = ['Forward', 'Mawashi-geri'] as const;
const keAge = ['Forward', 'Yoko Ke-age (Kiba-dachi), left/right'] as const;
const keKomi = ['Forward', 'Yoko Ke-komi (Kiba-dachi), left/right'] as const;
const ageCounter = ['Backward', 'Jodan Age-uke + Gyaku-zuki'] as const;
const sotoCounter = ['Forward', 'Chudan Soto-uke + Gyaku-zuki'] as const;
const uchiCounter = ['Backward', 'Chudan Uchi-uke + Gyaku-zuki'] as const;
const shutoNukite = ['Forward', 'Shuto-uke + Nukite (Kokutsu-dachi to Zenkutsu-dachi)'] as const;
const sotoEmpi = ['Forward', 'Chudan Soto-uke + Yoko Empi (Zenkutsu-dachi to Kiba-dachi)'] as const;
const advanced = [['Forward', 'Sambon Renzuki'], ageCounter, sotoEmpi, uchiCounter, shutoNukite, maeGeri, mawashiGeri, keAge, keKomi] as const;
const sentei = 'Sentei Kata — choose Bassai Dai, Kanku Dai, Jion or Empi.';
const jiyu = 'Jiyu Ippon Kumite (3 metres apart) — Jodan / Chudan / Mae-geri / Yoko Ke-komi / Mawashi-geri (right/one side).';

export const kyuGrading: { grade: string; kihon: readonly Technique[]; kata: string; kumite: string; examinerNote?: string }[] = [
  { grade: '10th to 9th Kyu', kihon: [punch, forwardAgeUke, sotoUke, maeGeri], kata: 'Kihon — count 20 (8 & 16).', kumite: 'Sanbon Kumite — Jodan / Chudan.' },
  { grade: '9th to 8th Kyu', kihon: [punch, forwardAgeUke, sotoUke, ['Forward', 'Gedan-barai'], shutoUke, maeGeri], kata: 'Heian Shodan — count 21 (9 & 17).', kumite: 'Gohon Kumite — Jodan / Chudan.', examinerNote: 'Examiners look predominantly for correct basic form.' },
  { grade: '8th to 7th Kyu', kihon: [punch, ageUke, sotoUke, uchiUke, shutoUke, maeGeri, keAge], kata: 'Heian Nidan — count 26 (11 & 26).', kumite: 'Gohon Kumite — Jodan / Chudan.' },
  { grade: '7th to 6th Kyu', kihon: [punch, ageCounter, sotoCounter, uchiUke, shutoUke, maeGeri, keAge, keKomi], kata: 'Heian Sandan — count 20 (10 & 20).', kumite: 'Kihon Ippon Kumite — Jodan / Chudan, left/right.' },
  { grade: '6th to 5th Kyu', kihon: [punch, ageCounter, sotoCounter, uchiCounter, shutoUke, maeGeri, keAge, keKomi], kata: 'Heian Yondan — count 27 (13 & 25).', kumite: 'Kihon Ippon Kumite — Jodan / Chudan / Mae-geri, left/right.', examinerNote: 'Examiners look for correct hip pivoting during renzoku-waza and a clear grasp of the hand techniques.' },
  { grade: '5th to 4th Kyu', kihon: [punch, ageCounter, sotoCounter, uchiCounter, shutoNukite, maeGeri, mawashiGeri, keAge, keKomi], kata: 'Heian Godan — count 23 (12 & 19).', kumite: 'Kihon Ippon Kumite — Jodan / Chudan / Mae-geri, left/right.' },
  { grade: '4th to 3rd Kyu', kihon: advanced, kata: 'Tekki Shodan — count 29 (15 & 29).', kumite: 'Kihon Ippon Kumite — Jodan / Chudan / Mae-geri / Yoko Ke-komi, left/right.', examinerNote: 'Examiners look for an appropriate degree of strength and sharpness in each technique across Kihon, Kata and Kumite.' },
  { grade: '3rd to 2nd Kyu', kihon: advanced, kata: sentei, kumite: jiyu },
  { grade: '2nd to 1st Kyu', kihon: [advanced[0], ageCounter, ['Forward', 'Chudan Soto-uke + Yoko Empi + Yoko Urakenuchi (Zenkutsu-dachi to Kiba-dachi)'], ...advanced.slice(3)], kata: sentei, kumite: jiyu, examinerNote: 'Examiners look for ease and naturalness of execution, speedy and powerful kime, and smooth, instantaneous, dynamic elasticity of delivery.' },
];
