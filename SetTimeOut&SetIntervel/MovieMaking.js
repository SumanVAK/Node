console.log("🎬 Movie Making Process Started...");
setTimeout(() => {
  console.log("Step 1: Script writing completed.");
  console.log("🖋️ Dialogue: 'Na ready ah da, always ready!' 💥");
}, 1000);

setTimeout(() => {
  console.log("Step 2: Actors selected and finalized.");
  console.log("🎭 Dialogue: 'Nee yaar nu theriyuma… Leo da name!' 😎");
}, 2000);

setTimeout(() => {
  console.log("Step 3: Shooting started in Chennai.");
  console.log("🎬 Dialogue: 'Vettiya vida kathi korachirukaanga!' ⚔️");
}, 3000);

setTimeout(() => {
  console.log("Step 4: Editing and post-production completed.");
  console.log("🎞️ Dialogue: 'Inga oru emotional scene iruku da!' 🎧");
}, 4000);

setTimeout(() => {
  console.log("Step 5: Movie released successfully!");
  console.log("🔥 Dialogue: 'Bloody Sweet! 🍫'");
}, 5000);


let count = 0;
const promotion = setInterval(() => {
  count++;
  console.log(` Promotion round ${count}: Movie still trending on social media!`);
  console.log(" Dialogue: 'Public ku en mela vera level love da!' ");

  if (count === 3) {
    clearInterval(promotion);
    console.log(" Promotions completed. Movie became a blockbuster!");
    console.log(" Dialogue: 'Leo, the history maker!'");
  }
}, 2000);
