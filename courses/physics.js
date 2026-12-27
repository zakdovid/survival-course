// Physics: how things work. Outline only so far: every module is "being written". Starts at particles, then builds up.
// File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const U=[
 {t:"The smallest pieces",g:"Quarks, electrons and the other particles everything is made of, and the four forces.",L:[]},
 {t:"Atoms",g:"How particles build atoms, why the periodic table looks the way it does, light and energy levels.",L:[]},
 {t:"Molecules and materials",g:"Chemical bonds, why metals conduct and glass is clear, solids, liquids and gases.",L:[]},
 {t:"Energy and heat",g:"Energy, work, heat and why engines can’t be 100% efficient.",L:[]},
 {t:"Electricity and magnetism",g:"Current, voltage, motors, generators and the grid.",L:[]},
 {t:"Everyday machines",g:"How a fridge, a microwave, a phone and a car actually work.",L:[]}
];
return {id:"physics",icon:`<circle cx="12" cy="12" r="2" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" fill="none" stroke="currentColor" stroke-width="1.8"/>`,title:"Physics: how things work",blurb:"From the smallest particles up to the machines around you.",color:"#6b5785",modules:U,counts:[5,5,5,5,5,6]};
})());
