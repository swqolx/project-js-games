const leftDogBtn = document.querySelector(".team-arrows-li1 button");
const rightDogBtn = document.querySelector(".team-arrows-li2 button");

const dogImages = document.querySelectorAll(".team-imgs-position");
const dogNames = document.querySelectorAll(".dog-name");
const dogJobs = document.querySelectorAll(".team-job");
const dogDots = document.querySelectorAll(".team-order");

let currentDogIndex = 0;

function showDog(index) {
  dogImages.forEach((dog) => {
    dog.style.display = "none";
  });

  dogNames.forEach((name) => {
    name.style.display = "none";
  });

  dogJobs.forEach((job) => {
    job.style.display = "none";
  });

  dogDots.forEach((dot) => {
    dot.style.backgroundColor = "#D9D9D9";
  });

  dogImages[index].style.display = "block";
  dogNames[index].style.display = "block";
  dogJobs[index].style.display = "block";
  dogDots[index].style.backgroundColor = "#b7308e";
}

rightDogBtn.addEventListener("click", () => {
  currentDogIndex += 1;

  if (currentDogIndex >= dogImages.length) {
    currentDogIndex = 0;
  }

  showDog(currentDogIndex);
});

leftDogBtn.addEventListener("click", () => {
  currentDogIndex -= 1;

  if (currentDogIndex < 0) {
    currentDogIndex = dogImages.length - 1;
  }

  showDog(currentDogIndex);
});

dogDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentDogIndex = index;
    showDog(currentDogIndex);
  });
});

showDog(currentDogIndex);


