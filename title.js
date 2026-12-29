// Title page shown before launch. Everyone sees the poster; hosts log in at the
// bottom to get past it. TO LAUNCH THE SITE: delete this file from GitHub.
const el=document.createElement("div");
el.id="kq-title";
el.innerHTML=`<style>
#kq-title{position:fixed;inset:0;z-index:40;background:#012740;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px 12px 0;overflow:auto}
#kq-title img{display:block;max-width:100%;max-height:calc(100dvh - 70px);height:auto;width:auto;object-fit:contain;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.45)}
#kq-title .tfoot{flex:none;padding:14px 0 calc(14px + env(safe-area-inset-bottom,0px));text-align:center}
#kq-title button{background:none;border:0;color:#9db0d3;font:600 13px/1.2 Barlow,system-ui,sans-serif;letter-spacing:.02em;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:8px 12px}
#kq-title button:hover{color:#cbe936}
</style>
<img src="images/title.webp" alt="Kings &amp; Queens of the Court, ATP Pickleball Club pickleball session">
<div class="tfoot"><button type="button">Host log in</button></div>`;
el.querySelector("button").addEventListener("click",()=>window.kq?.openLogin());
function sync(){
  const host=window.kq?.isHost?.();
  if(host){ if(el.isConnected){ el.remove(); document.documentElement.style.overflow=""; } }
  else if(!el.isConnected){ document.body.appendChild(el); document.documentElement.style.overflow="hidden"; }
}
document.addEventListener("kq-render",sync);
sync();
