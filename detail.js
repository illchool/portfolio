if(location.hostname==='127.0.0.1'){
  location.replace(`${location.protocol}//localhost:${location.port}${location.pathname}${location.search}${location.hash}`);
}

const youtubePlayers=new Map();
window.onYouTubeIframeAPIReady=()=>{
  document.querySelectorAll('.youtube-player').forEach(wrap=>{
    const frame=wrap.querySelector('iframe');
    const control=wrap.querySelector('.youtube-control');
    const player=new YT.Player(frame,{events:{onStateChange(event){
      const playing=event.data===YT.PlayerState.PLAYING;
      wrap.classList.toggle('is-playing',playing);
      control.setAttribute('aria-label',playing?'영상 일시정지':'영상 재생');
    }}});
    youtubePlayers.set(wrap,player);
    control.addEventListener('click',()=>{
      if(player.getPlayerState()===YT.PlayerState.PLAYING) player.pauseVideo();
      else player.playVideo();
    });
  });
};
if(document.querySelector('.youtube-player')){
  const api=document.createElement('script');
  api.src='https://www.youtube.com/iframe_api';
  document.head.appendChild(api);
}
