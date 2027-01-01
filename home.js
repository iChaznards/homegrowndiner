// The newest teaser comes from haybalegames.com (its games.js), so this page never needs a change for it.
{
  const game = (window.SITE?.games || []).find(g => g.id === "haybale-adventures");
  const video = document.querySelector(".screen video");
  if (/^[\w-]+$/.test(game?.trailer || "")) {
    const file = "https://haybalegames.com/video/" + game.trailer;
    if (video.src !== file + ".mp4") { video.src = file + ".mp4"; video.poster = file + ".jpg"; }
  }
  video.volume = .6;
}
