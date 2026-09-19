const playlists = [
  [
    {
      trackId: "trk101",
      artist: "Velvet Comet",
      title: "Crimson Afterglow",
      votes: 5,
      bpm: 122
    },
    {
      trackId: "trk102",
      artist: "Neon Harbor",
      title: "Static Horizon",
      votes: 2,
      bpm: 108
    },
    {
      trackId: "trk103",
      artist: "Lunar Arcade",
      title: "Midnight Frequency",
      votes: 4,
      bpm: 128
    }
  ],
  [
    {
      trackId: "trk201",
      artist: "Solar Echo",
      title: "Glass Skyline",
      votes: 3,
      bpm: 115
    },
    {
      trackId: "trk202",
      artist: "Velvet Comet",
      title: "Satellite Hearts",
      votes: 6,
      bpm: 124
    }
  ]
];

function flattenPlaylists(playlists){
  let flatten = [];
  if(!Array.isArray(playlists)){
    return flatten;
   }
 for(let i =0; i<playlists.length; i++){
   for(let j=0; j<playlists[i].length; j++){
    let curr;
    curr = playlists[i][j];
    curr.source = [i,j];
    flatten.push(curr);
   }
 }
 return flatten;
}

const flatten = flattenPlaylists(playlists);

function scoreTracks(flatten){
  for(let i =0; i<flatten.length; i++){
    flatten[i].score = flatten[i].votes * 10 - Math.abs(flatten[i].bpm - 120);
  }
  return flatten;
}

const scored = scoreTracks(flatten);

function dedupeTracks(scored){
  let deduped = [];
  for(let i = 0; i<scored.length; i++){
    if(!deduped.some(u => u.artist === scored[i].artist)){
      deduped.push(scored[i]);
    }
  }
  return deduped;
}

console.log(dedupeTracks(scored));