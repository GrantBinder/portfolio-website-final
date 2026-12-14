import './App.css';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return (
    <div className="homePage">
      <div className="rightAllignedButtons">
        <div className="homeHeader">
          <Link to="/about-me">About Me</Link><br />
          <Link to="/projects">Projects</Link>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <div className="projectHomePage">
      <div className='backHome'>
        <Link to="/">Back home</Link>
      </div>
      <div className='sheepButton'><br />
        <Link to="/projects/sheepherder">Sheep Herder(Game Jam)</Link>
      </div>
      <div className='dartButton'>
        <Link to="/projects/dartuna">Dartuna(Game Studio Club)</Link>
      </div>
      <div className='portfolioButton'>
        <Link to='/projects/portfolio'>Portfolio</Link>
      </div>
      <div className='collatorButton'>
        <Link to='/projects/collator'>Assignment Collator(Oasis)</Link>
      </div>
    </div>
  );
}
function About(){
    return(
        <div className="projectPage">
            <div className='backHome'>
                <Link to="/">Back home</Link>
            </div>
        <div className='textHeader'><br />About Me</div>
        <div className='text'></div>
        Hello, I'm Grant Binder and I'm a Computer Science and Game Development Major in the John Martinson Honors Program at Northeastern University. I'm currently a first-year, and am 
        a part of Game Studio Club, Oasis, Digital Illustration Association, and NUAGE(Northeastern Board Game Club). In my freetime, I enjoy playing games, watching games, and creating games. 
        I've always loved all aspects of games whether it be simple mechanics, beautiful world building, or a deep story, and I've been trying my best to learn how to program games in my free time.
        I believe that games can genuinely teach values to people whether it is to get people to be more outgoing or to teach people how to solve complex problems and maintain focus. 
        My favorite genres are TTRPGs, Rougelites, and other strategy games. My favorite games are Persona 5 Royal, Sekiro, and Slay the Spire(the first one). Some random video-game related fun facts 
        about myself are that I beat Persona 5 Royal(a TTRPG with a party size of 4) with only the Joker(the main character) on the hardest difficulty, I beat ascension 20 heart with Defect in Slay the Spire 
        first try, and I am #857(there are over 200,000 players total on the leaderboard) on the global leaderboard in the level Zipline in Neon White. I've always loved any game that 
        requires patience and strategy, and it is the same way I approach coding knowing that if I don't plan ahead and get frustrated when things go wrong my code will end up working well  
        and looking clean/effecient in the end. The art for my website is entirely made by me and I had a lot of fun making it when I was bored. The home screen art is inspired by the menu of Persona 
        3 reloaded, and I tried drawing myself in that image changing how it looked. The background drawing on the portfolio page was inspired by the crime-scene/conspiracy boards that are often 
        in detective movies which I thought would be a cool way of displaying my projects. I drew these on Krita using keyboard and mouse which took some time to learn. 
        </div>
    )
}
function SheepHerder(){
    return(
        <div className="projectPage">
        <div className='backHome'>
        <Link to="/projects">Back to Projects</Link>
          </div>
          <div className='textHeader'><br />Projects:</div>
        <div className='textSubHeader'><br />Sheep Herder(Game Jam)</div>
        <div className='text'>
            <img src={`${import.meta.env.BASE_URL}homeScreenSheep.png`} alt="Home Screen with Sheep" className='img'></img>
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
            so that they can all fit inside of the box. <br />
            <img src={`${import.meta.env.BASE_URL}level5Sheep.png`} alt="Level 5 with a small level with a lot of sheep and boxes" className='img'></img>
            <img src={`${import.meta.env.BASE_URL}favoriteLevelSheep.png`} alt="Level 6 with a small level with a even more sheep and boxes" className='img'></img>
            <br />Looking back, we planned to add a star system with a certain amount of 
            moves, but we ran out of time before we could implement this and I definetly wish we did this. Overall, it was a super fun
            project and a great game jam as we got 5th overall with 1st in gameplay(which I was super psyched about) and 3rd in theme
            which was a good sign that we were still able to reflect the theme in the gameplay. We didn't do the best in art and music 
            because neither of us knew how to do it at the time, but it was fun to make these things from scratch.<br />
            <a href="https://ternary348.itch.io/shepherd">Click Here To Play Sheep Herder</a><br />
            <img src={`${import.meta.env.BASE_URL}endScreenSheep.png`} alt="End screen with alright score, undos, and total moves" className='img'></img>
        </div>
    </div>
    )
}

function Dartuna(){
    return(
        <div className="projectPage">
            <div className='backHome'>
            <Link to="/projects">Back to Projects</Link>
            </div>
            <div className='textHeader'><br />Projects:</div>
            <div className='textSubHeader'><br />Datuna(Game Studio Club)</div>
            <div className='text'>
            <img src={`${import.meta.env.BASE_URL}ConceptSketchDartuna.png`} alt="Original Concept Art for Dartuna" className='img'></img><br />
            Dartuna was a game project I was a project lead for in game studio club. I really wanted to make a game, so I decided to look
            inside my long list of game ideas and pick one of my favorite ideas which was a Darts Roguelike. I ended up getting two people to
            join my project who were my suitmate and a very experienced in Unity, but wanted to learn some Godot. During this project, I had to try
            and organize our group to make sure that people weren't overstepping on others work. and be able to divide and conquer the project. I set
            our goal for the project as getting the basic dartboard mechanics working and maybe some player interaction as a minimum viable product. 
            <a href="https://docs.google.com/document/d/1MyXfluzFrRfUFt5z4ivkRaCGs-Ng6DKQULPgygp1wos/edit?usp=sharing">Click Here to look at the initial plans for 
            the project. </a>
            We ended up reaching that goal in the very end, and I am still going to continue working on this in my spare time in order to try and get 
            it to be actually playable by the end of the next semester hopefully. Below is a video of the state of the game at the end of semester check in. 
            I explained this in person, but the enemy's programmed actions were to buff itself, debuff you, and then attack for 30 damage every single turn. 
            The terminal below shows my actions that I'm doing on the dartboard. Also, during the demonstration I turned off the recoil, so I could aim while 
            recording to properly show my actions. 
            <a href="https://youtu.be/txIdlpPYap4">Click Here to Watch a Dartuna Demonstration. </a>
            This game taugth me a lot of things and the ways I contributed to this project were making an animated reticle that has recoil mechanics so that you
            can hold down for 3 seconds before it fires; working framework for the players, enemies, and items(which haven't been implemented yet); and creating hit detection for 
            the board such that it will accurately read which sectors on the board it hits. Due to my lack of experience in the game development, I started off by searching for youtube 
            tutorials for how to implement recoil, but none of them were exactly what I wanted, so I made my own unique work around to recoil in that it will do a jump quickly 
            every .6 seconds to a random position from its previous position, so that it starts on the mouse whenever it is not clicked but as soon as you click it will periodically
            add to an offset from the mouse to try and mimic what actual recoil looks and feels like with a slight twist in that it only happens every .6 seconds so there is some skill
            to controlling the recoil, but it isn't the hardest part of the game. Next, I added a bunch of framework to set the stage for how the players and enemies would work by using
            a lot of inheritance, subclasses, and creating some instances for testing. It was difficult to figure what I wanted all of the instance variables to be, but it ended up shaping
            up pretty nicely. The part I'm most proud of was trying to figure out how to do hit detection for the different sectors of the dartboard. In order to figure this out, 
            I booted up desmos and tried making a bunch of lines to mimic the sectors of the dartboard, and make sure that I could find a pattern in these equations, so that I could more easily
            implement it into a for loop to check if the dart falls in each individual sector. This was a super fun puzzle to solve and I really enjoyed seeing it up and running in the very end. <br />
            <img src={`${import.meta.env.BASE_URL}DesmosDartuna.png`} alt="Desmos image showing a dartboard shaped thing" className='img'></img><br />
            <img src={`${import.meta.env.BASE_URL}DesmosEqsDartuna.png`} alt="Shows some of the equations I made and how I looped through it" className='img'></img>
            <br />The parts of the game my team members helped with were creating the assets like the darts and the dartboard, getting the dart to throw to the actual mouse position/displacement and 
            sticking into the dartboard(with some logic on outputting where its end position is), a very funny menu screen, and a pixelated shader which I had to adjust myself a slight bit because it was difficult to read 
            the text.
            </div>
        </div>
    )
}
function Portfolio(){
    return(
        <div className="projectPage">
            <div className='backHome'>
            <Link to="/projects">Back to Projects</Link>
            </div>
            <div className='textHeader'><br />Projects:</div>
            <div className='textSubHeader'><br />Portfolio</div>
            <div className='text'>
                With my newfound knowledge of web-development from the Oasis project, I wanted to make a website that reflects my personality and interests instead of just some boring blank text. To do this, I taught myself 
                how to make art and did a lot of .css research and github pages troubleshooting. The drawing on the home page took over 10 hours to make and is still in progress, and the conspiracy board art in projects will 
                grow as I create more projects over the years. The red lines are purely cosmetics to make the drawing look nice, but when I have a lot more projects I will add meaning to them showing my path and how my 
                projects evolved with me. This portfolio mainly taught me troubleshooting and bug fixing while also making me aware of how different screen sizes can change text/image-positions, so you should keep that in 
                mind when coding a website. 
            </div>
        </div>
    )
}
function Collator(){
    return(
        <div className="projectPage">
            <div className='backHome'>
            <Link to="/projects">Back to Projects</Link>
            </div>
            <div className='textHeader'><br />Projects:</div>
            <div className='textSubHeader'><br />Assignment Collator(Oasis)</div>
            <img src={`${import.meta.env.BASE_URL}HomeOasis.png`} alt="Shows a table with some examples of how the website data would look" className='img'></img><br />
            <img src={`${import.meta.env.BASE_URL}CanvasSetupOasis.png`} alt="Shows a page describing to users how to set up the canvas API" className='img'></img><br />
            <div className='text'>
                This project was a website, made using React, worked on in a group of 4 and with one mentor for the Oasis Club. Although the project never got finished in the very end, I still feel this was a great learning experience
                for a lot of aspects of coding I had never encountered. The reason why this project never got finished was mainly due to a lack of thinking ahead on everyone's part. Our goal for this project was to be able 
                to have all the assignments from all of the different websites our school uses all in one place; however, we didn't check until later that Gradescope didn't have a free API like Canvas did and the teacher 
                who made Pawtograder never got back to us on our email asking if there was a free API we could use from that website to help build our own. This was unfortunate, but at least it taught me the importance of 
                fully checking the possibility of your ideas before you start implementing them. Throughout the project, I acted as the front-end developer and ended up coding the whole website without any previous experience 
                of web-development. This took a lot of research, but it ended up paying off as I was able to make some framework for the website. I was able to make a table which you could input a list of data into it and 
                would format the project data inside of it. Learning to code with the back-end developers in mind was very helpful as I had to make sure that my code could be easily worked off of by the others even though
                they never were able to fully finish the back-end of the project. Looking back, the website was definetly not the prettiest to look at, so it definetly taught me the importance of making a good looking website.
            </div>
        </div>
    )
}
function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/sheepherder" element={<SheepHerder/>} />
        <Route path="/projects/dartuna" element={<Dartuna/>} />
        <Route path="/projects/collator" element={<Collator/>} />
        <Route path="/projects/portfolio" element={<Portfolio/>} />
        <Route path="/about-me" element={<About />} />
        
      </Routes>
    </HashRouter>
  );
}

export default App;