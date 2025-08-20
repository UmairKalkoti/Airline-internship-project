// 0th Survey form [Start] (Rating form) => 
const f1 = document.getElementById('flight-source');
const f2 = document.getElementById('flight-destination');
const f3 = document.getElementById('flight-Airline');
const f4 = document.getElementById('flight-time');
const f5 = document.getElementById('flight-class');
const reviewbutton = document.getElementById('WriteReviewButton');
const form0 = document.getElementById('flightform')

form0.addEventListener('click', (element)=>{
  element.preventDefault();
});
// 0th Survey form [End]



// Survey -> Third form actions 
const form = document.getElementById('thirdsurveryform');
form.addEventListener('submit', function(element) {
    element.preventDefault();
  });
// 3rd Survey Form (End)


// 4th Survey -> Fourth form validations
var textbox1C = document.getElementById("text1C");
var textbox2C = document.getElementById("text2C");
var textbox3C = document.getElementById("text3C");
var textbox4C = document.getElementById("text4C");
var fourthbutton = document.getElementById("fourthformbutton");
const formC = document.getElementById('fourthsurveryform');

fourthbutton.disabled = true;
var arrcount =[0,0,0,0];

textbox1C.addEventListener('input', ($event)=>
{
  if($event.target.value.trim() == "")
  {
    fourthbutton.disabled = true;
    arrcount[0] = 0;
  }
  else
  {
    arrcount[0] = 1;
    arrcount.forEach((num)=>
    {
      if(num == 1)
      {
        fourthbutton.disabled = false;
      }
    })
  }
});

textbox2C.addEventListener('input', ($event)=>
{
  if($event.target.value.trim() == "")
  {
    fourthbutton.disabled = true;
    arrcount[1] = 0;
  }
  else
  {
    arrcount[1] = 1;
    arrcount.forEach((num)=>
    {
      if(num == 1)
      {
        fourthbutton.disabled = false;
      }
    })
  }
});

textbox3C.addEventListener('input', ($event)=>
{
  if($event.target.value.trim() == "")
  {
    fourthbutton.disabled = true;
    arrcount[2] = 0;
  }
  else
  {
    arrcount[2] = 1;
    arrcount.forEach((num)=>
    {
      if(num == 1)
      {
        fourthbutton.disabled = false;
      }
    })
  }
});


textbox3C.addEventListener('blur', ()=>{
  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }
  
  if (validateEmail(textbox3C.value)) {
    fourthbutton.disabled = false;
  } else {
    fourthbutton.disabled = true;
    alert("Enter valid email!")
  }
})

textbox4C.addEventListener('input', ($event)=>
{
  if($event.target.value.trim() == "")
  {
    fourthbutton.disabled = true;
    arrcount[3] = 0;
  }
  else
  {
    arrcount[3] = 1;
    arrcount.forEach((num)=>
    {
      if(num == 1)
      {
        fourthbutton.disabled = false;
      }
    })
  }
});


fourthbutton.addEventListener('click', function(element) {
  element.preventDefault();
});
// 4th->  Survey Fourth form (End)


// 5th -> Survey Form (Start)
// To get the file name in the label for the input field
const fileInput = document.getElementById('formFile');
var labelcontent =  document.getElementById('filespan');
var filelabel = document.getElementById('filelabel');
var buttonD = document.getElementById('fifthformbutton');

fileInput.addEventListener('change', function() {
  const fullPath = this.value;
  const fileName = fullPath.split(/(\\|\/)/g).pop(); // split using forward slash or backward slash as delimiter and get the last item
  console.log(fileName); // display the file name in the console
  labelcontent.textContent = fileName;
  filelabel.style.backgroundColor = " whitesmoke";
});

buttonD.addEventListener('click', (element)=>
{
  element.preventDefault();
});

// 5th -> Survey Form (End)





// To adjust the webpage with different zoom sizes we write this code
var numwidth;
var setwidth1;

setInterval(
  function () {
    var numwidthz = screen.width / window.innerWidth;
    var setwidthz = numwidthz * 100;
    var zoom_adjusment1 = setInterval(zoomy, 500);
    if (setwidthz >= 80) {
      clearInterval(zoom_adjusment1);
      if (setwidthz == 80) {
        const hello = document.querySelector('.flight-rating-box');
        hello.style.fontSize = '1.1em';
      }
    }
    else {
      zoom_adjusment1 = setInterval(zoomy, 500);
    }
  }
  , 500);

  function zoomy() {
   numwidth = screen.width / window.innerWidth;
   setwidth1 = numwidth * 100;
   // console.log(setwidth1) 
   const body = document.querySelector('.homepage');
   body.style.width = `${setwidth1}%`;

   if (setwidth1 >= 80) {
     let yo = document.querySelector('.section1-image-carousel');
     let home = document.querySelector('.homepage');
     home.style.margin ="0px";
     yo.style.width = '100%';
    
    }
   else {
    // clearInterval(zoom_adjusment);
    let yo = document.querySelector('.section1-image-carousel');
    yo.style.width = `${setwidth1}%`;
    let home = document.querySelector('.homepage');
    home.style.margin = "auto";
    }
  
   if (setwidth1 == 25) {
    const hello = document.querySelector('.flight-rating-box');
    hello.style.fontSize = '1.1em';
   }
  }
// zoom level setting done!





// For vertical scroller news and trending flights 
let prependNumber = 1;
let swiper1 = new Swiper('.swiper', {
  slidesPerView: 1,
  direction: "vertical",
  centeredSlides: false,
  spaceBetween: 20,
  mousewheel: false,
  simulateTouch: false,
  loop: true,
  draggable: false,
  pagination: {
    // el: '.swiper-pagination',
    // type: 'fraction',
    // clickable: false,
  },
  autoplay: {
    delay: 3500,
    disableOnInteraction: false,
  },
});

var swiper = new Swiper(".mySwiper", {
  spaceBetween: 0,
  slidesPerView: 3,
  direction: "vertical",
  centeredSlides: false,
  mousewheel: false,
  simulateTouch: false,
  draggable: false,
  autoplay: {
    delay: 3500,
    disableOnInteraction: false,
  },
  pagination: {
    // el: ".swiper-pagination",
    // clickable: false,
  },
});




/* For Section 3 (Flight Rating Animations)*/
// To animate the rating part 
const element = document.querySelector('.rating-elements');
const element2 = document.querySelector('.rating-elements2');
const element3 = document.querySelector('.rating-elements3');

// Create a new intersection observer instance
const observer = new IntersectionObserver((entries, observer) => {
  // Loop over the entries
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // If the element is in view, add the 'animate' class
      element.classList.add('animate__rating');
      element2.classList.add('animate__rating2');
      element3.classList.add('animate__rating3');
      observer.unobserve(entry.target);

    } else {
      // If the element is not in view, remove the 'animate' class
      element.classList.remove('animate__rating');
      element2.classList.remove('animate__rating2');
      element3.classList.remove('animate__rating3');
    }
  })
  }, {
  // set the options to trigger the callback function only once
  once: true
});
// Observe the element
observer.observe(element);
/* End of the Section 3 (Flight Rating Animations)  */






// For Section (5) Latest Video code for playing the video 
//Or you can use the api for doing the job
var videoitems = document.getElementsByClassName('video-options');
var videoplayer = document.querySelector('#video-player')
var videoarray = Array.from(videoitems);
var videoimages = Array.from(document.getElementsByClassName('video-image'));
var videoid = ['Gs1QVMOGd_g', 'JJyzXdgM67E', '2u8QpdZP_aw', 'oC-XJNRbIv8', 'mUjv5Y1p5nU'];
// console.log(videoimages) 


for (let j = 0; j < 5; j++) {
  videoimages[j].innerHTML = `<img style="width: 100%; height: 100%; padding: 10px 0px;" 
  src="https://img.youtube.com/vi/${videoid[j]}/mqdefault.jpg"  alt="Video thumbnail"> `;
}

console.log('http://gdata.youtube.com/feeds/api/videos/ylLzyHk54Z0?v=2&alt=jsonc')

console.log(videoplayer)

for (let x = 0; x < videoarray.length; x++) {
  videoarray[x].addEventListener('click', function () {
    videoplayer.innerHTML = ` <iframe width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/${videoid[x]}" 
    title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write;
    encrypted-media; gyroscope; picture-in-picture; web-share" 
    rel="0" notallowfullscreen></iframe> `;
  });
}
// End of the video playing section



