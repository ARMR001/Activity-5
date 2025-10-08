// 1
// function EmitRandomNumber(attempt = 1, maxAttempts = 10) {
//   console.log(`Attempt #${attempt}. EmitRandomNumber is called.`);

//   setTimeout(() => {
//     console.log("2 seconds have lapsed.");
//     const randomNum = Math.floor(Math.random() * 101);
//     console.log(`Random number generated is ${randomNum}.`);
//     console.log("- - - - -");

//     if (randomNum <= 80 && attempt < maxAttempts) {
//       EmitRandomNumber(attempt + 1, maxAttempts);
//     }
//   }, 2000);
// }

// EmitRandomNumber();

// 2
// function RandomNumbers(attempt, maxAttempts) {
//   return new Promise((resolve) => {
//     console.log(`Attempt #${attempt}. EmitRandomNumber is called.`);
//     setTimeout(() => {
//       console.log("2 seconds have lapsed.");
//       const randomNum = Math.floor(Math.random() * 101);
//       console.log(`Random number generated is ${randomNum}.`);
//       console.log("- - - - -");
//       resolve(randomNum);
//     }, 2000);
//   });
// }

// function EmitRandomNumber(attempt = 1, maxAttempts = 10) {
//   RandomNumbers(attempt, maxAttempts).then((num) => {
//     if (num <= 80 && attempt < maxAttempts) {
//       return EmitRandomNumber(attempt + 1, maxAttempts);
//     }
//   });
// }

// EmitRandomNumber();

// 3
function waitForRandomNumber(attempt, maxAttempts) {
  return new Promise((resolve) => {
    console.log(`Attempt #${attempt}. EmitRandomNumber is called.`);
    setTimeout(() => {
      console.log("2 seconds have lapsed.");
      const randomNum = Math.floor(Math.random() * 101);
      console.log(`Random number generated is ${randomNum}.`);
      console.log("- - - - -");
      resolve(randomNum);
    }, 2000);
  });
}

async function EmitRandomNumber(maxAttempts = 10) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const num = await waitForRandomNumber(attempt, maxAttempts);
    if (num > 80) break;
  }
}

EmitRandomNumber();
