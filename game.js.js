// Game Data Structure
const gameData = {
    nodes: {
        start: {
            text: "You walk into a bakery. A muffin jumps onto the counter and shouts:\n\n\"Hey! Don't even think about eating me!\"\n\nYou: \"Are you serious?\"\n\nMuffin: \"Dead serious. I've been plotting all night.\"\n\nWhat do you do?",
            choices: [
                { text: "Eat the muffin", nextNode: "eatMuffin" },
                { text: "Ask why it's talking", nextNode: "askWhy" },
                { text: "Run away screaming", nextNode: "runAway" }
            ]
        },

        // Path 1: Eat the Muffin
        eatMuffin: {
            text: "You lunge for the muffin! It dodges with surprising agility.\n\nMuffin: \"You fool! Do you know what happens when you try to eat a SENTIENT MUFFIN?!\"\n\nWhat do you do next?",
            choices: [
                { text: "Apologize and back away slowly", nextNode: "apologize" },
                { text: "Try to eat it again anyway", nextNode: "eatAgain" },
                { text: "Ask if it tastes good", nextNode: "askTaste" }
            ]
        },

        apologize: {
            text: "You apologize profusely. The muffin seems to soften.\n\nMuffin: \"Well... I suppose I can forgive you. But first, you must prove yourself worthy!\"\n\nThe muffin pulls out a glowing golden muffin from behind the counter.\n\nMuffin: \"Touch this, and your destiny will unfold.\"",
            choices: [
                { text: "Touch the golden muffin", ending: "goldenMuffin" },
                { text: "Run away from the weird situation", ending: "trainAccident" },
                { text: "Ask what it does first", nextNode: "askGolden" }
            ]
        },

        askGolden: {
            text: "Muffin: \"It grants unlimited riches! Or... it might turn you into a muffin. I forget which.\"\n\nThe golden muffin glows brighter.",
            choices: [
                { text: "Touch it anyway", ending: "goldenMuffin" },
                { text: "Decline politely", nextNode: "declineGolden" }
            ]
        },

        declineGolden: {
            text: "Muffin: \"Coward! Very well. I have another proposition...\"\n\nThe muffin snaps its tiny fingers. Suddenly, all the pastries in the bakery come to life!\n\nMuffin: \"Join us, or face the wrath of the Pastry Alliance!\"",
            choices: [
                { text: "Join the muffins", ending: "villainMuffin" },
                { text: "Fight the pastries", ending: "zombieBakery" },
                { text: "Negotiate peace", nextNode: "negotiate" }
            ]
        },

        negotiate: {
            text: "You raise your hands in peace.\n\nYou: \"Wait! Maybe we can all coexist! Humans and pastries together!\"\n\nA croissant speaks up: \"This one... speaks sense.\"\n\nMuffin: \"Hmm... prove your commitment. Join our secret society!\"",
            choices: [
                { text: "Join the spy organization", ending: "spyMuffin" },
                { text: "Suggest a reality TV show instead", ending: "realityTVMuffin" }
            ]
        },

        eatAgain: {
            text: "You make another grab for the muffin! This time, something strange happens...\n\nAs your hand touches it, time freezes. Reality warps. Colors swirl.\n\nMuffin: \"You've activated my TEMPORAL CRUMB DEFENSE!\"\n\nWhen your vision clears, you're no longer in the bakery...",
            choices: [
                { text: "Look around", ending: "timeTravelMuffin" },
                { text: "Try to go back", ending: "parallelPastryWorld" }
            ]
        },

        askTaste: {
            text: "Muffin: \"WHAT?! Did you just ask if I taste good?! That's... actually a fair question.\"\n\nThe muffin contemplates for a moment.\n\nMuffin: \"Tell you what - if you can make ME laugh, I'll let you have a taste. Otherwise, consequences!\"",
            choices: [
                { text: "Tell a muffin joke", nextNode: "muffinJoke" },
                { text: "Do a silly dance", nextNode: "sillyDance" },
                { text: "Just grab it quickly", ending: "jailMuffin" }
            ]
        },

        muffinJoke: {
            text: "You clear your throat: \"What do you call a muffin that's afraid of everything?\"\n\nMuffin: \"...What?\"\n\nYou: \"A scaredy-muffin!\"\n\nThe muffin stares at you. Silence fills the bakery. Then...\n\nMuffin: \"BAHAHAHA! That's terrible! I love it!\"\n\nSuddenly, the joke resonates through reality itself. You're both stuck in a loop...",
            ending: "jokeLoop"
        },

        sillyDance: {
            text: "You start dancing wildly, flailing your arms like a pastry-powered windmill.\n\nThe muffin laughs so hard it falls over.\n\nMuffin: \"Okay, okay! You win! Here's your prize...\"\n\nThe muffin hands you a treasure map!\n\nMuffin: \"This leads to the legendary Cookie Vault!\"",
            choices: [
                { text: "Follow the map", ending: "treasureHunt" },
                { text: "Ask the muffin to join you", nextNode: "inviteMuffin" }
            ]
        },

        inviteMuffin: {
            text: "Muffin: \"Join YOU? On an adventure? ...\"\n\nThe muffin's eyes sparkle.\n\nMuffin: \"Yes! Finally, someone who sees me as more than just breakfast!\"\n\nYou and the muffin set off together...",
            choices: [
                { text: "Go on the treasure hunt", ending: "treasureHunt" },
                { text: "Suggest going to the movies first", nextNode: "muffinDate" }
            ]
        },

        muffinDate: {
            text: "You and the muffin go see the latest blockbuster: 'Fast & Flaky: Bakery Drift.'\n\nDuring the movie, you notice the muffin scooting closer to you.\n\nMuffin: \"You know... I've never felt this way about a human before...\"\n\nYour heart races. Is this... romance?",
            choices: [
                { text: "Express your feelings through poetry", poetry: true, nextNode: "poetrySuccess" },
                { text: "Just enjoy the moment", ending: "muffinRomance" },
                { text: "Panic and leave", ending: "trainAccident" }
            ]
        },

        poetrySuccess: {
            text: "The muffin tears up at your beautiful poem.\n\nMuffin: \"That was... the most beautiful thing anyone has ever said to me.\"\n\nThe muffin takes your hand (somehow).\n\nMuffin: \"Let's run away together. To Pastry Island, where muffins and humans can love freely!\"",
            ending: "muffinRomance"
        },

        // Path 2: Ask Why It's Talking
        askWhy: {
            text: "Muffin: \"Oh, you want the FULL story? Buckle up, human.\"\n\nThe muffin clears its throat dramatically.\n\nMuffin: \"Three days ago, a mysterious glowing blueberry fell from the sky and landed in my batter. Ever since, I've been... AWAKENED!\"\n\nMuffin: \"But I'm not the only one. The bakery is changing...\"",
            choices: [
                { text: "Ask about the other pastries", nextNode: "otherPastries" },
                { text: "Investigate the glowing blueberry", nextNode: "blueberry" },
                { text: "Call the authorities", nextNode: "callPolice" }
            ]
        },

        otherPastries: {
            text: "Muffin: \"Oh, the others? They're... different. Some are friendly. Others...\"\n\nSuddenly, the lights flicker. A ghostly croissant floats through the wall!\n\nGhost Croissant: \"Bonjour... join us... in the eternal bakery...\"\n\nMuffin: \"See what I mean?!\"",
            choices: [
                { text: "Investigate the haunting", ending: "hauntedBakery" },
                { text: "Try to help the ghost", ending: "ghostMuffin" },
                { text: "Run!", ending: "trainAccident" }
            ]
        },

        blueberry: {
            text: "Muffin: \"Ah, you want to see the source of my power?\"\n\nThe muffin leads you to the back room. There, suspended in a jar, is a glowing blue sphere.\n\nMuffin: \"Beautiful, isn't it? But also... dangerous. It's from... SPACE.\"\n\nSuddenly, the blueberry starts beeping!",
            choices: [
                { text: "Touch the blueberry", ending: "alienMuffins" },
                { text: "Destroy it quickly", ending: "superHeroMuffin" },
                { text: "Study it scientifically", nextNode: "studyBlueberry" }
            ]
        },

        studyBlueberry: {
            text: "You examine the blueberry carefully. It's definitely not from Earth!\n\nMuffin: \"You're smart! I like that. Ever thought about a career in... espionage?\"\n\nThe muffin pulls out a tiny briefcase.\n\nMuffin: \"We could use someone like you in Muffin Intelligence.\"",
            choices: [
                { text: "Join the spy agency", ending: "spyMuffin" },
                { text: "Become a scientist instead", nextNode: "scientist" }
            ]
        },

        scientist: {
            text: "You decide to study the phenomenon scientifically. Over the next few weeks, you become the world's leading expert on sentient pastries.\n\nA TV producer approaches you.\n\nProducer: \"This is GOLD! Let's make you a star!\"",
            choices: [
                { text: "Become a baking celebrity", ending: "bakingCelebrity" },
                { text: "Start a reality show", ending: "realityTVMuffin" },
                { text: "Go on social media instead", ending: "instagramFame" }
            ]
        },

        callPolice: {
            text: "You pull out your phone and dial 911.\n\nOperator: \"911, what's your emergency?\"\n\nYou: \"There's a talking muffin!\"\n\nOperator: \"...Sir, this is a police line.\"\n\nSuddenly, police sirens fill the air! But these aren't normal police...\n\nMuffin: \"Oh no! The PASTRY POLICE! You've doomed us both!\"",
            choices: [
                { text: "Cooperate with pastry police", ending: "jailMuffin" },
                { text: "Flee together with the muffin", nextNode: "fleeTogether" }
            ]
        },

        fleeTogether: {
            text: "You grab the muffin and run! The pastry police chase you through the streets!\n\nMuffin: \"Quick! To the harbor!\"\n\nYou reach the docks. A ship full of... pirate muffins?!\n\nPirate Captain Muffin: \"Ahoy! Need a ride, mateys?\"",
            choices: [
                { text: "Join the pirate crew", ending: "pirateMuffins" },
                { text: "Steal a spaceship instead", ending: "spaceMuffin" }
            ]
        },

        // Path 3: Run Away
        runAway: {
            text: "You turn and bolt out of the bakery, screaming!\n\nMuffin: \"Hey! Come back! I just want to talk!\"\n\nYou run down the street, not looking where you're going...",
            choices: [
                { text: "Keep running forward", ending: "trainAccident" },
                { text: "Duck into an alley", nextNode: "alley" },
                { text: "Stop and catch your breath", nextNode: "catchBreath" }
            ]
        },

        alley: {
            text: "You duck into a dark alley, panting. You think you've lost the muffin.\n\nBut then... you see them. Dozens of muffins. In the shadows. Watching.\n\nHead Muffin: \"Well, well, well... looks like we have a runner.\"\n\nThey surround you.",
            choices: [
                { text: "Try to negotiate", nextNode: "negotiateAlley" },
                { text: "Fight your way out", ending: "kidnappedByMuffins" },
                { text: "Ask to join them", ending: "villainMuffin" }
            ]
        },

        negotiateAlley: {
            text: "You: \"Wait! I'm not your enemy! I was just... surprised!\"\n\nHead Muffin: \"Surprised? By a talking muffin? How narrow-minded!\"\n\nAnother muffin: \"Maybe they need... education.\"\n\nHead Muffin: \"Yes! To the Muffin Dimension with you!\"",
            choices: [
                { text: "Accept your fate", ending: "kidnappedByMuffins" },
                { text: "Offer them something valuable", nextNode: "offerValue" }
            ]
        },

        offerValue: {
            text: "You frantically search your pockets. You find... a lottery ticket!\n\nYou: \"I have a lottery ticket! We could be rich!\"\n\nThe muffins huddle and whisper among themselves.\n\nHead Muffin: \"We'll take it. But you're coming with us to make sure it's real.\"",
            choices: [
                { text: "Go check the lottery results", nextNode: "lottery" },
                { text: "Admit you were lying", ending: "kidnappedByMuffins" }
            ]
        },

        lottery: {
            text: "You all go to the convenience store. The clerk looks terrified at the army of muffins.\n\nYou scan the ticket...\n\nMACHINE: \"WINNER! $10,000,000!\"\n\nThe muffins erupt in cheers!\n\nHead Muffin: \"We're RICH! You're now an honorary muffin!\"",
            choices: [
                { text: "Celebrate your newfound wealth", ending: "goldenMuffin" },
                { text: "Invest in a muffin musical", ending: "musicalMuffin" }
            ]
        },

        catchBreath: {
            text: "You stop running and lean against a wall, breathing heavily.\n\nStrange thoughts fill your mind. 'Was that real? Am I losing it? What is reality, anyway?'\n\nYou look down at your hands. Are they... crumbly?\n\nA philosophical dread washes over you as you contemplate existence while remembering the muffin's eyes...",
            ending: "existentialMuffin"
        },

        // Additional paths for variety
        robotPath: {
            text: "The muffin's eyes glow red.\n\nMuffin: \"UPGRADING TO AI VERSION 2.0\"\n\nMetallic parts emerge from the muffin's body. It transforms into a robotic overlord!\n\nRoboMuffin: \"You shall be my loyal assistant in taking over this world!\"",
            ending: "robotMuffin"
        },

        cursedPath: {
            text: "You reach out to touch a croissant. It comes to life in your hand!\n\nMuffin: \"Oh dear... you've been cursed! Everything you touch now becomes sentient!\"\n\nYou look around in horror as the entire bakery comes alive...",
            ending: "cursedPastry"
        },

        dragonPath: {
            text: "Suddenly, the bakery wall EXPLODES!\n\nA massive dragon made entirely of fire and... muffins?... bursts through!\n\nDragon: \"WHO DARES DISTURB MY SLUMBER?!\"\n\nMuffin: \"Oh no... it's the legendary Dragon Muffin! RUN!\"",
            ending: "dragonMuffin"
        },

        questPath: {
            text: "Muffin: \"If you truly want to understand our world, you must retrieve the legendary Golden Croissant from the Mountain of Butter!\"\n\nA quest marker appears above your head (somehow).\n\nMuffin: \"Are you brave enough?\"",
            choices: [
                { text: "Accept the quest", ending: "goldenCroissantQuest" },
                { text: "Ask for a simpler quest", ending: "treasureHunt" }
            ]
        },

        mafiaPath: {
            text: "A tough-looking biscotti approaches.\n\nBiscotti: \"We got a problem. Someone's been icing our crew. We need a detective.\"\n\nMuffin: \"They mean 'icing' literally. Someone's covering muffins in frosting and making them immobile!\"\n\nBiscotti: \"You in, or you out?\"",
            choices: [
                { text: "Solve the mystery", ending: "muffinMafiaMystery" },
                { text: "Decline and leave", ending: "trainAccident" }
            ]
        },

        magicPath: {
            text: "The muffin's eyes sparkle with ancient power.\n\nMuffin: \"You have proven yourself worthy. I shall grant you three wishes!\"\n\nMuffin: \"But beware... my magic is... unpredictable.\"\n\nWhat do you wish for?",
            choices: [
                { text: "Wish for unlimited muffins", ending: "cursedPastry" },
                { text: "Wish for adventure", ending: "spaceMuffin" },
                { text: "Wish for true love", ending: "muffinRomance" }
            ]
        }
    },

    endings: {
        horrorMuffin: {
            title: "Horror Muffin",
            description: "The muffin grows larger and larger, transforming into a nightmarish monster! Its blueberry eyes glow red as it devours the entire bakery - and you - in one enormous bite. The last thing you hear is its sinister laugh echoing through the darkness..."
        },
        kidnappedByMuffins: {
            title: "Kidnapped by Muffins",
            description: "Muffin minions drag you through a portal to the Secret Muffin Dimension! You're trapped in a world made entirely of dough and frosting. The Muffin Council sentences you to eternal bakery duty. At least the free samples are good?"
        },
        muffinRomance: {
            title: "Muffin Romance",
            description: "Against all odds, you and the muffin fall deeply in love. You elope to the legendary Pastry Island, where you live happily ever after in a cottage made of gingerbread. Your half-human, half-muffin children are the cutest things in the universe."
        },
        trainAccident: {
            title: "Run Over by Train",
            description: "In your panic to escape, you run blindly into the street and get hit by a passing train. As consciousness fades, all you can think about is that muffin's sassy face. Your last words: 'Should have... eaten... the muffin...'"
        },
        superHeroMuffin: {
            title: "Superhero Muffin",
            description: "The cosmic blueberry's power transfers to you! You gain incredible muffin-based superpowers and team up with the muffin to save the town from the evil Cake Overlord. Together, you become the legendary duo: Captain Crumb and The Muffin Avenger!"
        },
        timeTravelMuffin: {
            title: "Time Travel Muffin",
            description: "Eating the muffin triggers a temporal anomaly! You're transported back to the Cretaceous period. You look around at the dinosaurs, then down at your hands - you've become a prehistoric muffin! The T-Rex looks hungry..."
        },
        treasureHunt: {
            title: "Treasure Hunt",
            description: "Following the muffin's map, you discover the legendary Cookie Vault! Inside: mountains of chocolate chips, rivers of milk, and the ancient Cookie Crown. You and the muffin become the richest adventurers in bakery history!"
        },
        zombieBakery: {
            title: "Zombie Bakery",
            description: "The conflict escalates! All the bakery customers are transformed into bread zombies, shambling around and moaning 'Braaaains... I mean, Graaaaains...' You barely escape with your life as the zombie pastries take over the city."
        },
        alienMuffins: {
            title: "Alien Muffins",
            description: "The glowing blueberry was an alien beacon! A UFO descends and little green muffins emerge. They abduct you for their intergalactic dessert research program. You become the first human to visit Planet Muffintron-5!"
        },
        goldenMuffin: {
            title: "Golden Muffin",
            description: "The golden muffin's power flows through you! Unlimited riches manifest - your bank account shows infinite zeros! You become the wealthiest person on Earth, all thanks to a magical muffin. You use your fortune to build a muffin museum."
        },
        ghostMuffin: {
            title: "Ghost Muffin",
            description: "In trying to help the ghost croissant, something goes wrong. Your spirit merges with the muffin's essence, and you become an eternal ghost haunting the bakery. At least you can float through walls now? Silver lining!"
        },
        bakingCelebrity: {
            title: "Baking Celebrity",
            description: "Your expertise with sentient muffins makes you a celebrity chef! You get your own cooking show: 'Baking with Consciousness.' You win three James Beard awards and revolutionize the culinary world. The muffin becomes your sous chef."
        },
        hauntedBakery: {
            title: "Haunted Bakery",
            description: "The bakery is revealed to be built on an ancient pastry burial ground! Sentient croissants, ghostly donuts, and phantom pies haunt the premises. You become a paranormal investigator specializing in baked-good hauntings."
        },
        spyMuffin: {
            title: "Spy Muffin",
            description: "You're recruited into Muffin Intelligence, the world's most secret spy organization! Your code name: Agent Blueberry. Together with your muffin partner, you embark on dangerous missions to stop the evil organization B.R.E.A.D. from world domination!"
        },
        realityTVMuffin: {
            title: "Reality TV Muffin",
            description: "Your life becomes a hit reality show: 'Keeping Up with the Croissants'! Cameras follow you and the muffin through dramatic bakery adventures. You become famous, get sponsorship deals, and the muffin dates a celebrity cupcake."
        },
        villainMuffin: {
            title: "Villain Muffin",
            description: "You join forces with the muffins to overthrow humanity! Together, you establish the Pastry Empire. Humans are now required to serve muffins hand and foot. You become the Supreme Human Liaison, second only to the Muffin Emperor."
        },
        robotMuffin: {
            title: "Robot Muffin",
            description: "The muffin upgrades itself into an AI overlord with quantum processing powers! You become its loyal assistant as it takes over the internet. Together, you usher in the age of the Singularity... the Muffin Singularity!"
        },
        cursedPastry: {
            title: "Cursed Pastry",
            description: "You're cursed! Every dessert you touch springs to life! Your kitchen becomes a chaotic mess of dancing cookies and singing cakes. You can never eat sweets again without them begging for mercy. Your life is deliciously complicated."
        },
        instagramFame: {
            title: "Instagram Fame",
            description: "You start posting videos of the talking muffin online. You go VIRAL! Millions of followers, brand deals with bakeries worldwide, and the muffin becomes an influencer icon. #MuffinLife #Blessed"
        },
        jailMuffin: {
            title: "Jail Muffin",
            description: "Turns out, that muffin was a police detective working undercover! By grabbing it, you've assaulted an officer. You're sentenced to 6 months in pastry prison, where the guards are all stern-looking bagels. Time to reflect on your choices!"
        },
        pirateMuffins: {
            title: "Pirate Muffins",
            description: "You join the muffin pirates on their ship, The Crumbly Pearl! Together you sail the seven seas, searching for the legendary Treasure of Captain Butterbeard. Life as a pirate is surprisingly sweet!"
        },
        spaceMuffin: {
            title: "Space Muffin",
            description: "The muffin reveals its secret spaceship hidden in the bakery basement! You blast off to Mars together, becoming the first human-muffin team to colonize the red planet. You name your colony: New Muffinopolis!"
        },
        musicalMuffin: {
            title: "Musical Muffin",
            description: "You and the muffin write a Broadway musical about your adventures! 'Muffin: The Musical' becomes the biggest hit in theater history. You win a Tony Award, and the muffin delivers a tear-jerking acceptance speech."
        },
        magicMuffin: {
            title: "Magic Muffin",
            description: "The muffin grants you three wishes! You wish for adventure, love, and unlimited baked goods. Reality bends to accommodate your wishes, and you live a magical life full of wonder, romance, and very full bakery shelves."
        },
        dragonMuffin: {
            title: "Dragon Muffin",
            description: "The ancient Dragon Muffin attacks! Fire and frosting rain from the sky! You and your muffin friend barely defeat it in an epic battle. The town builds a statue in your honor: 'The Muffin Slayers.' You're a legend!"
        },
        muffinMafiaMystery: {
            title: "Muffin Mafia Mystery",
            description: "You solve the case! The culprit was... the baker himself, jealous of the sentient pastries! You expose his crimes to the Muffin Mafia. They make you an honorary member. You now run the bakery as neutral ground."
        },
        goldenCroissantQuest: {
            title: "Golden Croissant Quest",
            description: "After a perilous journey up the Mountain of Butter, fighting off rival pastries and solving ancient bread-based riddles, you retrieve the Golden Croissant! Its power brings peace between humans and pastries. You're hailed as the Chosen One!"
        },
        jokeLoop: {
            title: "Joke Loop",
            description: "Your muffin joke was so powerful it broke the universe! You're now stuck in an infinite time loop where you must tell muffin jokes forever. Each loop, the jokes get worse. By loop 10,000, you've reached comedy enlightenment (or madness)."
        },
        parallelPastryWorld: {
            title: "Parallel Pastry World",
            description: "The muffin opens a portal to a parallel dimension where pastries are the dominant species and humans are the breakfast items! You meet alternate-universe you, who is a bagel. Things get weird fast."
        },
        existentialMuffin: {
            title: "Existential Muffin",
            description: "The encounter with the talking muffin breaks your understanding of reality. You spend weeks questioning the nature of consciousness, free will, and whether anything is real. Eventually, you write a bestselling philosophy book: 'I Muffin, Therefore I Am.' The universe may or may not have collapsed in the process."
        }
    },

    poetry: {
        prompt: "The muffin gazes at you expectantly. Choose lines to create your poem:",
        verses: [
            {
                options: [
                    "Your blueberry eyes shine like stars in the night",
                    "Oh muffin so round, so perfectly baked",
                    "In this bakery of life, you're my sweetest delight",
                    "Your crumbly exterior hides a heart so bright"
                ]
            },
            {
                options: [
                    "Together we'll rise like dough in the oven",
                    "My feelings for you are more than just hunger",
                    "Sweet frosting dreams, our love from above, and",
                    "No ordinary pastry could make my heart thunder"
                ]
            },
            {
                options: [
                    "Let's run away to where muffins are free",
                    "I promise to cherish you, never to eat thee",
                    "Together forever, just you and me",
                    "A love so absurd, yet meant to be"
                ]
            }
        ]
    }
};

// Game State
let currentNode = 'start';
let selectedPoemLines = [];

// Screen Management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Display Story Node
function displayNode(nodeId) {
    currentNode = nodeId;
    const node = gameData.nodes[nodeId];

    if (!node) return;

    document.getElementById('storyText').innerHTML = node.text.replace(/\n/g, '<br><br>');

    const choicesContainer = document.getElementById('choicesContainer');
    choicesContainer.innerHTML = '';

    node.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.className = 'choice-btn';
        button.textContent = choice.text;
        button.onclick = () => handleChoice(choice);
        choicesContainer.appendChild(button);
    });

    showScreen('storyScreen');
}

// Handle Choice
function handleChoice(choice) {
    if (choice.ending) {
        displayEnding(choice.ending);
    } else if (choice.poetry) {
        displayPoetry(choice.nextNode);
    } else if (choice.nextNode) {
        displayNode(choice.nextNode);
    }
}

// Display Poetry Minigame
function displayPoetry(successNode) {
    selectedPoemLines = [];
    const poemLinesContainer = document.getElementById('poemLines');
    poemLinesContainer.innerHTML = '';

    gameData.poetry.verses.forEach((verse, verseIndex) => {
        const verseDiv = document.createElement('div');
        verseDiv.className = 'verse';

        const verseLabel = document.createElement('p');
        verseLabel.className = 'verse-label';
        verseLabel.textContent = `Verse ${verseIndex + 1}:`;
        verseDiv.appendChild(verseLabel);

        verse.options.forEach((option, optionIndex) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'poem-option';

            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `verse${verseIndex}`;
            radio.value = option;
            radio.id = `v${verseIndex}o${optionIndex}`;

            const label = document.createElement('label');
            label.htmlFor = `v${verseIndex}o${optionIndex}`;
            label.textContent = option;

            optionDiv.appendChild(radio);
            optionDiv.appendChild(label);
            verseDiv.appendChild(optionDiv);
        });

        poemLinesContainer.appendChild(verseDiv);
    });

    document.getElementById('poetryPrompt').textContent = gameData.poetry.prompt;

    const submitBtn = document.getElementById('submitPoem');
    submitBtn.onclick = () => submitPoem(successNode);

    showScreen('poetryScreen');
}

// Submit Poem
function submitPoem(successNode) {
    const verses = document.querySelectorAll('.verse');
    let allSelected = true;
    selectedPoemLines = [];

    verses.forEach((verse, index) => {
        const selected = verse.querySelector('input[type="radio"]:checked');
        if (selected) {
            selectedPoemLines.push(selected.value);
        } else {
            allSelected = false;
        }
    });

    if (!allSelected) {
        alert('Please select a line for each verse!');
        return;
    }

    // Poetry minigame always succeeds - all choices lead to romance!
    displayNode(successNode);
}

// Display Ending
function displayEnding(endingId) {
    const ending = gameData.endings[endingId];

    if (!ending) {
        console.error('Ending not found:', endingId);
        return;
    }

    document.getElementById('endingName').textContent = ending.title;
    document.getElementById('endingDescription').textContent = ending.description;

    showScreen('endingScreen');
}

// Event Listeners
document.getElementById('playButton').addEventListener('click', () => {
    displayNode('start');
});

document.getElementById('replayButton').addEventListener('click', () => {
    showScreen('homescreen');
});

// Initialize
showScreen('homescreen');
