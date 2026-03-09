cg<template><!--
  =========================================
  PART 1: THE STRUCTURE (Our HTML)
  =========================================
-->
<template>
  <!-- 
      <main> is our giant container box holding the whole page
      
        We give it a class of "hero" so we can target it in CSS
      
        A Hero Section is the large top section of a webpage.
    
  -->

  <main class="hero"> 
    <div class="content">  <!-- Content's a container for grouping and styling inner elements as a single unit. -->
      <img class="profile-photo" src ="https://imgs.search.brave.com/3zbLhz79nf2MKXIu6l1B40YAvc1WADlHABk0ddeCWCU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRwbGFjZS5jYW52/YS5jb20vRUFHdmxy/c2JscnMvMS8wLzE2/MDB3L2NhbnZhLWJs/YWNrLWFuZC1ncmV5/LW1vZGVybi1wcm9m/ZXNzaW9uYWwtcHJv/ZmlsZS1saW5rZWRp/bi1wcm9maWxlLXBp/Y3R1cmUtOGo4Z05C/YjMtd00uanBn">
      <h1>Loc Phan</h1>
      <p>Welcome to my Web Portfolio</p>
    </div>
  </main>
</template>

<!--
  =========================================
  PART 2: THE LOGIC (We don't need any yet!)
  =========================================
-->

<script>

// This is where JavaScript goes. We leave it empty for now
// because our layout doesn't have any interactive buttons or data yet.

</script>

<!--
  =========================================
  PART 3: THE DESIGN (Our CSS)
  =========================================
-->

<style>

  /* --- GLOBAL STYLES --- */

    /* --- BODY --- */
      body { 
        /* Set a style for the whole body */
        margin: 0; /* Browsers add a tiny 8px border by default. This deletes it! */
        font-family: 'Inter', Helvetica, Arial, sans-serif; /* Clean, modern font */

        /* CENTER CONTENT */
        /* We want everything INSIDE the body to be centered horizontally and vertically.
          Property starts with "place-" and value should be "center". */
        /* How can I center content in the middle of a container both vertically and horizontally using CSS? */

        /* YOUR ANSWER BELOW */
        place-content: center;
        
      }

  .hero{
    
    /* SIZING */
      height: 100vh; /* 100vh = exactly 100% of the screen's height --- vh = viewport height --- */
      width: 50vw; /* 50vw = exactly 50% of the screen's width (Half screen) --- vw = viewport width --- */
    
    /* FLEXBOX CENTERING MAGIC */
      display: flex; /* Turns on flexbox mode */
      justify-content: center; /* Centers items horizontally (left to right) */
      align-items: center; /* Centers items vertically (up and down) */

    /* BACKGROUND IMAGE STYLING */
      background-image: url("https://imgs.search.brave.com/9fk3dPZc6LvjPwmR81TsZrPzWTXQI_d5hUha1vIt5oc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE3/MTAxNjI3MzQxMzUt/OGRjMTQ4ZjUzYWJl/P2ZtPWpwZyZxPTYw/Jnc9MzAwMCZhdXRv/PWZvcm1hdCZmaXQ9/Y3JvcCZpeGxpYj1y/Yi00LjEuMCZpeGlk/PU0zd3hNakEzZkRC/OE1IeHpaV0Z5WTJo/OE0zeDhkMlZpYzJs/MFpTVXlNR0poWTJ0/bmNtOTFibVI4Wlc1/OE1IeDhNSHg4ZkRB/PQ");
      background-size: cover; /* 'cover' stretches the image to fill the box without squishing it */
        /* BACKGROUND POSITION */
          /* Property: background-position. Value: center */
          /* How can I make a background image always stay centered in CSS? */

          /* YOUR ANSWER BELOW */

    /* DEFAULT TEXT STYLING FOR EVERYTHING INSIDE */
    
      /* TEXT ALIGN */
      /* Property: text-align. Value: center */
      /* How can I center text horizontally in CSS? */

      /* YOUR ANSWER BELOW */

      /* Change the color (Extra) */
    
    /* THE DARK OVERLAY (So text is readable!) */
      background-color: rgba(0,0,0,0.6); /* Make a black box that is 60% transparent */
      background-blend-mode: overlay; /* Mix the black box with the background image beneath it */
  } 


  /* --- PROFILE PHOTO --- */
    .profile-photo {
      height: 130px;
      width: 130px;
    
    /* Make it cirle (Extra) */

    /* Adding a border (Extra) */


    }

  /* --- CONTENT WRAPPER --- */
  /* Groups the photo, name, and tagline into one centered column */
  
  .content {
    /* FLEXBOX */
      /* Property: display. Value: flex */
      /* How do I make a container use flexbox in CSS? */

      /* YOUR ANSWER BELOW */
  

    /* FLEX DIRECTION */
      /* Property: flex-direction. Value: column */
      /* How can I make flex items stack vertically instead of horizontally in CSS? */

      /* YOUR ANSWER BELOW */
  

    /* ALIGN ITEMS */
      /* Property: align-items. Value: center */
      /* How do I center flex items horizontally when using column direction in CSS? */

      /* YOUR ANSWER BELOW */
    
      /* Gap (Extra) 1 rem*/

  }
</style>

<!--
  =========================================
  PART 4: Redefining the style

  Fun fact: If I declare a fixed number such as 16px, 1rem then it would stay the same when the container size change.

  Q: How do we make profile photo, Text, and others that needed become more flexible?

  Hint: what is vh, vw? and are they base on a % or fixed number

  =========================================
-->


  <main class="hero">
<div>
  <img class="profile-photo" src="./assets/images.jpg"> 
  <h1>Elijah McDaniels</h1>
  <p>welcome to my portfolio</p>
</div>
  </main>

</template>

<script>

</script>

<style>
body{
  margin: 0;
  font-family: 'Inter','Helvetica','Arial', sans-serif;
  padding: 0;
  background-color: #eae8ed;
}

.hero{
  height: 100vh;
  width: 50vw;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-image: url("data:image/jpeg;base64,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");
  background-size: cover;
  background-position: center;
}







.profile-photo{
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
