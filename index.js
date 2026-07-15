const express = require('express');
const app =express()
const port = 4120;
const music = [
    {
        artist: "Taylor Swift",
        song: "Love Story",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/5/5e/Taylor_Swift_-_Love_Story.png",
        songUrl: "https://www.youtube.com/watch?v=8xg3vE8Ie_E" 
    },
    {
        artist: "Ed Sheeran",
        song: "Shape of You",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/0/0e/Ed_Sheeran_-_Shape_of_You.png",
        songUrl: "https://www.youtube.com/watch?v=JGwWNGJdvx8"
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