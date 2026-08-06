// Spotify SEARCH links (not direct playlist IDs). Direct playlist IDs
// frequently get renamed/removed by Spotify or their curators, causing
// "This playlist is not available" errors — a search link never breaks,
// and shows the user several matching playlists to pick from.
function spotifySearch(query) {
  return `https://open.spotify.com/search/${encodeURIComponent(query)}`;
}

module.exports = [
  // English
  { mood: "anxious", language: "english", name: "Calm Anxiety Relief", spotifyUrl: spotifySearch("calm anxiety relief playlist") },
  { mood: "sad", language: "english", name: "Sad Songs", spotifyUrl: spotifySearch("sad songs playlist") },
  { mood: "overthinking", language: "english", name: "Deep Focus", spotifyUrl: spotifySearch("deep focus study playlist") },
  { mood: "happy", language: "english", name: "Feel Good Hits", spotifyUrl: spotifySearch("feel good happy playlist") },
  { mood: "calm", language: "english", name: "Peaceful Piano", spotifyUrl: spotifySearch("peaceful piano playlist") },
  { mood: "lonely", language: "english", name: "Comforting Sounds", spotifyUrl: spotifySearch("comforting acoustic playlist") },
  { mood: "tired", language: "english", name: "Energy Boost", spotifyUrl: spotifySearch("energy boost workout playlist") },

  // Hindi
  { mood: "anxious", language: "hindi", name: "Hindi Lofi Chill", spotifyUrl: spotifySearch("bollywood lofi hindi chill playlist") },
  { mood: "sad", language: "hindi", name: "Sad Hindi Songs", spotifyUrl: spotifySearch("sad hindi songs playlist") },
  { mood: "overthinking", language: "hindi", name: "Hindi Lofi Beats", spotifyUrl: spotifySearch("hindi lofi beats playlist") },
  { mood: "happy", language: "hindi", name: "Hot Hits Hindi", spotifyUrl: spotifySearch("hot hits hindi playlist") },
  { mood: "calm", language: "hindi", name: "Soulful Hindi Music", spotifyUrl: spotifySearch("soulful hindi music playlist") },
  { mood: "lonely", language: "hindi", name: "Hindi Acoustic Feels", spotifyUrl: spotifySearch("1 AM feels hindi playlist") },
  { mood: "tired", language: "hindi", name: "Bollywood Workout", spotifyUrl: spotifySearch("bollywood workout playlist") },
];
