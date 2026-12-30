const GROUPS = [
 {id:'software',title:'Software development',summary:'Developing application features, reusable components and maintainable code.',skills:['C#','.NET','C++','Python','Object-oriented programming','Modular architecture','Data structures & algorithms','Design patterns','Debugging','Performance profiling']},
 {id:'data',title:'Data handling & integration',summary:'Working with structured data, file-based workflows and software integration.',skills:['SQL','SQL Server','JSON','CSV','Data parsing and validation','File handling','SDK integration','Runtime configuration']},
 {id:'xr',title:'Unity, 3D & XR',summary:'Building interactive real-time 3D applications and immersive experiences.',skills:['Unity','Unity URP','Real-time 3D visualization','Runtime asset loading','GLB / glTF','OpenXR','XR Interaction Toolkit','Magic Leap 2','Oculus Quest 2','Controller-based interaction','Ray-based UI selection','Touchpad input','Spatial UI']},
 {id:'ux',title:'Interaction & usability',summary:'Designing interfaces and evaluating interactions around user workflows.',skills:['Interaction design','Spatial interaction','Operator usability testing','Reusable interaction patterns','Requirements clarification','Figma','Mobile UI design']},
 {id:'3d',title:'3D & physical prototyping',summary:'Preparing 3D assets and connecting digital designs with physical prototypes.',skills:['Blender','CAD models','GLB / glTF','Runtime asset loading','Fusion 360','3D printing','Sensor integration','Bluetooth communication']},
 {id:'quality',title:'Testing & development tools',summary:'Testing application behaviour, investigating defects and validating changes.',skills:['Unity Test Framework','Edit Mode testing','Play Mode testing','Functional testing','Integration testing','Software validation','Git','Visual Studio','VS Code','Blender']}
]

export function SkillsSection() {
 return <section id="skills" className="border-b border-border bg-[#eeeee8]"><div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
  <h2 className="text-4xl font-semibold tracking-tight">Skills</h2>
  <dl className="mt-10 grid gap-8 md:grid-cols-2">{GROUPS.map(group=><div key={group.id}><dt className="font-semibold">{group.title}</dt><dd className="mt-2 text-sm leading-7 text-muted-foreground">{group.skills.join(', ')}</dd></div>)}</dl>
 </div></section>
}
