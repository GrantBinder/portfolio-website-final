import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return (
    <div className="homePage">
      <div className="rightAllignedButtons">
        <div className="homeHeader">
          <Link to="/projects">Projects</Link>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <div className="projectPage">
      <div className='backHome'>
        <Link to="/">Back home</Link>
      </div>
      <div className='textHeader'><br />Projects:</div>
      <div className='textSubHeader'><br />Sheep Herder(Game Jam)</div>
      <div className='text'>
        <img src="public/homeScreenSheep.png" alt="Home Screen with Sheep" className='img'></img>
        <br />Sheep Herder was a simple sokoban game entered into Trijam #389 in which me and my suitmate worked
        together and only had 3 hours each(due to the game jam restriction) to create a game that is simple in concept,
        yet still fun to play. The theme was sheep for this game jam, and since we both recently got into Baba is You,
        we decided to take inspiration from the game and create a sokoban in which you have to push all the sheep into
        a box to win. We made all of the game ourselves including the art and music(which we struggled with the most in
        all of the categories), and although we were going up against teams who borrowed music typically and art/assets sometimes 
        from other games, we thought it would be more enjoyable to make it all ourselves which ate at our time a bit. 
        We all shared in creating all aspects of the game except he focused a little more on the programming side, while
        I focused more on the level design side. I made the first 3 levels act as a psuedo-tutorial in which players 
        unfamiliar with the genre would quickly learn how the game works by being forced into situations where it is
        not possible to win or where you can push multiple sheep at once. I did this by taking advantage of how most people
        will start by going straight at the start of each level which will cause them to push a sheep against a wall making it
        impossible to proceed without using the undo button, and I introduced two of these scenarios on how this could happen
        in levels two and three. My favorite levels were levels 5 and 6 in which 5 is a difficult yet possible level
        that involves rearranging the sheep in a weird way and the 6th level is the exact same as level 5 but with more
        sheep so that it introduces a new challenge in which the player must put the sheep in the 3x3 area in a certain way
        so that they can all fit inside of the box. 
        <img src="public/level5Sheep.png" alt="Level 5 with a small level with a lot of sheep and boxes" className='img'></img>
        <img src="public/favoriteLevelSheep.png" alt="Level 6 with a small level with a even more sheep and boxes" className='img'></img>
        Looking back, we planned to add a star system with a certain amount of 
        moves, but we ran out of time before we could implement this and I definetly wish we did this. Overall, it was a super fun
        project and a great game jam as we got 5th overall with 1st in gameplay(which I was super psyched about) and 3rd in theme
        which was a good sign that we were still able to reflect the theme in the gameplay. We didn't do the best in art and music 
        because neither of us knew how to do it at the time, but it was fun to make these things from scratch.<br />
        <a href="https://ternary348.itch.io/shepherd">Click Here To Play Sheep Herder</a><br />
        <img src="public/endScreenSheep.png" alt="End screen with alright score, undos, and total moves" className='img'></img>
      </div>
      <div className='textSubHeader'><br />Dartuna(Game Studio Club)</div>
      <div className='text'>
        
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;