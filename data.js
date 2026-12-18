export const categories = [
 ['all','All places','✦'],['restroom','Restrooms','WC'],['accessible','Step-free access','♿'],['quiet','Quiet spaces','☾'],['transit','Transit','▣'],['food','Food & drink','☕'],['changing','Adult changing','↔'],['charging','Charging','ϟ'],['water','Water','◈'],['seating','Seating','▤']
];
export const locations = [
 {id:'l1',name:'Willow Park Visitor Center',type:'restroom',address:'18 Willow Lane',distance:0.2,x:24,y:30,features:['restroom','accessible','changing','water'],source:'Organizer example',description:'Indoor restrooms, a step-free entrance and an example adult changing facility.'},
 {id:'l2',name:'The Reading Room',type:'quiet',address:'42 Juniper Street',distance:.4,x:57,y:24,features:['quiet','accessible','seating'],source:'Community example',description:'A small, low-stimulation reading space with seating.'},
 {id:'l3',name:'Central Station',type:'transit',address:'1 Station Avenue',distance:.5,x:70,y:59,features:['transit','accessible','restroom','charging','seating'],source:'Organizer example',description:'Demonstration rail and bus hub with step-free routes and an elevator.'},
 {id:'l4',name:'Fern & Found Café',type:'food',address:'31 Market Street',distance:.7,x:39,y:67,features:['food','accessible','charging','seating'],source:'Community example',description:'A fictional café with indoor seating and charging points.'},
 {id:'l5',name:'Riverside Pavilion',type:'changing',address:'8 River Walk',distance:.9,x:82,y:31,features:['changing','restroom','accessible'],source:'Organizer example',description:'Example facility with an adult-sized changing table and restroom.'},
 {id:'l6',name:'Maple Plaza',type:'charging',address:'65 Market Street',distance:1.1,x:49,y:43,features:['charging','water','seating'],source:'Community example',description:'A public plaza with bench seating and charging points.'},
 {id:'l7',name:'Garden Walk',type:'water',address:'South Garden Lane',distance:1.3,x:20,y:79,features:['water','quiet','seating'],source:'Community example',description:'A quiet garden path with a water station and seating.'},
 {id:'l8',name:'Summit Convention Center',type:'accessible',address:'100 Summit Avenue',distance:1.5,x:88,y:75,features:['accessible','restroom','quiet','seating'],source:'Organizer example',description:'Fictional venue used by the WayPoint sample event.'}
];
export const eventSchedule = [
 {id:'e1',time:'9:00 AM',name:'Welcome & registration',room:'Lobby',detail:'Pick up a demo badge and explore the venue.'},
 {id:'e2',time:'10:00 AM',name:'Creative community panel',room:'Hall A',detail:'A discussion about creativity and community.'},
 {id:'e3',time:'12:00 PM',name:'Community lunch meetup',room:'Garden Lounge',detail:'An informal social meetup.'},
 {id:'e4',time:'2:00 PM',name:'Costume & photography meetup',room:'Hall B',detail:'A gathering for costume enthusiasts and photographers.'},
 {id:'e5',time:'4:00 PM',name:'Closing social',room:'Hall A',detail:'Wrap up the fictional event together.'}
];
export const venue = [
 ['Lobby','Registration · step-free entry'],['Hall A','Panels · seating'],['Quiet room','Low-stimulation space'],['Hall B','Meetups · seating'],['Fursuit lounge','Changing and cooldown space'],['Restrooms','Accessible stalls'],['Garden Lounge','Food · meetup space'],['First aid desk','Example assistance point']
];
