const GROUPS = [
 {id:'xr',title:'XR and real-time 3D',skills:['Unity (URP)', 'OpenXR', 'XR Interaction Toolkit', 'ARCore', 'ARKit', 'Magic Leap 2', 'Meta Quest 2', 'Spatial UI', 'Controller interaction', 'Runtime model loading (GLB/glTF)', 'Mesh generation']},
 {id:'code',title:'Programming languages',skills:['C#', 'Python', 'C++', 'SQL']},
 {id:'data',title:'.NET and data',skills:['.NET', 'SQL Server', 'JSON', 'CSV', 'Data parsing and validation', 'SDK integration', 'Performance profiling', 'pandas', 'Jupyter', 'Selenium']},
 {id:'hw',title:'3D, hardware and embedded',skills:['Blender', 'Fusion 360', 'CAD model integration', '3D printing', 'Arduino', 'PlatformIO', 'UART', 'Bluetooth', 'Sensor integration', 'Android plugins']},
 {id:'test',title:'Testing and tools',skills:['Unity Test Framework', 'Integration testing', 'Usability testing', 'Git', 'Visual Studio', 'VS Code']},
 {id:'lang',title:'Spoken languages',skills:['English (C1)', 'German (B1)']}
]

export function SkillsSection() {
 return <section id="skills" className="border-b border-border bg-card"><div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
  <h2 className="text-4xl font-semibold tracking-tight">Skills</h2>
  <dl className="mt-10 grid gap-8 md:grid-cols-2">{GROUPS.map(group=><div key={group.id}><dt className="font-semibold">{group.title}</dt><dd className="mt-2 text-sm leading-7 text-muted-foreground">{group.skills.join(', ')}</dd></div>)}</dl>
 </div></section>
}
