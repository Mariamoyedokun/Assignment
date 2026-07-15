const express = require('express');
const app =express()
const port = 4120;
const music = [
    {
        artist: "Alyssa Grace",
        song: "Bloodstream",
        imageUrl: "https://i.scdn.co/image/ab6761610000e5ebbdd45b55f2d0969721846fcc",
        songUrl: "https://open.spotify.com/track/2oWFJJW9d1bIra3zHjR6GO?si=17f6bda90db34170" 
    },
    {
        artist: "Miji",
        song: "Bubble",
        imageUrl: "https://i.scdn.co/image/ab67616d00001e027df2eb41453f6d4b85e43113",
        songUrl: "https://open.spotify.com/track/4VDOBKM3iQcOwUJuQY2Zo7?si=275f0bb5b2b34150"
    },
    {
        artist: "Fireboy DML",
        song: "Hell and Back",
        imageUrl: "https://i.ytimg.com/vi/cNEK5ECzv5s/sddefault.jpg",
        songUrl: "https://open.spotify.com/track/1v9AZkRJoirN00lAC3Pvd8?si=f0d0e74b9cee49fc"
    },
    {
        artist: "Ayra Starr",
        song: "Away",
        imageUrl: "https://cdn-images.dzcdn.net/images/cover/f4d591776fd80502119a4d4ae966c7a4/1900x1900-000000-80-0-0.jpg",
        songUrl: "https://open.spotify.com/track/47eAURQmsBK5e5cliaObFm?si=4af4fee26455491e"
    },
    {
        artist: "Fola & Ayra Starr",
        song: "Treat u right",
        imageUrl: "https://mp3bullet.ng/wp-content/uploads/2026/07/FOLA-and-Ayra-Starr.jpg",
        songUrl: "https://open.spotify.com/track/38Mnfr1l5t2kckdzoJuXTl?si=be007cf3a1e74c48"
    },
    {
        artist: "Tjan",
        song: "Your Smile",
        imageUrl: "https://i.audiomack.com/tjan-1/a791501613.webp?width=1000&height=1000",
        songUrl: "https://open.spotify.com/track/42oafwms2BAyUCcFUJpFzE?si=e91aca20de49486d"
    },
    {
        artist: "Fireboy DML",
        song: "Obaa Sima",
        imageUrl: "https://notjustok.com/wp-content/uploads/2023/12/Fireboy-DML.jpg",
        songUrl: "https://open.spotify.com/track/504M9JReFq1MnFzZZ8Fr42?si=89aa136e59674285"
    }
]
app.get('/', (req, res) => {
    res.send('Welcome to the Music API');
});

app.get('/music', (req, res) => {
    res.json(music);
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});