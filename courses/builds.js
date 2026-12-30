// PC and router builds. Watch a step, do it soon after, and learn faults from solved cases.
// File format is described in courses/README.md.
(window.COURSES=window.COURSES||[]).push((()=>{
const MC=[["Micro Center: Troubleshooting a new build that won’t POST","https://www.microcenter.com/tech_center/article/5715/how-to-troubleshoot-a-new-build-that-will-not-post"]];
const U=[
 {t:"Inside a computer: first fixes",g:"The parts that matter when it won’t show a picture.",L:[
  {t:"Fans spin, screen is black",s:MC,c:[
   {h:"Check the easy things first",b:["Monitor cable: if there’s a graphics card, plug into the card, not the motherboard ports. Monitor on the right input.","Power: both the motherboard cable and the CPU cable plugged in.","Memory: RAM seated fully. Still black? Try one stick at a time."],q:[["Why not the motherboard port?","With a graphics card installed, the picture usually comes out of the card."]]}
  ],Q:[
   {k:"order",q:"Order the checks",o:["Monitor cable and input","Motherboard and CPU power cables","Reseat the RAM","Try one RAM stick"],w:"Cheapest and most common first."},
   {q:"Graphics card installed, monitor in the motherboard port. Fix?",o:["Move the cable to the graphics card","Replace the monitor","Reinstall Windows"],a:0,w:"Plug into the card’s ports."},
   {q:"The CPU power socket near the top is empty. What happens?",o:["It won’t start properly","Nothing, it’s optional","Only the fans slow down"],a:0,w:"Micro Center lists the CPU power cable as a key check."}
  ]}
 ]},
 {t:"Old PC teardown",g:"Take an old desktop apart and name every part.",L:[]},
 {t:"Picking parts",g:"Compatibility, bottlenecks and building to a budget.",L:[]},
 {t:"The build",g:"Step by step assembly, first boot and BIOS.",L:[]},
 {t:"When it won’t start",g:"Solved fault cases, then new ones.",L:[]},
 {t:"Software setup",g:"Installing the OS, drivers, updates and stress testing.",L:[]},
 {t:"How networks work",g:"IP addresses, DHCP, DNS, Wi-Fi bands and what a router does.",L:[]},
 {t:"Your current router",g:"Settings, guest networks and security on the router you have.",L:[]},
 {t:"Flash a spare with OpenWrt",g:"On a spare router only.",L:[]},
 {t:"Optional: pfSense or OPNsense lab",g:"Build a firewall on an old PC.",L:[]}
];
// Optional tasks for outside the app: a side trip after their unit, and the Real life tab.
const REAL=[{id:"reseat-ram",was:"0-1",after:1,icon:"memory-stick",t:"Take the RAM out and put it back",m:"About 20 minutes",s:MC,x:["Use an old desktop. Shut it down and unplug the power cord","Open the side panel","Find the RAM: long thin sticks next to the CPU","Open the clips and pull one stick straight out","Push it back until the clips click","Close it up and boot"],ok:"it boots again.",safe:"Never open the power supply box. Don’t practice on the only computer you need."}];
return {id:"builds",short:"PC",icon:"cpu",title:"PC and router builds",blurb:"Build a PC, set up a home network and flash a router.",color:"#12b5cb", deep:"#0b7285",modules:U,real:REAL,counts:[1,4,4,6,5,4,5,4,4,4]};
})());
