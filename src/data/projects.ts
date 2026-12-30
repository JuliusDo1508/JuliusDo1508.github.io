export type Discipline = 'Robotics' | 'Fabrication' | 'Aerospace' | 'Simulation' | 'Electronics';
export type Media = {
  file:string;
  alt:string;
  caption:string;
  video?:boolean;
  render?:boolean;
  fit?:'contain'|'portrait';
};
export type Part = {
  heading:string;
  body:string[];
  gallery?:Media[];
  panel?:'thermal'|'pcb'|'rig'|'map'|'mass';
  note?:string;
};
export type Project = {
  slug:string;
  title:string;
  org:string;
  date:string;
  cover:string;
  alt:string;
  type?:'object'|'board'|'thermal'|'drawing';
  focus?:string;
  model?:string;
  blurb:string;
  lead:string;
  disciplines:Discipline[];
  tools:string;
  role:string;
  status:string;
  parts:Part[];
  credits?:string;
  sources?:[string,string][];
};
const photo=(file:string,alt:string,caption:string,fit?:Media['fit']):Media=>({file,alt,caption,fit});
const video=(file:string,alt:string,caption:string,fit?:Media['fit']):Media=>({file,alt,caption,video:true,fit});
const render=(file:string,alt:string,caption:string):Media=>({file,alt,caption,render:true});
const scr='Sooner Competitive Robotics';
export const seasons=[
 {date:'Fall 2025',label:'Joining the team',intro:'My first semester at the University of Oklahoma. I joined the robotics shop and started bringing parts of my own to the bench.'},
 {date:'Spring 2026',label:'Putting it to the test',intro:'A suspension that held its load in the shop taught me why the next test had to happen in motion.'},
 {date:'Fall 2026',label:'Designing for the shop',intro:'I came back from a summer in manufacturing thinking about the second setup, the next driver, and the person who has to reach a connector.'},
 {date:'Winter 2026',label:'Electronics on my desk',intro:'A four-layer PCB, a little orange squid, and three robots small enough to pick up with one hand.'}
];
export const chapters:Project[][]=[
[
{
 slug:'igvc-chassis',title:'IGVC chassis',org:scr,date:'Fall 2025',cover:'suspension',type:'object',
 alt:'Early CAD layout of the IGVC chassis with four outboard swerve modules',
 blurb:'Fitting four independently steering wheels under one autonomous robot.',
 lead:'I joined the mechanical team for Suspended Disbelief, our entry in the 2026 Intelligent Ground Vehicle Competition. The first problem I worked on was how to connect a moving wheel module to a rigid frame.',
 disciplines:['Robotics','Simulation'],tools:'SolidWorks · SolidWorks Simulation',role:'Mechanical team member',status:'Early chassis study',
 parts:[
  {heading:'Start at one corner',body:[
   'A swerve module can drive a wheel and turn it about a vertical axis. Four of them let the robot translate sideways while the chassis keeps pointing forward. They also put motors, gears, and a moving tire at each corner of the frame.',
   'I worked from the wheel inward. The module needed space to steer, the links needed a path through their travel, and the chassis still had to carry the payload. Putting all four corners in the same assembly made those constraints visible.'
  ],gallery:[render('swerve','CAD render of a swerve module, its plate, motors, and tire','One of the team’s drive modules, isolated from the chassis.'),video('stress','Screen recording of an early chassis study in SolidWorks','October 2025 · Early chassis assembly in SolidWorks.')]},
  {heading:'A frame for the next test',body:[
   'I used a static study to look at how suspension forces would reach the frame. That helped me decide where to look for bending. It left an important question open. Would the mount keep the wheel upright when the ground pushed back?',
   'That question became my four-bar suspension project. Our team documented both the prototype and the eventual change to direct mounts in the 2026 design report.'
  ],note:'The chassis above is an early CAD layout. The competition vehicle evolved during integration.'}
 ],credits:'Team vehicle and drivetrain by Sooner Competitive Robotics at OU. My work centered on the mechanical layout and suspension interface. Team reference — IGVC 2026 Design Report, mechanical design and §8.1.'
},
{
 slug:'squidward',title:'Squidward',org:'SCR · Texas Robot Combat',date:'December 2025',cover:'spinner',type:'object',model:'spinner',
 alt:'Studio rendering of the updated antweight robot with a vertical disk, belt drive, and orange front shield',
 blurb:'A one-pound combat robot built for the Texas Cup.',
 lead:'I took a belt-driven vertical spinner to the Texas Cup in December 2025. I called it Squidward. On a one-pound robot, even a thicker cover has to earn its place on the scale.',
 disciplines:['Robotics','Fabrication'],tools:'SolidWorks · 3D printing · RC electronics',role:'Design, wiring & build',status:'Built and competed',
 parts:[
  {heading:'From the scale to the arena',body:[
   'I packaged the drive motors, battery, electronics, and belt path in a printed chassis. The disk needed room to turn, but every opening around it exposed something behind it. I kept coming back to the front shield and the clearance around the belt.',
   'The weigh-in photo shows the black competition build. The orange and silver assembly above is a later design pass, with the cover and wheel assemblies separated in the exploded view.'
  ],gallery:[photo('scale','Black antweight robot sitting on a digital scale with its leads visible','Squidward on the scale before competition.','portrait'),photo('arena','Two small robots in the enclosed Texas Cup 2025 arena','Texas Robot Combat · Texas Cup, December 2025.','contain')]},
  {heading:'Revisiting the front end',body:[
   'After competing, I revisited the printed structure around the spinner, the drive layout, and the way the front pieces fit together. The CAD made it easier to isolate each change before committing to another print.',
   'That work eventually took me into Fusion, where the same disk became a workholding problem.'
  ],gallery:[photo('combat-cad','Blue and yellow CAD revision showing the disk supports, shield and side wheels','An earlier CAD revision beside the competition record.','contain')]}
 ],sources:[['Texas Cup event record','https://www.robotcombatevents.com/events/5538/competitions/6232'],['See the Fusion CAM study','/work/disk-cam/']]
},
{
 slug:'folding-pit',title:'A folding ball pit',org:'LoveWorks · ENGR 1413',date:'Fall 2025',cover:'sketch',type:'drawing',
 alt:'Pencil drawing from my design notebook showing folding panels and hinges',
 blurb:'A client brief, four adults, one doorway, and a $50 budget.',
 lead:'LoveWorks needed a ball pit large enough for four adults that could move from storage to an auditorium. My first drawing started with the doorway.',
 disciplines:['Fabrication'],tools:'Client interviews · Sketching · CAD',role:'Team concept development',status:'Design notebook',
 parts:[
  {heading:'The trip to storage',body:[
   'A wall that is easy to build in the auditorium can be impossible to carry out of it. I recorded the doorway, storage space, and setup constraints alongside the $50 budget, which excluded donated materials.',
   'Stacking gym mats was quick, but it left a weak joint at the corners. In the next sketch I moved toward hinged wall panels with foam at the base. The panels could fold for transport and open into a larger footprint.'
  ],gallery:[photo('brief','Handwritten engineering notebook page listing client requirements and constraints','My initial brief and design constraints.','contain'),photo('hinges','Final notebook sketch labeling the side panels, hinges and mat layout','My revised concept after the team review.','contain')]},
  {heading:'What I kept from that sketch',body:['The first drawing I want for a movable structure now is the one that shows how it gets into the room. That single view can change the material, the joints, and the order of assembly.']}
 ],credits:'University of Oklahoma, ENGR 1413 team project. Selections from my project notebook.'
}
],
[
{
 slug:'igvc-suspension',title:'Four-bar suspension',org:scr,date:'Fall 2025 – Spring 2026',cover:'prototype',focus:'50% 54%',
 alt:'Photograph of the assembled suspension links, wheel, shock and aluminum chassis in the SCR shop',
 blurb:'The prototype held a static load. Then we drove it.',
 lead:'I designed a parallel linkage to let each wheel move vertically while keeping the swerve module upright. We built it, loaded it, drove it, and took it off the competition robot.',
 disciplines:['Robotics','Fabrication','Simulation'],tools:'SolidWorks · FEA · Shop testing',role:'Linkage design & integration',status:'Prototype tested',
 parts:[
  {heading:'Four links and a spring',body:[
   'I wanted the suspension to absorb a bump without changing the angle of the wheel. In a side view, equal-length links form a parallelogram. As the arms swing, the outboard plate stays parallel to the chassis mount.',
   'We used four five-inch steel links with ¼-28 threads and ball-joint rod ends. A spring and damper spanned 170 mm between the mounting eyes. The rod ends made it easy to assemble the linkage without binding.'
  ],panel:'rig'},
  {heading:'The extra freedom was real',body:[
   'The prototype carried a static load in the shop. Once the chassis moved, the swerve module could pitch. The ball joints allowed rotation outside the plane of my drawing, and the tire could lose contact with the ground.',
   'The distinction mattered. A shock can resist movement along its axis. It cannot constrain a rotation that the joints leave free.'
  ],gallery:[video('joint','Close-up of the swerve module, shock mount and threaded links','A closer look at a corner of the prototype.','portrait'),video('workshop','Team members loading the assembled aluminum frame in the workshop','The shop load test. The frame could carry weight while stationary.')]},
  {heading:'The decision before competition',body:[
   'We direct-mounted the swerve modules to restore consistent wheel contact. That gave the team a dependable platform for autonomous testing before IGVC.',
   'If I did this again, I would build a one-corner fixture first. I would lock the chassis end, apply vertical and side loads at the tire, and measure unwanted rotation before machining the other three sets.'
  ],gallery:[video('field','The SCR team moving the rolling chassis over outdoor ground after dark','Team field footage from the 2026 development cycle.')] }
 ],credits:'Sooner Competitive Robotics, Suspended Disbelief. The hardware and tests were a team effort. Geometry and the integration decision are documented in the IGVC 2026 Design Report, pp. 5 and 19.'
},
{
 slug:'fuselage',title:'DBF fuselage',org:'OU Design/Build/Fly',date:'2025–26 season',cover:'tarmac',focus:'50% 57%',
 alt:'The team’s silver and red model aircraft on the tarmac with its shark-mouth nose',
 blurb:'Following the loads through the body of a competition aircraft.',
 lead:'I worked on fuselage design and structural analysis for OU’s Design/Build/Fly aircraft. Opening up the CAD assembly showed how much of the design was hidden under the skin.',
 disciplines:['Aerospace','Simulation'],tools:'SolidWorks · SolidWorks Simulation',role:'Fuselage & structural study',status:'Team aircraft',
 parts:[
  {heading:'Look inside the airframe',body:[
   'The fuselage carries the parts that make the aircraft useful. The wing and landing gear also put forces into it at very specific points. I worked with the assembly and studied how those forces traveled through the structure.',
   'For the finite element study, the important choices were where to apply each load and how to represent the supports. A large stress near a fixed boundary is a reason to inspect the fixture assumptions before changing the airframe.'
  ],gallery:[photo('plane-cad','Team aircraft CAD assembly with the wing and external skin hidden to show the fuselage internals','Fuselage packaging in the team model.','contain')]},
  {heading:'From CAD to the flight line',body:['I like being able to compare a cutaway with the finished silhouette. On the tarmac the fuselage reads as one continuous shape. In the model it is a series of joints, load paths, and places a teammate needs to reach.']}
 ],credits:'Aircraft and field photography by the OU Design/Build/Fly team. My contribution focused on the fuselage and analysis.'
},
{
 slug:'tilt-rotor',title:'Tilt-rotor mechanism',org:'University of Oklahoma',date:'Spring 2026',cover:'tilt',type:'object',model:'tilt',
 alt:'Three-arm rotor layout with a movable orange motor mount, central frame and black propellers',
 blurb:'A moving motor mount, from the hinge axis to the servo envelope.',
 lead:'A motor mount is straightforward until the motor has to turn while it is producing thrust. I studied the hinge and servo arrangement for a tilt-rotor multicopter.',
 disciplines:['Aerospace','Robotics','Simulation'],tools:'SolidWorks Motion · FEA · Ansys',role:'Mechanism design & analysis',status:'CAD and simulation',
 parts:[
  {heading:'Sweep the whole motion',body:[
   'I started with a compact subassembly so I could move the mount about its hinge and check the space taken up by the bracket, servo body, and motor. A fit at both endpoints still leaves the middle of the sweep to check.',
   'With the hinge defined, I put the mechanism back into the aircraft layout. That gave me the arm and rotor envelopes I needed to check around it.'
  ],gallery:[video('tilt','Original SolidWorks capture of the hinge and moving tilt mechanism','Early SolidWorks motion capture of the tilt mechanism.'),photo('rotor-cad','An early aircraft assembly in SolidWorks with the rotor mounts on long arms','Rotor placement and arm spacing in the layout model.','contain')]},
  {heading:'Two different checks',body:['I ran motion studies for the rotation and static analyses for the load path through the bracket. I also prepared drawings and exploded views for machining and printing. This project reached the design and simulation stage.']}
 ],credits:'The 3D view uses simplified surfaces from my CAD assembly. The separation of parts is an illustration of the assembly order.'
},
{
 slug:'photothermal',title:'Photothermal modeling',org:'OU · Chemical Engineering',date:'Dec 2025 – May 2026',cover:'thermal',type:'thermal',
 alt:'Illustrative cross-section with heat contours through three layers',
 blurb:'What changes when a heat source sits inside a layered material?',
 lead:'At OU I worked with Professor Dimitrios Papavassiliou on heat transfer in photothermal therapy. My part was building a numerical model and checking how much the answer depended on the solver settings.',
 disciplines:['Simulation'],tools:'SolidWorks · Ansys · MATLAB',role:'Undergraduate research assistant',status:'Simulation research',
 parts:[
  {heading:'Which changes are physical?',body:[
   'My model represented multiple tissue layers, an ellipsoidal tumor, and carbon nanotube inclusions. I studied the temperature field with a focus on the numerical choices behind it.',
   'I refined the mesh and varied the time step separately. I also checked the energy balance. If the predicted field changes materially with resolution, I need to understand that change before interpreting the result.'
  ]},
  {heading:'Try a simpler problem',body:['I no longer have the original research files. I built this separate, dimensionless heat-conduction example in December 2026 to illustrate the idea of a mesh check. Change the resolution and compare the computed profile with a fine-grid reference.'],panel:'thermal',note:'This example uses a generic layered slab with idealized boundaries. The values are illustrative and have no clinical interpretation.'}
 ],credits:'Original research at the University of Oklahoma under Professor Dimitrios Papavassiliou. The interactive example was created for this portfolio.'
}
],

[
{
 slug:'disk-cam',title:'Disk machining',org:'Combat robotics',date:'October 2026',cover:'cam',type:'object',model:'cam',
 alt:'Machined disk geometry from my Fusion setup with a slot in the perimeter and a keyed bore',
 blurb:'Working out how to hold a thin part through the last cut.',
 lead:'I brought my combat robot’s spinner disk into Fusion to plan the machining. The interesting part of the simulation was the stock left around the part.',
 disciplines:['Fabrication','Robotics'],tools:'Autodesk Fusion · Manufacture',role:'CAM setup & simulation',status:'Simulated toolpaths',
 parts:[
  {heading:'What holds the disk?',body:[
   'My stock layout used a 10 mm blank for a 7 mm part. In the revised Fusion study, I left 1 mm above the part and a continuous 2 mm layer underneath. That backing kept the model connected to the stock through the profile operation.',
   'The green face in the simulation shows the geometry after machining. The stock underneath is the part of the setup I was checking most closely.'
  ],gallery:[photo('cam-check','Fusion simulation with the disk in green and remaining stock in blue','Fusion Manufacture · simulated stock and disk profile.','contain')]},
  {heading:'Designing around the flip',body:['The remaining layer buys support during the first setup and creates a second problem. Once the stock is flipped, the fixture has to locate the already-machined part. I used the simulation to review that transition before taking it to a machine.'],note:'This is a CAM study. The model is a visual preview of the part, and the simulation is not a record of a completed cut.'}
 ],sources:[['Back to Squidward','/work/squidward/']]
},
{
 slug:'srt-seat',title:'Formula seat',org:'Sooner Racing Team',date:'2025–26 · Seat study, Oct 2026',cover:'srt',type:'object',model:'srt',
 alt:'Long reclining single-seat race car shell with shaped bolsters and orange insert',
 blurb:'One shell for several drivers, with fit and heat protection in separate layers.',
 lead:'I joined Sooner Racing Team to work on the chassis and help in the shop. For the next car I designed a seat concept around a simple question. Which parts should change when the driver does?',
 disciplines:['Fabrication','Simulation'],tools:'SolidWorks · Packaging · Thermal analysis',role:'Seat design & shop support',status:'Seat concept R03',
 parts:[
  {heading:'Before the seat',body:[
   'At OU I supported machining and fabrication for the Formula team. Working around the car made the space inside the frame feel much smaller than it looked in CAD. That mattered when I started laying out a seat between the tubes.'
  ],gallery:[photo('formula','The OU Formula race car in the paddock beside members of the team','Sooner Racing Team · the car that put the packaging problem in context.'),photo('chassis-flex','ANSYS deformation visualization of the Formula chassis','Chassis study in Ansys. This is a frame analysis, separate from the seat concept.','contain')]},
  {heading:'Keep the shell, change the fit',body:[
   'I proposed a common composite shell with side bolsters and a removable silicone insert. The shell sets the seating position. The insert changes the contact surface for each driver. The reflective shield and insulation sit on the other side, where heat enters the assembly.',
   'The R03 layout uses a 600 mm back, a 390 mm shell width, and a 6° rise at the pan. Separating those layers in CAD helped me inspect the stack from the driver all the way to the heat shield.'
  ],gallery:[render('srt-exploded','Exploded seat model showing the upholstery, orange padding, shell, brackets, insulation and shield','Exploded CAD · upholstery, insert, shell, mounts, insulation, and shield.')]},
  {heading:'Where the mass went',body:['I estimated 4.42 kg for the assembly. Silicone padding alone came to 1.76 kg, just 30 grams shy of the shell and side supports combined.','That made the insert my first candidate for a fit trial. I would mark where each driver actually compresses the padding and use those marks to adjust the contour before committing to a shell layup.'],panel:'mass'}
 ],credits:'Team car and chassis context courtesy of Sooner Racing Team at OU. The seat is my 2027 proposal.'
},
{
 slug:'igvc-2027',title:'IGVC 2027',org:scr,date:'November 2026',cover:'scr-view',type:'drawing',
 alt:'R05A SolidWorks view with an extended payload frame, covered chassis, tall mast and a red emergency stop',
 blurb:'R05A, a new packaging layout around four swerve corners.',
 lead:'For the 2027 IGVC robot I worked on R05A, a chassis layout built around four swerve modules. The challenge was getting the payload, electronics, and controls into the same frame without burying the parts we need to reach.',
 disciplines:['Robotics','Fabrication'],tools:'SolidWorks · Assembly layout',role:'Mechanical layout & integration',status:'2027 design study',
 parts:[
  {heading:'A different starting point',body:[
   'On the previous robot, I focused on the motion between the wheel and the chassis. This time I started with the mounting faces on the four corners and laid the frame out around them.',
   'The long rectangular payload sits low in the open extension. The covered bay occupies the other end of the frame, with the mast rising above it. Moving those volumes apart left room for the module hardware below.'
  ],panel:'map'},
  {heading:'What has to stay reachable?',body:[
   'I separated the side panels from the top access panel and gave the electronics their own carrier. The emergency stop sits outside the enclosure on its own upright. Those interfaces let me think through a service sequence while the robot was still in CAD.',
   'The next checks I would run are the steering sweep near the rails, removal of the electronics carrier with wiring attached, and access to the payload with the covers on.'
  ],note:'Shown in the SolidWorks view above is the R05A assembly for the 2027 competition cycle. This is a design in progress.'}
 ],credits:'Sooner Competitive Robotics at OU. The drive modules are team hardware. The previous season’s experimental suspension appears in its own case study.',sources:[['Read the four-bar test story','/work/igvc-suspension/']]
}
],
[
{
 slug:'hopper',title:'Hopper flight board',org:'Personal project',date:'December 2026',cover:'pcb-face',type:'board',model:'hopper',
 alt:'Four-layer green and gold Hopper flight controller with an ESP32-S3 footprint',
 blurb:'A 40 mm square board, a ducted fan, and a USB plug that didn’t fit.',
 lead:'I rebuilt a flight controller in Altium from a KiCad reference and kept a running log of my mistakes. By entry 46, the list was as useful to me as the board.',
 disciplines:['Electronics','Robotics'],tools:'Altium Designer · Gerbers · SolidWorks',role:'PCB layout & package review',status:'Pre-fabrication study',
 parts:[
  {heading:'A net can look right and still be wrong',body:[
   'I routed the ESP32-S3 board on four layers inside a 40 × 40 mm outline. A footprint check caught a mismatch at pads 36 and 37 that crossed the camera UART connections. The traces had looked orderly. I needed to check each signal from the schematic pin to the physical pad.',
   'Switch between the artwork layers below. The two inner planes make it easier to see the hole pattern and copper clearances. Flip to the back to find the squid.'
  ],panel:'pcb'},
  {heading:'Make room for the cable',body:[
   'Hopper is a single-fan vehicle concept with control vanes in the airflow. The board fit inside the head. The USB-C plug collided with a support post and the surrounding band.',
   'The fit study showed 173 mm³ of interference. Rotating the post pattern 15° and opening a port cleared the plug without moving the connector on the board.'
  ],gallery:[render('hopper-exploded','Body of the ducted-fan vehicle separated to show the hood, battery and housing','The housing, battery and upper cover separate above the duct.')]},
  {heading:'What I would check before ordering',body:[
   'The saved rule check reports 18 waivers, including solder-mask and component-clearance items. A later board revision followed that export. I would run the checks again on the final revision, inspect the waivers individually, and regenerate the manufacturing files before ordering.'
  ],note:'The board artwork comes from my Altium output. The vehicle is a CAD packaging study. Flight performance has not been tested.'}
 ],credits:'I rebuilt the layout in Altium using a prior KiCad design as a reference. The 3D viewer shows the Hopper packaging model. The board views below are generated from its separate manufacturing artwork.'
},
{
 slug:'squid',title:'The squid keychain',org:'Personal build',date:'December 2026',cover:'lit',focus:'50% 47%',model:'squid',
 alt:'An orange, 3D-printed squid in my hand with two blue eyes on its OLED screen',
 blurb:'The little orange face in the corner of this site started on my workbench.',
 lead:'I wanted to carry a tiny animated face on my keys. I printed and assembled the orange squid around a little OLED. Its silhouette also became the mark at the top of this site.',
 disciplines:['Electronics','Fabrication'],tools:'3D printing · ESP32-S3 · OLED',role:'Enclosure fit, wiring & assembly',status:'Working display',
 parts:[
  {heading:'Fitting a face into a shell',body:[
   'The design packs the screen, controller, and battery into the space between two curved shells. The crown of tentacles registers at the bottom. Two screws tie the assembly together.',
   'The lit display in the photo is my physical build. The exploded model shows the planned component envelopes and the split between the printed parts.'
  ],gallery:[photo('lit','Finished orange squid in my palm with its blue OLED eyes illuminated','The assembled keychain with the display powered.','portrait'),render('squid-exploded','Front and rear shells, screen, internal components and tentacle crown pulled apart','Fit model · front shell, OLED, electronics, back, and crown.')]},
  {heading:'The overlap between samples',body:[
   'A clearance check sampled the interface every 0.5 mm and missed a 0.16 mm overlap at the crown. Looking at a section revealed exactly where the flange and notch met.',
   'The revised notch increased the side clearance from 0.1 to 0.2 mm. A finer 0.05 mm check covered the narrow region that the first pass skipped.'
  ],gallery:[photo('squid-section','Before and after cross-sections of the crown notch and shell edge','Section through the joint before and after the notch change.','contain')]}
 ],credits:'The enclosure is a scripted CAD design. I printed, wired, and assembled the physical build shown here.'
},
{
 slug:'desk-robots',title:'Robots on my desk',org:'Personal builds',date:'2026',cover:'cosmos',focus:'49% 53%',
 alt:'White tracked desk robot with blue OLED eyes and a small lifting fork',
 blurb:'Tracks, eight servos, and a little RC car. Three ways to get moving.',
 lead:'I built three small robots with very different drivetrains. The recurring job was getting the behavior in the firmware to agree with the wiring on my bench.',
 disciplines:['Robotics','Electronics','Fabrication'],tools:'ESP32 · Arduino · Servo tuning',role:'Assembly, wiring & setup',status:'Three physical builds',
 parts:[
  {heading:'01 / Cosmos',body:[
   'Cosmos is a phone-controlled desk robot with O-ring tracks, a lifting fork, and an OLED face. I assembled the white build and matched the drive servo assignments to the wiring. The orange CAD view shows the layout under the cover.',
   'One useful detail in the controller is the timeout. If a fresh command doesn’t arrive within 400 milliseconds, the wheels stop. That matters on a desk with an edge.'
  ],gallery:[video('desk','Short demonstration of the tracked robot moving across a wood floor','Cosmos moving under remote control.','portrait'),photo('cosmos-parts','Exploded drawing of the tracks, drive components, frame and OLED','The CAD assembly uses orange parts to distinguish the housing from the mechanism.','contain')]},
  {heading:'02 / Sesame',body:[
   'I built this eight-servo quadruped from an open-source design and hand-wired an ESP32-S2 Mini in place of the distribution board. My work was the physical assembly, pin mapping, and setup.'
  ],gallery:[photo('sesame','Gray 3D-printed four-legged Sesame build held in my hand','The assembled quadruped and its front display.','portrait')]},
  {heading:'03 / The RC car',body:['I also put together a small four-wheel RC car. With the electronics exposed, I could trace a wheel’s direction back to its motor connection as I tested the controls.'],gallery:[video('buggy','My wired four-wheel RC build driving on a tile floor','A short drive test of the wheeled build.','portrait')]}
 ],credits:'Cosmos takes inspiration from nturmose21’s MK2-Czmo. Sesame is based on dorianborian’s open-source design with gait work by SAIREOUS. I assembled and set up these builds.',sources:[['Original Sesame project','https://github.com/dorianborian/sesame-robot']]
}
]
];
export const projects = chapters.flat();
export function numberOf(p:Project) {return String(projects.indexOf(p)+1).padStart(2,'0')}
export function urlOf(p:Project) {return '/work/'+p.slug+'/'}
export const coverUrl=(p:Project,small=false)=>small&&p.type!=='object'?'/thumbs/'+p.cover+'.webp':'/media/'+p.cover+(small?'-sm':'')+'.webp';
