// Photograph metadata and descriptive copy. Photos are sourced from Pexels; descriptions and prompts are AI-assisted.
window.PHOTO_FEED = [
 [4044078,'Claudio Olivares Medina','person-reading-book-4044078','A person reads beside an iced coffee on a red table.','What would you read if you had an afternoon to yourself?'],
 [5986365,'Ann Antonova','jellyfish-in-an-aquarium-5986365','Jellyfish drift through a blue-lit aquarium.','What is something you could watch for hours?'],
 [8206995,'Antoni Shkraba','hot-air-balloons-flying-over-city-buildings-8206995','Hot-air balloons float above the buildings and rock formations of Cappadocia.','What might the familiar look like from up there?'],
 [9854857,'Zeeshaan Shabbir','people-walking-on-street-during-rain-9854857','Pedestrians cross a wet city street at night, surrounded by traffic and lights.','What sounds do you imagine hearing here?'],
 [2906033,'Zak Bentley','dog-running-at-the-beach-2906033','A dog runs across a reflective stretch of beach.','When did you last run simply because you felt like it?'],
 [7714181,'Boris Pavlikovsky','person-playing-piano-7714181','A person’s hands rest on the keys of a piano.','Is there a song you associate with a particular place?'],
 [6023584,'Kampus Production','a-person-doing-pottery-6023584','Hands shape a clay vessel on a pottery wheel.','What do you enjoy making, even imperfectly?'],
 [6272353,'Enric Cruz López','railroad-with-train-in-mountainous-terrain-6272353','A train winds through green, mist-covered hills.','Where would you go if the journey were the point?'],
 [29253484,'Matheus Bertelli','fresh-strawberries-displayed-in-market-stall-29253484','Rows of strawberries are arranged at an indoor market.','Which ordinary food brings back a particular memory?'],
 [29765591,'Sergei Starostin','street-artist-painting-a-colorful-mural-29765591','An artist works on a colorful outdoor mural.','What color would you add to a street you know?'],
 [24877428,'Nurefşan Çalışkan','cute-cat-looking-through-a-window-24877428','An orange-and-white cat looks out through a window.','What catches your eye when you look outside?'],
 [13034639,'Harsh','a-woman-in-white-tank-top-and-denim-jeans-walking-on-the-street-13034639','A person walks beside an orange bicycle on a city sidewalk.','Which everyday object would you photograph today?'],
 [5044315,'julie aagaard','anonymous-traveler-skiing-on-snowy-mount-under-cloudy-sky-5044315','A skier travels across a snowy mountain under a cloudy sky.','Would you rather take the long route or the familiar one?'],
 [11968382,'Liudmyla Honcharova','wooden-ladder-leaning-on-a-bookshelf-11968382','A wooden ladder leans against shelves filled with books.','What kind of story would you reach for first?'],
 [28784150,'Kuldeep Nath','rainy-urban-scene-with-birds-on-wires-28784150','Two birds perch on wires in a rainy urban scene.','How much can you notice from a single window?'],
 [6039239,'Enric Cruz López','illuminated-ferris-wheel-in-amusement-park-at-night-6039239','A Ferris wheel glows against the night sky.','What place do you remember by its lights?'],
 [2435728,'keemkai villadums','brown-turtle-in-underwater-photography-2435728','A sea turtle swims above a coral reef.','What part of the natural world would you like to see?'],
 [9337750,'Engin Akyurt','bee-on-sunflower-in-close-up-photography-9337750','A bee rests on a yellow sunflower.','What small detail did you notice today?']
].map(([id,author,slug,description,prompt])=>({id,author,source:`https://www.pexels.com/photo/${slug}/`,path:`assets/pexels-${id}.jpg`,description,prompt}));
window.CONTENT.feed=window.PHOTO_FEED.map(p=>['A moment elsewhere',p.description,p.prompt,p.path,p.author,p.source]);
