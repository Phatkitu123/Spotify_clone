let accesstoken;
let searchTimeOut;
document.addEventListener("DOMContentLoaded", function(){
    initialApp();
    setupSearchListener();
})
function setupSearchListener() {
  const inputSearch = document.getElementById("input-search");
  inputSearch.addEventListener("input", (e) => {
    const querry = e.target.value.trim();
    clearTimeout(searchTimeOut);
    //debounce
    searchTimeOut = setTimeout(async () => {
      if (querry) {
        const response = await getPopularTrack(querry);
        resetTrack();
        displayTrack(response.tracks.items);
      }
    }, 500);
  });
}

function resetTrack(){
  const trackSection = document.getElementById("track-section");
  trackSection.innerHTML = "";
}

async function initialApp() {
    accesstoken = await getSpotifyToken();
    if(accesstoken){
     const response = await getPopularTrack();
     displayTrack(response.tracks.items);
    }
}

async function displayTrack(data){
  // console.log(data);
  data.forEach((items) => {
    console.log(items);
    const imageURL = items.album.images[0].url;
    const name = items.name;
    //Tạo ra thẻ div
    const element = document.createElement("div");
    //Gắn class cho thẻ div đó
    element.className = "track-card";
    const artistsName = items.artists.map((artist) => artist.name).join(", ");
    //Gắn nội dung
    element.innerHTML = `
    <div class="track-card-container">
    <img src="${imageURL}"
      alt="">
      <h3>${name}</h3>
      <p>${artistsName}</p>
    </div>`;
    //Gắn nguyên cái thẻ div đó vào track-section
    const trackSection = document.getElementById("track-section");
    element.addEventListener("click", () => {
      playTrack(items.id, name, artistsName);
    });
    trackSection.appendChild(element);
  });
}

async function playTrack(id, name, artistsName) {
  const srcUrl = `https://open.spotify.com/embed/track/${id}?utm_source=generator&theme=0`;
  const iframe = document.getElementById("iframe");
  iframe.src = srcUrl;
  const modalName= document.getElementById("modal-name");
  modalName.innerHTML = `🎵 ${name}`;
  const modal = document.getElementById("modal");
  modal.style.display = "flex";
}

function closeModal() {
  const modal = document.getElementById("modal");
  modal.style.display = "none";
}
async function getPopularTrack(query = "Nhạc hot Việt Nam"){
    try{
        const response = await axios.get("https://api.spotify.com/v1/search",{
            headers: {
                Authorization: `Bearer ${accesstoken}`,
            },
            params:{
                q: query,
                type: "track,playlist",
                limit: "12",
                market: "VN",
            }
    });
    return response.data;
    }catch (e) {
        console.log(e);
    }
}

async function getSpotifyToken() {
    try {
      const credentials = btoa(
        `${SPOTIFY_CONFIG.CLIENT_ID}:${SPOTIFY_CONFIG.CLIENT_SECRET}`
      );
  
      const response = await axios.post(
        "https://accounts.spotify.com/api/token",
        "grant_type=client_credentials",
        {
          headers: {
            Authorization: `Basic ${credentials}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );
  
      return response.data.access_token;
    } catch (error) {
      console.error("Error getting token:", error);
      return null;
    }
  }



